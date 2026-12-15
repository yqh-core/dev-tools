import { expect, test } from '@playwright/test';

test.describe('Tool - TOML to JSON', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/toml-to-json');
  });

  test('Has the current locked title', async ({ page }) => {
    await expect(page).toHaveTitle('TOML to JSON Converter — Convert TOML Config to JSON - DigDevBox');
  });

  test('TOML is parsed and outputs clean JSON', async ({ page }) => {
    await page.getByTestId('input').fill(`
foo = "bar"

# This is a comment

[list]
  name = "item"
[list.another]
  key = "value"
    `.trim());

    const generatedJson = await page.getByTestId('area-content').innerText();

    expect(generatedJson.trim()).toEqual(`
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
  });

  test('shows invalid TOML feedback and recovers after corrected input', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('title = [');
    await expect(page.locator('.feedback')).toHaveText('Provided TOML is not valid.');

    await input.fill('[server]\nport = 8080\nname = "api"');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('"port": 8080');
    await expect(output).toContainText('"name": "api"');
  });

  test('preserves signed 64-bit integers and blocks out-of-range values', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('max = 9223372036854775807\nmin = -9223372036854775808\nid = 9007199254740993');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('"max": 9223372036854775807');
    await expect(output).toContainText('"min": -9223372036854775808');
    await expect(output).toContainText('"id": 9007199254740993');

    await input.fill('id = 9223372036854775808');
    await expect(page.locator('.feedback')).toContainText('outside the signed 64-bit range');
    await expect(output).toBeEmpty();
  });

  test('refuses TOML non-finite values and recovers with finite input', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('value = inf');
    await expect(page.locator('.feedback')).toContainText('cannot be represented in JSON');
    await expect(output).toBeEmpty();

    await input.fill('value = 42');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('"value": 42');
  });

  test('keeps TOML to JSON usable at 320px without document overflow', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('input').fill('[service]\nport = 8080');
    await expect(page.getByTestId('area-content')).toContainText('"port": 8080');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('p1-seo-toml-to-json-320.png'),
      fullPage: true,
    });
  });
});
