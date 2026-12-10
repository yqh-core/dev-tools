import { type Page, expect, test } from '@playwright/test';

test.describe('P2 browser acceptance - IPv4 Address Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      localStorage.setItem('isMenuCollapsed', 'true');
    });
    await page.goto('/ipv4-address-converter/');
  });

  const input = (page: Page) => page.getByPlaceholder('The ipv4 address...');
  const outputs = (page: Page) => page.getByPlaceholder('Set a correct ipv4 address', { exact: true });

  test('converts one IPv4 address into exact decimal, hexadecimal, binary and IPv4-mapped IPv6 forms', async ({ page }) => {
    await input(page).fill('192.168.1.1');

    const result = outputs(page);
    await expect(result).toHaveCount(5);
    await expect(result.nth(0)).toHaveValue('3232235777');
    await expect(result.nth(1)).toHaveValue('C0A80101');
    await expect(result.nth(2)).toHaveValue('11000000101010000000000100000001');
    await expect(result.nth(3)).toHaveValue('0000:0000:0000:0000:0000:ffff:c0a8:0101');
    await expect(result.nth(4)).toHaveValue('::ffff:c0a8:0101');
  });

  test('hides stale conversions for invalid IPv4 input and recovers on a valid address', async ({ page }) => {
    await input(page).fill('192.168.1.256');
    await expect(page.getByText('Invalid ipv4 address', { exact: true })).toBeVisible();

    const result = outputs(page);
    for (let index = 0; index < 5; index++) {
      await expect(result.nth(index)).toHaveValue('');
    }

    await input(page).fill('10.0.0.1');
    await expect(result.nth(0)).toHaveValue('167772161');
    await expect(result.nth(1)).toHaveValue('0A000001');
  });

  test('keeps the converter usable at 320px without horizontal document overflow', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await input(page).fill('255.255.255.255');
    await expect(outputs(page).nth(0)).toHaveValue('4294967295');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: testInfo.outputPath('seo-p2-ipv4-address-converter-320.png'),
      fullPage: true,
    });
  });
});
