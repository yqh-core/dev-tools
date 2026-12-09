import { expect, test } from '@playwright/test';

test.describe('Tool - Color Contrast Checker', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/color-contrast-checker/');
  });

  test('calculates the default contrast ratio and reports all four verdict rows', async ({ page }) => {
    await expect(page.getByLabel('Text colour:')).toHaveValue('#333333');
    await expect(page.getByLabel('Background:')).toHaveValue('#ffffff');
    await expect(page.locator('[data-test-id="ratio"]')).toHaveText('12.63:1');

    const verdicts = page.locator('[data-test-id="verdict"]');
    await expect(verdicts).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await expect(verdicts.nth(i)).toHaveText('Pass');
    }
  });

  test('applies WCAG thresholds to the raw ratio at the normal-text AA boundary', async ({ page }) => {
    const foreground = page.getByLabel('Text colour:');
    const verdicts = page.locator('[data-test-id="verdict"]');
    const ratio = page.locator('[data-test-id="ratio"]');

    // 4.478... displays as 4.48:1: it fails normal AA, but passes large-text AA.
    await foreground.fill('#777777');
    await expect(ratio).toHaveText('4.48:1');
    await expect(verdicts.nth(0)).toHaveText('Fail');
    await expect(verdicts.nth(1)).toHaveText('Pass');
    await expect(verdicts.nth(2)).toHaveText('Fail');
    await expect(verdicts.nth(3)).toHaveText('Fail');

    // 4.542... is above 4.5:1: it passes normal AA and large-text AAA.
    await foreground.fill('#767676');
    await expect(ratio).toHaveText('4.54:1');
    await expect(verdicts.nth(0)).toHaveText('Pass');
    await expect(verdicts.nth(1)).toHaveText('Pass');
    await expect(verdicts.nth(2)).toHaveText('Fail');
    await expect(verdicts.nth(3)).toHaveText('Pass');
  });

  test('clears the verdict for invalid input and recovers when a valid colour is entered', async ({ page }) => {
    const foreground = page.getByLabel('Text colour:');
    const ratio = page.locator('[data-test-id="ratio"]');

    await foreground.fill('not-a-colour');
    await expect(page.getByText('Two colours needed', { exact: true })).toBeVisible();
    await expect(ratio).toHaveCount(0);

    await foreground.fill('#767676');
    await expect(page.getByText('Two colours needed', { exact: true })).toHaveCount(0);
    await expect(ratio).toHaveText('4.54:1');
  });

  test('swapping foreground and background preserves the symmetric contrast ratio', async ({ page }) => {
    const foreground = page.getByLabel('Text colour:');
    const background = page.getByLabel('Background:');
    const ratio = page.locator('[data-test-id="ratio"]');

    await foreground.fill('#767676');
    await background.fill('#ffffff');
    await expect(ratio).toHaveText('4.54:1');

    await page.getByRole('button', { name: 'Swap colours' }).click();
    await expect(foreground).toHaveValue('#ffffff');
    await expect(background).toHaveValue('#767676');
    await expect(ratio).toHaveText('4.54:1');
  });

  test('copies the formatted contrast summary', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByLabel('Text colour:').fill('#767676');
    await page.getByLabel('Background:').fill('#ffffff');

    await page.getByRole('button', { name: 'Copy summary' }).click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toContain('Contrast 4.54:1 between #767676 and #FFFFFF.');
  });

  test('keeps the colour comparison workflow within a 320px viewport', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.getByLabel('Text colour:').fill('#777777');
    await page.getByLabel('Background:').fill('#ffffff');

    await expect(page.locator('[data-test-id="ratio"]')).toHaveText('4.48:1');
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  });
});
