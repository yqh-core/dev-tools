import { expect, test } from '@playwright/test';

test.describe('P0 browser acceptance - Password Generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/password-generator');
  });

  test('respects the length boundaries and enabled character classes', async ({ page }) => {
    const password = page.locator('.password-display textarea');
    const switches = page.getByRole('switch');
    await expect(switches).toHaveCount(5);

    const sliderRail = page.locator('.n-slider-rail');
    await expect(sliderRail).toBeVisible();
    const sliderBounds = await sliderRail.boundingBox();
    expect(sliderBounds).not.toBeNull();

    await sliderRail.click({ position: { x: 1, y: (sliderBounds?.height ?? 0) / 2 } });
    await expect.poll(async () => (await password.inputValue()).length).toBe(8);

    await sliderRail.click({
      position: {
        x: (sliderBounds?.width ?? 2) - 1,
        y: (sliderBounds?.height ?? 0) / 2,
      },
    });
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
