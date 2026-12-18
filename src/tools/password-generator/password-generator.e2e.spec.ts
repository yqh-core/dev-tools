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

  test('keeps the full tool content visible on a fresh 320px mobile load', async ({ page }, testInfo) => {
    // Simulate a desktop preference that left the persistent sidebar expanded,
    // then load at the actual mobile viewport. Resizing only after navigation can
    // capture an intermediate responsive state rather than the user's first load.
    await page.evaluate(() => localStorage.setItem('isMenuCollapsed', 'false'));
    await page.setViewportSize({ width: 320, height: 844 });
    await page.reload();

    const sider = page.locator('.n-layout-sider').first();
    await expect.poll(async () => Math.round(await sider.evaluate(
      element => element.getBoundingClientRect().width,
    ))).toBe(0);
    await expect(page.locator('.overlay')).toBeHidden();

    const heading = page.getByRole('heading', { name: 'Password Generator', exact: true });
    await expect(heading).toBeVisible();
    const consent = page.locator('#digdevbox-analytics-consent');
    await expect(consent).toBeVisible();

    const [dimensions, headingBounds] = await Promise.all([
      page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      })),
      heading.boundingBox(),
    ]);
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    expect(headingBounds).not.toBeNull();
    expect(headingBounds!.x).toBeGreaterThanOrEqual(0);
    expect(headingBounds!.x + headingBounds!.width).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('p0-seo-password-generator-320-first-fold.png'),
      fullPage: false,
    });

    // Make the user-facing privacy choice instead of asserting that an off-screen
    // input is "visible". Rejecting optional analytics keeps this task fully usable.
    await consent.getByRole('button', { name: 'Reject analytics', exact: true }).click();
    await expect(consent).toHaveCount(0);

    const password = page.locator('.password-display textarea');
    const copyButton = page.getByRole('button', { name: 'Copy', exact: true });
    const refreshButton = page.getByRole('button', { name: 'Refresh', exact: true });
    await expect(password).toHaveValue(/^[A-HJ-NP-Zabcdefghijkmnpqrstuvwxyz23456789]{20}$/);
    await copyButton.scrollIntoViewIfNeeded();
    await expect(password).toBeVisible();
    await expect(copyButton).toBeVisible();
    await expect(refreshButton).toBeVisible();

    const controls = await page.evaluate(() => {
      const selectors = ['.password-display textarea', 'button'];
      const input = document.querySelector<HTMLElement>(selectors[0]);
      const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('button'))
        .filter(button => ['Copy', 'Refresh'].includes(button.textContent?.trim() ?? ''));
      const rect = (element: Element) => {
        const box = element.getBoundingClientRect();
        return { left: box.left, right: box.right, top: box.top, bottom: box.bottom };
      };
      return {
        viewportWidth: document.documentElement.clientWidth,
        viewportHeight: document.documentElement.clientHeight,
        documentWidth: document.documentElement.scrollWidth,
        input: input ? rect(input) : null,
        buttons: buttons.map(rect),
      };
    });
    expect(controls.documentWidth).toBeLessThanOrEqual(controls.viewportWidth);
    expect(controls.input).not.toBeNull();
    expect(controls.input!.left).toBeGreaterThanOrEqual(0);
    expect(controls.input!.right).toBeLessThanOrEqual(controls.viewportWidth);
    expect(controls.input!.top).toBeGreaterThanOrEqual(0);
    expect(controls.input!.bottom).toBeLessThanOrEqual(controls.viewportHeight);
    expect(controls.buttons).toHaveLength(2);
    controls.buttons.forEach((box) => {
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(controls.viewportWidth);
      expect(box.top).toBeGreaterThanOrEqual(0);
      expect(box.bottom).toBeLessThanOrEqual(controls.viewportHeight);
    });

    await page.screenshot({
      path: testInfo.outputPath('p0-seo-password-generator-320.png'),
      fullPage: false,
    });
  });
});
