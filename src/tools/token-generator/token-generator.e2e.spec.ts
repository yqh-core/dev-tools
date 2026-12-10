import { expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: import('@playwright/test').Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('Tool - Token generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/token-generator');
  });

  test('Has title', async ({ page }) => {
    await expect(page).toHaveTitle('Token generator - DigDevBox');
  });

  test('New token on refresh', async ({ page }) => {
    const initialToken = await page.getByPlaceholder('The token...').inputValue();
    await page.getByRole('button', { name: 'Refresh' }).click();
    const newToken = await page.getByPlaceholder('The token...').inputValue();

    expect(newToken).not.toEqual(initialToken);
  });
  
  test('keeps the generated token usable at 320px without horizontal overflow', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    const tokenInput = page.getByPlaceholder('The token...');
    const token = await tokenInput.inputValue();

    expect(token).toHaveLength(64);
    expect(token).toMatch(/^[A-Za-z0-9]+$/);
    await expect(page.getByRole('button', { name: 'Refresh' })).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-token-generator-320.png'),
      fullPage: true,
    });
  });
});
