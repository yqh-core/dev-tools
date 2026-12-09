import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

async function chooseSqlOption(page: Page, selectLabel: string, optionLabel: string) {
  const label = page.getByText(selectLabel, { exact: true });
  await expect(label).toHaveCount(1);
  const select = label.locator('xpath=..').locator('.c-select');
  await expect(select).toHaveCount(1);
  await select.locator('.c-select-input').click();

  const option = select.locator('.c-select-dropdown-option').filter({ hasText: optionLabel });
  await expect(option).toBeVisible();
  await option.click();
  await expect(select.locator('.c-select-input')).toHaveText(optionLabel);
}

test.describe('P1 browser acceptance - SQL Formatter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/sql-prettify/');
  });

  const input = (page: Page) => page.getByPlaceholder('Put your SQL query here...');
  const pretty = (page: Page) => page.getByTestId('area-content').nth(0);
  const minified = (page: Page) => page.getByTestId('area-content').nth(1);

  test('renders formatted and minified versions of the same default query', async ({ page }) => {
    await expect(page.getByTestId('area-content')).toHaveCount(2);
    await expect(pretty(page)).toContainText('SELECT');
    await expect(pretty(page)).toContainText('FROM my_table');
    await expect(minified(page)).toContainText(
      'SELECT field1, field2, field3 FROM my_table WHERE my_condition;',
    );
  });

  test('applies the selected keyword case to formatted and minified output', async ({ page }) => {
    await chooseSqlOption(page, 'Keyword case', 'lowercase');
    await input(page).fill('SELECT id FROM users WHERE active = 1;');

    await expect(pretty(page)).toContainText('select');
    await expect(pretty(page)).toContainText('from users');
    await expect(pretty(page)).not.toContainText('SELECT');
    await expect(minified(page)).toContainText('select id from users where active = 1;');
  });

  test('switches SQL dialect and keeps formatting available', async ({ page }) => {
    await chooseSqlOption(page, 'Dialect', 'MySQL');
    await input(page).fill('select id from users limit 1;');

    await expect(page.locator('.c-select').nth(0).locator('.c-select-input')).toHaveText('MySQL');
    await expect(pretty(page)).toContainText('SELECT');
    await expect(pretty(page)).toContainText('FROM users');
    await expect(minified(page)).toContainText('LIMIT 1');
  });

  test('preserves repeated whitespace and comment markers inside string literals when minifying', async ({ page }) => {
    await input(page).fill('SELECT \'a  b--c\' AS label FROM records;');

    await expect(minified(page)).toContainText('\'a  b--c\'');
    await expect(minified(page)).toContainText('FROM records');
  });

  test('converts a line comment without swallowing the following SQL statement', async ({ page }) => {
    await input(page).fill('SELECT a -- note\nFROM records;');

    await expect(minified(page)).toContainText('/* note*/');
    await expect(minified(page)).toContainText('FROM records');
  });

  test('keeps both SQL outputs within a 320px mobile viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await input(page).fill('SELECT \'a  b--c\' AS label FROM records WHERE status = \'active\';');

    await expect(pretty(page)).toBeVisible();
    await expect(minified(page)).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-sql-prettify-320.png'),
      fullPage: true,
    });
  });
});
