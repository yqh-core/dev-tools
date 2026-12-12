import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('SEO existing-route acceptance - Text to Binary', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/text-to-binary/');
  });

  test('uses the protected ASCII-specific page title', async ({ page }) => {
    await expect(page).toHaveTitle('Text to Binary Converter — ASCII 8-Bit Encoder & Decoder - DigDevBox');
  });

  test('encodes supported ASCII text into eight-bit groups and decodes it back', async ({ page }) => {
    await page.getByTestId('text-to-binary-input').fill('it-tools');
    await expect(page.getByTestId('text-to-binary-output')).toHaveValue('01101001 01110100 00101101 01110100 01101111 01101111 01101100 01110011');
    await page.getByTestId('binary-to-text-input').fill('01101001 01110100 00101101 01110100 01101111 01101111 01101100 01110011');
    await expect(page.getByTestId('binary-to-text-output')).toHaveValue('it-tools');
  });

  test('rejects non-ASCII text and recovers after valid ASCII is entered', async ({ page }) => {
    const input = page.getByTestId('text-to-binary-input');
    await input.fill('Hello 世界');
    await expect(page.getByText('Only basic ASCII characters (0–127) are supported.', { exact: true })).toBeVisible();
    await expect(page.getByTestId('text-to-binary-output')).toHaveValue('');

    await input.fill('Hello');
    await expect(page.getByText('Only basic ASCII characters (0–127) are supported.', { exact: true })).toHaveCount(0);
    await expect(page.getByTestId('text-to-binary-output')).toHaveValue('01001000 01100101 01101100 01101100 01101111');
  });

  test('rejects bytes outside ASCII and incomplete byte groups', async ({ page }) => {
    const input = page.getByTestId('binary-to-text-input');
    await input.fill('10000000');
    await expect(page.getByText('Binary should contain complete 8-bit ASCII groups (0–127).', { exact: true })).toBeVisible();

    await input.fill('010000011');
    await expect(page.getByText('Binary should contain complete 8-bit ASCII groups (0–127).', { exact: true })).toBeVisible();

    await input.fill('01000001');
    await expect(page.getByText('Binary should contain complete 8-bit ASCII groups (0–127).', { exact: true })).toHaveCount(0);
    await expect(page.getByTestId('binary-to-text-output')).toHaveValue('A');
  });

  test('keeps both converters inside a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('text-to-binary-input').fill('Hello');
    await page.getByTestId('binary-to-text-input').fill('01000001');
    await expect(page.getByTestId('binary-to-text-output')).toHaveValue('A');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({ path: testInfo.outputPath('seo-p2-text-to-binary-320.png'), fullPage: true });
  });
});
