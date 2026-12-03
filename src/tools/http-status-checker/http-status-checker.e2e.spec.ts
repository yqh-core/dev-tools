import { expect, test } from '@playwright/test';

test.describe('Tool - HTTP status checker redirect diagnostics', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/http-status-checker');
  });

  test('shows a received 404 and an ordered redirect trace without calling it a lookup failure', async ({ page }, testInfo) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    let requestedUrl = '';
    await page.route('**/api/webstatus?*', async (route) => {
      requestedUrl = route.request().url();
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          url: 'https://example.com/final-page',
          status: 404,
          headers: { 'content-type': 'text/html', 'x-edge-result': 'received' },
          hops: [
            { url: 'https://example.com/start', status: 301, method: 'HEAD', elapsedMs: 8, redirectTo: 'https://www.example.com/final-page' },
            { url: 'https://www.example.com/final-page', status: 404, method: 'HEAD', elapsedMs: 12 },
          ],
          totalElapsedMs: 23,
          traceState: 'complete',
        }),
      });
    });

    for (const viewport of [
      { name: 'narrow-320', width: 320, height: 844 },
      { name: 'mobile-360', width: 360, height: 844 },
      { name: 'mobile-390', width: 390, height: 844 },
      { name: 'desktop-1440', width: 1440, height: 900 },
    ]) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/http-status-checker/');
      await page.getByTestId('status-url').locator('input').fill('example.com/start');
      await expect(page.getByText('HTTPS is used when no scheme is entered.')).toBeVisible();
      await page.getByTestId('check-url').click();
      await expect.poll(() => requestedUrl ? new URL(requestedUrl).searchParams.get('url') : '').toBe('https://example.com/start');

      await expect(page.getByTestId('lookup-success')).toBeVisible();
      await expect(page.getByTestId('lookup-success')).toContainText('HTTP response received');
      await expect(page.getByTestId('upstream-status')).toHaveText('404');
      await expect(page.getByTestId('final-url')).toHaveText('https://example.com/final-page');
      await expect(page.getByTestId('copy-final-url')).toBeVisible();
      const trace = page.getByTestId('redirect-trace');
      await expect(trace).toBeVisible();
      await expect(trace.getByTestId('redirect-hop')).toHaveCount(2);
      await expect(trace.getByTestId('edge-check-time')).toContainText('23 ms');
      await expect(trace.locator('[data-hop-index="1"]')).toContainText('301');
      await expect(trace.locator('[data-hop-index="1"]')).toContainText('https://www.example.com/final-page');
      await expect(trace.locator('[data-hop-index="2"]')).toContainText('404');
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      await page.screenshot({
        path: testInfo.outputPath(`http-status-checker-${viewport.name}.png`),
        fullPage: true,
      });
    }
    await expect(page.getByTestId('response-headers')).toContainText('x-edge-result');
    await expect(page.getByTestId('lookup-error')).toHaveCount(0);
    await page.getByTestId('copy-final-url').click();
    await expect(page.getByTestId('copy-final-url')).toHaveText('URL copied');
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('https://example.com/final-page');
  });

  test('localizes the mocked redirect journey in Chinese at every supported viewport', async ({ browser }, testInfo) => {
    const baseUrl = String(testInfo.project.use.baseURL ?? 'http://localhost:5050');
    const context = await browser.newContext({
      locale: 'zh-CN',
      viewport: { width: 390, height: 844 },
    });
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const page = await context.newPage();
    let requestedUrl = '';

    await page.route('**/api/webstatus?*', async (route) => {
      requestedUrl = route.request().url();
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          url: 'https://example.com/final-page',
          status: 404,
          headers: { 'content-type': 'text/html' },
          hops: [
            { url: 'https://example.com/start', status: 301, method: 'HEAD', elapsedMs: 8, redirectTo: 'https://www.example.com/final-page' },
            { url: 'https://www.example.com/final-page', status: 404, method: 'HEAD', elapsedMs: 12 },
          ],
          totalElapsedMs: 23,
          traceState: 'complete',
        }),
      });
    });

    try {
      await page.goto(new URL('/http-status-checker/', baseUrl).toString());
      await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
      await expect(page.getByText('网址', { exact: true })).toBeVisible();

      for (const viewport of [
        { name: 'narrow-320', width: 320, height: 844 },
        { name: 'mobile-360', width: 360, height: 844 },
        { name: 'mobile-390', width: 390, height: 844 },
        { name: 'desktop-1440', width: 1440, height: 900 },
      ]) {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto(new URL('/http-status-checker/', baseUrl).toString());
        await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
        await page.getByTestId('status-url').locator('input').fill('example.com/start');
        await page.getByTestId('status-url').locator('input').press('Enter');
        await expect.poll(() => requestedUrl ? new URL(requestedUrl).searchParams.get('url') : '').toBe('https://example.com/start');

        await expect(page.getByTestId('lookup-success')).toBeVisible();
        await expect(page.getByTestId('upstream-status')).toHaveText('404');
        const trace = page.getByTestId('redirect-trace');
        await expect(trace).toContainText('重定向链');
        await expect(trace.getByTestId('edge-check-time')).toContainText('边缘检测耗时');
        await expect(trace.getByTestId('edge-check-time')).toContainText('23 ms');
        await expect(trace).toContainText('不会下载响应正文');
        await expect(page.getByTestId('final-url')).toHaveText('https://example.com/final-page');
        await page.getByTestId('copy-final-url').click();
        await expect(page.getByTestId('copy-final-url')).toHaveText('URL 已复制');
        await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('https://example.com/final-page');
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
        await page.screenshot({
          path: testInfo.outputPath(`http-status-checker-zh-${viewport.name}.png`),
          fullPage: true,
        });
      }
    }
    finally {
      await context.close();
    }
  });

  test('explains incomplete redirect traces when a loop or hop limit stops following', async ({ page }) => {
    let state: 'loop' | 'limit' = 'loop';
    await page.route('**/api/webstatus?*', async (route) => {
      const isLoop = state === 'loop';
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          url: isLoop ? 'https://example.com/two' : 'https://example.com/three',
          status: 302,
          headers: { location: isLoop ? 'https://example.com/start' : 'https://example.com/four' },
          hops: isLoop
            ? [
                { url: 'https://example.com/start', status: 301, method: 'HEAD', elapsedMs: 4, redirectTo: 'https://example.com/two' },
                { url: 'https://example.com/two', status: 302, method: 'HEAD', elapsedMs: 5, redirectTo: 'https://example.com/start' },
              ]
            : [
                { url: 'https://example.com/start', status: 302, method: 'HEAD', elapsedMs: 4, redirectTo: 'https://example.com/one' },
                { url: 'https://example.com/one', status: 302, method: 'HEAD', elapsedMs: 5, redirectTo: 'https://example.com/two' },
                { url: 'https://example.com/two', status: 302, method: 'HEAD', elapsedMs: 5, redirectTo: 'https://example.com/three' },
                { url: 'https://example.com/three', status: 302, method: 'HEAD', elapsedMs: 6, redirectTo: 'https://example.com/four' },
              ],
          totalElapsedMs: 21,
          traceState: state,
        }),
      });
    });

    await page.getByTestId('status-url').locator('input').fill('https://example.com/start');
    await page.getByTestId('check-url').click();
    await expect(page.getByTestId('redirect-trace')).toHaveAttribute('data-trace-state', 'loop');
    await expect(page.getByTestId('redirect-trace-notice')).toContainText('Redirect loop detected');
    await expect(page.getByTestId('final-url')).toHaveText('https://example.com/two');

    state = 'limit';
    await page.getByTestId('check-url').click();
    await expect(page.getByTestId('redirect-trace')).toHaveAttribute('data-trace-state', 'limit');
    await expect(page.getByTestId('redirect-trace-notice')).toContainText('Redirect limit reached');
    await expect(page.getByTestId('final-url')).toHaveText('https://example.com/three');
    await expect(page.getByTestId('redirect-trace')).toContainText('https://example.com/four');
    await expect(page.getByTestId('lookup-success')).toContainText('302');
  });

  test('keeps partial headers visible when the service has no numeric status', async ({ page }) => {
    await page.route('**/api/webstatus?*', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          url: 'https://example.com/partial',
          status: null,
          headers: { 'x-partial-result': 'available' },
          hops: [{ url: 'https://example.com/partial', status: null, method: 'HEAD', elapsedMs: 1 }],
          totalElapsedMs: 1,
          traceState: 'complete',
          error: 'The service returned no upstream HTTP status.',
        }),
      });
    });

    await page.getByTestId('status-url').locator('input').fill('example.com');
    await page.getByTestId('check-url').click();

    await expect(page.getByTestId('lookup-error')).toContainText('no upstream HTTP status');
    await expect(page.getByTestId('response-headers')).toContainText('x-partial-result');
    await expect(page.getByTestId('redirect-trace')).toBeVisible();
    await expect(page.getByTestId('lookup-success')).toHaveCount(0);
  });

  test('shows a transport failure separately from an upstream status', async ({ page }) => {
    await page.route('**/api/webstatus?*', async (route) => {
      await route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Unable to connect to the target site.', status: null, hops: [], traceState: 'error', totalElapsedMs: 9 }),
      });
    });

    await page.getByTestId('status-url').locator('input').fill('example.com');
    await page.getByTestId('check-url').click();

    await expect(page.getByTestId('lookup-error')).toContainText('Unable to connect');
    await expect(page.getByTestId('lookup-success')).toHaveCount(0);
    await expect(page.getByTestId('upstream-status')).toHaveCount(0);
    await expect(page.getByTestId('redirect-trace')).toHaveCount(0);
  });
});
