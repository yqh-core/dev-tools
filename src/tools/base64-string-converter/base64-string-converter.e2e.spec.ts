import { expect, test } from '@playwright/test';

test.describe('Tool - Base64 String Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/base64-string-converter/');
  });

  test('round-trips Unicode text without losing non-ASCII characters', async ({ page }) => {
    const original = 'DigDevBox — 开发者 🌍';
    const encoded = 'RGlnRGV2Qm94IOKAlCDlvIDlj5HogIUg8J+MjQ==';

    await page.getByLabel('String to encode').fill(original);
    await expect(page.getByLabel('Base64 of string')).toHaveValue(encoded);

    await page.getByLabel('Base64 string to decode').fill(encoded);
    await expect(page.getByLabel('Decoded string')).toHaveValue(original);
  });

  test('supports URL-safe Base64 encoding and decoding', async ({ page }) => {
    const switches = page.getByRole('switch');
    await expect(switches).toHaveCount(2);

    await switches.nth(0).click();
    await page.getByLabel('String to encode').fill('ÿÿÿ');
    await expect(page.getByLabel('Base64 of string')).toHaveValue('w7_Dv8O_');

    await switches.nth(1).click();
    await page.getByLabel('Base64 string to decode').fill('w7_Dv8O_');
    await expect(page.getByLabel('Decoded string')).toHaveValue('ÿÿÿ');
  });

  test('shows invalid Base64 feedback and recovers after valid input', async ({ page }) => {
    await page.getByLabel('Base64 string to decode').fill('%%%');
    await expect(page.getByText('Invalid base64 string', { exact: true })).toBeVisible();

    await page.getByLabel('Base64 string to decode').fill('RGlnRGV2Qm94');
    await expect(page.getByText('Invalid base64 string', { exact: true })).toHaveCount(0);
    await expect(page.getByLabel('Decoded string')).toHaveValue('DigDevBox');
  });

  test('keeps the converter usable without horizontal overflow at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.getByLabel('String to encode').fill('mobile check');
    await expect(page.getByLabel('Base64 of string')).toHaveValue('bW9iaWxlIGNoZWNr');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  });
});
