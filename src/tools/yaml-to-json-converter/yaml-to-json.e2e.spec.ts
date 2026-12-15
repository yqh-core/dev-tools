import { expect, test } from '@playwright/test';

test.describe('Tool - YAML to JSON', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/yaml-to-json-converter');
  });

  test('Has the current locked title', async ({ page }) => {
    await expect(page).toHaveTitle('YAML to JSON Converter — Convert YAML Online - DigDevBox');
  });

  test('YAML is parsed and outputs clean JSON', async ({ page }) => {
    await page.getByTestId('input').fill('foo: bar\nlist:\n  - item\n  - key: value');

    const generatedJson = await page.getByTestId('area-content').innerText();

    expect(generatedJson.trim()).toEqual(`
{
   "foo": "bar",
   "list": [
      "item",
      {
         "key": "value"
      }
   ]
}
    `.trim());
  });

  test('YAML merge keys are resolved into JSON objects', async ({ page }) => {
    await page.getByTestId('input').fill(`
      defaults: &defaults
        region: eu
        retries: 2
      service:
        <<: *defaults
        name: api
    `);

    const output = page.getByTestId('area-content');
    await expect(output).toContainText('"region": "eu"');
    await expect(output).toContainText('"retries": 2');
    await expect(output).toContainText('"name": "api"');
  });

  test('shows invalid YAML feedback and recovers after corrected input', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('services: [web, api');
    await expect(page.locator('.feedback')).toHaveText('Provided YAML is not valid.');

    await input.fill('service:\n  name: api\n  port: 8080');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('"name": "api"');
    await expect(output).toContainText('"port": 8080');
  });

  test('preserves falsey YAML scalars and refuses integers outside JSON safe range', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('0');
    await expect(output).toContainText('0');

    await input.fill('false');
    await expect(output).toContainText('false');

    await input.fill('accountId: 9007199254740993');
    await expect(page.locator('.feedback')).toContainText('safe-integer range');
    await expect(output).toBeEmpty();

    await input.fill('accountId: "9007199254740993"');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('"accountId": "9007199254740993"');
  });

  test('keeps YAML to JSON usable at 320px without document overflow', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('input').fill('service:\n  name: api\n  port: 8080');
    await expect(page.getByTestId('area-content')).toContainText('"port": 8080');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('p1-seo-yaml-to-json-320.png'),
      fullPage: true,
    });
  });
});
