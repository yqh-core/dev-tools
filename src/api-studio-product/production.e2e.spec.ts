import { type Page, type TestInfo, expect, test } from '@playwright/test';

const SECRET_VALUE = 'api-studio-production-history-secret';

async function renamePendingNode(page: Page, name: string) {
  const input = page.locator('.api-rename').last();
  await expect(input).toBeVisible();
  await input.fill(name);
  await input.press('Enter');
  await expect(page.locator(`[data-test-id="tree-row"][data-node-name="${name}"]`)).toBeVisible();
}

async function createFolder(page: Page, name: string) {
  await page.getByTestId('add-folder').click();
  await renamePendingNode(page, name);
}

async function createNestedFolder(page: Page, parentName: string, name: string) {
  const parent = page.locator(`[data-test-id="tree-row"][data-node-name="${parentName}"]`);
  await parent.hover();
  await parent.getByRole('button', { name: 'More actions' }).click();
  await page.getByText('Add folder', { exact: true }).click();
  await renamePendingNode(page, name);
}

async function createRequest(page: Page, folderName: string, name: string, url: string) {
  const folder = page.locator(`[data-test-id="tree-row"][data-node-name="${folderName}"]`);
  await folder.hover();
  await folder.getByTestId('add-request-into').click();
  await renamePendingNode(page, name);

  const requestRow = page.locator(`[data-test-id="tree-row"][data-node-name="${name}"]`);
  await requestRow.getByTestId('tree-method').click();
  const urlInput = page.getByTestId('editor-url');
  await urlInput.fill(url);
  await urlInput.press('Tab');
  await page.getByTestId('add-assertion').click();
  await expect(page.getByTestId('assertion-expected')).toHaveValue('200');
}

async function addEnvironmentVariable(page: Page, name: string, value: string, secret = false) {
  await page.getByTestId('new-var-name').fill(name);
  await page.getByTestId('new-var-value').fill(value);
  if (secret) {
    await page.getByTestId('new-var-secret').check();
  }
  await page.getByTestId('add-variable').click();
  await expect(page.locator(`[data-test-id="var-row"][data-var-name="${name}"]`)).toBeVisible();
}

async function revealHistory(page: Page) {
  const summary = page.getByTestId('collection-run-history').locator('summary');
  await expect(summary).toBeVisible();

  const scrollState = await summary.evaluate((target) => {
    const scrollOffsets: Array<{ tag: string; className: string; after: number; range: number }> = [];
    let ancestor = target.parentElement;
    while (ancestor) {
      const range = Math.max(0, ancestor.scrollHeight - ancestor.clientHeight);
      if (range > 1) {
        ancestor.scrollTop = 0;
        scrollOffsets.push({
          tag: ancestor.tagName.toLowerCase(),
          className: typeof ancestor.className === 'string' ? ancestor.className : '',
          after: ancestor.scrollTop,
          range,
        });
      }
      ancestor = ancestor.parentElement;
    }

    const root = document.scrollingElement;
    if (root && root.scrollHeight - root.clientHeight > 1) {
      root.scrollTop = 0;
      scrollOffsets.push({
        tag: root.tagName.toLowerCase(),
        className: 'document.scrollingElement',
        after: root.scrollTop,
        range: root.scrollHeight - root.clientHeight,
      });
    }

    const rect = target.getBoundingClientRect();
    return {
      rect: { top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right },
      viewport: { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight },
      scrollOffsets,
    };
  });

  expect(
    scrollState.scrollOffsets.every(item => item.after <= 1),
    `History scroll chain did not reset: ${JSON.stringify(scrollState)}`,
  ).toBe(true);
  await expect(summary).toBeInViewport();
  await expect.poll(() => summary.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return Boolean(hit && (hit === element || element.contains(hit)));
  })).toBe(true);
  await summary.click({ timeout: 5_000 });
}

async function runProductionHistoryJourney(page: Page, viewportName: string, width: number, height: number, testInfo: TestInfo) {
  const relayUrls: string[] = [];
  await page.route('**/api/apiproxy', async (route) => {
    const payload = route.request().postDataJSON() as { url: string };
    relayUrls.push(payload.url);
    const upstreamFailure = new URL(payload.url).pathname === '/fail';
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        url: payload.url,
        status: upstreamFailure ? 503 : 200,
        statusText: upstreamFailure ? 'Service Unavailable' : 'OK',
        headers: { 'content-type': 'application/json' },
        body: upstreamFailure ? '{"error":"synthetic upstream failure"}' : '{"ok":true}',
        elapsedMs: 7,
      }),
    });
  });

  await page.addInitScript((consentKey) => {
    localStorage.setItem(consentKey, 'rejected');
  }, 'digdevbox.analytics-consent.v1');
  await page.setViewportSize({ width, height });
  await page.goto('/app/');
  await expect(page.getByTestId('api-studio-root')).toBeVisible();
  await expect(page.getByText('No requests yet')).toBeVisible();
  expect(relayUrls).toEqual([]);

  await page.getByTestId('manage-environments').click();
  await expect(page.getByTestId('environment-management')).toBeVisible();
  await page.getByTestId('new-environment-name').fill('Production smoke');
  await page.getByTestId('create-environment').click();
  await expect(page.getByTestId('env-select')).toContainText('Production smoke');
  await page.getByTestId('scope-environment').click();
  await addEnvironmentVariable(page, 'baseUrl', 'https://api.test');
  await addEnvironmentVariable(page, 'qaToken', SECRET_VALUE, true);
  expect(relayUrls).toEqual([]);
  await page.getByTestId('close-env-manager').click();

  await createFolder(page, 'Production checks');
  await createNestedFolder(page, 'Production checks', 'Collection run');
  await createRequest(page, 'Collection run', 'List users', '{{baseUrl}}/users?token={{qaToken}}');
  await createRequest(page, 'Collection run', 'Create user', '{{baseUrl}}/fail');
  await createRequest(page, 'Collection run', 'Needs region', '{{baseUrl}}/{{regionPath}}');

  const nestedFolder = page.locator('[data-test-id="tree-row"][data-node-name="Collection run"]');
  await nestedFolder.getByRole('button', { name: 'Collapse' }).click();
  await expect(nestedFolder).toHaveAttribute('aria-expanded', 'false');
  expect(relayUrls).toEqual([]);

  await page.getByTestId('run-collection').click();
  await expect(page.getByTestId('run-result-status')).toContainText('Completed');
  await expect(page.getByTestId('run-result')).toContainText('3/3 requests');
  const firstResults = page.getByTestId('run-request-result');
  await expect(firstResults).toHaveCount(3);
  await expect(firstResults.nth(0)).toHaveAttribute('data-outcome', 'passed');
  await expect(firstResults.nth(1)).toHaveAttribute('data-outcome', 'failed');
  await expect(firstResults.nth(2)).toHaveAttribute('data-outcome', 'not-sent');
  expect(relayUrls).toEqual([
    `https://api.test/users?token=${SECRET_VALUE}`,
    'https://api.test/fail',
  ]);

  await page.getByTestId('run-filter-failed').click();
  const failedResult = page.getByTestId('run-request-result').filter({ hasText: 'Create user' });
  await expect(failedResult).toHaveCount(1);
  await failedResult.locator('summary').click();
  await failedResult.getByTestId('run-request-open').click();
  await expect(page.getByTestId('editor-url')).toHaveValue('{{baseUrl}}/fail');
  await page.getByTestId('assertion-expected').fill('503');
  await page.getByTestId('assertion-expected').press('Tab');
  expect(relayUrls).toHaveLength(2);

  await page.getByTestId('run-filter-not-sent').click();
  const notSentResult = page.getByTestId('run-request-result').filter({ hasText: 'Needs region' });
  await expect(notSentResult).toHaveCount(1);
  await notSentResult.locator('summary').click();
  await notSentResult.getByTestId('run-request-open').click();
  await expect(page.getByTestId('editor-url')).toHaveValue('{{baseUrl}}/{{regionPath}}');

  await page.getByTestId('manage-environments').click();
  await expect(page.getByTestId('env-manager')).toBeVisible();
  await page.getByTestId('scope-environment').click();
  await addEnvironmentVariable(page, 'regionPath', 'health');
  await page.getByTestId('close-env-manager').click();
  await expect(page.locator('[data-test-id="tree-row"][data-node-name="Needs region"]').getByTestId('readiness-badge')).toHaveCount(0);

  await page.getByTestId('run-collection').click();
  await expect(page.getByTestId('run-result-status')).toHaveText('All checks passed');
  await expect.poll(() => relayUrls.length).toBe(5);
  await expect(page.getByTestId('run-result')).toContainText('3/3 requests');
  const secondResults = page.getByTestId('run-request-result');
  await expect(secondResults).toHaveCount(3);
  for (let index = 0; index < 3; index++) {
    await expect(secondResults.nth(index)).toHaveAttribute('data-outcome', 'passed');
  }
  expect(relayUrls.slice(2)).toEqual([
    `https://api.test/users?token=${SECRET_VALUE}`,
    'https://api.test/fail',
    'https://api.test/health',
  ]);

  const history = page.getByTestId('collection-run-history');
  await revealHistory(page);
  const historyItems = history.getByTestId('collection-run-history-item');
  await expect(historyItems).toHaveCount(2);
  const storageKey = 'api-studio:collection-run-history';
  const historyRaw = await page.evaluate(key => localStorage.getItem(key), storageKey);
  expect(historyRaw).toBeTruthy();
  expect(historyRaw).not.toContain(SECRET_VALUE);
  expect(historyRaw).not.toContain('https://api.test');
  expect(historyRaw).not.toContain('token=');
  expect(historyRaw).not.toContain('{\"ok\":true}');
  expect(historyRaw).not.toContain('synthetic upstream failure');
  const envelope = JSON.parse(historyRaw!) as { version: number; entries: Record<string, unknown>[] };
  expect(envelope.version).toBe(1);
  expect(envelope.entries).toHaveLength(2);
  expect(Object.keys(envelope.entries[0]).sort()).toEqual([
    'assertionsPassed', 'assertionsTotal', 'cancelled', 'collectionName', 'durationMs',
    'environmentName', 'failed', 'finishedAt', 'id', 'notSent', 'passed', 'results',
    'resultsTruncated', 'scriptTestsPassed', 'scriptTestsTotal', 'sent', 'startedAt',
    'stoppedEarly', 'total',
  ]);
  expect(Object.keys((envelope.entries[0].results as Record<string, unknown>[])[0]).sort()).toEqual([
    'elapsedMs', 'errorOrigin', 'id', 'method', 'name', 'passed', 'sent', 'status',
  ]);

  await page.reload();
  await expect(page.getByTestId('api-studio-root')).toBeVisible();
  const reloadedHistory = page.getByTestId('collection-run-history');
  await revealHistory(page);
  const reloadedItems = reloadedHistory.getByTestId('collection-run-history-item');
  await expect(reloadedItems).toHaveCount(2);
  const oldestRun = reloadedItems.last();
  await oldestRun.getByTestId('collection-run-history-open').click();
  const historicalDetail = reloadedHistory.getByTestId('collection-run-history-detail');
  await expect(historicalDetail).toBeVisible();
  await expect(historicalDetail.getByTestId('collection-run-history-result')).toHaveCount(3);
  await historicalDetail.getByTestId('collection-run-history-filter-failed').click();
  await expect(historicalDetail.getByTestId('collection-run-history-result')).toHaveCount(1);
  await expect(historicalDetail.getByTestId('collection-run-history-result')).toHaveAttribute('data-outcome', 'failed');
  await historicalDetail.getByTestId('collection-run-history-filter-not-sent').click();
  await expect(historicalDetail.getByTestId('collection-run-history-result')).toHaveCount(1);
  await expect(historicalDetail.getByTestId('collection-run-history-result')).toHaveAttribute('data-outcome', 'not-sent');
  await page.screenshot({ path: testInfo.outputPath(`production-history-${viewportName}.png`), fullPage: true });

  // Opening, filtering, deleting and clearing history must never re-contact Relay.
  const callsBeforeHistoryActions = relayUrls.length;
  await oldestRun.getByTestId('collection-run-history-delete').click();
  await expect(reloadedItems).toHaveCount(1);
  page.once('dialog', dialog => dialog.accept());
  await reloadedHistory.getByTestId('collection-run-history-clear').click();
  await expect(reloadedItems).toHaveCount(0);
  expect(relayUrls).toHaveLength(callsBeforeHistoryActions);

  const geometry = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth,
  }));
  expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
  expect(relayUrls).toHaveLength(5);

  await testInfo.attach(`production-history-${viewportName}-result`, {
    body: JSON.stringify({
      event: 'api-studio-production-history',
      viewport: viewportName,
      width,
      relayCalls: relayUrls.length,
      historyEntries: envelope.entries.length,
      secretStored: false,
      urlsStored: false,
      historyActionsContactedRelay: false,
    }, null, 2),
    contentType: 'application/json',
  });
}
const publicRoutes = [
  '/',
  '/docs/',
  '/docs/first-request/',
  '/docs/collections/',
  '/docs/scripts-and-assertions/',
  '/docs/privacy/',
  '/docs/authorization/',
] as const;

test('production custom host serves seven canonical public routes and excludes the workspace from the sitemap', async ({ request }, testInfo) => {
  const configuredBaseUrl = testInfo.project.use.baseURL as string | undefined;
  const origin = new URL(configuredBaseUrl || 'https://apistudio.digdevbox.com').origin;

  for (const route of publicRoutes) {
    const response = await request.get(new URL(route, origin).href, { maxRedirects: 0, timeout: 20000 });
    expect(response.status(), `${route} should be served directly`).toBe(200);
    const html = await response.text();
    const canonical = html.match(/<link\s+rel=[\"']canonical[\"']\s+href=[\"']([^\"']+)[\"'][^>]*>/i)?.[1];
    expect(canonical, `${route} canonical`).toBe(new URL(route, origin).href);
    expect(html, `${route} should include a title`).toMatch(/<title>[^<]+<\/title>/i);
    expect(html, `${route} should include a description`).toMatch(/<meta\s+name=[\"']description[\"'][^>]*content=[\"'][^\"']+[\"']/i);
  }

  const home = await request.get(new URL('/', origin).href, { maxRedirects: 0 });
  const homeHtml = await home.text();
  expect(homeHtml).toContain('<title>API Studio — A clearer way to test APIs</title>');
  expect(homeHtml).toContain('API Studio by DigDevBox');

  const robotsResponse = await request.get(new URL('/robots.txt', origin).href, { maxRedirects: 0 });
  expect(robotsResponse.status()).toBe(200);
  const robots = await robotsResponse.text();
  expect(robots).toContain('Disallow: /app/');
  expect(robots).toContain(new URL('/sitemap.xml', origin).href);

  const sitemapResponse = await request.get(new URL('/sitemap.xml', origin).href, { maxRedirects: 0 });
  expect(sitemapResponse.status()).toBe(200);
  const sitemap = await sitemapResponse.text();
  for (const route of publicRoutes) {
    expect(sitemap).toContain(new URL(route, origin).href);
  }
  expect(sitemap).not.toContain(new URL('/app/', origin).href);
});

test('production privacy guide states the actual history redaction and storage limits', async ({ page }) => {
  await page.goto('/docs/privacy/');
  const privacy = await page.locator('body').innerText();

  expect(privacy).toContain('History stays in browser localStorage, is not encrypted or uploaded');
  expect(privacy).toContain('This field-name heuristic is limited to valid JSON and common names');
  expect(privacy).toContain('It is not comprehensive secret detection.');
  expect(privacy).toContain('beyond the bounded nesting depth');
  expect(privacy).toContain('does not save response bodies');
});

test('production workspace is noindex, opens empty, sends no request automatically and fits 320px', async ({ page }, testInfo) => {
  const relayRequests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/api/apiproxy') {
      relayRequests.push(request.url());
    }
  });

  for (const viewport of [
    { name: 'desktop-1440', width: 1440, height: 900 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'narrow-320', width: 320, height: 844 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/app/');
    await expect(page.getByText('No requests yet')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Guides' })).toHaveAttribute('href', '/docs/');
    const settingsTrigger = page.getByTestId('settings-trigger');
    await expect(settingsTrigger).toBeVisible();
    await expect(settingsTrigger).toHaveAttribute('aria-label', 'Workspace settings');
    await settingsTrigger.click();
    await expect(page.getByTestId('settings-panel')).toBeVisible();
    await expect(page.getByText('Preferences are saved in this browser.')).toBeVisible();
    await settingsTrigger.click();
    await expect(page.getByTestId('settings-panel')).toBeHidden();
    const buildIdentity = page.getByTestId('build-identity');
    if (viewport.width > 520) {
      await expect(buildIdentity).toHaveText(/^Build [0-9a-f]{7}$/);
      await expect(buildIdentity).toHaveAttribute('title', /^Build commit [0-9a-f]{40}$/);
    }
    else {
      await expect(buildIdentity).toBeHidden();
    }
    await expect(page.locator('meta[name=\"robots\"]')).toHaveAttribute('content', 'noindex,nofollow');
    await expect(page.locator('link[rel=\"canonical\"]')).toHaveCount(0);

    const geometry = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
      documentHeight: document.documentElement.scrollHeight,
      viewportHeight: document.documentElement.clientHeight,
    }));
    expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
    expect(geometry.documentHeight).toBeGreaterThanOrEqual(geometry.viewportHeight);
    await page.screenshot({ path: testInfo.outputPath(`production-workspace-${viewport.name}.png`), fullPage: true });
  }

  expect(relayRequests).toEqual([]);
});

test('production homepage renders the real product story at desktop and mobile widths', async ({ page }, testInfo) => {
  for (const viewport of [
    { name: 'desktop-1440', width: 1440, height: 900 },
    { name: 'mobile-390', width: 390, height: 844 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: /Test APIs/i })).toBeVisible();
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#f8f8fc');
    await expect(page.getByTestId('hero-task-send')).toHaveAttribute('href', '/docs/first-request/');
    await expect(page.getByTestId('hero-task-organize')).toHaveAttribute('href', '/docs/collections/');
    await expect(page.getByTestId('hero-task-test')).toHaveAttribute('href', '/docs/scripts-and-assertions/');
    await expect(page.getByRole('link', { name: /Open API Studio/i }).first()).toHaveAttribute('href', '/app/');
    await expect(page.getByText(/GUIDED PREVIEW · SAMPLE DATA/i)).toBeVisible();
    await expect(page.getByText(/not a live API call/i)).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await page.screenshot({ path: testInfo.outputPath(`production-homepage-${viewport.name}.png`), fullPage: true });
  }
});

test('scripts and assertions guide explains runnable examples and the supported subset', async ({ page }, testInfo) => {
  const viewports = [
    { name: 'desktop-1440', width: 1440, height: 900 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'narrow-320', width: 320, height: 844 },
  ] as const;

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/docs/scripts-and-assertions/');
    await expect(page.getByRole('heading', { level: 1, name: 'Turn a response into a test' })).toBeVisible();
    await expect(page.getByText('Start with a built-in assertion')).toBeVisible();
    await expect(page.getByText('Understand script order and scope')).toBeVisible();
    await expect(page.getByText('Know the compatibility limits')).toBeVisible();
    await expect(page.locator('pre code').first()).toContainText('pm.test("returns HTTP 200"');
    await expect(page.locator('pre code').first()).toContainText('pm.expect(pm.response.code).to.equal(200)');
    await expect(page.locator('pre code').nth(1)).toContainText('pm.request.headers.upsert');
    await expect(page.getByRole('link', { name: 'data and privacy guide' })).toHaveAttribute('href', '/docs/privacy/');

    const geometry = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
      codeBlocks: [...document.querySelectorAll('pre')].map((node) => {
        const rect = node.getBoundingClientRect();
        return { left: rect.left, right: rect.right };
      }),
    }));
    expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
    for (const block of geometry.codeBlocks) {
      expect(block.left).toBeGreaterThanOrEqual(0);
      expect(block.right).toBeLessThanOrEqual(geometry.viewportWidth);
    }
    await page.screenshot({ path: testInfo.outputPath(`guide-03-scripts-${viewport.name}.png`), fullPage: true });
  }
});

test('production first request resolves local readiness and sends one explicit GET', async ({ page }, testInfo) => {
  test.setTimeout(90_000);
  const origin = new URL(String(testInfo.project.use.baseURL || 'https://apistudio.digdevbox.com')).origin;
  const relayCalls: Array<{ browserMethod: string; method: string; url: string }> = [];

  page.on('request', (request) => {
    if (new URL(request.url()).pathname !== '/api/apiproxy') {
      return;
    }

    const payload = request.postDataJSON() as { method?: string; url?: string };
    relayCalls.push({
      browserMethod: request.method(),
      method: String(payload.method ?? ''),
      url: String(payload.url ?? ''),
    });
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/app/');
  await expect(page.getByText('No requests yet')).toBeVisible();
  expect(relayCalls).toEqual([]);

  await page.getByTestId('create-first-request').click();
  await expect(page.getByTestId('tree-row')).toHaveCount(1);
  const editorUrl = page.getByTestId('editor-url');
  await editorUrl.fill('{{baseUrl}}/');
  await editorUrl.press('Tab');

  const requestRow = page.getByTestId('tree-row').first();
  await expect(requestRow.getByTestId('readiness-badge')).toHaveText('Setup');
  await expect(requestRow.getByTestId('readiness-badge')).toHaveAttribute('title', /Missing variables: baseUrl/);
  await expect(requestRow).toHaveAttribute('aria-label', /Missing variables: baseUrl/);
  expect(relayCalls).toEqual([]);

  // Resolve the missing variable through the visible environment manager.
  // This remains browser-local until the user explicitly chooses Send.
  await page.getByTestId('manage-environments').click();
  await expect(page.getByTestId('environment-management')).toBeVisible();
  await page.getByTestId('new-environment-name').fill('Live smoke');
  await page.getByTestId('create-environment').click();
  await expect(page.getByTestId('env-select')).toContainText('Live smoke');
  await page.getByTestId('scope-environment').click();
  await page.getByTestId('new-var-name').fill('baseUrl');
  await page.getByTestId('new-var-value').fill('https://example.com');
  await page.getByTestId('add-variable').click();
  await expect(page.locator('[data-test-id="var-row"][data-var-name="baseUrl"]')).toBeVisible();
  await expect(requestRow.getByTestId('readiness-badge')).toHaveCount(0);
  expect(relayCalls).toEqual([]);
  await page.getByTestId('close-env-manager').click();

  const send = page.getByTestId('send-request');
  await expect(send).toBeEnabled();
  await send.click();

  await page.waitForFunction(
    () => Boolean(
      document.querySelector('[data-test-id="single-response"]')
      || document.querySelector('[data-test-id="single-send-error"]'),
    ),
    null,
    { timeout: 45_000 },
  );

  let outcome: 'upstream-200' | 'ssrf-denied';
  let observedStatus: number;
  if (await page.getByTestId('single-response').count()) {
    const response = page.getByTestId('single-response');
    await expect(response).toContainText('200 OK');
    await expect(response).toContainText(/\d+(?:\.\d+)?\s*ms/i);
    await expect(page.getByTestId('single-response-body')).toContainText('Example Domain');
    outcome = 'upstream-200';
    observedStatus = 200;
  }
  else {
    // If the live SSRF policy rejects the public target, preserve the refusal
    // and verify that the UI exposes the actual Relay reason without retrying.
    await expect(page.getByTestId('single-error-origin')).toHaveText('API relay · HTTP 403 Forbidden');
    await expect(page.getByTestId('single-send-error')).not.toBeEmpty();
    outcome = 'ssrf-denied';
    observedStatus = 403;
  }

  // Allow a short observation window so an accidental automatic replay is caught.
  await page.waitForTimeout(1_000);
  expect(relayCalls).toEqual([{
    browserMethod: 'POST',
    method: 'GET',
    url: 'https://example.com/',
  }]);

  const mobileGeometry = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth,
  }));
  expect(mobileGeometry.documentWidth).toBeLessThanOrEqual(mobileGeometry.viewportWidth);
  await page.screenshot({
    path: testInfo.outputPath('production-first-request-mobile-390.png'),
    fullPage: true,
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  const desktopGeometry = await page.evaluate(() => ({
    viewportWidth: document.documentElement.clientWidth,
    documentWidth: document.documentElement.scrollWidth,
  }));
  expect(desktopGeometry.documentWidth).toBeLessThanOrEqual(desktopGeometry.viewportWidth);
  await page.screenshot({
    path: testInfo.outputPath('production-first-request-desktop-1440.png'),
    fullPage: true,
  });

  await testInfo.attach('production-first-request-result', {
    body: JSON.stringify({
      event: 'api-studio-production-first-request',
      host: origin,
      target: 'https://example.com/',
      method: 'GET',
      outcome,
      status: observedStatus,
      relayCalls: relayCalls.length,
      automaticRetry: false,
      secretsUsed: false,
    }, null, 2),
    contentType: 'application/json',
  });
});

for (const viewport of [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'mobile-390', width: 390, height: 844 },
]) {
  test(`production Collection Run History persists, filters and clears on ${viewport.name}`, async ({ page }, testInfo) => {
    test.setTimeout(120_000);
    await runProductionHistoryJourney(page, viewport.name, viewport.width, viewport.height, testInfo);
  });
}

