import { expect, test } from '@playwright/test';

test.describe('Roman Numeral Converter existing-route acceptance', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/roman-numeral-converter/');
  });

  const romanCard = (page: import('@playwright/test').Page) => page.locator('.c-card').nth(1);
  const romanInput = (page: import('@playwright/test').Page) => romanCard(page).getByPlaceholder('Input text');
  const arabicResult = (page: import('@playwright/test').Page) => romanCard(page).locator('.result');
  const copyArabicButton = (page: import('@playwright/test').Page) => romanCard(page).getByRole('button', { name: 'Copy', exact: true });

  test('rejects blank and malformed Roman input, then recovers for a valid numeral', async ({ page }) => {
    const input = romanInput(page);
    const result = arabicResult(page);
    const copy = copyArabicButton(page);

    await expect(input).toHaveValue('XLII');
    await expect(result).toHaveText('42');
    await expect(copy).toBeEnabled();

    await input.fill('');
    await expect(result).toHaveText('');
    await expect(romanCard(page).locator('.feedback')).toContainText('not a valid roman number');
    await expect(copy).toBeDisabled();

    await input.fill('IIV');
    await expect(result).toHaveText('');
    await expect(copy).toBeDisabled();

    await input.fill('XLII');
    await expect(result).toHaveText('42');
    await expect(romanCard(page).locator('.feedback')).toHaveCount(0);
    await expect(copy).toBeEnabled();
  });

  test('copies the converted Arabic numeral rather than a reactive object string', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    await romanInput(page).fill('XLII');
    await expect(arabicResult(page)).toHaveText('42');
    await copyArabicButton(page).click();

    await expect.poll(async () => page.evaluate(async () => navigator.clipboard.readText())).toBe('42');
  });

  test('keeps both conversion cards usable without horizontal overflow at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await expect(romanInput(page)).toHaveValue('XLII');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('seo-p2-roman-numeral-converter-320.png'),
      fullPage: true,
    });
  });
});
