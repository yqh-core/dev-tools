import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - Bcrypt Hash Generator & Checker', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/bcrypt/');
  });

  test('generates a bcrypt hash and verifies a matching plaintext value', async ({ page }) => {
    await expect(page).toHaveTitle('Bcrypt Hash Generator & Checker - DigDevBox');
    const plaintext = 'digdevbox-acceptance-secret';
    await page.getByPlaceholder('Your string to bcrypt...').fill(plaintext);

    const hashField = page.locator('input[readonly]').first();
    await expect(hashField).toHaveValue(/^\$2[aby]\$10\$/);
    const hash = await hashField.inputValue();
    expect(hash).toHaveLength(60);

    await page.getByPlaceholder('Your string to compare...').fill(plaintext);
    await page.getByPlaceholder('Your hash to compare...').fill(hash);
    await expect(page.locator('.compare-result')).toHaveText('Yes');

    await page.getByPlaceholder('Your string to compare...').fill('different plaintext');
    await expect(page.locator('.compare-result')).toHaveText('No');
  });

  test('changes the bcrypt output when the source plaintext changes', async ({ page }) => {
    const source = page.getByPlaceholder('Your string to bcrypt...');
    const hashField = page.locator('input[readonly]').first();

    await source.fill('first input');
    await expect(hashField).toHaveValue(/^\$2[aby]\$10\$/);
    const firstHash = await hashField.inputValue();

    await source.fill('second input');
    await expect(hashField).toHaveValue(/^\$2[aby]\$10\$/);
    const secondHash = await hashField.inputValue();
    expect(secondHash).not.toEqual(firstHash);
    expect(secondHash).toHaveLength(60);
  });

  test('keeps hash generation and comparison controls within a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByPlaceholder('Your string to bcrypt...').fill('responsive check');
    await expect(page.locator('input[readonly]').first()).toHaveValue(/^\$2[aby]\$10\$/);
    await expect(page.getByPlaceholder('Your string to compare...')).toBeVisible();
    await expect(page.getByPlaceholder('Your hash to compare...')).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-bcrypt-320.png'),
      fullPage: true,
    });
  });
});
