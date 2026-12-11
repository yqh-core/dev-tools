import { type Page, expect, test } from '@playwright/test';

async function chooseSort(page: Page, label: string) {
  const select = page.getByTestId('sortList');
  await select.locator('.c-select-input').click();
  await page.locator('.c-select-dropdown-option').filter({ hasText: label }).click();
}

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('SEO existing-route acceptance - List Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/list-converter/');
  });

  const input = (page: Page) => page.getByTestId('input');
  const output = (page: Page) => page.getByTestId('area-content');

  test('uses the protected page title and preserves input order by default', async ({ page }) => {
    await expect(page).toHaveTitle('List Converter — Sort & Deduplicate - DigDevBox');
    await input(page).fill('charlie\nalpha\nbravo');
    await expect(output(page)).toContainText('charlie, alpha, bravo');
  });

  test('actually sorts ascending and descending when the sort control is selected', async ({ page }) => {
    await input(page).fill('charlie\nalpha\nbravo');
    await chooseSort(page, 'Sort ascending');
    await expect(output(page)).toContainText('alpha, bravo, charlie');
    await chooseSort(page, 'Sort descending');
    await expect(output(page)).toContainText('charlie, bravo, alpha');
  });

  test('reverses the list and clears the selected sort mode when reverse is enabled', async ({ page }) => {
    await input(page).fill('charlie\nalpha\nbravo');
    await chooseSort(page, 'Sort ascending');
    await expect(output(page)).toContainText('alpha, bravo, charlie');
    await page.getByTestId('reverseList').check();
    await expect(output(page)).toContainText('bravo, alpha, charlie');
    await expect(page.getByTestId('sortList')).toContainText('Sort alphabetically');
    await chooseSort(page, 'Sort ascending');
    await expect(page.getByTestId('reverseList')).not.toBeChecked();
    await expect(output(page)).toContainText('alpha, bravo, charlie');
  });

  test('trims items, removes duplicates and applies item wrappers without sorting', async ({ page }) => {
    await input(page).fill(' 1\n 2\n 2\n 4\n 4\n 3\n 5');
    await page.getByTestId('removeDuplicates').check();
    await page.getByTestId('itemPrefix').fill('\'');
    await page.getByTestId('itemSuffix').fill('\'');
    await expect(output(page)).toContainText('\'1\', \'2\', \'4\', \'3\', \'5\'');
  });

  test('wraps the list and preserves configured line breaks', async ({ page }) => {
    await page.getByTestId('keepLineBreaks').check();
    await input(page).fill('a\nb');
    await page.getByTestId('listPrefix').fill('<ul>');
    await page.getByTestId('listSuffix').fill('</ul>');
    await page.getByTestId('itemPrefix').fill('<li>');
    await page.getByTestId('itemSuffix').fill('</li>');

    await expect(output(page)).toContainText('<ul>');
    await expect(output(page)).toContainText('<li>a</li>');
    await expect(output(page)).toContainText('<li>b</li>');
    await expect(output(page)).toContainText('</ul>');
  });

  test('keeps the controls and converted list inside a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await input(page).fill('delta\ncharlie\nbravo\nalpha');
    await expect(output(page)).toContainText('delta, charlie, bravo, alpha');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({ path: testInfo.outputPath('seo-p2-list-converter-320.png'), fullPage: true });
  });
});
