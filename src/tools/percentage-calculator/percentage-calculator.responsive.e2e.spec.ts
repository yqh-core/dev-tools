import { expect, test } from '@playwright/test';

test.describe('Tool - Percentage calculator responsive acceptance', () => {
  for (const width of [320, 360, 390]) {
    test(`keeps the primary percentage task usable at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/percentage-calculator');

      await expect(page.getByRole('group', { name: 'Choose a percentage calculation' })).toBeVisible();
      await expect(page.getByTestId('percentage-mode-percent-of')).toBeVisible();
      await expect(page.getByTestId('percentageX').locator('input')).toBeVisible();
      await expect(page.getByTestId('percentageY').locator('input')).toBeVisible();

      await page.getByTestId('percentageX').locator('input').fill('15');
      await page.getByTestId('percentageY').locator('input').fill('80');
      await expect(page.getByTestId('percentageResult').locator('input')).toHaveValue('12');

      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));

      expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 1);
      expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport + 1);
    });
  }

  test('supports keyboard activation of another calculation mode', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/percentage-calculator');

    const percentageChange = page.getByRole('button', {
      name: 'Percentage change from old to new',
      exact: true,
    });
    await percentageChange.focus();
    await page.keyboard.press('Enter');

    const mode = page.getByTestId('percentage-mode-percentage-change');
    await expect(mode).toBeVisible();
    await expect(percentageChange).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByLabel('Old value (baseline)')).toBeVisible();
    await expect(page.getByLabel('New value')).toBeVisible();

    await page.getByLabel('Old value (baseline)').fill('80');
    await page.getByLabel('New value').fill('92');
    await expect(page.getByLabel('Percentage change (%)')).toHaveValue('15');
  });
});
