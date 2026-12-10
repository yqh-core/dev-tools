import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - JSON to Query String Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/json-to-get-params/');
  });

  test('flattens nested JSON and percent-encodes values and bracket paths', async ({ page }) => {
    await expect(page).toHaveTitle('JSON to Query String Converter - DigDevBox');
    await page.getByPlaceholder(/Paste JSON or a query string/).fill(JSON.stringify({
      name: 'Ada Lovelace',
      meta: { tag: 'a b' },
      items: [1, 2],
    }));

    const output = page.getByTestId('area-content');
    await expect(output).toContainText('name=Ada%20Lovelace');
    await expect(output).toContainText('meta%5Btag%5D=a%20b');
    await expect(output).toContainText('items%5B0%5D=1');
    await expect(output).toContainText('items%5B1%5D=2');
  });

  test('rebuilds nested JSON from an encoded query string and a full URL', async ({ page }) => {
    await page.getByTestId('to-json').click();
    await page.getByPlaceholder(/Paste JSON or a query string/).fill(
      'https://example.test/search?name=Ada+Lovelace&tags%5B0%5D=json&tags%5B1%5D=tools',
    );

    const output = page.getByTestId('area-content');
    await expect(output).toContainText('"name": "Ada Lovelace"');
    await expect(output).toContainText('"tags": [');
    await expect(output).toContainText('"json"');
    await expect(output).toContainText('"tools"');
  });

  test('shows parse feedback for invalid JSON and invalid query escapes', async ({ page }) => {
    await page.getByPlaceholder(/Paste JSON or a query string/).fill('{broken');
    await expect(page.getByText(/JSON parse failed:/)).toBeVisible();

    await page.getByTestId('to-json').click();
    await page.getByPlaceholder(/Paste JSON or a query string/).fill('q=%ZZ');
    await expect(page.getByText('The query string could not be parsed; check for invalid escapes')).toBeVisible();
  });

  test('keeps bidirectional conversion usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByPlaceholder(/Paste JSON or a query string/).fill('{"name":"mobile"}');
    await expect(page.getByTestId('area-content')).toContainText('name=mobile');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-json-to-get-params-320.png'),
      fullPage: true,
    });
  });
});
