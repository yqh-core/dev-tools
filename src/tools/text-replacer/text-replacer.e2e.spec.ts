import { type Page, expect, test } from '@playwright/test';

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

test.describe('P2 browser acceptance - Text Replacer', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/text-replacer/');
  });

  test('uses literal matching by default, including regex metacharacters', async ({ page }) => {
    await page.getByPlaceholder('Paste the text to process').fill('Price $5.00 and $5.00');
    await page.getByPlaceholder('What to look for').fill('$5.00');
    await page.getByPlaceholder('Leave empty to delete').fill('$&/$1');

    await expect(page.getByTestId('area-content')).toContainText('$&/$1 and $&/$1');
    await expect(page.locator('body')).toContainText('Replacements: 2');
  });

  test('applies optional case-insensitive matching without changing default matching', async ({ page }) => {
    await page.getByPlaceholder('Paste the text to process').fill('cat CAT');
    await page.getByPlaceholder('What to look for').fill('cat');
    await page.getByPlaceholder('Leave empty to delete').fill('dog');

    await expect(page.getByTestId('area-content')).toContainText('dog CAT');
    await expect(page.locator('body')).toContainText('Replacements: 1');

    await page.getByRole('checkbox', { name: 'Ignore case' }).check();
    await expect(page.getByTestId('area-content')).toContainText('dog dog');
    await expect(page.locator('body')).toContainText('Replacements: 2');
  });

  test('treats replacement tokens literally while regex mode is enabled', async ({ page }) => {
    await page.getByPlaceholder('Paste the text to process').fill('item-123 item-456');
    await page.getByPlaceholder('What to look for').fill('item-(\\d+)');
    await page.getByPlaceholder('Leave empty to delete').fill('$&/$1');
    await page.getByRole('checkbox', { name: 'Use regular expression' }).check();

    await expect(page.getByTestId('area-content')).toContainText('$&/$1 $&/$1');
    await expect(page.locator('body')).toContainText('Replacements: 2');
  });

  test('shows invalid-regex feedback, recovers and supports deletion with an empty replacement', async ({ page }) => {
    await page.getByPlaceholder('Paste the text to process').fill('id:123');
    await page.getByPlaceholder('What to look for').fill('(');
    await page.getByRole('checkbox', { name: 'Use regular expression' }).check();
    await page.getByPlaceholder('Leave empty to delete').fill('');

    await expect(page.getByText('Invalid regular expression', { exact: true })).toBeVisible();
    await expect(page.getByTestId('area-content')).toHaveCount(0);

    await page.getByPlaceholder('What to look for').fill('\\d+');
    await expect(page.getByText('Invalid regular expression', { exact: true })).toHaveCount(0);
    await expect(page.getByTestId('area-content')).toContainText('id:');
    await expect(page.locator('body')).toContainText('Replacements: 1');
  });

  test('keeps the working controls and result within 320px and 390px viewports', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.reload();
    await expectMobileShell(page);

    await page.getByPlaceholder('Paste the text to process').fill('alpha beta alpha');
    await page.getByPlaceholder('What to look for').fill('alpha');
    await page.getByPlaceholder('Leave empty to delete').fill('x');
    await expect(page.getByTestId('area-content')).toContainText('x beta x');

    const mobileDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(mobileDimensions.documentWidth).toBeLessThanOrEqual(mobileDimensions.viewportWidth);

    await resetPageScroll(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p2-text-replacer-320.png'),
      fullPage: true,
    });

    await page.setViewportSize({ width: 390, height: 844 });
    const narrowDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(narrowDimensions.documentWidth).toBeLessThanOrEqual(narrowDimensions.viewportWidth);
  });
});
