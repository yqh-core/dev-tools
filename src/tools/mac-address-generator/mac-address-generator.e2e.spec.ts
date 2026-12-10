import { type Page, expect, test } from '@playwright/test';

test.describe('P2 browser acceptance - MAC Address Generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      localStorage.setItem('isMenuCollapsed', 'true');
    });
    await page.goto('/mac-address-generator/');
  });

  const output = (page: Page) => page.getByTestId('ulids').locator('pre');
  const prefix = (page: Page) => page.getByPlaceholder('Set a prefix, e.g. 64:16:7F');

  test('generates a six-byte uppercase address with the configured default prefix', async ({ page }) => {
    await expect(page).toHaveTitle('MAC address generator - DigDevBox');
    await expect(output(page)).toHaveText(/^64:16:7F:[0-9A-F]{2}:[0-9A-F]{2}:[0-9A-F]{2}$/);
  });

  test('honors batch quantity and formats every address with the selected case and separator', async ({ page }) => {
    const quantity = page.locator('.n-input-number input');
    await expect(quantity).toHaveCount(1);
    await quantity.fill('3');
    await quantity.press('Enter');

    await page.getByRole('button', { name: 'Lowercase', exact: true }).click();
    await page.getByRole('button', { name: '-', exact: true }).click();
    await prefix(page).fill('aa:bb:cc');

    const result = output(page);
    await expect.poll(async () => (await result.innerText()).trim().split(/\r?\n/).filter(Boolean).length).toBe(3);

    const values = (await result.innerText()).trim().split(/\r?\n/).filter(Boolean);
    expect(values).toHaveLength(3);
    for (const value of values) {
      expect(value).toMatch(/^aa-bb-cc-[0-9a-f]{2}-[0-9a-f]{2}-[0-9a-f]{2}$/);
    }
  });

  test('rejects an invalid partial prefix and recovers when corrected', async ({ page }) => {
    await prefix(page).fill('GG:GG');
    await expect(page.getByText('Invalid partial MAC address', { exact: true })).toBeVisible();
    await expect(output(page)).toHaveText('');

    await prefix(page).fill('aa-bb');
    await expect(page.getByText('Invalid partial MAC address', { exact: true })).toHaveCount(0);
    await expect(output(page)).toHaveText(/^AA:BB:[0-9A-F]{2}:[0-9A-F]{2}:[0-9A-F]{2}:[0-9A-F]{2}$/);
  });

  test('copies the exact generated batch and fits a 320px viewport', async ({ page }, testInfo) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    const quantity = page.locator('.n-input-number input');
    await quantity.fill('2');
    await quantity.press('Enter');

    const result = output(page);
    await expect.poll(async () => (await result.innerText()).trim().split(/\r?\n/).filter(Boolean).length).toBe(2);
    await page.setViewportSize({ width: 320, height: 844 });
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await page.evaluate(() => window.scrollTo(0, 0));

    await page.screenshot({
      path: testInfo.outputPath('seo-p2-mac-address-generator-320.png'),
      fullPage: true,
    });

    await page.getByRole('button', { name: 'Copy', exact: true }).click();
    await expect.poll(async () => page.evaluate(async () => navigator.clipboard.readText())).toBe(await result.innerText());
  });
});
