import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('SEO existing-route acceptance - Random Token Generator', () => {
  const token = (page: Page) => page.getByPlaceholder('The token...');

  test('uses the protected page title and generates the configured length and character set', async ({ page }) => {
    await page.goto('/token-generator/?length=16&uppercase=false&lowercase=true&numbers=true&symbols=false');
    await expect(page).toHaveTitle('Random Token Generator — Custom Length & Character Sets - DigDevBox');
    await expect(token(page)).toHaveValue(/^[a-z0-9]{16}$/);
  });

  test('refresh keeps output within the configured length and alphabet without assuming inequality', async ({ page }) => {
    await page.goto('/token-generator/?length=24&uppercase=true&lowercase=false&numbers=false&symbols=false');
    await expect(token(page)).toHaveValue(/^[A-Z]{24}$/);
    await page.getByRole('button', { name: 'Refresh' }).click();
    await expect(token(page)).toHaveValue(/^[A-Z]{24}$/);
  });

  test('supports the existing symbol-only character set', async ({ page }) => {
    await page.goto('/token-generator/?length=32&uppercase=false&lowercase=false&numbers=false&symbols=true');
    const value = await token(page).inputValue();
    const allowed = new Set(['.', ',', ';', ':', '!', '?', '/', '-', '"', '\'', '#', '{', '(', '[', '|', '\\', '@', ')', ']', '=', '}', '*', '+']);
    expect(value).toHaveLength(32);
    expect([...value].every(character => allowed.has(character))).toBe(true);
  });

  test('fails closed for an out-of-range length supplied through the URL', async ({ page }) => {
    await page.goto('/token-generator/?length=513&uppercase=true&lowercase=true&numbers=true&symbols=false');
    await expect(token(page)).toHaveValue('');
  });

  test('starts with the mobile drawer closed and keeps token controls inside a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/token-generator/?length=24&uppercase=true&lowercase=true&numbers=true&symbols=false');
    await expect(token(page)).toHaveValue(/^[A-Za-z0-9]{24}$/);

    // Assert the drawer's initial mobile state rather than capturing its width-transition
    // halfway through a desktop-to-mobile resize.
    await expect(page.locator('.n-layout-sider')).toHaveCSS('width', '0px');
    await expect(page.locator('.overlay')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Toggle menu' })).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p2-token-generator-320.png'),
      fullPage: true,
    });
  });
});
