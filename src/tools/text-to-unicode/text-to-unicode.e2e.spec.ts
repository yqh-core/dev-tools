import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('SEO existing-route acceptance - Text to Unicode', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/text-to-unicode/');
  });

  test('uses the protected HTML-reference and code-point page title', async ({ page }) => {
    await expect(page).toHaveTitle('Text to Unicode Converter — Decimal HTML References & Code Points - DigDevBox');
  });

  test('preserves the existing UTF-16 HTML numeric-reference contract', async ({ page }) => {
    await page.getByTestId('text-to-unicode-input').fill('A😀');
    await expect(page.getByTestId('text-to-unicode-output')).toHaveValue('&#65;&#55357;&#56832;');
    await page.getByTestId('unicode-to-text-input').fill('&#65;&#55357;&#56832;');
    await expect(page.getByTestId('unicode-to-text-output')).toHaveValue('A😀');
  });

  test('converts CJK and emoji to Unicode scalar code points with a configurable separator', async ({ page }) => {
    await page.getByTestId('text-to-codes-input').fill('中文😀A');
    await expect(page.getByTestId('text-to-codes-output')).toHaveValue('20013, 25991, 128512, 65');
    await page.getByLabel('Separator').fill('|');
    await expect(page.getByTestId('text-to-codes-output')).toHaveValue('20013|25991|128512|65');
  });

  test('decodes mixed separators and skips out-of-range code points', async ({ page }) => {
    await page.getByTestId('codes-to-text-input').fill('20013, 25991|128512\n65');
    await expect(page.getByTestId('codes-to-text-output')).toHaveValue('中文😀A');
    await page.getByTestId('codes-to-text-input').fill('999999999, 65');
    await expect(page.getByTestId('codes-to-text-output')).toHaveValue('A');
  });

  test('keeps the HTML-reference and scalar-code-point workflows inside a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('text-to-codes-input').fill('中文😀A');
    await expect(page.getByTestId('text-to-codes-output')).toHaveValue('20013, 25991, 128512, 65');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({ path: testInfo.outputPath('seo-p2-text-to-unicode-320.png'), fullPage: true });
  });
});
