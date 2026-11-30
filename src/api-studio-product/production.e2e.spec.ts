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
    await expect(page.getByRole('heading', { level: 1, name: /API work/i })).toBeVisible();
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
