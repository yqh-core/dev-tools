import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('SEO existing-route acceptance - JSON to YAML', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/json-to-yaml-converter/');
  });

  const input = (page: Page) => page.getByTestId('input');
  const output = (page: Page) => page.getByTestId('area-content');

  test('keeps the existing page title and converts nested JSON to YAML', async ({ page }) => {
    await expect(page).toHaveTitle('JSON to YAML converter - DigDevBox');
    await input(page).fill('{"foo":"bar","list":["item",{"key":"value"}]}');
    await expect(output(page)).toContainText('foo: bar');
    await expect(output(page)).toContainText('- item');
    await expect(output(page)).toContainText('key: value');
  });

  test('accepts the JSON5 syntax supported by the converter', async ({ page }) => {
    await input(page).fill('{title:"Release",flags:{stable:true,channels:["beta","stable"]},}');
    await expect(output(page)).toContainText('title: Release');
    await expect(output(page)).toContainText('stable: true');
    await expect(output(page)).toContainText('- beta');
    await expect(output(page)).toContainText('- stable');
  });

  test('refuses precision-losing numbers and recovers when exact identifiers are quoted', async ({ page }) => {
    const source = input(page);
    const result = output(page);

    await source.fill('{ id: 9007199254740993 }');
    await expect(page.locator('.feedback')).toContainText('cannot be safely round-tripped');
    await expect(result).toBeEmpty();

    await source.fill('{ amount: 0.10000000000000001 }');
    await expect(page.locator('.feedback')).toContainText('cannot be safely round-tripped');
    await expect(result).toBeEmpty();

    await source.fill('{ id: "9007199254740993" }');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(result).toContainText('id: 9007199254740993');
  });

  test('shows invalid-input feedback and recovers when corrected', async ({ page }) => {
    await input(page).fill('{broken:');
    await expect(page.getByText('Provided JSON is not valid.', { exact: true })).toBeVisible();
    await input(page).fill('{"ok":true}');
    await expect(page.getByText('Provided JSON is not valid.', { exact: true })).toHaveCount(0);
    await expect(output(page)).toContainText('ok: true');
  });

  test('clears the result when the input is cleared', async ({ page }) => {
    await input(page).fill('{"ok":true}');
    await expect(output(page)).toContainText('ok: true');
    await input(page).fill('');
    await expect(output(page)).toHaveText('');
  });

  test('keeps nested YAML output inside a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await input(page).fill('{"service":{"name":"api","ports":[8080,8081],"enabled":true}}');
    await expect(output(page)).toContainText('name: api');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({ path: testInfo.outputPath('seo-p2-json-to-yaml-320.png'), fullPage: true });
  });
});
