import { type Page, expect, test } from '@playwright/test';

async function prepare(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}
async function mobileShell(page: Page) {
  const sider = page.locator('.n-layout-sider').first();
  await expect.poll(() => sider.evaluate(el => el.getBoundingClientRect().width)).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}
async function noOverflow(page: Page) {
  const { documentWidth, viewportWidth } = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(documentWidth).toBeLessThanOrEqual(viewportWidth);
}

test.describe('P1 browser acceptance - Bcrypt Hash Generator & Checker', () => {
  test.beforeEach(async ({ page }) => {
    await prepare(page);
    await page.goto('/bcrypt/');
  });

  test('creates a cost-4 hash and verifies a matching and mismatching plaintext', async ({ page }) => {
    const rounds = page.locator('.n-input-number input');
    const plaintext = page.getByPlaceholder('Your string to bcrypt...');
    const hash = page.locator('.c-card').first().locator('.c-input-text input[readonly]');

    await rounds.fill('4');
    await rounds.press('Tab');
    await plaintext.fill('digdevbox browser regression only');
    await expect.poll(() => hash.inputValue()).toMatch(/^\$2a\$04\$[./A-Za-z0-9]{53}$/);

    const generatedHash = await hash.inputValue();
    const compareText = page.getByPlaceholder('Your string to compare...');
    const compareHash = page.getByPlaceholder('Your hash to compare...');
    await compareText.fill('digdevbox browser regression only');
    await compareHash.fill(generatedHash);
    await expect(page.locator('.compare-result')).toHaveText('Yes');

    await compareText.fill('not the password');
    await expect(page.locator('.compare-result')).toHaveText('No');

    await compareHash.fill('not-a-bcrypt-hash');
    await expect(page.locator('.compare-result')).toHaveText('No');
  });

  test('copies the generated hash to the clipboard', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    const hash = page.locator('.c-card').first().locator('.c-input-text input[readonly]');
    await page.getByPlaceholder('Your string to bcrypt...').fill('copy test value');
    await expect.poll(() => hash.inputValue()).toMatch(/^\$2a\$/);
    const generatedHash = await hash.inputValue();

    await page.getByRole('button', { name: 'Copy hash' }).click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(generatedHash);
  });

  test('remains usable without horizontal overflow at 320px and 390px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await mobileShell(page);
    await page.locator('.n-input-number input').fill('4');
    await page.getByPlaceholder('Your string to bcrypt...').fill('mobile synthetic test value');
    await expect.poll(() => page.locator('.c-card').first().locator('.c-input-text input[readonly]').inputValue())
      .toMatch(/^\$2a\$04\$/);
    await noOverflow(page);

    await page.screenshot({ path: testInfo.outputPath('bcrypt-320.png'), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await noOverflow(page);
  });
});
