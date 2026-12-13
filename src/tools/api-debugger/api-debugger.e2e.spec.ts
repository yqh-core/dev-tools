import { expect, test } from '@playwright/test';

test.describe('API Debugger existing SEO route', () => {
  test('imports a cURL command into the request builder without sending it', async ({ page }) => {
    const relayRequests: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === '/api/apiproxy') {
        relayRequests.push(request.url());
      }
    });

    await page.goto('/api-debugger/');
    await page.getByTestId('curl-input').locator('textarea').fill(
      'curl -X POST https://api.example.com/login -H \'Content-Type: application/json\' -d \'{"u":"a","p":"b"}\'',
    );
    await page.getByTestId('curl-import').click();

    await expect(page.getByTestId('url-input').locator('input')).toHaveValue('https://api.example.com/login');
    await expect(page.getByTestId('body-input').locator('textarea')).toHaveValue('{"u":"a","p":"b"}');
    await expect(page.getByTestId('banner')).toContainText('cURL imported into the request builder.');
    expect(relayRequests).toEqual([]);
  });

  test('sends through the same-origin relay, runs a status assertion and renders the response at 320px', async ({ page }, testInfo) => {
    const relayedPayloads: Record<string, unknown>[] = [];
    await page.setViewportSize({ width: 320, height: 844 });
    await page.route('**/api/apiproxy', async (route) => {
      relayedPayloads.push(route.request().postDataJSON() as Record<string, unknown>);
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          url: 'https://api.example.test/v1/users',
          status: 200,
          statusText: 'OK',
          headers: { 'content-type': 'application/json' },
          body: '{"data":{"id":7}}',
          elapsedMs: 12,
        }),
      });
    });

    await page.goto('/api-debugger/');
    await page.getByTestId('url-input').locator('input').fill('https://api.example.test/v1/users');
    await page.getByTestId('snippet-status').click();
    await page.getByTestId('send-btn').click();

    await expect(page.getByTestId('resp-status')).toContainText('200 OK');
    await expect(page.getByTestId('test-summary')).toHaveText('Tests: 1/1 passed');
    await expect(page.getByTestId('resp-body').getByTestId('area-content')).toContainText('"id":7');
    expect(relayedPayloads).toHaveLength(1);
    expect(relayedPayloads[0]).toMatchObject({
      method: 'GET',
      url: 'https://api.example.test/v1/users',
    });

    const dimensions = await page.evaluate(() => ({
      viewportWidth: document.documentElement.clientWidth,
      documentWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await page.screenshot({
      path: testInfo.outputPath('seo-api-debugger-320.png'),
      fullPage: true,
    });
  });

  test('fails closed on unresolved variables before contacting the relay', async ({ page }) => {
    const relayRequests: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === '/api/apiproxy') {
        relayRequests.push(request.url());
      }
    });

    await page.goto('/api-debugger/');
    await page.getByTestId('url-input').locator('input').fill('https://{{HOST}}/v1/users');
    await page.getByTestId('send-btn').click();

    await expect(page.getByTestId('send-error')).toContainText('Missing variables: HOST');
    expect(relayRequests).toEqual([]);
  });

  test('shows a relay failure without presenting a successful response', async ({ page }) => {
    await page.route('**/api/apiproxy', async (route) => {
      await route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Mock relay failure' }),
      });
    });

    await page.goto('/api-debugger/');
    await page.getByTestId('url-input').locator('input').fill('https://api.example.test/unavailable');
    await page.getByTestId('send-btn').click();

    await expect(page.getByTestId('send-error')).toHaveText('Mock relay failure');
    await expect(page.getByTestId('resp-status')).toHaveCount(0);
  });
});
