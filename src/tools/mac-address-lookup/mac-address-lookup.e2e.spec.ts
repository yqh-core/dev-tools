import { type Page, expect, test } from '@playwright/test';

test.describe('P1 browser acceptance - MAC Vendor Lookup', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      localStorage.setItem('isMenuCollapsed', 'true');
    });
  });

  const visit = async (page: Page) => page.goto('/mac-address-lookup/');
  const input = (page: Page) => page.getByPlaceholder('Type a MAC address');
  const copyButton = (page: Page) => page.getByRole('button', { name: 'Copy vendor info', exact: true });
  const knownVendor = (page: Page) => page.getByText(/Cisco Systems, Inc/i);

  test('loads a known OUI record and enables copying', async ({ page }) => {
    await visit(page);

    await expect(knownVendor(page)).toBeVisible();
    await expect(copyButton(page)).toBeEnabled();
  });

  test('shows unknown only after the database is ready and disables copying', async ({ page }) => {
    await visit(page);
    await expect(knownVendor(page)).toBeVisible();

    await input(page).fill('02:00:00:12:34:56');

    await expect(page.getByText('Unknown vendor for this address', { exact: true })).toBeVisible();
    await expect(copyButton(page)).toBeDisabled();
  });

  test('shows a retry action after an OUI chunk failure and recovers on retry', async ({ page }) => {
    let failedOUIChunk = false;
    // Keep fault injection on first-party Vite chunks. A catch-all JavaScript
    // route also intercepts third-party scripts that may outlive page teardown.
    await page.route('**/assets/*.js*', async (route) => {
      const response = await route.fetch();
      const source = await response.text();
      const isOUIChunk = source.includes('203706') || source.includes('Cisco Systems, Inc');

      if (!failedOUIChunk && isOUIChunk) {
        failedOUIChunk = true;
        await route.abort('failed');
        return;
      }

      await route.fulfill({ response });
    });

    await visit(page);

    await expect(page.getByRole('alert')).toContainText('Vendor data could not be loaded. Reload this page to retry.');
    expect(failedOUIChunk).toBe(true);
    await expect(page.getByRole('button', { name: 'Reload and retry', exact: true })).toBeEnabled();

    await Promise.all([
      page.waitForNavigation(),
      page.getByRole('button', { name: 'Reload and retry', exact: true }).click(),
    ]);

    await expect(knownVendor(page)).toBeVisible();
    await expect(copyButton(page)).toBeEnabled();
  });

  test('fits a 320px viewport without horizontal overflow', async ({ page }, testInfo) => {
    await visit(page);
    await expect(knownVendor(page)).toBeVisible();

    await page.setViewportSize({ width: 320, height: 844 });
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-mac-address-lookup-320.png'),
      fullPage: true,
    });
  });
});
