import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('SEO existing-route acceptance - Color Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/color-converter/');
  });

  test('uses the protected, intent-specific page title', async ({ page }) => {
    await expect(page).toHaveTitle('Color Converter — HEX, RGB, HSL, HWB, LCH and CMYK - DigDevBox');
  });

  test('converts a CSS color name into the supported formats', async ({ page }) => {
    await page.getByTestId('input-name').fill('olive');
    await expect(page.getByTestId('input-name')).toHaveValue('olive');
    await expect(page.getByTestId('input-hex')).toHaveValue('#808000');
    await expect(page.getByTestId('input-rgb')).toHaveValue('rgb(128, 128, 0)');
    await expect(page.getByTestId('input-hsl')).toHaveValue('hsl(60, 100%, 25%)');
    await expect(page.getByTestId('input-hwb')).toHaveValue('hwb(60 0% 50%)');
    await expect(page.getByTestId('input-cmyk')).toHaveValue('device-cmyk(0% 0% 100% 50%)');
    await expect(page.getByTestId('input-lch')).toHaveValue('lch(52.15% 56.81 99.57)');
  });

  test('propagates edits from a color format back into every other format', async ({ page }) => {
    await page.getByTestId('input-hex').fill('#ff0000');
    await expect(page.getByTestId('input-name')).toHaveValue('red');
    await expect(page.getByTestId('input-rgb')).toHaveValue('rgb(255, 0, 0)');
    await expect(page.getByTestId('input-hsl')).toHaveValue('hsl(0, 100%, 50%)');
    await expect(page.getByTestId('input-hwb')).toHaveValue('hwb(0 0% 0%)');
  });

  test('shows invalid-format feedback and recovers after a valid color is entered', async ({ page }) => {
    const hex = page.getByTestId('input-hex');
    await hex.fill('not-a-color');
    await expect(page.getByText('Invalid hex format.', { exact: true })).toBeVisible();

    await hex.fill('#00ff00');
    await expect(page.getByText('Invalid hex format.', { exact: true })).toHaveCount(0);
    await expect(page.getByTestId('input-rgb')).toHaveValue('rgb(0, 255, 0)');
    await expect(page.getByTestId('input-name')).toHaveValue('lime');
  });

  test('keeps all format inputs inside a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('input-hex').fill('#123456');
    await expect(page.getByTestId('input-rgb')).toHaveValue('rgb(18, 52, 86)');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({ path: testInfo.outputPath('seo-p2-color-converter-320.png'), fullPage: true });
  });
});
