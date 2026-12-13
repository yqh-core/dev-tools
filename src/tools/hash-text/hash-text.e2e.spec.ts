import { type Page, expect, test } from '@playwright/test';

async function chooseOption(page: Page, labelText: string, optionLabel: string) {
  const label = page.getByText(labelText, { exact: true });
  await expect(label).toHaveCount(1);
  const select = label.locator('xpath=..').locator('.c-select');
  await expect(select).toHaveCount(1);
  await select.locator('.c-select-input').click();

  const option = select.locator('.c-select-dropdown-option').filter({ hasText: optionLabel });
  await expect(option).toBeVisible();
  await option.click();
  await expect(select.locator('.c-select-input')).toHaveText(optionLabel);
}

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P2 existing-route acceptance - Hash Text', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/hash-text/');
  });

  test('computes known MD5 and SHA-256 reference vectors in the browser', async ({ page }) => {
    await page.getByLabel('Your text to hash:').fill('abc');

    await expect(page.getByTestId('hash-text-md5')).toHaveValue('900150983cd24fb0d6963f7d28e17f72');
    await expect(page.getByTestId('hash-text-sha256')).toHaveValue('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    await expect(page.getByTestId('hash-text-md5-16')).toHaveValue('3cd24fb0d6963f7d');
  });

  test('limits digest casing to Hex and preserves Base64 values exactly', async ({ page }) => {
    await page.getByLabel('Your text to hash:').fill('abc');
    await chooseOption(page, 'Digest letter case', 'Uppercase (A-F)');
    await expect(page.getByTestId('hash-text-md5')).toHaveValue('900150983CD24FB0D6963F7D28E17F72');
    await expect(page.getByTestId('hash-text-md5-16')).toHaveValue('3CD24FB0D6963F7D');

    await chooseOption(page, 'Digest encoding', 'Base64 (base 64)');
    await expect(page.getByTestId('hash-text-md5')).toHaveValue('kAFQmDzST7DWlj99KOF/cg==');
    await expect(page.getByText('Digest letter case', { exact: true })).toHaveCount(0);

    await chooseOption(page, 'Digest encoding', 'Base64url (base 64 with url safe chars)');
    await expect(page.getByTestId('hash-text-md5')).toHaveValue('kAFQmDzST7DWlj99KOF_cg');
    await expect(page.getByTestId('hash-text-md5-16')).toHaveCount(0);
  });

  test('renders the MD5 digest as a complete 128-bit binary string', async ({ page }) => {
    await page.getByLabel('Your text to hash:').fill('abc');
    await chooseOption(page, 'Digest encoding', 'Binary (base 2)');

    const binary = await page.getByTestId('hash-text-md5').inputValue();
    expect(binary).toMatch(/^[01]{128}$/);
    await expect(page.getByText('Digest letter case', { exact: true })).toHaveCount(0);
    await expect(page.getByTestId('hash-text-md5-16')).toHaveCount(0);
  });

  test('keeps hash input and digest controls usable at 320px without overflow', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByLabel('Your text to hash:').fill('abc');
    await expect(page.getByTestId('hash-text-md5')).toHaveValue('900150983cd24fb0d6963f7d28e17f72');
    await expectNoHorizontalOverflow(page);

    await page.screenshot({
      path: testInfo.outputPath('seo-p2-hash-text-320.png'),
      fullPage: true,
    });
  });
});
