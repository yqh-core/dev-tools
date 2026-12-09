import { expect, test } from '@playwright/test';

test.describe('P0 browser acceptance - Password Generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/password-generator');
  });

  test('respects the length boundaries and enabled character classes', async ({ page }) => {
    const password = page.locator('.password-display textarea');
    const switches = page.getByRole('switch');
    await expect(switches).toHaveCount(5);

    const lengthSlider = page.getByRole('slider');
    await lengthSlider.press('Home');
    await expect.poll(async () => (await password.inputValue()).length).toBe(8);

    await lengthSlider.press('End');
    await expect.poll(async () => (await password.inputValue()).length).toBe(128);

    // Keep uppercase enabled and remove lowercase and digits.
    await switches.nth(1).click();
    await switches.nth(2).click();
    await expect.poll(async () => password.inputValue()).toMatch(/^[A-HJ-NP-Z]{128}$/);
  });

  test('returns an empty output when every character class is disabled', async ({ page }) => {
    const password = page.locator('.password-display textarea');
    const switches = page.getByRole('switch');
    await expect(switches).toHaveCount(5);

    await switches.nth(0).click();
    await switches.nth(1).click();
    await switches.nth(2).click();

    await expect(password).toHaveValue('');
  });

  test('refreshes and copies the generated password', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    const password = page.locator('.password-display textarea');
    await expect.poll(async () => (await password.inputValue()).length).toBe(20);

    await page.getByRole('button', { name: 'Refresh', exact: true }).click();
    await expect.poll(async () => (await password.inputValue()).length).toBe(20);

    await page.getByRole('button', { name: 'Copy', exact: true }).click();
    await expect.poll(async () => page.evaluate(async () => navigator.clipboard.readText()))
      .toBe(await password.inputValue());
  });

  test('remains within a 320px mobile viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await expect(page.locator('.password-display textarea')).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('p0-seo-password-generator-320.png'),
      fullPage: true,
    });
  });
});
