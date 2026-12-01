import { expect, test } from '@playwright/test';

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
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#08111d');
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
