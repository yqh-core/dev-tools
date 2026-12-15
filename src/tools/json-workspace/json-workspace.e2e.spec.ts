import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test.describe('JSON Workspace first-use privacy and hierarchy', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/json-workspace');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('blocks formatting when a JSON integer would be silently rounded', async ({ page }) => {
    const input = page.getByTestId('json-input');
    await input.fill('{"accountId":9007199254740993}');

    await expect(page.getByTestId('step-0-error'))
      .toContainText('cannot be safely round-tripped');
    await expect(page.getByTestId('format-output')).toHaveCount(0);
  });

  test('discloses local persistence and share-link contents before the action', async ({ page }) => {
    const persistence = page.getByTestId('persistence-disclosure');
    const shareWarning = page.getByTestId('share-link-disclosure');
    const shareButton = page.getByTestId('share-link');

    await expect(persistence).toContainText('localStorage');
    await expect(persistence).toContainText('not cloud-synced or encrypted');
    await expect(shareWarning).toContainText('exported state files include the current input');
    await expect(shareWarning).toContainText('Base64URL encoding, not encryption');
    await expect(shareWarning).toContainText('anyone with the link can read it');
    await expect(shareWarning).toContainText('8,192 characters');
    await expect(shareButton).toBeVisible();
    await shareButton.focus();
    await expect(shareButton).toBeFocused();

    const warningAppearsBeforeAction = await shareWarning.evaluate((element) => {
      const button = document.querySelector('[data-test-id="share-link"]');
      return button !== null
        && (element.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    });
    expect(warningAppearsBeforeAction).toBe(true);

    // Sharing is a secondary workflow action; adding a processing step remains primary.
    await expect(shareButton).not.toHaveClass(/n-button--primary-type/);
    await expect(page.getByTestId('step-0-next')).toHaveClass(/n-button--primary-type/);
  });

  test('keeps the workflow and disclosure readable at mobile and desktop sizes', async ({ page }, testInfo) => {
    const viewports = [
      { name: 'mobile', width: 390, height: 844 },
      { name: 'desktop', width: 1440, height: 900 },
    ] as const;

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/json-workspace');

      const disclosure = page.getByTestId('workflow-disclosure');
      await expect(disclosure).toBeVisible();
      const width = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(width.document).toBeLessThanOrEqual(width.viewport);
      await page.screenshot({
        path: testInfo.outputPath(`json-workspace-${viewport.name}.png`),
        fullPage: true,
      });
    }
  });

  test('uses a wide desktop workbench for 5–20 KB nested JSON and keeps mobile stacked', async ({ page }, testInfo) => {
    await page.evaluate(() => localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected'));
    await page.reload();

    const prefix = '{"meta":{"source":"fixture","version":1},"records":[{"id":"record-1","profile":{"active":true,"roles":["developer","reviewer"]},"payload":"';
    const suffix = '"}]}';
    const targets = [5 * 1024, 10 * 1024, 20 * 1024];
    const input = page.getByTestId('json-input');

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.reload();
    await page.getByTestId('step-0-next').click();
    await page.getByText('Query (JSONPath)', { exact: true }).click();
    await page.getByTestId('query-input').fill('$.records[*].profile.active');

    const desktopMeasurements = [];
    for (const targetBytes of targets) {
      const fixture = `${prefix}${'x'.repeat(targetBytes - prefix.length - suffix.length)}${suffix}`;
      expect(new TextEncoder().encode(fixture).byteLength).toBe(targetBytes);
      await input.fill(fixture);
      await expect(page.getByTestId('query-count')).toContainText('1 match');
      await expect(page.getByTestId('step-1-error')).toHaveCount(0);

      const geometry = await page.evaluate(() => {
        const widthOf = (selector: string) => document.querySelector(selector)?.getBoundingClientRect().width ?? 0;
        return {
          viewport: window.innerWidth,
          document: document.documentElement.scrollWidth,
          header: widthOf('.tool-layout'),
          workbench: widthOf('.tool-content'),
          input: widthOf('.input-zone'),
          step: widthOf('.step-card'),
        };
      });
      expect(geometry.header).toBeGreaterThanOrEqual(940);
      expect(geometry.workbench).toBeGreaterThanOrEqual(940);
      expect(geometry.input).toBeGreaterThanOrEqual(940);
      expect(geometry.step).toBeGreaterThanOrEqual(940);
      expect(geometry.document).toBeLessThanOrEqual(geometry.viewport);
      desktopMeasurements.push({ payloadBytes: targetBytes, ...geometry });
    }

    await page.screenshot({
      path: testInfo.outputPath('json-workspace-wide-desktop.png'),
      fullPage: true,
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    await expect(page.getByTestId('query-count')).toContainText('1 match');
    const mobileGeometry = await page.evaluate(() => {
      const widthOf = (selector: string) => document.querySelector(selector)?.getBoundingClientRect().width ?? 0;
      return {
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        header: widthOf('.tool-layout'),
        workbench: widthOf('.tool-content'),
        input: widthOf('.input-zone'),
        step: widthOf('.step-card'),
      };
    });
    expect(mobileGeometry.header).toBeLessThanOrEqual(390);
    expect(mobileGeometry.workbench).toBeLessThanOrEqual(390);
    expect(mobileGeometry.input).toBeLessThanOrEqual(390);
    expect(mobileGeometry.step).toBeLessThanOrEqual(390);
    expect(mobileGeometry.document).toBeLessThanOrEqual(390);
    await page.screenshot({
      path: testInfo.outputPath('json-workspace-wide-mobile.png'),
      fullPage: true,
    });

    await testInfo.attach('json-workspace-geometry.json', {
      body: JSON.stringify({ desktop: desktopMeasurements, mobile: mobileGeometry }, null, 2),
      contentType: 'application/json',
    });
  });

  test('tree inspector searches keys and values, copies JSONPath and value, and supports keyboard/bulk navigation', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text: string) => {
            const writes = (Reflect.get(window, '__clipboardWrites') as string[] | undefined) ?? [];
            writes.push(text);
            Reflect.set(window, '__clipboardWrites', writes);
          },
        },
      });
    });

    const relayRequests: string[] = [];
    page.on('request', (request) => {
      if (request.url().includes('/api/apiproxy')) {
        relayRequests.push(request.url());
      }
    });

    await page.goto('/json-workspace');
    await page.getByTestId('json-input').fill(JSON.stringify({
      users: [
        { 'display.name': 'Ada', 'profile': { active: true } },
        { 'display.name': 'Grace', 'profile': { active: false } },
      ],
      metadata: { environment: 'test' },
    }));
    await page.getByTestId('step-0-next').click();
    await page.getByText('Tree view', { exact: true }).click();

    const tree = page.getByRole('tree', { name: 'JSON structure' });
    await expect(tree).toBeVisible();
    const root = page.locator('[role="treeitem"][data-tree-path="$"]');
    await expect(root).toHaveAttribute('aria-expanded', 'true');
    const usersBranch = page.locator('[role="treeitem"][data-tree-path="$.users"]');
    await expect(usersBranch.locator(':scope > [role="group"]')).toHaveCount(1);
    await expect(usersBranch.locator(':scope > [role="group"] > li[role="none"] > [role="treeitem"]')).toHaveCount(2);
    await expect(page.locator('[role="treeitem"][data-tree-path="$.users[0]"]')).toHaveCount(1);

    const search = page.getByTestId('tree-search');
    await search.focus();
    await page.keyboard.type('display.name');
    await expect(search).toHaveValue('display.name');
    await expect(search).toBeFocused();
    await expect(page.getByTestId('tree-match-count')).toHaveText('2 matches');
    const matchedNode = page.locator('mark.active-match').locator('xpath=ancestor::*[@role="treeitem"][1]');
    await expect(matchedNode).toHaveCount(1);
    await expect(matchedNode).toBeVisible();
    await expect(matchedNode).toHaveAttribute('aria-level', '4');
    await expect(page.getByTestId('tree-selected-path')).toHaveText('$.users[0]["display.name"]');

    await page.getByTestId('tree-copy-path').click();
    await page.getByTestId('tree-copy-value').click();
    const copied = await page.evaluate(() => Reflect.get(window, '__clipboardWrites') as string[]);
    expect(copied).toEqual(['$.users[0]["display.name"]', '"Ada"']);
    await expect(page.getByTestId('tree-feedback')).toContainText('Value copied');

    await search.fill('name');
    await expect(page.getByTestId('tree-match-count')).toHaveText('2 matches');
    await page.getByTestId('tree-next-match').click();
    await expect(page.getByTestId('tree-match-position')).toHaveText('2 of 2');
    await expect(page.getByTestId('tree-selected-path')).toHaveText('$.users[1]["display.name"]');
    await page.getByTestId('tree-prev-match').click();
    await expect(page.getByTestId('tree-match-position')).toHaveText('1 of 2');
    await expect(page.getByTestId('tree-selected-path')).toHaveText('$.users[0]["display.name"]');

    await search.fill('missing');
    await expect(page.getByTestId('tree-match-count')).toHaveText('No matching keys or values.');
    await expect(root).toHaveAttribute('tabindex', '0');

    await search.fill('grace');
    await expect(page.getByTestId('tree-match-count')).toHaveText('1 match');
    await expect(page.getByTestId('tree-selected-value')).toHaveText('"Grace"');

    await search.fill('');
    await expect(root).toHaveAttribute('tabindex', '0');
    await root.focus();
    await root.press('ArrowDown');
    await expect(page.locator('[role="treeitem"][data-tree-path="$.users"]')).toBeFocused();

    await page.getByTestId('tree-collapse-all').click();
    await expect(root).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('[role="treeitem"][data-tree-path="$.users"]')).toHaveCount(0);
    await page.getByTestId('tree-expand-all').click();
    await expect(root).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('[role="treeitem"][data-tree-path="$.users[0]"]')).toBeVisible();

    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: width < 400 ? 844 : 900 });
      const geometry = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(geometry.document).toBeLessThanOrEqual(geometry.viewport);
    }
    expect(relayRequests).toEqual([]);
  });

  test('restores the current input after reloading the page', async ({ page }) => {
    const input = page.getByTestId('json-input');
    await input.fill('{"user":"Ada","active":true}');
    await expect(input).toHaveValue('{"user":"Ada","active":true}');
    await expect.poll(async () => page.evaluate(() => {
      const raw = localStorage.getItem('json-workspace:pipeline-v1');
      return raw ? JSON.parse(raw)[0]?.inputOverride : null;
    })).toBe('{"user":"Ada","active":true}');

    await page.reload();

    await expect(page.getByTestId('json-input')).toHaveValue('{"user":"Ada","active":true}');
    await expect(page.getByTestId('persistence-disclosure')).toBeVisible();
  });
});

test('renders the Main violet-blue palette on the JSON tool surface in both themes', async ({ page }, testInfo) => {
  const cases = [
    { theme: 'light', dark: false, primary: '#7e45ef', action: 'rgb(129, 78, 232)' },
    { theme: 'dark', dark: true, primary: '#a78bfa', action: 'rgb(129, 78, 232)' },
  ] as const;
  const viewports = [
    { name: 'mobile', width: 390, height: 844 },
    { name: 'desktop', width: 1440, height: 900 },
  ] as const;

  for (const themeCase of cases) {
    await page.goto('/');
    await page.evaluate((theme) => {
      localStorage.setItem('vueuse-color-scheme', theme);
    }, themeCase.theme);

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/json-workspace');

      await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('dark')))
        .toBe(themeCase.dark);
      await expect(page.getByTestId('json-input')).toBeVisible();
      const primaryAction = page.getByTestId('step-0-next');
      await expect(primaryAction).toBeVisible();
      await expect(primaryAction).toHaveClass(/n-button--primary-type/);

      const colors = await primaryAction.evaluate((element) => {
        const root = getComputedStyle(document.documentElement);
        const button = getComputedStyle(element);
        return {
          brand: root.getPropertyValue('--dd-primary').trim().toLowerCase(),
          background: button.backgroundColor,
          foreground: button.color,
        };
      });
      expect(colors.brand).toBe(themeCase.primary);
      expect(colors.background).toBe(themeCase.action);
      expect(colors.foreground).toBe('rgb(255, 255, 255)');

      const width = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(width.document).toBeLessThanOrEqual(width.viewport);
      await page.screenshot({
        path: testInfo.outputPath(`json-workspace-${themeCase.theme}-${viewport.name}.png`),
        fullPage: true,
      });
    }
  }
});

test.describe('JSON Workspace import, state portability and recovery', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/json-workspace');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('imports a YAML file into a Parse → Format chain and handles dropped .env input', async ({ page }) => {
    await page.getByTestId('input-file').setInputFiles({
      name: 'service.yaml',
      mimeType: 'text/yaml',
      buffer: Buffer.from('service:\n  name: api\n  enabled: true\n'),
    });

    await expect(page.getByTestId('banner')).toContainText('YAML imported');
    await expect(page.getByTestId('step-0-output').getByTestId('area-content')).toContainText('"name": "api"');
    await expect(page.getByTestId('format-output').getByTestId('area-content')).toContainText('"enabled": true');

    await page.evaluate(() => {
      const transfer = new DataTransfer();
      transfer.items.add(new File(['APP_ENV=preview\nPORT=8787\n'], 'app.env', { type: 'text/plain' }));
      document.querySelector('.json-workspace')?.dispatchEvent(new DragEvent('drop', {
        bubbles: true,
        cancelable: true,
        dataTransfer: transfer,
      }));
    });

    await expect(page.getByTestId('banner')).toContainText('.env imported');
    await expect(page.getByTestId('step-0-output').getByTestId('area-content')).toContainText('"APP_ENV": "preview"');
    await expect(page.getByTestId('format-output').getByTestId('area-content')).toContainText('"PORT": "8787"');
  });

  test('parses TOML signed 64-bit integers as exact JSON number tokens', async ({ page }) => {
    // Seed the existing local-first workspace state so this regression isolates
    // the TOML parsing path instead of depending on Naive UI dropdown internals.
    await page.evaluate(() => {
      localStorage.setItem('json-workspace:pipeline-v1', JSON.stringify([{
        uid: 'toml-integer-fidelity',
        op: 'parse',
        params: { source: 'toml' },
        inputOverride: 'id = 9223372036854775807',
      }]));
    });
    await page.reload();

    const output = page.getByTestId('step-0-output').getByTestId('area-content');
    await expect(output).toContainText('"id": 9223372036854775807');

    await page.getByTestId('json-input').fill('id = 9223372036854775808');
    await expect(page.getByTestId('step-0-error')).toContainText('outside the signed 64-bit range');
    await expect(page.getByTestId('step-0-output')).toHaveCount(0);

    await page.getByTestId('json-input').fill('id = 9007199254740993');
    await expect(output).toContainText('"id": 9007199254740993');
    await expect(page.getByTestId('step-0-error')).toHaveCount(0);
  });

  test('refuses YAML file imports with integers outside the safe JSON number range', async ({ page }) => {
    await page.getByTestId('input-file').setInputFiles({
      name: 'large-id.yaml',
      mimeType: 'text/yaml',
      buffer: Buffer.from('accountId: 9007199254740993\n'),
    });

    await expect(page.getByTestId('banner')).toContainText('YAML imported');
    await expect(page.getByTestId('step-0-error')).toContainText('safe-integer range');
    await expect(page.getByTestId('step-0-error')).toContainText('Quote the value');
  });

  test('rejects files above 5 MiB without overwriting the current input', async ({ page }) => {
    const input = page.getByTestId('json-input');
    await input.fill('{"keep":"current"}');

    await page.getByTestId('input-file').setInputFiles({
      name: 'oversized.json',
      mimeType: 'application/json',
      buffer: Buffer.alloc(5 * 1024 * 1024 + 1, 0x20),
    });

    await expect(page.getByTestId('banner')).toContainText('File too large');
    await expect(page.getByTestId('banner')).toContainText('5242880 bytes');
    await expect(input).toHaveValue('{"keep":"current"}');
    await expect(page.getByTestId('format-output').getByTestId('area-content')).toContainText('"keep": "current"');
  });

  test('rejects state files above 5 MiB without overwriting the current workflow', async ({ page }) => {
    const input = page.getByTestId('json-input');
    await input.fill('{"keep":"current"}');

    await page.getByTestId('state-file-input').setInputFiles({
      name: 'oversized-workspace-state.json',
      mimeType: 'application/json',
      buffer: Buffer.alloc(5 * 1024 * 1024 + 1, 0x20),
    });

    await expect(page.getByTestId('banner')).toContainText('State file too large');
    await expect(page.getByTestId('banner')).toContainText('5242880 bytes');
    await expect(input).toHaveValue('{"keep":"current"}');
    await expect(page.getByTestId('format-output').getByTestId('area-content')).toContainText('"keep": "current"');
  });

  test('exports and re-imports a pinned multi-step state without losing the pinned input', async ({ page }) => {
    await page.getByTestId('json-input').fill('{"user":"Ada","active":true}');
    await page.getByTestId('step-0-next').click();
    await page.getByText('Query (JSONPath)', { exact: true }).click();
    await page.getByTestId('query-input').fill('$.user');
    await expect(page.getByTestId('query-output').getByTestId('area-content')).toContainText('"Ada"');

    const secondStep = page.locator('.step-card').nth(1);
    await secondStep.locator('details summary').click();
    await secondStep.getByRole('button', { name: 'Pin / edit input' }).click();
    await page.getByTestId('json-input').fill('{"user":"Grace","active":false}');
    await expect(page.getByTestId('query-output').getByTestId('area-content')).toContainText('"Ada"');

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('export-state').click(),
    ]);
    expect(download.suggestedFilename()).toBe('workspace-state.json');
    const downloadPath = await download.path();
    expect(downloadPath).not.toBeNull();
    const state = JSON.parse(readFileSync(downloadPath!, 'utf8')) as {
      v: number
      nodes: Array<{ op: string; input?: string; params: Record<string, unknown> }>
    };
    expect(state.v).toBe(1);
    expect(state.nodes).toHaveLength(2);
    expect(state.nodes[1].op).toBe('query');
    expect(state.nodes[1].input).toBe(JSON.stringify({ user: 'Ada', active: true }, null, 2));

    await page.getByTestId('state-file-input').setInputFiles({
      name: 'workspace-state.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(state)),
    });
    await expect(page.getByTestId('banner')).toContainText('State file imported');
    await expect(page.getByTestId('query-output').getByTestId('area-content')).toContainText('"Ada"');
    await expect(page.locator('.step-card').nth(1).locator('summary')).toContainText('pinned');
  });

  test('shares a fragment-only link, restores it, and refuses oversized state without copying', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text: string) => {
            const writes = (Reflect.get(window, '__workspaceClipboard') as string[] | undefined) ?? [];
            writes.push(text);
            Reflect.set(window, '__workspaceClipboard', writes);
          },
        },
      });
    });
    await page.reload();

    await page.getByTestId('json-input').fill('{"user":"Ada"}');
    await page.getByTestId('step-0-next').click();
    await page.getByText('Query (JSONPath)', { exact: true }).click();
    await page.getByTestId('query-input').fill('$.user');
    await page.getByTestId('share-link').click();
    await expect(page.getByTestId('banner')).toContainText('Link copied');

    const link = await page.evaluate(() => (Reflect.get(window, '__workspaceClipboard') as string[])[0]);
    const shared = new URL(link);
    expect(shared.pathname).toBe('/json-workspace');
    expect(shared.search).toBe('');
    expect(shared.hash).toMatch(/^#w=/);

    const restored = await page.context().newPage();
    await restored.goto(link);
    await expect(restored.getByTestId('banner')).toContainText('Workspace restored from link.');
    await expect(restored.getByTestId('json-input')).toHaveValue('{"user":"Ada"}');
    await expect(restored.getByTestId('query-output').getByTestId('area-content')).toContainText('"Ada"');
    await restored.close();

    await page.getByTestId('json-input').fill(JSON.stringify({ payload: 'x'.repeat(9000) }));
    await page.getByTestId('share-link').click();
    await expect(page.getByTestId('banner')).toContainText('over the 8192-byte limit');
    const copied = await page.evaluate(() => Reflect.get(window, '__workspaceClipboard') as string[]);
    expect(copied).toHaveLength(1);
  });

  test('isolates an upstream parse error, recovers, and preserves or reattaches pinned inputs intentionally', async ({ page }) => {
    await page.getByTestId('input-file').setInputFiles({
      name: 'service.yaml',
      mimeType: 'text/yaml',
      buffer: Buffer.from('service:\n  name: api\n'),
    });
    await expect(page.getByTestId('format-output').getByTestId('area-content')).toContainText('"name": "api"');

    await page.getByTestId('json-input').fill('service: [broken');
    await expect(page.getByTestId('step-0-error')).toBeVisible();
    await expect(page.getByTestId('step-1-error')).toBeVisible();

    await page.getByTestId('json-input').fill('service:\n  name: recovered\n');
    await expect(page.getByTestId('step-0-error')).toHaveCount(0);
    await expect(page.getByTestId('step-1-error')).toHaveCount(0);
    await expect(page.getByTestId('format-output').getByTestId('area-content')).toContainText('"name": "recovered"');

    const secondStep = page.locator('.step-card').nth(1);
    await secondStep.locator('details summary').click();
    await secondStep.getByRole('button', { name: 'Pin / edit input' }).click();
    await page.getByTestId('json-input').fill('service:\n  name: changed-upstream\n');
    await expect(page.getByTestId('format-output').getByTestId('area-content')).toContainText('"name": "recovered"');
    await secondStep.getByRole('button', { name: 'Re-attach to previous output' }).click();
    await expect(page.getByTestId('format-output').getByTestId('area-content')).toContainText('"name": "changed-upstream"');
  });
});
