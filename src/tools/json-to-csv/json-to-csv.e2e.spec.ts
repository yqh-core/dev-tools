import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('SEO existing-route acceptance - JSON to CSV', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/json-to-csv/');
  });

  const input = (page: Page) => page.getByTestId('input');
  const output = (page: Page) => page.getByTestId('area-content');

  test('converts JSON5 object-array input into CSV', async ({ page }) => {
    await input(page).fill('[{Age:18,Salary:20000,Gender:"Male",Country:"Germany",Purchased:"N"},{Age:19,Salary:22000,Gender:"Female",Country:"France",Purchased:"N"},]');
    await expect(output(page)).toContainText('Age,Salary,Gender,Country,Purchased');
    await expect(output(page)).toContainText('18,20000,Male,Germany,N');
    await expect(output(page)).toContainText('19,22000,Female,France,N');
  });

  test('refuses precision-losing numbers and recovers when exact identifiers are quoted', async ({ page }) => {
    const source = input(page);
    const result = output(page);

    await source.fill('[{ id: 9007199254740993 }]');
    await expect(page.locator('.feedback')).toContainText('cannot be safely round-tripped');
    await expect(result).toBeEmpty();

    await source.fill('[{ amount: 0.10000000000000001 }]');
    await expect(page.locator('.feedback')).toContainText('cannot be safely round-tripped');
    await expect(result).toBeEmpty();

    await source.fill('[{ id: "9007199254740993" }]');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(result).toContainText('9007199254740993');
  });

  test('reports malformed JSON and unsupported input shapes', async ({ page }) => {
    await input(page).fill('{not valid JSON');
    await expect(page.getByText('Provided JSON is not valid.', { exact: true })).toBeVisible();

    await input(page).fill('{"name":"Ada"}');
    await expect(page.getByText('This CSV converter needs an array of objects, but the input is an object.', { exact: true })).toBeVisible();

    await input(page).fill('[{"name":"Ada"}, 42]');
    await expect(page.getByText('This CSV converter needs an array of objects, but item #2 is a number.', { exact: true })).toBeVisible();
  });

  test('preserves RFC 4180 quoting for commas, quotes and embedded newlines', async ({ page }) => {
    await input(page).fill(JSON.stringify([{
      name: 'Ada "Lovelace"',
      note: 'line one\nline two',
      city: 'London, UK',
    }]));
    await expect(output(page)).toContainText('"Ada ""Lovelace"""');
    await expect(output(page)).toContainText('"line one');
    await expect(output(page)).toContainText('line two"');
    await expect(output(page)).toContainText('"London, UK"');
  });

  test('downloads converted CSV with the expected filename', async ({ page }) => {
    await input(page).fill('[{"name":"Ada","role":"engineer"}]');
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-button').click();
    expect((await downloadPromise).suggestedFilename()).toBe('converted.csv');
  });

  test('keeps JSON input and CSV result inside a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await input(page).fill('[{"id":1,"name":"Ada","role":"engineer","city":"London, UK"}]');
    await expect(output(page)).toContainText('"London, UK"');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({ path: testInfo.outputPath('seo-p2-json-to-csv-320.png'), fullPage: true });
  });
});
