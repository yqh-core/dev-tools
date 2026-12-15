import { expect, test } from '@playwright/test';

test.describe('Tool - JSON to TOML', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/json-to-toml');
  });

  test('Has the current locked title', async ({ page }) => {
    await expect(page).toHaveTitle('JSON to TOML Converter - DigDevBox');
  });

  test('JSON is parsed and outputs clean TOML', async ({ page }) => {
    await page.getByTestId('input').fill(`
{
   "foo": "bar",
   "list": {
      "name": "item",
      "another": {
         "key": "value"
      }
   }
}
    `.trim());

    const generatedToml = await page.getByTestId('area-content').innerText();

    expect(generatedToml.trim()).toEqual(`
foo = "bar"

[list]
name = "item"

  [list.another]
  key = "value"
    `.trim());
  });

  test('shows invalid JSON5 feedback and recovers after corrected input', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('{"server": }');
    await expect(page.locator('.feedback')).toHaveText('Provided JSON is not valid.');

    await input.fill('{"server": {"port": 8080}}');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('[server]');
    await expect(output).toContainText('port = 8_080');
  });

  test('refuses precision-losing numeric values and recovers with quoted identifiers', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('{ id: 9007199254740993 }');
    await expect(page.locator('.feedback')).toContainText('cannot be safely round-tripped');
    await expect(output).toBeEmpty();

    await input.fill('{ id: "9007199254740993" }');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('id = "9007199254740993"');
  });

  test('keeps TOML-supported Infinity and NaN values', async ({ page }) => {
    await page.getByTestId('input').fill(
      '{ positive: Infinity, negative: -Infinity, notANumber: NaN, negativeZero: -0 }',
    );

    const output = page.getByTestId('area-content');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('positive = inf');
    await expect(output).toContainText('negative = -inf');
    await expect(output).toContainText('notANumber = nan');
    await expect(output).toContainText('negativeZero = -0.0');
  });

  test('keeps JSON to TOML usable at 320px without document overflow', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('input').fill('{"service": {"name": "api", "port": 8080}}');
    await expect(page.getByTestId('area-content')).toContainText('[service]');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('p1-seo-json-to-toml-320.png'),
      fullPage: true,
    });
  });
});
