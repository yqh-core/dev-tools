import { type Page, expect, test } from '@playwright/test';

async function prepareBrowser(page: Page) {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}

test.describe('P1 browser acceptance - WHOIS / RDAP lookup', () => {
  test('normalizes a pasted URL and renders the mocked same-origin RDAP response', async ({ page }, testInfo) => {
    await prepareBrowser(page);
    const requestedUrls: string[] = [];
    await page.route('**/api/whois*', async (route) => {
      requestedUrls.push(route.request().url());
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          raw: 'Domain Name: EXAMPLE.COM\\nRegistrar: Example Registrar\\nDomain Status: active',
        }),
      });
    });
    await page.goto('/whois-lookup/');

    const input = page.getByPlaceholder('Enter a domain, e.g. example.com');
    await input.fill('https://EXAMPLE.com:443/path?source=test');
    await page.getByRole('button', { name: 'Query WHOIS' }).click();

    await expect(page.locator('pre').filter({ hasText: 'Registrar: Example Registrar' })).toBeVisible();
    expect(requestedUrls).toHaveLength(1);
    expect(new URL(requestedUrls[0]).pathname).toBe('/api/whois');
    expect(new URL(requestedUrls[0]).searchParams.get('domain')).toBe('EXAMPLE.com');

    const sizes = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(sizes.document).toBeLessThanOrEqual(sizes.viewport);
    await page.screenshot({ path: testInfo.outputPath('p1-whois-lookup-320.png'), fullPage: false });

    // The input's clearable control and the result's Clear action share a label.
    // The latter is rendered after the input and is the action that clears the mocked result.
    await page.getByRole('button', { name: 'Clear' }).last().click();
    await expect(page.locator('pre').filter({ hasText: 'Registrar: Example Registrar' })).toHaveCount(0);
  });
});
