import { Buffer } from 'node:buffer';
import { expect, test } from '@playwright/test';

interface RelayHeader {
  name: string
  value: string
}

interface RelayPayload {
  url: string
  method: string
  headers: RelayHeader[]
  body: string
}

test('product homepage explains the task and shows one primary workspace action', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: /Test APIs/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /Open API Studio/i }).first()).toHaveAttribute('href', '/app/');
  await expect(page.getByTestId('hero-task-send')).toHaveAttribute('href', '/docs/first-request/');
  await expect(page.getByTestId('hero-task-organize')).toHaveAttribute('href', '/docs/collections/');
  await expect(page.getByTestId('hero-task-test')).toHaveAttribute('href', '/docs/scripts-and-assertions/');
  await expect(page.getByTestId('hero-task-send')).toHaveCSS('color', 'rgb(52, 64, 84)');
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f8f8fc');
  await expect(page.getByText(/GUIDED PREVIEW · SAMPLE DATA/i)).toBeVisible();
  await expect(page.getByText(/not a live API call/i)).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Guides' })).toHaveAttribute('href', '/docs/');
  const palette = await page.evaluate(() => ({
    scheme: getComputedStyle(document.documentElement).colorScheme,
    page: getComputedStyle(document.body).backgroundColor,
    accent: getComputedStyle(document.documentElement).getPropertyValue('--mint').trim(),
    preview: getComputedStyle(document.querySelector('.workbench-card')!).backgroundColor,
    guidedPreview: getComputedStyle(document.querySelector('.guided-demo-preview')!).backgroundColor,
  }));
  expect(palette.scheme).toBe('light');
  expect(palette.page).toBe('rgb(248, 248, 252)');
  expect(palette.accent).toBe('#7655e8');
  expect(palette.preview).toBe('rgb(12, 23, 35)');
  expect(palette.guidedPreview).toBe('rgb(13, 25, 37)');
  await page.screenshot({ path: testInfo.outputPath('homepage-desktop-first-fold.png') });
});

test('guided homepage walkthrough supports controlled playback and manual navigation', async ({ browser }, testInfo) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  const relayRequests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/api/apiproxy') {
      relayRequests.push(request.url());
    }
  });
  await page.goto('/');

  const steps = page.locator('.guided-demo-step');
  const play = page.getByTestId('guided-demo-play');
  const progress = page.getByRole('progressbar', { name: 'Walkthrough progress' });
  await expect(steps).toHaveCount(4);
  await expect(play).toHaveAttribute('aria-pressed', 'false');
  await expect(progress).toHaveAttribute('aria-valuenow', '1');

  await steps.nth(2).click();
  await expect(progress).toHaveAttribute('aria-valuenow', '3');
  await play.click();
  await expect(play).toHaveAttribute('aria-pressed', 'true');
  await expect(play).toContainText('Pause walkthrough');
  await page.waitForTimeout(3700);
  await expect(steps.nth(3)).toHaveAttribute('aria-pressed', 'true');
  await expect(play).toHaveAttribute('aria-pressed', 'false');
  await expect(progress).toHaveAttribute('aria-valuenow', '4');

  await steps.nth(0).click();
  await expect(progress).toHaveAttribute('aria-valuenow', '1');
  await play.click();
  await expect(play).toHaveAttribute('aria-pressed', 'true');
  await play.click();
  await expect(play).toHaveAttribute('aria-pressed', 'false');
  await expect(steps.nth(0)).toHaveAttribute('aria-pressed', 'true');

  await play.click();
  await page.waitForTimeout(3700);
  await expect(steps.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(play).toHaveAttribute('aria-pressed', 'true');
  await steps.nth(2).click();
  await expect(play).toHaveAttribute('aria-pressed', 'false');
  await expect(progress).toHaveAttribute('aria-valuenow', '3');
  await expect(page.getByText('FIXTURE DATA · NOT EXECUTED')).toBeVisible();

  await play.click();
  await expect(play).toHaveAttribute('aria-pressed', 'true');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(play).toHaveAttribute('aria-pressed', 'false');
  expect(relayRequests).toEqual([]);

  await page.screenshot({ path: testInfo.outputPath('homepage-guided-demo-playback-mobile.png'), fullPage: true });
  await context.close();
});
test('guided demo playback controls fit mobile and desktop viewports', async ({ browser }, testInfo) => {
  for (const viewport of [
    { name: 'mobile-320', width: 320, height: 844 },
    { name: 'mobile-360', width: 360, height: 800 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'desktop-1440', width: 1440, height: 900 },
  ]) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto('/');
    const play = page.getByTestId('guided-demo-play');
    await expect(play).toBeVisible();
    await expect(play).toHaveAttribute('aria-pressed', 'false');
    const geometry = await page.evaluate(() => {
      const panel = document.querySelector('.guided-demo-panel')?.getBoundingClientRect();
      const controls = document.querySelector('.guided-demo-controls')?.getBoundingClientRect();
      const button = document.querySelector('[data-test-id="guided-demo-play"]')?.getBoundingClientRect();
      const progress = document.querySelector('.guided-demo-progress')?.getBoundingClientRect();
      const label = document.querySelector('.guided-demo-progress-label')?.getBoundingClientRect();
      return {
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
        panelLeft: panel?.left ?? 0,
        panelRight: panel?.right ?? 0,
        controlsLeft: controls?.left ?? 0,
        controlsRight: controls?.right ?? 0,
        buttonLeft: button?.left ?? 0,
        buttonRight: button?.right ?? 0,
        buttonHeight: button?.height ?? 0,
        progressRight: progress?.right ?? 0,
        labelRight: label?.right ?? 0,
      };
    });
    expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
    expect(geometry.controlsLeft).toBeGreaterThanOrEqual(geometry.panelLeft);
    expect(geometry.controlsRight).toBeLessThanOrEqual(geometry.panelRight);
    expect(geometry.buttonLeft).toBeGreaterThanOrEqual(geometry.controlsLeft);
    expect(geometry.buttonRight).toBeLessThanOrEqual(geometry.controlsRight);
    expect(geometry.buttonHeight).toBeGreaterThanOrEqual(44);
    expect(geometry.progressRight).toBeLessThanOrEqual(geometry.controlsRight);
    expect(geometry.labelRight).toBeLessThanOrEqual(geometry.controlsRight);
    await page.screenshot({
      path: testInfo.outputPath(`guided-demo-controls-${viewport.name}.png`),
      fullPage: true,
    });
    await context.close();
  }
});
test('homepage remains usable at 390px without horizontal overflow', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: /Test APIs/i })).toBeVisible();
  await expect(page.getByTestId('hero-task-send')).toBeVisible();
  await expect(page.getByTestId('hero-task-organize')).toBeVisible();
  await expect(page.getByTestId('hero-task-test')).toBeVisible();
  await expect(page.getByRole('link', { name: /Open API Studio/i }).first()).toBeVisible();

  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));

  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  await page.screenshot({ path: testInfo.outputPath('homepage-mobile-first-fold.png') });
});

test('workspace opens at /app and keeps the app shell out of search indexing', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/app/');

  await expect(page.getByRole('link', { name: 'API Studio overview' })).toHaveAttribute('href', '/');
  await expect(page.getByRole('link', { name: 'Guides' })).toHaveAttribute('href', '/docs/');
  const mainLandmark = page.getByRole('main');
  await expect(mainLandmark).toHaveCount(1);
  await expect(mainLandmark.getByRole('heading', { level: 1, name: 'API Studio request workspace' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1, name: 'API Studio request workspace' })).toBeVisible();
  await expect(page.getByText('No requests yet')).toBeVisible();
  await expect(page.locator('.api-editor-note')).toHaveText('Saved collections and environment values stay in this browser. Requests pass through our first-party API relay.');

  const robots = await page.locator('meta[name="robots"]').getAttribute('content');
  expect(robots).toBe('noindex,nofollow');
  const dimensions = await page.evaluate(() => {
    const shell = document.querySelector('.api-studio-shell')?.getBoundingClientRect();
    const workspace = document.querySelector('.api-shell-body')?.getBoundingClientRect();
    return {
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
      shellBottom: shell?.bottom ?? 0,
      shellHeight: shell?.height ?? 0,
      workspaceBottom: workspace?.bottom ?? 0,
      viewportHeight: window.innerHeight,
    };
  });
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  expect(dimensions.shellBottom).toBeGreaterThanOrEqual(dimensions.viewportHeight - 1);
  expect(dimensions.shellHeight).toBeGreaterThanOrEqual(dimensions.viewportHeight - 1);
  expect(dimensions.workspaceBottom).toBeGreaterThanOrEqual(dimensions.viewportHeight - 1);
  await page.screenshot({ path: testInfo.outputPath('workspace-desktop-first-fold.png') });
});

test('first-request sample stays local and usable from 320px through desktop', async ({ browser }, testInfo) => {
  const baseUrl = String(testInfo.project.use.baseURL ?? 'http://127.0.0.1:5051');

  for (const viewport of [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'mobile-360', width: 360, height: 800 },
    { name: 'mobile-320', width: 320, height: 844 },
  ]) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
    const page = await context.newPage();
    const relayRequests: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === '/api/apiproxy') {
        relayRequests.push(request.url());
      }
    });

    await page.goto(new URL('/app/', baseUrl).toString());
    await expect(page.locator('.api-editor-empty')).toBeVisible();
    await expect(page.getByTestId('env-select')).toBeVisible();
    const sampleButton = page.getByTestId('load-sample-request');
    await expect(sampleButton).toBeVisible();
    await expect(sampleButton).toBeEnabled();

    const geometry = await page.evaluate(() => {
      const header = document.querySelector('.api-topbar')?.getBoundingClientRect();
      const buttons = [...document.querySelectorAll('.api-first-request-actions button')].map((button) => {
        const rect = button.getBoundingClientRect();
        return { left: rect.left, right: rect.right, height: rect.height };
      });
      return {
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
        headerRight: header?.right ?? 0,
        buttons,
      };
    });
    expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
    expect(geometry.headerRight).toBeLessThanOrEqual(geometry.viewportWidth);
    expect(geometry.buttons).toHaveLength(2);
    for (const button of geometry.buttons) {
      expect(button.left).toBeGreaterThanOrEqual(0);
      expect(button.right).toBeLessThanOrEqual(geometry.viewportWidth);
      expect(button.height).toBeGreaterThanOrEqual(44);
    }

    await sampleButton.click();
    await expect(page.getByTestId('editor-url')).toHaveValue('https://api.example.test/v1/users');
    await expect(page.getByTestId('editor-method')).toContainText('GET');
    await expect(page.getByTestId('send-request')).toBeEnabled();
    await expect(page.getByText('Sample request loaded locally. Replace the reserved .test URL with your API endpoint before selecting Send.')).toBeVisible();
    await expect(page.getByTestId('tree-row')).toHaveCount(1);
    const sidebarGeometry = await page.evaluate(() => {
      const sidebar = document.querySelector('.api-sidebar')?.getBoundingClientRect();
      const row = document.querySelector('[data-test-id="tree-row"]')?.getBoundingClientRect();
      return {
        sidebarBottom: sidebar?.bottom ?? 0,
        rowBottom: row?.bottom ?? 0,
      };
    });
    expect(sidebarGeometry.rowBottom).toBeLessThanOrEqual(sidebarGeometry.sidebarBottom + 1);
    expect(relayRequests).toEqual([]);

    await page.screenshot({ path: testInfo.outputPath(`first-request-sample-${viewport.name}.png`), fullPage: true });
    await context.close();
  }
});

test('task guides are directly addressable and link back to the workspace', async ({ page }) => {
  await page.goto('/docs/first-request/');

  await expect(page.getByRole('heading', { level: 1, name: 'Send your first request' })).toBeVisible();
  await expect(page.getByRole('link', { name: /workspace/i })).toHaveAttribute('href', '/app/');
  await expect(page.getByRole('link', { name: /All guides/i })).toHaveAttribute('href', '/docs/');
  await expect(page.getByTestId('retry-guidance')).toContainText('400 or 401');
  await expect(page.getByTestId('retry-guidance')).toContainText('408, 425, 429 or 5xx');
  await expect(page.getByTestId('retry-guidance')).toContainText('Retry is manual');
});

test('Collection readiness stays local, aggregates collapsed folders and updates with drafts/environments', async ({ browser }, testInfo) => {
  const tree = {
    id: 'collection-readiness',
    name: 'Readiness collection',
    items: [{
      id: 'folder-users',
      name: 'Users',
      items: [
        {
          id: 'request-users',
          name: 'List users',
          request: { method: 'GET', url: '{{baseUrl}}/users', headers: [], body: '' },
        },
        {
          id: 'folder-admin',
          name: 'Admin',
          items: [{
            id: 'request-admin',
            name: 'Admin health',
            request: {
              method: 'GET',
              url: 'https://api.example.test/admin/health',
              headers: [],
              body: '',
              auth: { type: 'bearer', token: '' },
            },
          }],
        },
      ],
    }],
  };
  const envStore = { active: 'Default', envs: { Default: {} }, collection: {}, global: {}, secrets: [] };

  for (const viewport of [
    { name: 'mobile-320', width: 320, height: 844 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'desktop-1440', width: 1440, height: 900 },
  ]) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
    const page = await context.newPage();
    const relayRequests: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === '/api/apiproxy') {
        relayRequests.push(request.url());
      }
    });
    await page.addInitScript(
      ([treeKey, treeValue, envKey, envValue]) => {
        // Seed first, then install the write observer so only subsequent user/app behavior is measured.
        localStorage.setItem(treeKey, treeValue);
        localStorage.setItem(envKey, envValue);
        const trackedKeys = new Set(['api-studio:tree', 'api-debugger:env']);
        const writes: string[] = [];
        Object.defineProperty(window, '__apiStudioReadinessStorageWrites', { value: writes });
        const originalSetItem = Storage.prototype.setItem;
        Storage.prototype.setItem = function (key, value) {
          if (trackedKeys.has(key)) {
            writes.push(`set:${key}`);
          }
          return originalSetItem.call(this, key, value);
        };
        const originalRemoveItem = Storage.prototype.removeItem;
        Storage.prototype.removeItem = function (key) {
          if (trackedKeys.has(key)) {
            writes.push(`remove:${key}`);
          }
          return originalRemoveItem.call(this, key);
        };
      },
      [
        'api-studio:tree',
        JSON.stringify(tree),
        'api-debugger:env',
        JSON.stringify(envStore),
      ] as [string, string, string, string],
    );

    await page.goto('/app/');

    const readinessCount = (nodeId: string) => page.locator(
      `[data-test-id="readiness-count"][data-node-id="${nodeId}"]`,
    );
    const usersRow = page.locator('[data-tree-node-id="folder-users"]');
    const adminRow = page.locator('[data-tree-node-id="folder-admin"]');
    const usersRequestRow = page.locator('[data-tree-node-id="request-users"]');
    const adminRequestRow = page.locator('[data-tree-node-id="request-admin"]');

    await expect(readinessCount('collection-readiness')).toHaveText('2 issues');
    await expect(readinessCount('collection-readiness')).toHaveAttribute('title', '2 requests need attention');
    await expect(readinessCount('folder-users')).toHaveText('2 issues');
    await expect(readinessCount('folder-users')).toHaveAttribute('title', '2 requests need attention');
    await expect(readinessCount('folder-admin')).toHaveText('1 issue');
    await expect(readinessCount('folder-admin')).toHaveAttribute('title', '1 request needs attention');
    await expect(usersRequestRow.getByTestId('readiness-badge')).toHaveText('Setup');
    await expect(usersRequestRow.getByTestId('readiness-badge')).toHaveAttribute('title', /Missing variables: baseUrl/);
    await expect(adminRequestRow.getByTestId('readiness-badge')).toHaveText('Setup');
    await expect(adminRequestRow.getByTestId('readiness-badge')).toHaveAttribute('title', /Authentication is incomplete/);
    await expect(usersRequestRow).toHaveAttribute('aria-label', /Missing variables: baseUrl/);
    await expect(adminRequestRow).toHaveAttribute('aria-label', /Authentication is incomplete/);

    // A collapsed subtree still contributes to its ancestor's unique-request count.
    await usersRow.getByRole('button', { name: 'Collapse' }).click();
    await expect(readinessCount('folder-users')).toHaveText('2 issues');
    await expect(page.locator('[data-tree-node-id="request-users"]')).toHaveCount(0);
    await usersRow.getByRole('button', { name: 'Expand' }).click();
    await expect(usersRequestRow).toBeVisible();

    // Keyboard focus and tree navigation are read-only: they never contact the relay.
    await usersRequestRow.focus();
    await expect(usersRequestRow).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(adminRow).toBeFocused();
    const readReadinessStorageWrites = () => page.evaluate(
      () => (window as unknown as Window & { __apiStudioReadinessStorageWrites: string[] }).__apiStudioReadinessStorageWrites,
    );
    expect(await readReadinessStorageWrites()).toEqual([]);

    const geometry = await page.evaluate(() => {
      const badges = Array.from(document.querySelectorAll<HTMLElement>('.api-readiness-badge'));
      return {
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        allBadgesFitRows: badges.every((badge) => {
          const row = badge.closest('[role="treeitem"]');
          if (!row) {
            return false;
          }
          const badgeRect = badge.getBoundingClientRect();
          const rowRect = row.getBoundingClientRect();
          return badgeRect.left >= rowRect.left - 1 && badgeRect.right <= rowRect.right + 1;
        }),
        unreadableBadges: badges
          .filter(badge => badge.scrollWidth > badge.clientWidth + 1)
          .map(badge => ({
            nodeId: badge.getAttribute('data-node-id') ?? '',
            text: badge.textContent?.trim() ?? '',
            scrollWidth: badge.scrollWidth,
            clientWidth: badge.clientWidth,
          })),
      };
    });
    expect(geometry.document).toBeLessThanOrEqual(geometry.viewport);
    expect(geometry.allBadgesFitRows).toBe(true);
    expect(geometry.unreadableBadges).toEqual([]);

    // Selected request editor drafts take precedence over the last saved tree snapshot.
    await usersRequestRow.getByTestId('tree-name').click();
    const editorUrl = page.getByTestId('editor-url');
    await expect(editorUrl).toHaveValue('{{baseUrl}}/users');
    await editorUrl.fill('https://draft.example.test/users');
    await expect(usersRequestRow.getByTestId('readiness-badge')).toHaveCount(0);
    await expect(readinessCount('collection-readiness')).toHaveText('1 issue');
    await expect(readinessCount('folder-users')).toHaveText('1 issue');

    // Restore the missing reference, then add its variable through the existing UI.
    await editorUrl.fill('{{baseUrl}}/users');
    await expect(usersRequestRow.getByTestId('readiness-badge')).toBeVisible();
    await page.getByTestId('manage-environments').click();
    await page.getByTestId('scope-environment').click();
    await page.getByTestId('new-var-name').fill('baseUrl');
    await page.getByTestId('new-var-value').fill('https://api.example.test');
    await page.getByTestId('add-variable').click();

    await expect(usersRequestRow.getByTestId('readiness-badge')).toHaveCount(0);
    await expect(readinessCount('collection-readiness')).toHaveText('1 issue');
    await expect(readinessCount('folder-users')).toHaveText('1 issue');
    await expect(readinessCount('folder-admin')).toHaveText('1 issue');
    expect(await readReadinessStorageWrites()).toContain('set:api-debugger:env');
    expect(relayRequests).toEqual([]);

    // Removing the variable restores the readiness warning for the dependent request.
    const baseUrlVariable = page.locator('[data-test-id="var-row"][data-var-name="baseUrl"]');
    await baseUrlVariable.getByTestId('remove-variable').click();
    await expect(usersRequestRow.getByTestId('readiness-badge')).toBeVisible();
    await expect(readinessCount('collection-readiness')).toHaveText('2 issues');
    await expect(readinessCount('folder-users')).toHaveText('2 issues');
    await expect(readinessCount('folder-admin')).toHaveText('1 issue');
    const persistedTree = await page.evaluate(() => JSON.parse(localStorage.getItem('api-studio:tree') || '{}'));
    expect(persistedTree.items[0].items[0].request.url).toBe('{{baseUrl}}/users');
    expect(relayRequests).toEqual([]);

    await page.screenshot({
      path: testInfo.outputPath(`request-readiness-${viewport.name}.png`),
      fullPage: true,
    });
    await context.close();
  }
});

test('request history stores a sanitized template and loads it as a new request after refresh', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => {
    localStorage.setItem('api-debugger:env', JSON.stringify({
      active: 'Default', envs: { Default: { accessToken: 'super-secret-value', serviceSecret: 'plain-service-secret' } }, secrets: ['accessToken'],
    }));
  });
  let relayCalls = 0;
  const relayBodies: string[] = [];
  await page.route('**/api/apiproxy', async (route) => {
    relayCalls += 1;
    relayBodies.push((route.request().postDataJSON() as { body: string }).body);
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        status: 200,
        statusText: 'OK',
        url: 'https://api.example.test/v1/items',
        headers: { 'content-type': 'application/json' },
        body: '{"ok":true}',
        elapsedMs: 12,
      }),
    });
  });
  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/v1/items?access_token={{accessToken}}&page=2');
  const requestBody = JSON.stringify({
    accessToken: 'super-secret-value',
    password: 'private-password',
    nested: {
      refreshToken: 'refresh-secret-value',
      apiKey: 'nested-api-key-value',
      note: 'keep this',
      placeholder: '{{serviceSecret}}',
      tokenizer: 'ordinary-tokenizer-value',
    },
  });
  await page.getByTestId('editor-body').fill(requestBody);
  await page.getByTestId('add-header').click();
  await page.getByTestId('header-name').last().fill('X-API-Key');
  await page.getByTestId('header-value').last().fill('private-api-key');
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-response')).toBeVisible();
  await expect(page.getByTestId('request-history-entry')).toHaveCount(1);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('api-studio:request-history') || 'null'));
  expect(stored.version).toBe(1);
  expect(stored.entries).toHaveLength(1);
  const entry = stored.entries[0];
  const serialized = JSON.stringify(entry);
  expect(serialized).not.toContain('private-api-key');
  expect(serialized).not.toContain('super-secret-value');
  expect(serialized).not.toContain('private-password');
  expect(serialized).not.toContain('refresh-secret-value');
  expect(serialized).not.toContain('nested-api-key-value');
  expect(relayBodies).toHaveLength(1);
  const expectedRelayBody = JSON.parse(requestBody);
  expectedRelayBody.nested.placeholder = 'plain-service-secret';
  expect(JSON.parse(relayBodies[0])).toEqual(expectedRelayBody);
  expect(relayBodies[0]).toContain('private-password');
  expect(relayBodies[0]).toContain('refresh-secret-value');
  expect(relayBodies[0]).toContain('nested-api-key-value');
  expect(entry.request.url).toContain('access_token={{accessToken}}');
  expect(entry.request.url).toContain('page=2');
  expect(entry.request.headers.some((header: { name: string }) => /api-key|authorization|token/i.test(header.name))).toBe(false);
  const historyBody = JSON.parse(entry.request.body);
  expect(historyBody.accessToken).toBe('[REDACTED]');
  expect(historyBody.password).toBe('[REDACTED]');
  expect(historyBody.nested.refreshToken).toBe('[REDACTED]');
  expect(historyBody.nested.apiKey).toBe('[REDACTED]');
  expect(historyBody.nested.note).toBe('keep this');
  expect(historyBody.nested.placeholder).toBe('{{serviceSecret}}');
  expect(historyBody.nested.tokenizer).toBe('ordinary-tokenizer-value');
  expect(entry).not.toHaveProperty('response');
  expect(entry).not.toHaveProperty('error');
  await page.reload();
  await expect(page.getByTestId('request-history-entry')).toHaveCount(1);
  await page.getByTestId('request-history-load').click();
  await expect(page.getByTestId('tree-row')).toHaveCount(2);
  await expect(page.getByTestId('editor-body')).toHaveValue(/REDACTED/);
  expect(relayCalls).toBe(1);
  await page.getByTestId('request-history-remove').click();
  await expect(page.getByTestId('request-history-entry')).toHaveCount(0);
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('request-history-entry')).toHaveCount(1);
  await page.getByTestId('request-history-clear').click();
  await expect(page.getByTestId('request-history-entry')).toHaveCount(0);
});

test('Authorization editor keeps credentials local until Send and preserves manual fields', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const relayPayloads: RelayPayload[] = [];
  let relayCalls = 0;
  await page.route('**/api/apiproxy', async (route) => {
    const payload = route.request().postDataJSON() as RelayPayload;
    relayPayloads.push(payload);
    relayCalls += 1;
    const echoedSecret = new URL(payload.url).searchParams.get('client_key')
      ?? payload.headers.find(header => header.name.toLowerCase() === 'authorization')?.value
      ?? '';
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        status: 200,
        statusText: 'OK',
        url: payload.url,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ok: true, echo: echoedSecret }),
        elapsedMs: 8,
      }),
    });
  });

  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/items?page=2');
  await page.getByTestId('editor-url').press('Tab');

  // A manually authored field is retained when an auth profile is selected.
  await page.getByTestId('add-header').click();
  await page.getByTestId('header-name').last().fill('Authorization');
  await page.getByTestId('header-value').last().fill('Manual value');
  await page.getByTestId('header-value').last().press('Tab');

  const authMode = page.getByTestId('auth-mode');
  await expect(page.getByTestId('auth-inheritance-source')).toContainText('No Auth');
  await expect(page.getByTestId('auth-override')).toHaveText('Override for this request');
  await page.getByTestId('auth-override').click();
  expect(relayCalls).toBe(0);
  await authMode.click();
  await page.locator('.n-base-select-option').filter({ hasText: 'Bearer Token' }).click();
  const bearerInput = page.getByTestId('auth-bearer-token');
  await expect(bearerInput).toHaveAttribute('type', 'password');
  await bearerInput.fill('sensitive-bearer-token');
  await bearerInput.press('Tab');

  const reveal = page.getByTestId('auth-reveal');
  await reveal.click();
  await expect(bearerInput).toHaveAttribute('type', 'text');
  await reveal.click();
  await expect(bearerInput).toHaveAttribute('type', 'password');
  await expect(page.getByTestId('auth-collision')).toContainText('Authorization');
  expect(relayCalls).toBe(0);

  // An unresolved authentication collision is local validation, not a relay failure.
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-send-error')).toContainText('conflicts with a manually configured field');
  await expect(page.getByTestId('single-error-origin')).toHaveCount(0);
  await expect(page.getByTestId('retry-send')).toHaveCount(0);
  expect(relayCalls).toBe(0);

  // Choosing a resolution is local. The original manual field stays in storage.
  await page.getByTestId('auth-conflict-replace').click();
  expect(relayCalls).toBe(0);
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-response')).toBeVisible();
  expect(relayCalls).toBe(1);
  expect(relayPayloads[0].headers).toContainEqual({ name: 'Authorization', value: 'Bearer sensitive-bearer-token' });
  await expect(page.getByTestId('single-response-body')).not.toContainText('sensitive-bearer-token');
  await expect(page.getByTestId('single-response-body')).toContainText('[REDACTED]');

  const afterBearer = await page.evaluate(() => JSON.parse(localStorage.getItem('api-studio:tree') || 'null'));
  const bearerRequest = afterBearer.items.find((item: { request?: unknown }) => !!item.request);
  expect(bearerRequest.request.headers).toContainEqual({ name: 'Authorization', value: 'Manual value' });
  expect(bearerRequest.request.auth).toEqual({ type: 'bearer', token: 'sensitive-bearer-token' });

  // Switching to API Key in Query does not send and does not remove manual query fields.
  await authMode.click();
  await page.locator('.n-base-select-option').filter({ hasText: 'API Key · Query' }).click();
  await page.getByTestId('auth-api-key-name').fill('client_key');
  await page.getByTestId('auth-api-key-name').press('Tab');
  const apiKeyValue = page.getByTestId('auth-api-key-value');
  await apiKeyValue.fill('query-secret+value&safe');
  await apiKeyValue.press('Tab');
  expect(relayCalls).toBe(1);
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-response')).toBeVisible();
  expect(relayCalls).toBe(2);
  expect(relayPayloads[1].url).toContain('page=2');
  expect(new URL(relayPayloads[1].url).searchParams.get('client_key')).toBe('query-secret+value&safe');
  expect(JSON.stringify(relayPayloads[1])).toContain('query-secret%2Bvalue%26safe');
  await expect(page.getByTestId('single-response-body')).not.toContainText('query-secret+value&safe');
  await expect(page.getByTestId('single-response-body')).toContainText('[REDACTED]');

  const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem('api-studio:tree') || 'null'));
  const queryRequest = persisted.items.find((item: { request?: unknown }) => !!item.request);
  expect(queryRequest.request.url).toBe('https://api.example.test/items?page=2');
  expect(queryRequest.request.headers).toContainEqual({ name: 'Authorization', value: 'Manual value' });
  expect(queryRequest.request.auth).toEqual({
    type: 'api-key-query',
    key: 'client_key',
    value: 'query-secret+value&safe',
  });
  await page.reload();
  // Selection is intentionally session-local; reopen the persisted request from the collection tree.
  await page.getByTestId('tree-method').click();
  await expect(page.getByTestId('auth-mode')).toContainText('API Key · Query');
  await expect(page.getByTestId('auth-api-key-value')).toHaveAttribute('type', 'password');
  expect(relayCalls).toBe(2);

  await page.setViewportSize({ width: 390, height: 844 });
  const authInputBox = await page.getByTestId('auth-api-key-value').boundingBox();
  expect(authInputBox?.height).toBeGreaterThanOrEqual(44);
  const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(hasHorizontalOverflow).toBe(false);
  await expect(page.getByTestId('auth-destination')).not.toContainText('query-secret+value&safe');
  expect(relayCalls).toBe(2);
});

test('failed sends keep relay error context transient and separate from request history', async ({ page }) => {
  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/fails');
  await page.route('**/api/apiproxy', async (route) => {
    await route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Temporary relay failure. Try again later.' }),
    });
  });
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-send-error')).toBeVisible();
  await expect(page.getByTestId('single-error-origin')).toHaveText('API relay · HTTP 503 Service Unavailable');
  await expect(page.getByTestId('retry-send')).toBeVisible();
  await expect(page.getByTestId('request-history-entry')).toHaveCount(1);
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('api-studio:request-history') || 'null'));
  expect(stored.entries[0].status).toBeNull();
  expect(JSON.stringify(stored)).not.toContain('Temporary relay failure');
  expect(JSON.stringify(stored)).not.toContain('Service Unavailable');
  expect(stored.entries[0]).not.toHaveProperty('error');
  expect(stored.entries[0]).not.toHaveProperty('relayFailure');
});

test('relay HTTP failures show their origin and only offer manual retry for retryable statuses', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const replies = [
    { status: 502, error: 'Temporary relay failure.' },
    { status: 403, error: 'The relay rejected this request.' },
    { status: 413, error: 'The request is larger than the relay accepts.' },
  ];
  let relayAttempts = 0;
  await page.route('**/api/apiproxy', async (route) => {
    const reply = replies[relayAttempts++];
    await route.fulfill({
      status: reply.status,
      contentType: 'application/json',
      body: JSON.stringify({ error: reply.error }),
    });
  });

  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/relay-error');
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-error-origin')).toHaveText('API relay · HTTP 502 Bad Gateway');
  const retry = page.getByTestId('retry-send');
  await expect(retry).toBeVisible();
  expect(relayAttempts).toBe(1);
  await retry.scrollIntoViewIfNeeded();
  await expect(retry).toBeInViewport();
  await expect(retry).toHaveCSS('min-height', '44px');
  const retryBox = await retry.boundingBox();
  expect(retryBox?.height).toBeGreaterThanOrEqual(44);
  const mobileGeometry = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(mobileGeometry.documentWidth).toBeLessThanOrEqual(mobileGeometry.viewportWidth);

  // No automatic replay: exactly one attempt has occurred until the user activates Retry.
  expect(relayAttempts).toBe(1);
  await retry.click();
  await expect(page.getByTestId('single-error-origin')).toHaveText('API relay · HTTP 403 Forbidden');
  await expect(page.getByTestId('retry-send')).toHaveCount(0);
  expect(relayAttempts).toBe(2);

  // Reopen the saved request, then verify a 413 is also visible but not retryable.
  await page.reload();
  await page.getByTestId('tree-method').click();
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-error-origin')).toHaveText('API relay · HTTP 413 Payload Too Large');
  await expect(page.getByTestId('retry-send')).toHaveCount(0);
  expect(relayAttempts).toBe(3);
  const stored = await page.evaluate(() => JSON.stringify(Object.entries(localStorage)));
  expect(stored).not.toContain('Bad Gateway');
  expect(stored).not.toContain('Content Too Large');
  expect(stored).not.toContain('relayFailure');
});

test('relay connection failures have no fabricated HTTP status and require a manual retry', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let relayAttempts = 0;
  await page.route('**/api/apiproxy', async (route) => {
    relayAttempts += 1;
    if (relayAttempts === 1) {
      await route.abort('failed');
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        url: 'https://api.example.test/network',
        status: 200,
        statusText: 'OK',
        headers: {},
        body: '{"ok":true}',
        elapsedMs: 7,
      }),
    });
  });

  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/network');
  await page.getByTestId('send-request').click();
  const origin = page.getByTestId('single-error-origin');
  await expect(origin).toHaveText('API relay connection · no HTTP response');
  await expect(origin).not.toContainText(/HTTP\s+\d{3}/);
  const retry = page.getByTestId('retry-send');
  await expect(retry).toBeVisible();
  expect(relayAttempts).toBe(1);
  await retry.click();
  await expect(page.getByTestId('single-response')).toContainText('200 OK');
  await expect(page.getByTestId('single-error-origin')).toHaveCount(0);
  expect(relayAttempts).toBe(2);
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
});

test('local request validation errors do not receive a relay label or retry action', async ({ page }) => {
  let relayAttempts = 0;
  await page.route('**/api/apiproxy', async (route) => {
    relayAttempts += 1;
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/{{missingToken}}');
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-send-error')).toContainText('Missing variables: missingToken');
  await expect(page.getByTestId('single-error-origin')).toHaveCount(0);
  await expect(page.getByTestId('retry-send')).toHaveCount(0);
  expect(relayAttempts).toBe(0);
});

test('an unreadable successful relay response is identified without a retry action', async ({ page }) => {
  await page.route('**/api/apiproxy', async (route) => {
    await route.fulfill({ status: 200, contentType: 'application/json', body: 'not-json' });
  });
  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/unreadable');
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-error-origin')).toHaveText('API relay response · unreadable response');
  await expect(page.getByTestId('retry-send')).toHaveCount(0);
});

test('request history remains usable on a 390px workspace without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route('**/api/apiproxy', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        status: 200,
        statusText: 'OK',
        url: 'https://api.example.test/mobile',
        headers: {},
        body: '{}',
        elapsedMs: 4,
      }),
    });
  });
  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/mobile');
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('request-history-entry')).toHaveCount(1);
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
});

test('all task guides are directly addressable and have a clear task heading', async ({ page }) => {
  await page.goto('/docs/');
  await expect(page.getByRole('link', { name: /Configure authorization/i })).toHaveAttribute('href', '/docs/authorization/');
  const guides = [
    ['/docs/', 'Get from first request to repeatable tests.'],
    ['/docs/first-request/', 'Send your first request'],
    ['/docs/collections/', 'Organize requests and environments'],
    ['/docs/scripts-and-assertions/', 'Turn a response into a test'],
    ['/docs/privacy/', 'Know where your API data goes'],
    ['/docs/authorization/', 'Configure API request authorization'],
  ] as const;

  for (const [route, heading] of guides) {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    await expect(page.getByRole('link', { name: /API Studio/i }).first()).toHaveAttribute('href', '/');
  }
});

test('privacy guide explains the manual legacy-origin migration without relay calls or storage mutation', async ({ page }, testInfo) => {
  let relayCalls = 0;
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/api/apiproxy') {
      relayCalls += 1;
    }
  });

  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/docs/privacy/');
  const storageBefore = await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort(([a], [b]) => a.localeCompare(b))));
  for (const viewport of [
    { width: 320, height: 844, name: '320' },
    { width: 360, height: 800, name: '360' },
    { width: 390, height: 844, name: '390' },
    { width: 1440, height: 900, name: '1440' },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await expect(page.getByRole('heading', { level: 2, name: 'Move an existing workspace to the independent API Studio site' })).toBeVisible();
    const steps = page.getByTestId('origin-migration-steps').locator('li');
    await expect(steps).toHaveCount(4);
    await expect(page.getByRole('link', { name: 'existing API Studio workspace on DigDevBox' })).toHaveAttribute('href', 'https://www.digdevbox.com/api-studio/');
    await expect(page.getByRole('link', { name: 'new API Studio workspace' })).toHaveAttribute('href', '/app/');
    await expect(page.getByText(/Nothing is automatically copied, synced or uploaded/i)).toBeVisible();
    await expect(page.getByText(/Backup with secrets/i)).toBeVisible();
    await expect(page.getByText(/Request history is not included in the portable backup/i)).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await page.screenshot({ path: testInfo.outputPath(`privacy-origin-migration-${viewport.name}.png`), fullPage: true });
  }
  const storageAfter = await page.evaluate(() => JSON.stringify(Object.entries(localStorage).sort(([a], [b]) => a.localeCompare(b))));
  expect(storageAfter).toBe(storageBefore);
  expect(relayCalls).toBe(0);
});

test('authorization guide explains supported modes and credential boundaries without sending a request', async ({ page }, testInfo) => {
  let relayCalls = 0;
  await page.route('**/api/apiproxy', async (route) => {
    relayCalls += 1;
    await route.abort();
  });

  for (const viewport of [
    { width: 320, height: 844, name: '320' },
    { width: 360, height: 800, name: '360' },
    { width: 390, height: 844, name: '390' },
    { width: 1440, height: 900, name: '1440' },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/docs/authorization/');
    await expect(page.getByRole('heading', { level: 1, name: 'Configure API request authorization' })).toBeVisible();
    await expect(page.getByText('Base64 is encoding, not encryption.')).toBeVisible();
    await expect(page.getByText(/Query-string credentials can appear in URLs/i)).toBeVisible();
    await expect(page.locator('.guide-note')).toContainText(/localStorage.*not encrypted at rest/i);
    await expect(page.getByText(/does not acquire or refresh OAuth 2.0 tokens/i)).toBeVisible();
    await expect(page.getByText(/does not send it/i)).toBeVisible();
    await expect(page.getByRole('link', { name: /Open API Studio workspace/i })).toHaveAttribute('href', '/app/');
    await expect(page.getByRole('link', { name: /All guides/i })).toHaveAttribute('href', '/docs/');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await page.screenshot({ path: testInfo.outputPath(`authorization-guide-${viewport.name}.png`), fullPage: true });
  }
  expect(relayCalls).toBe(0);
});

test('workspace settings keep appearance and privacy guidance accessible from mobile to desktop', async ({ page }, testInfo) => {
  const relayRequests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/api/apiproxy') {
      relayRequests.push(request.url());
    }
  });

  for (const viewport of [
    { name: '320', width: 320 },
    { name: '360', width: 360 },
    { name: '390', width: 390 },
    { name: '1440', width: 1440 },
  ] as const) {
    await page.setViewportSize({ width: viewport.width, height: 844 });
    await page.goto('/app/');
    await expect(page.locator('.api-studio-shell')).toBeVisible();
    await expect(page.getByText('No requests yet')).toBeVisible();

    const dimensions = await page.evaluate(() => {
      const shell = document.querySelector('.api-studio-shell')?.getBoundingClientRect();
      const workspace = document.querySelector('.api-shell-body')?.getBoundingClientRect();
      return {
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
        shellBottom: shell?.bottom ?? 0,
        shellHeight: shell?.height ?? 0,
        workspaceBottom: workspace?.bottom ?? 0,
        viewportHeight: window.innerHeight,
      };
    });
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    expect(dimensions.shellBottom).toBeGreaterThanOrEqual(dimensions.viewportHeight - 1);
    expect(dimensions.shellHeight).toBeGreaterThanOrEqual(dimensions.viewportHeight - 1);
    expect(dimensions.workspaceBottom).toBeGreaterThanOrEqual(dimensions.viewportHeight - 1);

    const trigger = page.getByTestId('settings-trigger');
    await expect(trigger).toBeVisible();
    const triggerBounds = await trigger.boundingBox();
    expect(triggerBounds?.height).toBeGreaterThanOrEqual(44);
    await trigger.focus();
    await expect(trigger).toBeFocused();
    await page.keyboard.press('Enter');

    const panel = page.getByTestId('settings-panel');
    await expect(panel).toBeVisible();
    const panelBounds = await panel.boundingBox();
    expect(panelBounds).not.toBeNull();
    expect(panelBounds!.x).toBeGreaterThanOrEqual(0);
    expect(panelBounds!.x + panelBounds!.width).toBeLessThanOrEqual(viewport.width + 1);

    const light = page.getByTestId('theme-light');
    const dark = page.getByTestId('theme-dark');
    await expect(light).toHaveAttribute('aria-pressed', 'true');
    await expect(dark).toHaveAttribute('aria-pressed', 'false');
    await dark.focus();
    await expect(dark).toBeFocused();
    await page.keyboard.press('Space');
    await expect(page.locator('.api-studio-shell')).toHaveAttribute('data-api-theme', 'dark');
    await expect(dark).toHaveAttribute('aria-pressed', 'true');
    const storedTheme = await page.evaluate(() => localStorage.getItem('api-studio:theme'));
    expect(storedTheme).toContain('dark');
    await page.screenshot({ path: testInfo.outputPath(`workspace-settings-${viewport.name}.png`) });

    await page.reload();
    await expect(page.locator('.api-studio-shell')).toHaveAttribute('data-api-theme', 'dark');
    await page.getByTestId('settings-trigger').click();
    await expect(page.getByTestId('theme-dark')).toHaveAttribute('aria-pressed', 'true');
    await page.getByTestId('theme-light').click();
    await expect(page.locator('.api-studio-shell')).toHaveAttribute('data-api-theme', 'light');
    await expect(page.getByTestId('theme-light')).toHaveAttribute('aria-pressed', 'true');

    await page.getByTestId('settings-privacy-link').click();
    await expect(page).toHaveURL(/\/docs\/privacy\/$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Know where your API data goes' })).toBeVisible();
    await expect(page.getByTestId('origin-migration-steps')).toBeVisible();
    expect(relayRequests).toEqual([]);
  }
});

test('first request CTA creates one blank request without sending a network call on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const outbound: string[] = [];
  page.on('request', (request) => {
    if (/\/api\//i.test(request.url()) || /apiproxy/i.test(request.url())) {
      outbound.push(request.url());
    }
  });

  await page.goto('/app/');
  const cta = page.getByTestId('create-first-request');
  await expect(cta).toBeVisible();
  await cta.click();

  await expect(page.getByTestId('tree-row')).toHaveCount(1);
  await expect(page.getByText('Start with your first request')).toHaveCount(0);
  await expect(page.getByTestId('editor-url')).toBeVisible();
  expect(outbound).toEqual([]);
});

test('first request CTA is usable on mobile without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/app/');

  const cta = page.getByTestId('create-first-request');
  await expect(cta).toBeVisible();
  await cta.click();

  await expect(page.getByTestId('tree-row')).toHaveCount(1);
  await expect(page.getByTestId('editor-url')).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
});

test('homepage guided walkthrough is keyboard-operable and updates its step copy', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const apiRequests: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'fetch' || request.resourceType() === 'xhr') {
      apiRequests.push(request.url());
    }
  });
  await page.goto('/');
  apiRequests.length = 0;

  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'How it works' })).toHaveAttribute('href', '#guided-demo');
  await expect(page.getByRole('link', { name: 'See how it works' })).toHaveAttribute('href', '#guided-demo');

  const steps = page.getByRole('group', { name: 'Guided demo steps' });
  const assertions = steps.getByRole('button', { name: '03 Assertions' });
  await expect(steps.getByRole('button')).toHaveCount(4);
  await expect(steps.getByRole('button', { name: '01 Request' })).toHaveAttribute('aria-pressed', 'true');

  await assertions.focus();
  await page.keyboard.press('Enter');

  await expect(assertions).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.guided-demo-detail-meta')).toContainText('ILLUSTRATIVE · NO LIVE REQUEST');
  await expect(page.locator('#guided-demo-detail')).toContainText('Check the response');
  await expect(page.locator('#guided-demo-detail')).not.toContainText('does not send a request');
  await expect(page.locator('#guided-demo-detail')).toContainText('review which checks passed');
  expect(apiRequests).toEqual([]);
});

test('homepage guided walkthrough stays usable on a 390px screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const steps = page.getByRole('group', { name: 'Guided demo steps' });
  const collectionRun = steps.getByRole('button', { name: '04 Collection run' });
  await expect(collectionRun).toBeVisible();
  await collectionRun.click();
  await expect(collectionRun).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#guided-demo-detail')).toContainText('Repeat the whole flow');

  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
});

test('guided demo shows four inspectable fixture scenes without sending a request', async ({ page }, testInfo) => {
  const apiRequests: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'fetch' || request.resourceType() === 'xhr') {
      apiRequests.push(request.url());
    }
  });

  const viewports = [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'mobile', width: 390, height: 844 },
  ] as const;
  const scenes = [
    { id: 'request', button: '01 Request', expected: ['POST', '/v1/orders', 'Staging', 'REQUEST BODY'] },
    { id: 'response', button: '02 Response', expected: ['201', 'Created', '14 ms', 'SAMPLE RESPONSE'] },
    { id: 'assertions', button: '03 Assertions', expected: ['JSON path $.id exists', '2 passed', '0 failed', 'SAMPLE RESULT'] },
    { id: 'collection', button: '04 Collection run', expected: ['Checkout smoke tests', '3 requests', '3 / 3 sample outcomes', 'Not a live collection run'] },
  ] as const;

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');
    apiRequests.length = 0;

    const steps = page.getByRole('group', { name: 'Guided demo steps' });
    const preview = page.getByTestId('guided-demo-preview');
    await expect(preview).toHaveAttribute('aria-live', 'polite');
    await expect(preview).toHaveAttribute('aria-atomic', 'false');
    await expect(steps.getByRole('button').first()).toHaveAttribute('aria-controls', 'guided-demo-detail guided-demo-preview');
    await expect(steps.getByRole('button')).toHaveCount(4);

    for (const scene of scenes) {
      const button = steps.getByRole('button', { name: scene.button });
      if (scene.id === 'assertions') {
        await button.focus();
        await page.keyboard.press('Enter');
      }
      else {
        await button.click();
      }

      await expect(button).toHaveAttribute('aria-pressed', 'true');
      const scenePanel = page.getByTestId(`guided-demo-scene-${scene.id}`);
      await expect(scenePanel).toBeVisible();
      await expect(preview.locator('.guided-demo-fixture-badge')).toHaveText('FIXTURE DATA · NOT EXECUTED');
      for (const label of scene.expected) {
        await expect(scenePanel).toContainText(label);
      }

      // Capture the actual task scene, not just the page hero or the step selector.
      await preview.scrollIntoViewIfNeeded();
      const previewBounds = await preview.boundingBox();
      expect(previewBounds).not.toBeNull();
      expect(previewBounds!.y).toBeGreaterThanOrEqual(0);
      expect(previewBounds!.y).toBeLessThan(viewport.height);

      const target = await button.boundingBox();
      expect(target?.height ?? 0).toBeGreaterThanOrEqual(44);

      if (viewport.width === 390) {
        const dimensions = await page.evaluate(() => ({
          documentWidth: document.documentElement.scrollWidth,
          viewportWidth: document.documentElement.clientWidth,
          previewWidth: document.querySelector('[data-test-id="guided-demo-preview"]')?.getBoundingClientRect().width ?? 0,
        }));
        expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
        expect(dimensions.previewWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
      }

      await page.screenshot({
        path: testInfo.outputPath(`guided-demo-${viewport.name}-${scene.id}.png`),
      });
    }

    expect(apiRequests).toEqual([]);
  }
});

test('workspace data tools stay secondary behind a keyboard-accessible disclosure on desktop', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/app/');

  const disclosure = page.getByTestId('data-tools-disclosure');
  const summary = disclosure.locator('summary');
  await expect(disclosure).toHaveJSProperty('open', false);
  await expect(summary).toBeVisible();
  await expect(page.getByTestId('add-request')).toBeVisible();
  await expect(page.getByTestId('add-folder')).toBeVisible();
  await expect(page.getByTestId('run-collection')).toBeVisible();
  await expect(page.getByTestId('env-bar')).toBeVisible();
  await expect(page.getByTestId('create-first-request')).toBeVisible();
  await expect(page.getByTestId('import-file')).toHaveCount(1);
  await expect(page.getByTestId('backup-file')).toHaveCount(1);
  await page.screenshot({ path: testInfo.outputPath('workspace-data-tools-desktop-collapsed.png') });
  for (const id of ['backup-safe', 'backup-with-secrets', 'restore-backup', 'import-collection', 'export-collection', 'import-openapi']) {
    await expect(page.getByTestId(id)).toBeHidden();
  }

  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(disclosure).toHaveJSProperty('open', true);
  const dataControls = page.getByRole('group', { name: 'Backup and collection transfer' });
  await expect(dataControls).toBeVisible();
  for (const id of ['backup-safe', 'backup-with-secrets', 'restore-backup', 'import-collection', 'export-collection', 'import-openapi']) {
    await expect(page.getByTestId(id)).toBeVisible();
  }
  await page.screenshot({ path: testInfo.outputPath('workspace-data-tools-desktop-expanded.png') });

  await expect(page.locator('.api-studio-shell')).toHaveAttribute('data-api-theme', 'light');
  await page.getByTestId('workspace-settings').locator('summary').click();
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('.api-studio-shell')).toHaveAttribute('data-api-theme', 'dark');
  await expect(dataControls).toBeVisible();
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('.api-studio-shell')).toHaveAttribute('data-api-theme', 'light');

  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(disclosure).toHaveJSProperty('open', false);
});

test('OpenAPI import preview is local, selectable and cancellable on mobile', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const relayCalls: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/apiproxy')) {
      relayCalls.push(request.url());
    }
  });
  await page.goto('/app/');
  await page.getByTestId('data-tools-disclosure').locator('summary').click();

  const before = await page.evaluate(() => ({
    tree: localStorage.getItem('api-studio:tree'),
    environments: localStorage.getItem('api-debugger:env'),
  }));
  const yaml = `openapi: 3.0.3
servers:
  - url: https://api.example.test/v1
  - url: https://staging.example.test/v1
paths:
  /users/{id}:
    get:
      operationId: getUser
      parameters:
        - name: id
          in: path
        - name: verbose
          in: query
`;
  await page.getByTestId('openapi-file').setInputFiles({
    name: 'users.yaml',
    mimeType: 'application/yaml',
    buffer: Buffer.from(yaml),
  });

  const preview = page.getByTestId('openapi-preview');
  await expect(preview).toBeVisible();
  await expect(preview).toContainText('1 operation(s)');
  await expect(page.getByTestId('openapi-server').locator('option')).toHaveCount(3);
  await page.getByTestId('openapi-server').selectOption('https://staging.example.test/v1');
  await expect(page.getByTestId('openapi-operations')).toContainText('https://staging.example.test/v1/users/{{id}}?verbose={{verbose}}');

  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
    previewWidth: document.querySelector('[data-test-id="openapi-preview"]')?.getBoundingClientRect().width ?? 0,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  expect(dimensions.previewWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  await page.screenshot({ path: testInfo.outputPath('openapi-preview-mobile.png') });
  await page.getByTestId('confirm-openapi-import').scrollIntoViewIfNeeded();
  await expect(page.getByTestId('openapi-operations')).toBeVisible();
  await expect(page.getByTestId('confirm-openapi-import')).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('openapi-preview-mobile-actions.png') });

  await page.getByTestId('cancel-openapi-import').scrollIntoViewIfNeeded();
  await expect(page.getByTestId('cancel-openapi-import')).toBeVisible();
  await page.getByTestId('cancel-openapi-import').click();
  await expect(page.getByTestId('openapi-preview')).toHaveCount(0);

  await page.getByTestId('openapi-file').setInputFiles({
    name: 'invalid.yaml',
    mimeType: 'application/yaml',
    buffer: Buffer.from('openapi: [not valid'),
  });
  await expect(page.getByTestId('openapi-preview')).toHaveCount(0);
  await expect(page.locator('.api-banner')).toContainText('Not valid JSON or YAML');

  await page.getByTestId('openapi-file').setInputFiles({
    name: 'too-large.yaml',
    mimeType: 'application/yaml',
    buffer: Buffer.alloc(2 * 1024 * 1024 + 1, 'x'),
  });
  await expect(page.getByTestId('openapi-preview')).toHaveCount(0);
  await expect(page.locator('.api-banner')).toContainText('maximum 2 MB');

  const after = await page.evaluate(() => ({
    tree: localStorage.getItem('api-studio:tree'),
    environments: localStorage.getItem('api-debugger:env'),
  }));
  expect(after).toEqual(before);
  expect(relayCalls).toEqual([]);
});

test('OpenAPI import targets a folder and exposes skip, append and replace duplicate policies', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const relayCalls: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/apiproxy')) {
      relayCalls.push(request.url());
    }
  });
  await page.addInitScript(() => {
    localStorage.setItem('api-studio:tree', JSON.stringify({
      id: 'root',
      name: 'Collection',
      items: [{ id: 'api-folder', name: 'Imported API', items: [] }],
    }));
  });
  await page.goto('/app/');
  await page.getByTestId('data-tools-disclosure').locator('summary').click();

  const spec = JSON.stringify({
    openapi: '3.0.3',
    servers: [
      { url: 'https://api.example.test/v1' },
      { url: 'https://staging.example.test/v1' },
    ],
    paths: {
      '/users/{id}': {
        get: {
          operationId: 'getUser',
          parameters: [{ name: 'id', in: 'path' }],
          responses: { 200: { description: 'OK' } },
        },
      },
    },
  });
  const upload = async () => {
    await page.getByTestId('openapi-file').setInputFiles({
      name: 'users.json',
      mimeType: 'application/json',
      buffer: Buffer.from(spec),
    });
    await expect(page.getByTestId('openapi-preview')).toBeVisible();
    await page.getByTestId('openapi-destination').selectOption('api-folder');
  };

  await upload();
  await expect(page.getByTestId('openapi-operations')).toContainText('GET');
  await page.screenshot({ path: testInfo.outputPath('openapi-preview-desktop.png') });
  await page.getByTestId('confirm-openapi-import').click();

  const first = await page.evaluate(() => JSON.parse(localStorage.getItem('api-studio:tree') ?? 'null'));
  expect(first.items[0].items).toHaveLength(1);
  expect(first.items[0].items[0].request.url).toBe('https://api.example.test/v1/users/{{id}}');

  await upload();
  await expect(page.getByTestId('openapi-conflicts')).toBeVisible();
  await expect(page.getByTestId('openapi-duplicate-count')).toHaveText('1 matching operation(s) already exist in this collection or import file.');
  await page.getByTestId('openapi-conflicts').selectOption('skip');
  await page.getByTestId('confirm-openapi-import').click();
  let saved = await page.evaluate(() => JSON.parse(localStorage.getItem('api-studio:tree') ?? 'null'));
  expect(saved.items[0].items).toHaveLength(1);

  await upload();
  await page.getByTestId('openapi-conflicts').selectOption('append');
  await page.getByTestId('confirm-openapi-import').click();
  saved = await page.evaluate(() => JSON.parse(localStorage.getItem('api-studio:tree') ?? 'null'));
  expect(saved.items[0].items).toHaveLength(2);
  expect(saved.items[0].items[1].name).toBe('getUser (imported 2)');

  const beforeManagedReplace = await page.evaluate(() => localStorage.getItem('api-studio:tree'));
  await upload();
  await page.getByTestId('openapi-conflicts').selectOption('replace');
  await page.getByTestId('confirm-openapi-import').click();
  saved = await page.evaluate(() => JSON.parse(localStorage.getItem('api-studio:tree') ?? 'null'));
  expect(saved.items[0].items).toHaveLength(2);
  expect(saved.items[0].items.map((item: { name: string }) => item.name)).toEqual(['getUser', 'getUser (imported 2)']);
  expect(await page.evaluate(() => localStorage.getItem('api-studio:tree'))).toBe(beforeManagedReplace);
  await expect(page.getByTestId('banner')).toContainText('Use Refresh OpenAPI');
  await expect(page.getByTestId('banner')).toContainText('no changes were saved');
  await page.screenshot({ path: testInfo.outputPath('openapi-imported-folder-desktop.png') });
  expect(relayCalls).toEqual([]);
});

test('workspace data disclosure preserves first-request priority on a 390px screen', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/app/');

  const disclosure = page.getByTestId('data-tools-disclosure');
  const summary = disclosure.locator('summary');
  await expect(disclosure).toHaveJSProperty('open', false);
  await expect(summary).toBeVisible();
  await expect(page.getByTestId('create-first-request')).toBeVisible();
  await expect(page.getByTestId('env-bar')).toBeVisible();
  for (const id of ['add-request', 'add-folder', 'run-collection']) {
    const target = await page.getByTestId(id).boundingBox();
    expect(target?.height ?? 0).toBeGreaterThanOrEqual(44);
  }
  await page.screenshot({ path: testInfo.outputPath('workspace-data-tools-mobile-collapsed.png') });

  await summary.focus();
  await page.keyboard.press('Space');
  await expect(disclosure).toHaveJSProperty('open', true);
  await expect(page.getByTestId('backup-safe')).toBeVisible();
  await expect(page.getByTestId('import-collection')).toBeVisible();
  await expect(page.getByTestId('import-openapi')).toBeVisible();
  await expect(page.getByTestId('api-studio-root')).toBeVisible();
  await expect(page.getByTestId('create-first-request')).toBeVisible();
  for (const id of ['backup-safe', 'backup-with-secrets', 'restore-backup', 'import-collection', 'export-collection', 'import-openapi']) {
    const target = await page.getByTestId(id).boundingBox();
    expect(target?.height ?? 0).toBeGreaterThanOrEqual(44);
  }
  const geometry = await page.evaluate(() => {
    const sidebar = document.querySelector('.api-sidebar')?.getBoundingClientRect();
    const root = document.querySelector('[data-test-id="api-studio-root"]')?.getBoundingClientRect();
    return {
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
      sidebarHeight: sidebar?.height ?? 0,
      collectionRootBottom: root?.bottom ?? Number.POSITIVE_INFINITY,
      sidebarBottom: sidebar?.bottom ?? 0,
    };
  });
  expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
  expect(geometry.sidebarHeight).toBeLessThanOrEqual(400);
  expect(geometry.collectionRootBottom).toBeLessThanOrEqual(geometry.sidebarBottom);
  await page.screenshot({ path: testInfo.outputPath('workspace-data-tools-mobile-expanded.png') });

  await summary.focus();
  await page.keyboard.press('Space');
  await expect(disclosure).toHaveJSProperty('open', false);
  await expect(page.getByTestId('create-first-request')).toBeVisible();
});

test('environment selector keeps common names readable and exposes the full active name on desktop', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => {
    localStorage.setItem('api-debugger:env', JSON.stringify({
      active: 'Default',
      envs: {
        'Default': {},
        'Staging-West-2-Production': {},
      },
      collection: {},
      global: {},
      secrets: [],
    }));
  });
  await page.goto('/app/');

  const envBar = page.getByTestId('env-bar');
  const label = envBar.locator('.api-envbar-label');
  const selector = page.getByTestId('env-select');
  const selectorWrap = page.getByTestId('env-select-wrap');

  await expect(label).toHaveText('Env');
  await expect(label).toHaveAttribute('title', 'Environment');
  await expect(selector).toHaveAttribute('aria-label', 'Environment: Default');
  await expect(selectorWrap).toHaveAttribute('title', 'Default');
  await expect(selector).toContainText('Default');
  await expect(page.getByTestId('manage-environments')).toBeVisible();
  await expect(page.getByTestId('env-count')).toHaveText('0 var(s)');

  const desktopWidth = await selector.boundingBox();
  expect(desktopWidth?.width ?? 0).toBeGreaterThanOrEqual(96);

  const trigger = selector.locator('[tabindex="0"]');
  await expect(trigger).toHaveCount(1);
  await trigger.focus();
  await expect(trigger).toBeFocused();
  await page.keyboard.press('ArrowDown');
  const longEnvironment = page.locator('.n-base-select-option').filter({ hasText: 'Staging-West-2-Production' });
  await expect(longEnvironment).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();

  await selector.click();
  await longEnvironment.click();
  await expect(selector).toHaveAttribute('aria-label', 'Environment: Staging-West-2-Production');
  await expect(selectorWrap).toHaveAttribute('title', 'Staging-West-2-Production');
  await expect(page.getByTestId('manage-environments')).toBeVisible();
  await expect(page.getByTestId('env-count')).toHaveText('0 var(s)');
  await page.screenshot({ path: testInfo.outputPath('environment-selector-desktop-long-name.png') });

  await expect(page.locator('.api-studio-shell')).toHaveAttribute('data-api-theme', 'light');
  await page.getByTestId('workspace-settings').locator('summary').click();
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('.api-studio-shell')).toHaveAttribute('data-api-theme', 'dark');
  await expect(selector).toHaveAttribute('aria-label', 'Environment: Staging-West-2-Production');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('.api-studio-shell')).toHaveAttribute('data-api-theme', 'light');
});

test('environment selector stays within the mobile workspace width with a long name', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    localStorage.setItem('api-debugger:env', JSON.stringify({
      active: 'Staging-West-2-Production',
      envs: {
        'Default': {},
        'Staging-West-2-Production': {},
      },
      collection: {},
      global: {},
      secrets: [],
    }));
  });
  await page.goto('/app/');

  const selector = page.getByTestId('env-select');
  const selectorWrap = page.getByTestId('env-select-wrap');
  await expect(selector).toHaveAttribute('aria-label', 'Environment: Staging-West-2-Production');
  await expect(selectorWrap).toHaveAttribute('title', 'Staging-West-2-Production');
  await expect(page.getByTestId('manage-environments')).toBeVisible();
  await expect(page.getByTestId('env-count')).toHaveText('0 var(s)');

  const geometry = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
    environmentBarWidth: document.querySelector('[data-test-id="env-bar"]')?.getBoundingClientRect().width ?? 0,
    selectorWidth: document.querySelector('[data-test-id="env-select"]')?.getBoundingClientRect().width ?? 0,
  }));
  expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
  expect(geometry.environmentBarWidth).toBeLessThanOrEqual(390);
  expect(geometry.selectorWidth).toBeGreaterThanOrEqual(96);
  await page.screenshot({ path: testInfo.outputPath('environment-selector-mobile-long-name.png') });
});

test('completes the first-request journey from a clean /app origin on desktop and mobile', async ({ browser }, testInfo) => {
  test.setTimeout(120_000);
  const baseURL = String(testInfo.project.use.baseURL ?? 'http://127.0.0.1:5050');

  for (const viewport of [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'mobile', width: 390, height: 844 },
  ]) {
    // Each journey starts at its target viewport. Resizing a live app shell from
    // desktop to mobile can preserve transient desktop intrinsic widths.
    const context = await browser.newContext({
      baseURL,
      viewport: { width: viewport.width, height: viewport.height },
    });
    const page = await context.newPage();
    const relayPayloads: RelayPayload[] = [];
    let relayAttempts = 0;
    const relayRequests: string[] = [];
    const analyticsRequests: string[] = [];

    // The standalone product HTML deliberately does not load the Main site's consent
    // banner or analytics bootstrap. Verify that privacy boundary instead of waiting
    // for a Reject button that this independent noindex workspace does not render.
    page.on('request', (request) => {
      const requestUrl = new URL(request.url());
      if (requestUrl.pathname === '/api/apiproxy') {
        relayRequests.push(request.url());
      }
      if (/google-analytics|googletagmanager|plausible\.io/i.test(requestUrl.hostname)) {
        analyticsRequests.push(request.url());
      }
    });
    // Synthetic responses stay inside the Playwright mock. No live upstream API is called.
    await page.route('**/api/apiproxy', async (route) => {
      const payload = route.request().postDataJSON() as RelayPayload;
      relayPayloads.push(payload);
      relayAttempts += 1;
      const recovered = relayAttempts > 1;
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          url: payload.url,
          status: recovered ? 200 : 503,
          statusText: recovered ? 'OK' : 'Service Unavailable',
          headers: { 'content-type': 'application/json', 'x-request-id': 'e2e-first-request' },
          body: recovered ? '{"id":42,"created":true}' : '{"error":"Temporary upstream outage"}',
          elapsedMs: recovered ? 14 : 11,
        }),
      });
    });

    await page.goto('/app/');

    // Start with a genuinely fresh product origin. The standalone workspace is noindex
    // and intentionally does not load the Main site's analytics-consent.js; assert that
    // no analytics bootstrap/request or consent state is introduced here.
    const freshStorage = await page.evaluate(() => ({
      tree: localStorage.getItem('api-studio:tree'),
      environment: localStorage.getItem('api-debugger:env'),
      consent: localStorage.getItem('digdevbox.analytics-consent.v1'),
      consentUi: Boolean(document.querySelector('#digdevbox-analytics-consent')),
    }));
    expect(freshStorage).toEqual({ tree: null, environment: null, consent: null, consentUi: false });
    expect(analyticsRequests).toEqual([]);
    await expect(page.getByText('No requests yet')).toBeVisible();

    await page.getByTestId('create-first-request').click();
    await expect(page.getByTestId('tree-row')).toHaveCount(1);
    await expect(page.getByTestId('editor-url')).toBeVisible();
    expect(relayRequests).toEqual([]);
    expect(relayAttempts).toBe(0);

    // Create an environment and variable through the product UI, not localStorage fixtures.
    await page.getByTestId('manage-environments').click();
    await expect(page.getByTestId('environment-management')).toBeVisible();
    await page.getByTestId('new-environment-name').fill('QA');
    await page.getByTestId('create-environment').click();
    await expect(page.getByTestId('env-select')).toContainText('QA');
    await page.getByTestId('scope-environment').click();
    await page.getByTestId('new-var-name').fill('apiVersion');
    await page.getByTestId('new-var-value').fill('v2');
    await page.getByTestId('add-variable').click();
    await expect(page.locator('[data-test-id="var-row"][data-var-name="apiVersion"]')).toBeVisible();
    await page.getByTestId('close-env-manager').click();

    // Configure the request through the editor controls. The environment token is
    // intentionally non-sensitive synthetic data; the relay receives the resolved value.
    await page.getByTestId('editor-name').fill('Create user');
    await page.getByTestId('editor-name').press('Tab');

    const methodSelect = page.getByTestId('editor-method');
    await methodSelect.click();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(methodSelect).toContainText('POST');

    await page.getByTestId('editor-url').fill('https://api.test/users');
    await page.getByTestId('editor-url').press('Tab');
    await page.getByTestId('add-query-param').click();
    await page.getByTestId('query-name').fill('active');
    await page.getByTestId('query-value').fill('true');
    await page.getByTestId('apply-query-params').click();
    await expect(page.getByTestId('editor-url')).toHaveValue('https://api.test/users?active=true');

    await page.getByTestId('add-header').click();
    await page.getByTestId('header-name').fill('x-api-version');
    await page.getByTestId('header-value').fill('{{apiVersion}}');
    await page.getByTestId('header-value').press('Tab');
    await page.getByTestId('editor-body').fill('{"name":"Ada"}');
    await page.getByTestId('editor-body').press('Tab');

    // Add two response checks using the visible assertion editor.
    await page.getByTestId('add-assertion').click();
    await page.getByTestId('assertion-expected').first().fill('200');
    await page.getByTestId('assertion-expected').first().press('Tab');
    await page.getByTestId('add-assertion').click();
    await page.getByTestId('assertion-type').nth(1).click();
    await page.locator('.n-base-select-option').filter({ hasText: /^JSON field$/ }).click();
    await page.getByTestId('assertion-target').fill('$.id');
    // JSON assertions default to "exists", which intentionally has no expected-value field.
    // Select "equals" first so the expected value editor is visible.
    await page.getByTestId('assertion-operator').nth(1).click();
    await page.locator('.n-base-select-option').filter({ hasText: /^equals$/ }).click();
    // A teleported Naive UI menu can remain in its leave transition for one frame.
    // Ensure no stale popup can cover the later Retry hit target.
    await expect(page.locator('.n-base-select-menu:visible')).toHaveCount(0);
    await page.getByTestId('assertion-expected').nth(1).fill('42');
    await page.getByTestId('assertion-expected').nth(1).press('Tab');
    await expect(page.getByTestId('assertion-row')).toHaveCount(2);

    // Nothing is sent until the user explicitly activates Send.
    expect(relayRequests).toEqual([]);
    expect(relayAttempts).toBe(0);
    const send = page.getByTestId('send-request');
    await expect(send).toBeVisible();
    await send.click();

    await expect(page.getByTestId('single-response')).toContainText('503 Service Unavailable');
    await expect(page.getByTestId('single-send-error')).toHaveCount(0);
    await expect(page.getByTestId('single-error-origin')).toHaveCount(0);
    const initialBodySearch = page.getByRole('searchbox', { name: 'Find in body' });
    await initialBodySearch.fill('TEMPORARY');
    await expect(page.getByTestId('response-body-search-count')).toContainText('1 / 3 lines');
    await expect(page.getByTestId('single-response-body')).toContainText('"error": "Temporary upstream outage"');
    expect(relayAttempts).toBe(1);
    const retry = page.getByTestId('retry-send');
    await expect(retry).toBeVisible();
    expect(relayAttempts).toBe(1);
    expect(relayPayloads[0].method).toBe('POST');
    expect(relayPayloads[0].url).toBe('https://api.test/users?active=true');
    expect(relayPayloads[0].headers).toContainEqual({ name: 'x-api-version', value: 'v2' });
    expect(relayPayloads[0].body).toBe('{"name":"Ada"}');

    // A recoverable response never replays by itself. Check the actual mobile target,
    // then require deliberate keyboard activation to send the second attempt.
    expect(relayAttempts).toBe(1);
    await retry.scrollIntoViewIfNeeded();
    await expect(retry).toBeInViewport();
    const retryBox = await retry.boundingBox();
    expect(retryBox).not.toBeNull();
    if (viewport.name === 'mobile') {
      await expect(retry).toHaveCSS('min-height', '44px');
      expect(retryBox!.height).toBeGreaterThanOrEqual(44);
      await page.screenshot({ path: testInfo.outputPath('first-request-mobile-503-before-retry.png') });
      const retryHitTest = await retry.evaluate((element) => {
        // Read a viewport-relative DOM rect after scroll. Return the hit element
        // details so a failure identifies an actual overlapping surface.
        const rect = element.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const hitTarget = document.elementFromPoint(x, y);
        return {
          receivesPointer: hitTarget === element || Boolean(hitTarget && element.contains(hitTarget)),
          hitTag: hitTarget?.tagName ?? null,
          hitClass: typeof hitTarget?.className === 'string' ? hitTarget.className : '',
          hitTestId: hitTarget?.getAttribute('data-test-id') ?? null,
          hitText: hitTarget?.textContent?.trim().slice(0, 100) ?? '',
          rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
          viewport: { width: window.innerWidth, height: window.innerHeight },
          scroll: { x: window.scrollX, y: window.scrollY },
          openMenus: Array.from(document.querySelectorAll('.n-base-select-menu'))
            .filter((menu) => {
              const style = getComputedStyle(menu);
              return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0;
            })
            .map(menu => ({
              className: menu.className,
              rect: (() => {
                const box = menu.getBoundingClientRect();
                return { left: box.left, top: box.top, width: box.width, height: box.height };
              })(),
            })),
        };
      });
      await testInfo.attach('retry-pointer-hit-test.json', {
        body: JSON.stringify(retryHitTest, null, 2),
        contentType: 'application/json',
      });
      expect(retryHitTest.receivesPointer, JSON.stringify(retryHitTest)).toBe(true);
    }
    const retryViewportGeometry = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(retryViewportGeometry.documentWidth).toBeLessThanOrEqual(retryViewportGeometry.viewportWidth);
    await retry.focus();
    await expect(retry).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('single-response')).toContainText('200 OK');
    await expect(page.getByTestId('single-response')).toContainText('14 ms');
    await expect(page.getByTestId('single-response-body')).toContainText('"id": 42');
    const responseSearch = page.getByRole('searchbox', { name: 'Find in body' });
    await expect(responseSearch).toHaveValue('');
    await expect(page.getByTestId('single-response-meta')).toContainText('33 B displayed UTF-8');

    // Search filters only the formatted, already-redacted display; it never replays the request.
    await responseSearch.fill('ID');
    const responseSearchCount = page.getByTestId('response-body-search-count');
    await expect(responseSearchCount).toContainText('1 / 4 lines');
    await expect(responseSearchCount).toContainText('1 matches');
    await expect(page.getByTestId('single-response-body')).toHaveText('  "id": 42,');
    expect(relayAttempts).toBe(2);

    await responseSearch.fill('missing-field');
    await expect(responseSearchCount).toContainText('0 / 4 lines');
    await expect(page.getByTestId('single-response-no-match')).toBeVisible();
    await responseSearch.clear();
    await expect(page.getByTestId('single-response-no-match')).toHaveCount(0);
    await expect(page.getByTestId('single-response-body')).toContainText('"id": 42');
    await expect(page.getByTestId('single-response-body')).toContainText('"created": true');
    expect(relayAttempts).toBe(2);

    // Assertion results now live in their dedicated response section.
    const testsSection = page.getByTestId('response-section-tests');
    await testsSection.click();
    await expect(testsSection).toHaveAttribute('aria-selected', 'true');
    const assertionReport = page.getByTestId('single-assertion-report');
    await expect(assertionReport).toContainText('2/2 assertions passed');
    await expect(assertionReport.locator('[data-passed="true"]')).toHaveCount(2);
    expect(relayAttempts).toBe(2);

    // Persisted request and environment state is checked at the target viewport.
    const persisted = await page.evaluate(() => ({
      tree: JSON.parse(localStorage.getItem('api-studio:tree') || 'null'),
      environment: JSON.parse(localStorage.getItem('api-debugger:env') || 'null'),
      selectedEnvironment: localStorage.getItem('api-studio:selected-environment'),
    }));
    const savedRequest = persisted.tree?.items?.find((item: { name?: string }) => item.name === 'Create user');
    expect(savedRequest?.request).toMatchObject({
      method: 'POST',
      url: 'https://api.test/users?active=true',
      body: '{"name":"Ada"}',
      headers: [{ name: 'x-api-version', value: '{{apiVersion}}' }],
    });
    expect(savedRequest?.assertions).toHaveLength(2);
    // API Studio keeps its own selection without mutating the legacy API Debugger default.
    expect(persisted.environment?.active).toBe('Default');
    expect(persisted.environment?.envs?.QA?.apiVersion).toBe('v2');
    expect(persisted.selectedEnvironment).toBe('QA');
    await page.screenshot({ path: testInfo.outputPath(`first-request-${viewport.name}-after-retry.png`) });

    // Reload without a seed script: the request and active environment must survive.
    await page.reload();
    await expect(page.getByTestId('tree-row')).toHaveCount(1);
    await page.getByTestId('tree-method').click();
    await expect(page.getByTestId('editor-name')).toHaveValue('Create user');
    await expect(page.getByTestId('editor-method')).toContainText('POST');
    await expect(page.getByTestId('editor-url')).toHaveValue('https://api.test/users?active=true');
    await expect(page.getByTestId('header-value')).toHaveValue('{{apiVersion}}');
    await expect(page.getByTestId('editor-body')).toHaveValue('{"name":"Ada"}');
    await expect(page.getByTestId('assertion-row')).toHaveCount(2);
    await expect(page.getByTestId('env-select')).toContainText('QA');
    await expect(page.getByTestId('env-count')).toHaveText('1 var(s)');

    // Reuse the same saved request and selected environment through Collection Runner.
    await page.getByTestId('run-collection').click();
    await expect(page.getByTestId('run-result')).toContainText('1/1 requests');
    expect(relayAttempts).toBe(3);
    expect(relayPayloads[2].url).toBe('https://api.test/users?active=true');
    expect(relayPayloads[2].headers).toContainEqual({ name: 'x-api-version', value: 'v2' });

    // The full journey stays at its target viewport from first visit through reuse.
    const finalGeometry = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(finalGeometry.documentWidth).toBeLessThanOrEqual(finalGeometry.viewportWidth);
    await expect(page.getByTestId('editor-url')).toHaveValue('https://api.test/users?active=true');
    await send.focus();
    await expect(send).toBeFocused();
    await expect(send).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('single-response')).toContainText('200 OK');
    expect(relayAttempts).toBe(4);

    // A selected-request change must discard the previous response's transient search.
    const finalResponseSearch = page.getByRole('searchbox', { name: 'Find in body' });
    await finalResponseSearch.fill('created');
    await page.getByTestId('add-request').click();
    await page.locator('.api-rename').fill('Read health');
    await page.locator('.api-rename').press('Enter');
    await expect(page.locator('[data-test-id="tree-row"][data-node-name="Read health"]')).toBeVisible();
    // Selecting a different request clears its previous response and the search state.
    await expect(page.getByTestId('single-response')).toHaveCount(0);
    await page.locator('[data-test-id="tree-row"][data-node-name="Create user"]').getByTestId('tree-name').click();
    await expect(page.getByTestId('editor-name')).toHaveValue('Create user');
    expect(relayAttempts).toBe(4);
    await send.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('single-response')).toContainText('200 OK');
    await expect(finalResponseSearch).toHaveValue('');
    expect(relayAttempts).toBe(5);

    await page.screenshot({ path: testInfo.outputPath(`first-request-${viewport.name}-keyboard-send.png`), fullPage: true });
    await context.close();
  }
});

test('collection-run results reopen their saved requests without sending again', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 1440, height: 900 });

  const relayPayloads: RelayPayload[] = [];
  await page.route('**/api/apiproxy', async (route) => {
    const payload = route.request().postDataJSON() as RelayPayload;
    relayPayloads.push(payload);
    const failed = payload.url.endsWith('/fail');
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        url: payload.url,
        status: failed ? 503 : 200,
        statusText: failed ? 'Service Unavailable' : 'OK',
        headers: { 'content-type': 'application/json' },
        body: '{"ok":true}',
        elapsedMs: failed ? 18 : 12,
      }),
    });
  });

  await page.goto('/app/');
  await page.getByTestId('add-folder').click();
  const outerFolder = page.locator('[data-test-id="tree-row"][data-node-type="folder"][data-node-name="Users"]');
  await page.locator('.api-rename').fill('Users');
  await page.locator('.api-rename').press('Enter');
  await expect(outerFolder).toBeVisible();

  // Create a nested folder through the same context menu available to users.
  await outerFolder.hover();
  await outerFolder.getByRole('button', { name: 'More actions' }).click();
  await page.getByText('Add folder', { exact: true }).click();
  await page.locator('.api-rename').fill('Read flows');
  await page.locator('.api-rename').press('Enter');
  const innerFolder = page.locator('[data-test-id="tree-row"][data-node-type="folder"][data-node-name="Read flows"]');
  await expect(innerFolder).toBeVisible();

  // PASS result.
  await innerFolder.hover();
  await innerFolder.getByTestId('add-request-into').click();
  await page.locator('.api-rename').fill('List users');
  await page.locator('.api-rename').press('Enter');
  await expect(page.getByTestId('editor-name')).toHaveValue('List users');
  await page.getByTestId('editor-url').fill('https://api.test/users');
  await page.getByTestId('editor-url').press('Tab');
  await expect(page.getByTestId('editor-name')).toHaveValue('List users');
  await page.getByTestId('add-assertion').click();
  await page.getByTestId('assertion-expected').last().fill('200');
  await page.getByTestId('assertion-expected').last().press('Tab');

  // FAIL result: a valid upstream response with an assertion mismatch must not stop the run.
  await innerFolder.hover();
  await innerFolder.getByTestId('add-request-into').click();
  await page.locator('.api-rename').fill('Create user');
  await page.locator('.api-rename').press('Enter');
  await expect(page.getByTestId('editor-name')).toHaveValue('Create user');
  await page.getByTestId('editor-url').fill('https://api.test/fail');
  await page.getByTestId('editor-url').press('Tab');
  await expect(page.getByTestId('editor-name')).toHaveValue('Create user');
  await page.getByTestId('add-assertion').click();
  await page.getByTestId('assertion-expected').last().fill('200');
  await page.getByTestId('assertion-expected').last().press('Tab');

  // NOT SENT result: an unresolved variable is diagnosed locally; no Relay call is made.
  await innerFolder.hover();
  await innerFolder.getByTestId('add-request-into').click();
  await page.locator('.api-rename').fill('Needs variable');
  await page.locator('.api-rename').press('Enter');
  await expect(page.getByTestId('editor-name')).toHaveValue('Needs variable');
  await page.getByTestId('editor-url').fill('https://api.test/{{missingEndpoint}}');
  await page.getByTestId('editor-url').press('Tab');
  await expect(page.getByTestId('editor-name')).toHaveValue('Needs variable');
  await expect(page.locator('[data-test-id="tree-row"][data-node-name="List users"]')).toBeVisible();
  await expect(page.locator('[data-test-id="tree-row"][data-node-name="Create user"]')).toBeVisible();
  await expect(page.locator('[data-test-id="tree-row"][data-node-name="Needs variable"]')).toBeVisible();

  // Hide both ancestors before running so navigation must reveal the complete path.
  await innerFolder.getByRole('button', { name: 'Collapse' }).click();
  await outerFolder.getByRole('button', { name: 'Collapse' }).click();
  await expect(innerFolder).toHaveCount(0);

  await page.getByTestId('run-collection').click();
  const resultList = page.getByTestId('run-result-list');
  const resultRows = page.getByTestId('run-request-result');
  await expect(resultRows).toHaveCount(3);
  await expect(resultRows.nth(0)).toHaveAttribute('data-outcome', 'passed');
  await expect(resultRows.nth(1)).toHaveAttribute('data-outcome', 'failed');
  await expect(resultRows.nth(2)).toHaveAttribute('data-outcome', 'not-sent');
  await expect(page.getByTestId('banner')).toHaveText('Run finished with issues — 1 failed, 1 not sent.');
  await expect(page.getByTestId('run-result-status')).toHaveText('Completed with issues');
  expect(relayPayloads).toHaveLength(2);
  const allFilter = page.getByTestId('run-filter-all');
  const failedFilter = page.getByTestId('run-filter-failed');
  const notSentFilter = page.getByTestId('run-filter-not-sent');
  await expect(allFilter).toHaveAttribute('aria-pressed', 'true');
  await expect(allFilter).toContainText('3');
  await failedFilter.click();
  await expect(resultRows).toHaveCount(1);
  await expect(resultRows.first()).toHaveAttribute('data-outcome', 'failed');
  await expect(page.getByTestId('run-result-filter-count')).toContainText('Showing 1 of 3');
  await notSentFilter.click();
  await expect(resultRows).toHaveCount(1);
  await expect(resultRows.first()).toHaveAttribute('data-outcome', 'not-sent');
  await allFilter.click();
  await expect(resultRows).toHaveCount(3);
  expect(relayPayloads.map(payload => payload.url)).toEqual([
    'https://api.test/users',
    'https://api.test/fail',
  ]);

  // FAIL → exact nested request. Expanding ancestors and selecting it must not
  // dismiss the result summary or replay the request.
  const failedResult = resultRows.nth(1);
  await failedResult.locator('summary').click();
  await expect(failedResult.getByTestId('run-error-origin')).toContainText('Response assertion');
  const openFailedRequest = failedResult.getByTestId('run-request-open');
  await openFailedRequest.focus();
  await expect(openFailedRequest).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(outerFolder).toBeVisible();
  await expect(innerFolder).toBeVisible();
  await expect(outerFolder).toHaveAttribute('aria-expanded', 'true');
  await expect(innerFolder).toHaveAttribute('aria-expanded', 'true');
  const failedRequestRow = page.locator('[data-test-id="tree-row"][data-node-name="Create user"]');
  await expect(failedRequestRow).toHaveAttribute('aria-selected', 'true');
  await expect(failedRequestRow).toBeFocused();
  await expect(page.getByTestId('editor-name')).toHaveValue('Create user');
  await expect(page.getByTestId('editor-url')).toHaveValue('https://api.test/fail');
  await expect(resultList.locator('[data-test-id="run-request-result"]')).toHaveCount(3);
  expect(relayPayloads).toHaveLength(2);

  // NOT SENT → exact request is navigable too, even though it never reached Relay.
  const notSentResult = resultRows.nth(2);
  await notSentResult.locator('summary').click();
  await expect(notSentResult.getByTestId('run-error-origin')).toContainText('Local validation');
  await notSentResult.getByTestId('run-request-open').click();
  const missingRequestRow = page.locator('[data-test-id="tree-row"][data-node-name="Needs variable"]');
  await expect(missingRequestRow).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('editor-name')).toHaveValue('Needs variable');
  await expect(page.getByTestId('editor-url')).toHaveValue('https://api.test/{{missingEndpoint}}');
  expect(relayPayloads).toHaveLength(2);

  // If the original request is deleted after a run, its historical result is
  // retained and the action becomes an explicit unavailable state.
  const passedResult = resultRows.nth(0);
  await passedResult.locator('summary').click();
  await passedResult.getByTestId('run-request-open').click();
  const passedRequestRow = page.locator('[data-test-id="tree-row"][data-node-name="List users"]');
  await expect(passedRequestRow).toHaveAttribute('aria-selected', 'true');
  await passedRequestRow.hover();
  await passedRequestRow.getByRole('button', { name: 'More actions' }).click();
  await page.getByText('Delete', { exact: true }).last().click();
  await page.getByRole('button', { name: 'Delete', exact: true }).last().click();
  await expect(passedRequestRow).toHaveCount(0);
  await expect(passedResult.getByTestId('run-request-unavailable')).toContainText('no longer in the collection');
  await expect(passedResult.getByTestId('run-request-open')).toHaveCount(0);
  await expect(resultRows).toHaveCount(3);

  // Narrow layout keeps the action touch-sized and the result panel inside the viewport.
  await page.setViewportSize({ width: 390, height: 844 });
  const missingOpen = notSentResult.getByTestId('run-request-open');
  await missingOpen.scrollIntoViewIfNeeded();
  const openBounds = await missingOpen.boundingBox();
  expect(openBounds?.height).toBeGreaterThanOrEqual(44);
  const geometry = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
  await page.screenshot({ path: testInfo.outputPath('collection-run-request-navigation-mobile.png'), fullPage: true });
  expect(relayPayloads).toHaveLength(2);
});

test('collections guide explains how to reopen a request from a run result', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/docs/collections/');
  await expect(page.getByRole('heading', { level: 1, name: 'Organize requests and environments' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Review and fix a run result' })).toBeVisible();
  await expect(page.getByText(/PASS, FAIL or NOT SENT/)).toBeVisible();
  await expect(page.getByText(/without sending it again/)).toBeVisible();
  const geometry = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
});

test('collection tree supports managed keyboard navigation and exposes its hierarchy', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const relayCalls: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/apiproxy')) {
      relayCalls.push(request.url());
    }
  });

  await page.goto('/app/');
  await page.getByTestId('add-folder').click();
  const folder = page.locator('[data-test-id="tree-row"][data-node-type="folder"]');
  await expect(folder).toHaveCount(1);
  await page.locator('.api-rename').fill('Users');
  await page.locator('.api-rename').press('Enter');

  // Row actions are intentionally hover-revealed; exercise that desktop affordance.
  await folder.hover();
  await folder.getByTestId('add-request-into').click();
  await page.locator('.api-rename').fill('Get users');
  await page.locator('.api-rename').press('Enter');
  const nestedRequest = page.locator('[data-test-id="tree-row"][data-node-name="Get users"]');
  await expect(nestedRequest).toBeVisible();

  await page.getByTestId('add-request').click();
  await page.locator('.api-rename').fill('Create post');
  await page.locator('.api-rename').press('Enter');
  const rootRequest = page.locator('[data-test-id="tree-row"][data-node-name="Create post"]');

  const root = page.getByTestId('api-studio-root');
  const treeItems = page.getByRole('treeitem');
  await expect(page.getByTestId('api-studio-tree')).toHaveAttribute('role', 'tree');
  await expect(treeItems).toHaveCount(4);
  await expect(root).toHaveAttribute('aria-level', '1');
  await expect(root).toHaveAttribute('aria-expanded', 'true');
  await expect(folder).toHaveAttribute('aria-level', '2');
  await expect(folder).toHaveAttribute('aria-posinset', '1');
  await expect(folder).toHaveAttribute('aria-setsize', '2');
  await expect(folder).toHaveAttribute('aria-expanded', 'true');
  await expect(nestedRequest).toHaveAttribute('aria-level', '3');
  await expect(nestedRequest).toHaveAttribute('aria-posinset', '1');
  await expect(rootRequest).toHaveAttribute('aria-level', '2');
  await expect(rootRequest).toHaveAttribute('aria-posinset', '2');
  await expect(rootRequest).toHaveAttribute('aria-setsize', '2');
  expect(await nestedRequest.getAttribute('aria-expanded')).toBeNull();

  const rovingTabStops = await treeItems.evaluateAll(items =>
    items.filter(item => item.getAttribute('tabindex') === '0').length,
  );
  expect(rovingTabStops).toBe(1);
  await root.focus();
  await expect(root).toBeFocused();

  await page.keyboard.press('ArrowDown');
  await expect(folder).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(nestedRequest).toBeFocused();
  await page.keyboard.press('Space');
  await expect(nestedRequest).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('editor-name')).toHaveValue('Get users');

  await page.keyboard.press('ArrowLeft');
  await expect(folder).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(folder).toHaveAttribute('aria-expanded', 'false');
  await expect(nestedRequest).toHaveCount(0);

  await page.keyboard.press('ArrowRight');
  await expect(folder).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-test-id="tree-row"][data-node-name="Get users"]')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(rootRequest).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(nestedRequest).toBeFocused();
  await page.keyboard.press('Home');
  await expect(root).toBeFocused();
  await page.keyboard.press('End');
  await expect(rootRequest).toBeFocused();

  // Type-ahead searches the visible tree, wrapping from the current item.
  await page.keyboard.press('g');
  await expect(nestedRequest).toBeFocused();

  // Pointer selection remains available and returns focus to the treeitem.
  await rootRequest.getByTestId('tree-name').click();
  await expect(rootRequest).toBeFocused();
  await expect(rootRequest).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('editor-name')).toHaveValue('Create post');

  await page.setViewportSize({ width: 390, height: 844 });
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  await page.screenshot({ path: testInfo.outputPath('collection-tree-keyboard-mobile.png') });
  await page.keyboard.press('Home');
  await expect(root).toBeFocused();
  expect(relayCalls).toEqual([]);
});

test('environment management stays touch-accessible and responsive at narrow widths', async ({ page }, testInfo) => {
  await page.goto('/app/');
  const manage = page.getByTestId('manage-environments');
  await expect(manage).toBeVisible();
  await expect(manage).toHaveAttribute('aria-controls', 'api-env-manager');
  await expect(manage).toHaveAttribute('aria-label', 'Manage environments and variables');
  const envBar = page.getByTestId('env-bar');

  const assertEnvironmentBarDoesNotOverlap = async () => {
    const geometry = await envBar.evaluate((bar) => {
      const selectors = [
        '.api-envbar-label',
        '.api-env-select-wrap',
        '.api-env-manage-toggle',
        '.api-envbar-count',
      ];
      const items = selectors.map((selector) => {
        const element = bar.querySelector(selector);
        if (!element) {
          throw new Error(`Missing environment bar element: ${selector}`);
        }
        const rect = element.getBoundingClientRect();
        return {
          selector,
          left: rect.left,
          right: rect.right,
          top: rect.top,
          bottom: rect.bottom,
          width: rect.width,
          height: rect.height,
        };
      });
      const overlaps = [];
      for (let left = 0; left < items.length; left += 1) {
        for (let right = left + 1; right < items.length; right += 1) {
          const a = items[left];
          const b = items[right];
          if (a.width > 0 && b.width > 0 && a.height > 0 && b.height > 0
            && a.left < b.right && a.right > b.left
            && a.top < b.bottom && a.bottom > b.top) {
            overlaps.push(`${a.selector} ↔ ${b.selector}`);
          }
        }
      }
      const barRect = bar.getBoundingClientRect();
      const outside = items
        .filter(item => item.width > 0 && item.height > 0)
        .filter(item => item.left < barRect.left - 1 || item.right > barRect.right + 1)
        .map(item => item.selector);
      return { overlaps, outside };
    });
    expect(geometry.overlaps, 'Environment selector, action and count must not overlap').toEqual([]);
    expect(geometry.outside, 'Environment bar controls must stay within the sidebar').toEqual([]);
  };

  for (const viewport of [
    { name: '320', width: 320 },
    { name: '360', width: 360 },
    { name: '390', width: 390 },
    { name: '1440', width: 1440 },
  ] as const) {
    await page.setViewportSize({ width: viewport.width, height: 844 });
    const buttonBounds = await manage.boundingBox();
    expect(buttonBounds?.height).toBeGreaterThanOrEqual(44);
    await assertEnvironmentBarDoesNotOverlap();
    const before = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(before.documentWidth).toBeLessThanOrEqual(before.viewportWidth);

    await manage.focus();
    await expect(manage).toBeFocused();
    await page.keyboard.press('Space');
    const panel = page.getByTestId('env-manager');
    await expect(panel).toBeVisible();
    await expect(panel).toContainText('Environments & variables');
    await expect(manage).toHaveAttribute('aria-expanded', 'true');
    await assertEnvironmentBarDoesNotOverlap();
    const helperTexts = panel.locator('.api-env-manager-section-title .api-field-hint');
    await expect(helperTexts).toHaveCount(2);
    for (let index = 0; index < 2; index += 1) {
      const helper = helperTexts.nth(index);
      await expect(helper).toBeVisible();
      const helperGeometry = await helper.evaluate((element) => {
        const rect = element.getBoundingClientRect();
        return {
          right: rect.right,
          parentRight: element.parentElement?.getBoundingClientRect().right ?? rect.right,
          scrollWidth: element.scrollWidth,
          clientWidth: element.clientWidth,
          whiteSpace: getComputedStyle(element).whiteSpace,
        };
      });
      expect(helperGeometry.whiteSpace).toBe('normal');
      expect(helperGeometry.scrollWidth).toBeLessThanOrEqual(helperGeometry.clientWidth + 1);
      expect(helperGeometry.right).toBeLessThanOrEqual(helperGeometry.parentRight + 1);
    }
    const panelBounds = await panel.boundingBox();
    expect(panelBounds?.width).toBeGreaterThan(0);
    const after = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(after.documentWidth).toBeLessThanOrEqual(after.viewportWidth);
    await page.screenshot({
      path: testInfo.outputPath(`environment-manager-${viewport.name}.png`),
      fullPage: true,
    });

    await manage.click();
    await expect(panel).toBeHidden();
    await expect(manage).toHaveAttribute('aria-expanded', 'false');
  }
});

test('response copy actions copy the complete body and headers without sending another request', async ({ page }, testInfo) => {
  let relayAttempts = 0;
  const responseHeaders = {
    'content-type': 'application/json',
    'x-request-id': 'copy-action-123',
  };
  await page.addInitScript(() => {
    const writes: string[] = [];
    Object.defineProperty(window, '__clipboardWrites', {
      configurable: true,
      get: () => writes,
    });
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (value: string) => {
          writes.push(value);
        },
      },
    });
  });
  await page.route('**/api/apiproxy', async (route) => {
    relayAttempts += 1;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        url: 'https://api.example.test/copy',
        status: 200,
        statusText: 'OK',
        headers: responseHeaders,
        body: JSON.stringify({
          id: 42,
          message: 'needle value',
          details: 'complete formatted response',
          tail: 'keep me',
        }),
        elapsedMs: 9,
      }),
    });
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/copy');
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-response')).toBeVisible();
  expect(relayAttempts).toBe(1);

  // Search narrows the visible body, but Copy body must use the full formatted source.
  await page.getByTestId('response-body-search').fill('needle');
  await expect(page.getByTestId('single-response-body')).toContainText('needle value');
  await expect(page.getByTestId('single-response-body')).not.toContainText('"tail"');
  await page.getByTestId('copy-response-body').click();
  await expect(page.getByText('Response body copied.')).toBeVisible();

  await page.getByTestId('copy-response-headers').click();
  await expect(page.getByText('Response headers copied.')).toBeVisible();

  const copied = await page.evaluate(() => Reflect.get(window, '__clipboardWrites') as string[]);
  expect(copied).toHaveLength(2);
  expect(copied[0]).toContain('"message": "needle value"');
  expect(copied[0]).toContain('"tail": "keep me"');
  expect(copied[1]).toBe(JSON.stringify(responseHeaders, null, 2));
  expect(relayAttempts).toBe(1);

  // Both actions remain touch-sized and the response panel reflows down to 320px.
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    for (const id of ['copy-response-body', 'copy-response-headers']) {
      const button = page.getByTestId(id);
      const bounds = await button.boundingBox();
      expect(bounds?.height).toBeGreaterThanOrEqual(44);
      await expect(button).toBeVisible();
    }
    await page.screenshot({
      path: testInfo.outputPath(`response-copy-${width}.png`),
      fullPage: true,
    });
  }

  // The same response tools must retain clear contrast and usable targets in dark mode.
  await page.getByTestId('workspace-settings').locator('summary').click();
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('.api-studio-shell')).toHaveAttribute('data-api-theme', 'dark');
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    for (const id of ['copy-response-body', 'copy-response-headers']) {
      const button = page.getByTestId(id);
      const bounds = await button.boundingBox();
      expect(bounds?.height).toBeGreaterThanOrEqual(44);
      await expect(button).toBeVisible();
    }
    await page.screenshot({
      path: testInfo.outputPath(`response-copy-dark-${width}.png`),
      fullPage: true,
    });
  }

  // Keyboard focus and activation are supported for both contextual actions.
  const copyBody = page.getByTestId('copy-response-body');
  await copyBody.focus();
  await expect(copyBody).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByText('Response body copied.')).toBeVisible();
  const copyHeaders = page.getByTestId('copy-response-headers');
  await copyHeaders.focus();
  await expect(copyHeaders).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.getByText('Response headers copied.')).toBeVisible();
  expect(relayAttempts).toBe(1);
});

test('response copy actions show actionable feedback when clipboard permission is denied', async ({ page }) => {
  let relayAttempts = 0;
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async () => {
          throw new DOMException('Permission denied', 'NotAllowedError');
        },
      },
    });
  });
  await page.route('**/api/apiproxy', async (route) => {
    relayAttempts += 1;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        url: 'https://api.example.test/clipboard-denied',
        status: 200,
        statusText: 'OK',
        headers: {},
        body: '{"ok":true}',
        elapsedMs: 5,
      }),
    });
  });

  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/clipboard-denied');
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-response')).toBeVisible();
  await page.getByTestId('copy-response-body').click();
  await expect(page.getByText(
    'Could not copy response body. Check clipboard permissions or select the response text manually.',
  )).toBeVisible();
  await expect(page.getByTestId('single-response')).toBeVisible();
  expect(relayAttempts).toBe(1);
});

test('response inspector separates Body, Headers and Tests with safe media-type-aware text display', async ({ page }, testInfo) => {
  const fixtures = [
    {
      contentType: 'application/json; charset=utf-8',
      body: '{"ok":true,"message":"JSON fixture"}',
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'X-Request-Id': 'trace-first API_STUDIO_RESPONSE_ONLY_20261203', 'x-cache': 'MISS' },
    },
    {
      contentType: 'text/plain; charset=utf-8',
      body: '{"plain":true}',
      headers: { 'content-type': 'text/plain; charset=utf-8', 'X-Request-Id': 'trace-plain' },
    },
    {
      contentType: 'application/problem+json',
      body: '{"type":"about:blank","title":"Rejected"}',
      headers: { 'Content-Type': 'application/problem+json', 'X-Request-Id': 'trace-problem' },
    },
    {
      contentType: 'text/problem+json',
      body: '{"looksLikeJson":true}',
      headers: { 'Content-Type': 'text/problem+json', 'X-Request-Id': 'trace-text-suffix' },
    },
    {
      contentType: null,
      body: '{"withoutType":true}',
      headers: { 'X-Request-Id': 'trace-no-type' },
    },
    {
      contentType: 'application/json; charset=utf-8',
      body: '{"broken":',
      headers: { 'content-type': 'application/json; charset=utf-8', 'X-Request-Id': 'trace-malformed' },
    },
    {
      contentType: 'text/html; charset=utf-8',
      body: '<script>window.__responseScriptRan = true</script><b>HTML as text</b>',
      headers: { 'content-type': 'text/html; charset=utf-8', 'X-Request-Id': 'trace-html' },
    },
    {
      contentType: 'application/json',
      body: '',
      headers: { 'content-type': 'application/json' },
    },
  ];
  let relayAttempts = 0;
  await page.route('**/api/apiproxy', async (route) => {
    const fixture = fixtures[Math.min(relayAttempts, fixtures.length - 1)];
    relayAttempts += 1;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        url: 'https://api.example.test/inspector',
        status: 200,
        statusText: 'OK',
        headers: fixture.headers,
        body: fixture.body,
        elapsedMs: 8,
      }),
    });
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/app/');
  await page.getByTestId('create-first-request').click();
  await page.getByTestId('editor-url').fill('https://api.example.test/inspector/0');
  await page.getByTestId('add-assertion').click();
  await page.getByTestId('assertion-expected').last().fill('200');
  await page.getByTestId('assertion-expected').last().press('Tab');
  await page.getByTestId('add-assertion').click();
  await page.getByTestId('assertion-expected').last().fill('201');
  await page.getByTestId('assertion-expected').last().press('Tab');
  await expect(page.getByTestId('assertion-row')).toHaveCount(2);
  await page.getByTestId('send-request').click();
  await expect(page.getByTestId('single-response')).toBeVisible();

  const bodyTab = page.getByTestId('response-section-body');
  const headersTab = page.getByTestId('response-section-headers');
  const testsTab = page.getByTestId('response-section-tests');
  await bodyTab.focus();
  await expect(bodyTab).toBeFocused();
  await expect(bodyTab).toHaveAttribute('aria-selected', 'true');
  await expect(bodyTab).toHaveAttribute('tabindex', '0');
  await expect(page.getByTestId('response-tablist')).toHaveAttribute('role', 'tablist');
  await expect(page.getByTestId('single-response-content-type')).toContainText('application/json');
  await expect(page.getByTestId('single-response-meta')).toContainText('displayed UTF-8');
  await expect(page.getByTestId('single-response-body')).toContainText('"ok": true');
  await expect(page.getByTestId('single-response-body')).toContainText('"message": "JSON fixture"');

  await page.keyboard.press('ArrowRight');
  await expect(headersTab).toBeFocused();
  await expect(headersTab).toHaveAttribute('aria-selected', 'true');
  await expect(bodyTab).toHaveAttribute('tabindex', '-1');
  const headerSearch = page.getByTestId('response-header-search');
  await headerSearch.fill('X-REQUEST-ID');
  await expect(page.getByTestId('response-header-list').getByTestId('response-header-entry')).toHaveCount(1);
  await expect(page.getByTestId('response-header-list')).toContainText('X-Request-Id');
  await expect(page.getByTestId('response-header-list')).toContainText('trace-first');
  await expect(page.getByTestId('response-header-list')).toContainText('API_STUDIO_RESPONSE_ONLY_20261203');
  await expect(page.getByTestId('response-header-search-count')).toContainText('1 / 3 headers');
  await headerSearch.fill('header-that-is-not-present');
  await expect(page.getByTestId('response-header-search-count')).toContainText('0 / 3 headers');
  await expect(page.getByTestId('response-headers-no-match')).toBeVisible();
  await headerSearch.clear();
  await expect(page.getByTestId('response-header-list').getByTestId('response-header-entry')).toHaveCount(3);
  await headersTab.focus();
  await expect(headersTab).toBeFocused();

  await page.keyboard.press('ArrowRight');
  await expect(testsTab).toBeFocused();
  await expect(testsTab).toHaveAttribute('aria-selected', 'true');
  const assertionReport = page.getByTestId('single-assertion-report');
  await expect(assertionReport).toContainText('1/2 assertions passed');
  await expect(assertionReport).toContainText('1 failed');
  await expect(assertionReport.getByTestId('assertion-result')).toHaveCount(2);
  await expect(assertionReport.locator('[data-passed="true"]')).toHaveCount(1);
  await expect(assertionReport.locator('[data-passed="false"]')).toHaveCount(1);
  expect(relayAttempts).toBe(1);

  const allAssertions = page.getByTestId('assertion-filter-all');
  const passedAssertions = page.getByTestId('assertion-filter-passed');
  const failedAssertions = page.getByTestId('assertion-filter-failed');
  await expect(allAssertions).toContainText('All 2');
  await expect(passedAssertions).toContainText('Passed 1');
  await expect(failedAssertions).toContainText('Failed 1');
  await passedAssertions.click();
  await expect(assertionReport.getByTestId('assertion-result')).toHaveCount(1);
  await expect(assertionReport.locator('[data-passed="true"]')).toHaveCount(1);
  await failedAssertions.click();
  await expect(assertionReport.getByTestId('assertion-result')).toHaveCount(1);
  await expect(assertionReport.locator('[data-passed="false"]')).toHaveCount(1);
  await allAssertions.click();
  await page.getByTestId('assertion-expected').last().fill('200');
  await page.getByTestId('assertion-expected').last().press('Tab');
  await expect(assertionReport).toHaveCount(0);
  await expect(page.getByTestId('reevaluate-assertions')).toBeVisible();
  const recheckBounds = await page.getByTestId('reevaluate-assertions').boundingBox();
  expect(recheckBounds?.height).toBeGreaterThanOrEqual(44);
  await page.getByTestId('reevaluate-assertions').click();
  await expect(assertionReport).toContainText('2/2 assertions passed');
  await expect(assertionReport.getByTestId('assertion-result')).toHaveCount(2);
  await expect(assertionReport.locator('[data-passed="true"]')).toHaveCount(2);
  await expect(page.getByTestId('single-response-meta')).toContainText('8 ms');
  await failedAssertions.click();
  await expect(page.getByTestId('assertion-result')).toHaveCount(0);
  await expect(page.getByTestId('assertion-filter-empty')).toContainText('No failed assertions');
  await allAssertions.click();
  expect(relayAttempts).toBe(1);
  await expect(page.getByText('Assertions re-evaluated against the last response. No request was sent.')).toBeVisible();
  const rawResponsePersisted = await page.evaluate(() => {
    const values = Array.from({ length: localStorage.length }, (_, index) => {
      const key = localStorage.key(index);
      return key ? localStorage.getItem(key) ?? '' : '';
    });
    return values.some(value => value.includes('API_STUDIO_RESPONSE_ONLY_20261203') || value.includes('trace-first'));
  });
  expect(rawResponsePersisted).toBe(false);

  await testsTab.focus();
  await expect(testsTab).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(bodyTab).toBeFocused();
  await expect(bodyTab).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(testsTab).toBeFocused();
  await expect(testsTab).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Home');
  await expect(bodyTab).toBeFocused();
  await expect(bodyTab).toHaveAttribute('aria-selected', 'true');

  await page.getByTestId('response-body-search').fill('JSON fixture');
  await expect(page.getByTestId('single-response-body')).toContainText('JSON fixture');
  await expect(page.getByTestId('single-response-body')).not.toContainText('"ok"');
  await page.getByTestId('response-body-search').fill('value-that-is-not-present');
  await expect(page.getByTestId('response-body-search-count')).toContainText('0 / 4 lines');
  await expect(page.getByTestId('single-response-no-match')).toBeVisible();
  await page.getByTestId('response-body-search').clear();
  await expect(page.getByTestId('single-response-no-match')).toHaveCount(0);
  expect(relayAttempts).toBe(1);
  // The current response panel must be Tests before measuring its filter controls.
  await testsTab.click();
  await expect(testsTab).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('assertion-result-filters')).toBeVisible();

  // Panel navigation and searching must reflow without horizontal scrolling at phone widths.
  for (const width of [320, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    for (const id of ['response-section-body', 'response-section-headers', 'response-section-tests']) {
      const button = page.getByTestId(id);
      const bounds = await button.boundingBox();
      expect(bounds?.height).toBeGreaterThanOrEqual(44);
      await expect(button).toBeVisible();
    }
    const filterRow = page.getByTestId('assertion-result-filters');
    await expect(filterRow).toBeVisible();
    for (const id of ['assertion-filter-all', 'assertion-filter-passed', 'assertion-filter-failed']) {
      const button = page.getByTestId(id);
      const bounds = await button.boundingBox();
      expect(bounds?.height).toBeGreaterThanOrEqual(44);
      if (bounds) {
        expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
      }
    }
    await page.screenshot({ path: testInfo.outputPath(`response-inspector-${width}.png`), fullPage: true });
  }
  await page.getByTestId('clear-response').click();
  await expect(page.getByTestId('single-response')).toHaveCount(0);
  await expect(page.getByTestId('reevaluate-assertions')).toHaveCount(0);

  const expectedBodies = [
    '{"plain":true}',
    JSON.stringify({ type: 'about:blank', title: 'Rejected' }, null, 2),
    '{"looksLikeJson":true}',
    '{"withoutType":true}',
    '{"broken":',
    '<script>window.__responseScriptRan = true</script><b>HTML as text</b>',
  ];
  for (let index = 1; index < fixtures.length; index += 1) {
    await page.getByTestId('editor-url').fill(`https://api.example.test/inspector/${index}`);
    await page.getByTestId('send-request').click();
    const contentType = fixtures[index].contentType ?? '';
    await expect(page.getByTestId('single-response-content-type')).toContainText(
      contentType ? contentType.split(';', 1)[0] : 'not provided',
    );
    if (index < fixtures.length - 1) {
      await expect(page.getByTestId('single-response-body')).toHaveText(expectedBodies[index - 1]);
    }
    else {
      await expect(page.getByTestId('single-response-body-empty')).toContainText('Response body is empty');
    }
    await expect(bodyTab).toHaveAttribute('aria-selected', 'true');
    expect(relayAttempts).toBe(index + 1);
  }

  await expect(page.getByTestId('single-response').locator('script')).toHaveCount(0);
  const scriptWasExecuted = await page.evaluate(() => Reflect.get(window, '__responseScriptRan'));
  expect(scriptWasExecuted).toBeUndefined();
});
