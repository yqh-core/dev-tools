import { type Locator, type Page, expect, test } from '@playwright/test';

async function prepareBrowser(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}

async function expectMobileShell(page: Page) {
  const sider = page.locator('.n-layout-sider').first();
  await expect.poll(
    () => sider.evaluate(element => element.getBoundingClientRect().width),
    { message: 'mobile navigation should be collapsed before responsive assertions and screenshots' },
  ).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}

async function resetPageScroll(page: Page) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    for (const element of document.querySelectorAll<HTMLElement>('*')) {
      if (element.scrollTop > 0) {
        element.scrollTop = 0;
      }
    }
  });
}

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

async function setNumberInput(locator: Locator, value: string) {
  await locator.fill(value);
  await locator.press('Tab');
}

test.describe('P1 browser acceptance - Bcrypt Hash Generator & Checker', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/bcrypt/');
  });

  test('generates, copies and verifies matching and non-matching plaintext', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await expect(page).toHaveTitle('Bcrypt Hash Generator & Checker - DigDevBox');
    const plaintext = 'digdevbox-acceptance-secret';
    await page.getByPlaceholder('Your string to bcrypt...').fill(plaintext);

    const hashField = page.locator('input[readonly]').first();
    await expect(hashField).toHaveValue(/^\$2[aby]\$10\$/);
    const hash = await hashField.inputValue();
    expect(hash).toHaveLength(60);

    await page.getByRole('button', { name: 'Copy hash' }).click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(hash);

    await page.getByPlaceholder('Your string to compare...').fill(plaintext);
    await page.getByPlaceholder('Your hash to compare...').fill(hash);
    await expect(page.locator('.compare-result')).toHaveText('Yes');

    await page.getByPlaceholder('Your string to compare...').fill('different plaintext');
    await expect(page.locator('.compare-result')).toHaveText('No');

    await page.getByPlaceholder('Your hash to compare...').fill('not-a-bcrypt-hash');
    await expect(page.locator('.compare-result')).toHaveText('No');
  });

  test('keeps the rounds control within the supported range and hashes at the minimum', async ({ page }) => {
    const rounds = page.locator('.n-input-number input').first();
    await expect(rounds).toHaveAttribute('min', '4');
    await expect(rounds).toHaveAttribute('max', '31');
    await expect(rounds).toHaveValue('10');
    await setNumberInput(rounds, '4');

    await page.getByPlaceholder('Your string to bcrypt...').fill('round-boundary');
    const hashField = page.locator('input[readonly]').first();
    await expect(hashField).toHaveValue(/^\\$2[aby]\\$04\\$/);
    expect(await hashField.inputValue()).toHaveLength(60);
  });

  test('a changed plaintext produces a newly salted hash', async ({ page }) => {
    const source = page.getByPlaceholder('Your string to bcrypt...');
    const hashField = page.locator('input[readonly]').first();

    await source.fill('first input');
    await expect(hashField).toHaveValue(/^\$2[aby]\$10\$/);
    const firstHash = await hashField.inputValue();

    await source.fill('second input');
    await expect(hashField).toHaveValue(/^\$2[aby]\$10\$/);
    const secondHash = await hashField.inputValue();
    expect(secondHash).not.toEqual(firstHash);
    expect(secondHash).toHaveLength(60);
  });

  test('keeps hash generation and comparison controls within a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await expectMobileShell(page);
    await page.getByPlaceholder('Your string to bcrypt...').fill('responsive check');
    await expect(page.locator('input[readonly]').first()).toHaveValue(/^\$2[aby]\$10\$/);
    await expect(page.getByPlaceholder('Your string to compare...')).toBeVisible();
    await expect(page.getByPlaceholder('Your hash to compare...')).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await resetPageScroll(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-bcrypt-320.png'),
      fullPage: true,
    });
  });
});
