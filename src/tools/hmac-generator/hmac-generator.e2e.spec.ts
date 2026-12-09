import { expect, test } from '@playwright/test';

test.describe('Tool - HMAC Generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/hmac-generator/');
  });

  async function chooseSelectOptionWithKeyboard(
    page: import('@playwright/test').Page,
    label: string,
    initialOption: string,
    optionIndex: number,
    expectedOption: string,
  ) {
    const labelElement = page.getByText(label, { exact: true });
    const labelRow = labelElement.locator('xpath=..');
    const selectRoot = labelRow.locator('.c-select');
    const control = selectRoot.locator('.c-select-input');
    const dropdown = selectRoot.locator('.c-select-dropdown');
    const highlightedOption = dropdown.locator('.c-select-dropdown-option.hover');

    await expect(control).toHaveText(label === 'Hashing function' ? 'SHA256' : 'Hexadecimal (base 16)');
    await control.focus();
    await control.press('Enter');

    await expect(dropdown).toBeVisible();
    await expect(highlightedOption).toHaveText(initialOption);

    for (let index = 0; index < optionIndex; index++) {
      await control.press('ArrowDown');
    }

    await expect(highlightedOption).toHaveText(expectedOption);
    await control.press('Enter');
    await expect(dropdown).toBeHidden();
    await expect(control).toHaveText(expectedOption);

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

    await chooseSelectOptionWithKeyboard(page, 'Hashing function', 'MD5', 2, 'SHA1');
    await expect(page.getByLabel('HMAC of your text')).toHaveValue(
      'de7c9b85b8b78aa6bc8a7a36f70a90701c9db4d9',
    );
  });

  test('switches output to URL-safe Base64 with keyboard interaction', async ({ page }) => {
    await page.getByLabel('Plain text to compute the hash').fill('The quick brown fox jumps over the lazy dog');
    await page.getByLabel('Secret key').fill('key');

    await chooseSelectOptionWithKeyboard(page, 'Output encoding', 'Binary (base 2)', 3, 'Base64-url (base 64 with url safe chars)');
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
