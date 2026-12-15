import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - CSV to JSON', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/csv-to-json/');
  });

  const input = (page: Page) => page.getByLabel('Your raw CSV');
  const output = (page: Page) => page.getByTestId('area-content');

  test('maps the first row to JSON object keys and renders a matching preview', async ({ page }) => {
    await input(page).fill('name,age\nalice,30\nbob,25');

    await expect(page.getByText(/Data preview/)).toBeVisible();
    await expect(page.getByText('(2 rows × 2 cols)', { exact: true })).toBeVisible();
    await expect(page.locator('table tbody')).toContainText('alice');
    await expect(page.locator('table tbody')).toContainText('bob');
    await expect(output(page)).toContainText('"name": "alice"');
    await expect(output(page)).toContainText('"age": "25"');
  });

  test('treats the first row as data when header mode is disabled', async ({ page }) => {
    await page.getByRole('switch').click();
    await input(page).fill('name,age\nalice,30');

    await expect(output(page)).toContainText('"column_1": "name"');
    await expect(output(page)).toContainText('"column_2": "age"');
    await expect(output(page)).toContainText('"column_1": "alice"');
    await expect(output(page)).toContainText('"column_2": "30"');
  });

  test('keeps duplicate and mismatched row values with explicit warnings', async ({ page }) => {
    await input(page).fill('a,a,b\n1,2,3,4\n5');

    await expect(output(page)).toContainText('"a__2": "2"');
    await expect(output(page)).toContainText('"__extra_1": "4"');
    await expect(page.getByText(/Duplicate column names were renamed/)).toBeVisible();
    await expect(page.getByText(/Row 1 had more values than the header/)).toBeVisible();
    await expect(page.getByText(/Row 2 had fewer values than the header/)).toBeVisible();
  });

  test('keeps source headers when an extra-cell key would collide', async ({ page }) => {
    await input(page).fill('name,__extra_1,__extra_1__2\\nAda,kept,also,overflow');

    await expect(page.getByText('(1 rows × 4 cols)', { exact: true })).toBeVisible();
    await expect(page.locator('table thead')).toContainText('__extra_1');
    await expect(page.locator('table thead')).toContainText('__extra_1__2');
    await expect(page.locator('table thead')).toContainText('__extra_1__3');
    await expect(output(page)).toContainText('"__extra_1": "kept"');
    await expect(output(page)).toContainText('"__extra_1__2": "also"');
    await expect(output(page)).toContainText('"__extra_1__3": "overflow"');
    await expect(page.getByText(/collision-free columns/)).toBeVisible();
  });

  test('shows a line-specific parse error instead of rendering or downloading partial JSON', async ({ page }) => {
    await input(page).fill('a,b\n"unclosed,2');

    await expect(page.getByText('Could not parse this CSV', { exact: true })).toBeVisible();
    await expect(page.getByText(/Unterminated quoted field starting at line 2/)).toBeVisible();
    await expect(output(page)).toHaveCount(0);
    await expect(page.getByTestId('download-button')).toHaveCount(0);
  });

  test('downloads the converted JSON with the expected filename', async ({ page }) => {
    await input(page).fill('name,age\nalice,30');

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-button').click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe('converted.json');
  });

  test('keeps the preview and JSON output within a 320px mobile viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await input(page).fill('id,name,role,department,location,status,created,notes\n1,alice,admin,engineering,remote,active,2026,ok');

    await expect(output(page)).toBeVisible();
    await expect(page.getByText(/Data preview/)).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-csv-to-json-320.png'),
      fullPage: true,
    });
  });
});
