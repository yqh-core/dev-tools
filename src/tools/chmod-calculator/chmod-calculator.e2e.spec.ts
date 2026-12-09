import { expect, test } from '@playwright/test';

test.describe('Tool - Chmod Calculator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/chmod-calculator/');
  });

  test('starts with no permissions selected', async ({ page }) => {
    const results = page.locator('.octal-result');
    await expect(results).toHaveCount(2);
    await expect(results.nth(0)).toHaveText('000');
    await expect(results.nth(1)).toHaveText('---------');
    await expect(page.getByDisplayValue('chmod 000 path')).toBeVisible();
  });

  test('maps owner, group and public read/write/execute choices to octal and symbolic modes', async ({ page }) => {
    const checkboxes = page.getByRole('checkbox');
    await expect(checkboxes).toHaveCount(9);

    // Owner read (4), group write (2), public execute (1).
    await checkboxes.nth(0).click();
    await checkboxes.nth(4).click();
    await checkboxes.nth(8).click();

    const results = page.locator('.octal-result');
    await expect(results.nth(0)).toHaveText('421');
    await expect(results.nth(1)).toHaveText('r----w---x');
    await expect(page.getByDisplayValue('chmod 421 path')).toBeVisible();

    await checkboxes.nth(0).click();
    await checkboxes.nth(4).click();
    await checkboxes.nth(8).click();
    await expect(results.nth(0)).toHaveText('000');
    await expect(results.nth(1)).toHaveText('---------');
  });

  test('keeps the permission matrix and results within a 320px viewport', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    const checkboxes = page.getByRole('checkbox');
    await expect(checkboxes).toHaveCount(9);
    await checkboxes.nth(0).click();
    await expect(page.locator('.octal-result').nth(0)).toHaveText('400');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  });
});
