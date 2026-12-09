import { expect, test } from '@playwright/test';

const EXPRESSION_PLACEHOLDER = 'Your math expression (ex: 2*sqrt(6) )...';
const INVALID_EXPRESSION_MESSAGE = 'Invalid expression. Please check your input.';

test.describe('Tool - Math evaluator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/math-evaluator/');
  });

  test('exposes a named expression textbox and evaluates common math functions', async ({ page }) => {
    const expression = page.getByRole('textbox', { name: 'Math expression', exact: true });

    await expect(expression).toBeVisible();
    await expect(expression).toHaveAttribute('placeholder', EXPRESSION_PLACEHOLDER);

    await expression.fill('sqrt(81) + abs(-3)');
    await expect(page.locator('.c-card').filter({ hasText: 'Result' })).toHaveText(/^Result\\s+12$/);

    await expression.fill('sin(pi / 2)');
    await expect(page.locator('.c-card').filter({ hasText: 'Result' })).toHaveText(/^Result\\s+1(?:\\.0+)?$/);
  });

  test('shows invalid-expression feedback and recovers on the next valid input', async ({ page }) => {
    const expression = page.getByRole('textbox', { name: 'Math expression', exact: true });

    await expression.fill('2 +');
    await expect(page.getByText(INVALID_EXPRESSION_MESSAGE, { exact: true })).toBeVisible();

    await expression.fill('3 * 4');
    await expect(page.getByText(INVALID_EXPRESSION_MESSAGE, { exact: true })).toHaveCount(0);
    await expect(page.locator('.c-card').filter({ hasText: 'Result' })).toHaveText(/^Result\\s+12$/);
  });

  test('handles fractional values and returns to an empty state when cleared', async ({ page }) => {
    const expression = page.getByRole('textbox', { name: 'Math expression', exact: true });

    await expression.fill('2^-2');
    await expect(page.locator('.c-card').filter({ hasText: 'Result' })).toHaveText(/^Result\\s+0\\.25$/);

    await expression.fill('');
    await expect(page.getByText(INVALID_EXPRESSION_MESSAGE, { exact: true })).toHaveCount(0);
    await expect(page.locator('.c-card').filter({ hasText: 'Result' })).toHaveCount(0);
  });

  test('keeps the expression control usable without horizontal overflow on narrow screens', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 640 });
    const expression = page.getByRole('textbox', { name: 'Math expression', exact: true });

    await expect(expression).toBeVisible();
    await expression.fill('sqrt(144)');
    await expect(page.locator('.c-card').filter({ hasText: 'Result' })).toHaveText(/^Result\\s+12$/);

    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);

    await page.screenshot({
      path: testInfo.outputPath('math-evaluator-mobile.png'),
      fullPage: false,
    });
  });
});
