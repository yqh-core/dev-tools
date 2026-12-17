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

  test('trims items before sorting so leading whitespace does not change alphabetical order', async ({ page }) => {
    await input(page).fill(' bravo\\nalpha\\n charlie');
    await chooseSort(page, 'Sort ascending');
    await expect(output(page)).toContainText('alpha, bravo, charlie');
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
    await input(page).fill(' 1\n1\n 2\n2\n 4\n4\n 3\n 5');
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

  test('keeps every option control and the converted list inside a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    // Re-mount at the target width so the mobile layout is measured after its initial state settles.
    await page.reload();
    await input(page).fill('delta\ncharlie\nbravo\nalpha');
    await expect(output(page)).toContainText('delta, charlie, bravo, alpha');
    await expectNoHorizontalOverflow(page);

    const layout = await page.evaluate(() => {
      const container = document.querySelector('.list-converter-option-groups');
      if (!container) {
        return { controlCount: 0, overflowingControls: ['missing option container'] };
      }
      const bounds = container.getBoundingClientRect();
      const controls = Array.from(container.querySelectorAll(
        '.list-converter-option-group:last-child .c-select, .list-converter-option-group:last-child .c-input-text',
      ));
      return {
        controlCount: controls.length,
        overflowingControls: controls
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return { left: rect.left, right: rect.right, containerLeft: bounds.left, containerRight: bounds.right };
          })
          .filter(rect => rect.left < bounds.left - 1 || rect.right > bounds.right + 1),
      };
    });
    expect(layout.controlCount).toBe(6);
    expect(layout.overflowingControls).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath('seo-p2-list-converter-320.png'), fullPage: true });
  });
});
