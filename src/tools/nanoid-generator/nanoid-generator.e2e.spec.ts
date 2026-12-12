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
    const fields = page.locator('.n-input-number input');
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

  test('explains the minimum custom alphabet size and normalizes duplicate characters', async ({ page }) => {
    const alphabet = page.getByPlaceholder('Leave empty to use the preset above', { exact: true });
    const refresh = page.getByTestId('refresh');
    const output = page.getByTestId('nanoids');

    await alphabet.fill('a');

    await expect(page.getByText('Needs at least two distinct characters.', { exact: true })).toBeVisible();
    await expect(refresh).toBeDisabled();
    await expect(output).toHaveCount(0);

    await alphabet.fill('aab');
    await expect(page.getByText('Needs at least two distinct characters.', { exact: true })).toHaveCount(0);
    await expect(page.getByText('2 characters in the alphabet, about 21 bits of entropy per ID.', { exact: true })).toBeVisible();
    await refresh.click();

    const values = (await output.locator('pre').innerText()).trim().split(/\r?\n/);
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
