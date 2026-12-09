import { expect, test } from '@playwright/test';

test.describe('Tool - Nano ID Generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/nanoid-generator/');
  });

  test('generates the default quantity of 21-character URL-safe IDs', async ({ page }) => {
    const output = page.getByTestId('nanoids').locator('pre');
    const values = (await output.innerText()).trim().split(/\r?\n/);

    expect(values).toHaveLength(5);
    for (const value of values) {
      expect(value).toHaveLength(21);
      expect(value).toMatch(/^[A-Za-z0-9_-]+$/);
    }
  });

  test('applies custom length and quantity settings', async ({ page }) => {
    const fields = page.getByRole('spinbutton');
    await expect(fields).toHaveCount(2);

    await fields.nth(0).fill('12');
    await fields.nth(1).fill('3');
    await page.getByTestId('refresh').click();

    const values = (await page.getByTestId('nanoids').locator('pre').innerText()).trim().split(/\r?\n/);
    expect(values).toHaveLength(3);
    for (const value of values) {
      expect(value).toHaveLength(12);
      expect(value).toMatch(/^[A-Za-z0-9_-]+$/);
    }
  });

  test('rejects a one-character alphabet and uses distinct custom characters after correction', async ({ page }) => {
    const alphabet = page.getByPlaceholder('Leave empty to use the preset above', { exact: true });
    await alphabet.fill('a');

    await expect(page.getByText('Add at least two distinct characters', { exact: true })).toBeVisible();
    await expect(page.getByTestId('refresh')).toBeDisabled();
    await expect(page.getByTestId('nanoids')).toHaveCount(0);

    await alphabet.fill('aab');
    await expect(page.getByText('Add at least two distinct characters', { exact: true })).toHaveCount(0);
    await page.getByTestId('refresh').click();

    const values = (await page.getByTestId('nanoids').locator('pre').innerText()).trim().split(/\r?\n/);
    expect(values).toHaveLength(5);
    for (const value of values) {
      expect(value).toHaveLength(21);
      expect(value).toMatch(/^[ab]+$/);
    }
  });

  test('keeps generated output within a 320px viewport', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await expect(page.getByTestId('nanoids')).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  });
});
