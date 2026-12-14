import { expect, test } from '@playwright/test';

const EXPRESSION_PLACEHOLDER = 'Your math expression (ex: 2*sqrt(6) )...';
const INVALID_EXPRESSION_MESSAGE = 'Invalid expression. Please check your input.';

test.describe('Tool - Math evaluator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/math-evaluator/');
  });

  test('evaluates common functions and constants', async ({ page }) => {
    const expression = page.getByRole('textbox', { name: 'Math expression', exact: true });
    const resultCard = page.locator('.c-card').filter({ hasText: 'Result' });

    await expect(expression).toBeVisible();
    await expression.fill('sqrt(81) + abs(-3)');
    await expect(resultCard).toContainText('Result 12');

    await expression.fill('sin(pi / 2)');
    await expect(resultCard).toContainText('Result 1');
  });

  test('shows invalid-expression feedback and recovers on valid input', async ({ page }) => {
    const expression = page.getByRole('textbox', { name: 'Math expression', exact: true });
    const resultCard = page.locator('.c-card').filter({ hasText: 'Result' });

    await expression.fill('2 +');
    await expect(page.getByText(INVALID_EXPRESSION_MESSAGE, { exact: true })).toBeVisible();

    await expression.fill('3 * 4');
    await expect(page.getByText(INVALID_EXPRESSION_MESSAGE, { exact: true })).toHaveCount(0);
    await expect(resultCard).toContainText('Result 12');
  });

  test('returns fractional results and restores the empty state when cleared', async ({ page }) => {
    const expression = page.getByRole('textbox', { name: 'Math expression', exact: true });
    const resultCard = page.locator('.c-card').filter({ hasText: 'Result' });

    await expression.fill('2^-2');
    await expect(resultCard).toContainText('Result 0.25');

    await expression.fill('');
    await expect(page.getByText(INVALID_EXPRESSION_MESSAGE, { exact: true })).toHaveCount(0);
    await expect(resultCard).toHaveCount(0);
  });

  test('keeps the existing input usable without horizontal overflow at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    const expression = page.getByRole('textbox', { name: 'Math expression', exact: true });

    await expect(expression).toBeVisible();
    await expression.fill('sqrt(144)');
    await expect(page.locator('.c-card').filter({ hasText: 'Result' })).toContainText('Result 12');

    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
  });
});
