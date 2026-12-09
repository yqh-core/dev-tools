import { expect, test } from '@playwright/test';

test.describe('Tool - HMAC Generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/hmac-generator/');
  });

  async function chooseSelectOptionWithKeyboard(page: import('@playwright/test').Page, selectIndex: number, optionIndex: number) {
    const control = page.locator('.c-select-input').nth(selectIndex);
    await control.focus();
    await control.press('Enter');

    for (let index = 0; index < optionIndex; index++) {
      await control.press('ArrowDown');
    }

    await control.press('Enter');
    return control;
  }

  test('matches a standard HMAC-SHA256 test vector', async ({ page }) => {
    await page.getByLabel('Plain text to compute the hash').fill('The quick brown fox jumps over the lazy dog');
    await page.getByLabel('Secret key').fill('key');

    await expect(page.getByLabel('HMAC of your text')).toHaveValue(
      'f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8',
    );
  });

  test('switches the digest algorithm with keyboard interaction and matches the SHA1 vector', async ({ page }) => {
    await page.getByLabel('Plain text to compute the hash').fill('The quick brown fox jumps over the lazy dog');
    await page.getByLabel('Secret key').fill('key');

    const algorithm = await chooseSelectOptionWithKeyboard(page, 0, 2);
    await expect(algorithm).toContainText('SHA1');
    await expect(page.getByLabel('HMAC of your text')).toHaveValue(
      'de7c9b85b8b78aa6bc8a7a36f70a90701c9db4d9',
    );
  });

  test('switches output to URL-safe Base64 with keyboard interaction', async ({ page }) => {
    await page.getByLabel('Plain text to compute the hash').fill('The quick brown fox jumps over the lazy dog');
    await page.getByLabel('Secret key').fill('key');

    const encoding = await chooseSelectOptionWithKeyboard(page, 1, 3);
    await expect(encoding).toContainText('Base64-url');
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
