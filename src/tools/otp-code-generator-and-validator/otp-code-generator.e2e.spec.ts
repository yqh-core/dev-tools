import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('Tool - OTP code generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      Date.now = () => 1609477200000; // Jan 1, 2021
    });
    await page.goto('/otp-generator');
  });

  test('Has title', async ({ page }) => {
    await expect(page).toHaveTitle('TOTP Code Generator — 6-Digit Codes & QR - DigDevBox');
  });

  test('Secret hexa value is computed from provided secret', async ({ page }) => {
    await page.getByPlaceholder('Paste your TOTP secret...').fill('ITTOOLS');

    const secretInHex = await page.getByPlaceholder('Secret in hex will be displayed here').inputValue();

    expect(secretInHex).toEqual('44e6e72e02');
  });

  test('OTP a generated from the provided secret', async ({ page }) => {
    await page.getByPlaceholder('Paste your TOTP secret...').fill('ITTOOLS');

    const previousOtp = await page.getByTestId('previous-otp').innerText();
    const currentOtp = await page.getByTestId('current-otp').innerText();
    const nextOtp = await page.getByTestId('next-otp').innerText();

    expect(previousOtp.trim()).toEqual('028034');
    expect(currentOtp.trim()).toEqual('162195');
    expect(nextOtp.trim()).toEqual('452815');
  });

  test('You can generate a new random secret', async ({ page }) => {
    const initialSecret = await page.getByPlaceholder('Paste your TOTP secret...').inputValue();
    await page
      .locator('div')
      .filter({ hasText: /^Secret$/ })
      .getByRole('button')
      .click();

    const newSecret = await page.getByPlaceholder('Paste your TOTP secret...').inputValue();

    expect(newSecret).not.toEqual(initialSecret);
    expect(newSecret).toMatch(/^[A-Z2-7]{16}$/);
  });

  test('keeps TOTP codes, QR setup and the key URI usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByPlaceholder('Paste your TOTP secret...').fill('JBSWY3DPEHPK3PXP');

    await expect(page.getByPlaceholder('Secret in hex will be displayed here'))
      .toHaveValue('48656c6c6f21deadbeef');
    await expect(page.getByTestId('current-otp')).toHaveText(/^\s*\d{6}\s*$/);
    await expect(page.locator('a[href^="otpauth://totp/"]'))
      .toHaveAttribute('href', /secret=JBSWY3DPEHPK3PXP/);
    await expect(page.getByRole('link', { name: 'Open Key URI in new tab' })).toBeVisible();
    await expect(page.locator('.n-image img')).toHaveAttribute('src', /^data:image\//);
    await expectNoHorizontalOverflow(page);

    await page.screenshot({
      path: testInfo.outputPath('seo-p1-otp-generator-320.png'),
      fullPage: true,
    });
  });
});
