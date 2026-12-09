import { expect, test } from '@playwright/test';

test.describe('Tool - HMAC Generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/hmac-generator/');
  });

  test('matches a standard HMAC-SHA256 test vector', async ({ page }) => {
    await page.getByLabel('Plain text to compute the hash').fill('The quick brown fox jumps over the lazy dog');
    await page.getByLabel('Secret key').fill('key');

    await expect(page.getByLabel('HMAC of your text')).toHaveValue(
      'f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8',
    );
  });

  test('switches the digest algorithm and recalculates with the SHA1 test vector', async ({ page }) => {
    await page.getByLabel('Plain text to compute the hash').fill('The quick brown fox jumps over the lazy dog');
    await page.getByLabel('Secret key').fill('key');

    const algorithm = page.locator('.c-select-input').nth(0);
    await algorithm.click();
    await page.locator('.c-select-dropdown-option').filter({ hasText: /^SHA1$/ }).click();

    await expect(page.getByLabel('HMAC of your text')).toHaveValue(
      'de7c9b85b8b78aa6bc8a7a36f70a90701c9db4d9',
    );
  });

  test('switches output to URL-safe Base64 and preserves the standard digest value', async ({ page }) => {
    await page.getByLabel('Plain text to compute the hash').fill('The quick brown fox jumps over the lazy dog');
    await page.getByLabel('Secret key').fill('key');

    const encoding = page.locator('.c-select-input').nth(1);
    await encoding.click();
    await page.locator('.c-select-dropdown-option').filter({ hasText: /^Base64-url/ }).click();

    await expect(page.getByLabel('HMAC of your text')).toHaveValue(
      /^97yD9DBThCSxMpjmqm-xQ-9NWaFJRhdZl0edvC0aPNg=?$/,
    );
  });

  test('recalculates when the secret changes and keeps the copy control available', async ({ page }) => {
    const message = page.getByLabel('Plain text to compute the hash');
    const secret = page.getByLabel('Secret key');
    const output = page.getByLabel('HMAC of your text');

    await message.fill('message');
    await secret.fill('first-secret');
    const firstDigest = await output.inputValue();

    await secret.fill('second-secret');
    await expect(output).not.toHaveValue(firstDigest);
    await expect(page.getByRole('button', { name: 'Copy HMAC' })).toBeVisible();
  });

  test('keeps the HMAC workflow within a 320px viewport', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.getByLabel('Plain text to compute the hash').fill('mobile check');
    await page.getByLabel('Secret key').fill('key');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await expect(page.getByLabel('HMAC of your text')).not.toBeEmpty();
  });
});
