import { expect, test } from '@playwright/test';

test.describe('Tool - JSON to GET Params', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/json-to-get-params/');
  });

  test('encodes nested objects and arrays as a URL query string', async ({ page }) => {
    await page.getByLabel('Input:').fill(JSON.stringify({
      filter: { tag: 'red blue' },
      ids: [1, 2],
      enabled: true,
    }));

    await expect(page.getByTestId('area-content')).toContainText(
      'filter%5Btag%5D=red%20blue&ids%5B0%5D=1&ids%5B1%5D=2&enabled=true',
    );
  });

  test('decodes a full URL with nested query parameters into JSON', async ({ page }) => {
    await page.getByRole('button', { name: 'GET params → JSON' }).click();
    await page.getByLabel('Input:').fill(
      'https://example.com/search?filter%5Btag%5D=red%20blue&ids%5B0%5D=1&ids%5B1%5D=2',
    );

    const output = page.getByTestId('area-content');
    await expect(output).toContainText('"tag": "red blue"');
    await expect(output).toContainText('"ids": [');
    await expect(output).toContainText('"1"');
    await expect(output).toContainText('"2"');
  });

  test('reports malformed percent escapes and recovers on valid query input', async ({ page }) => {
    await page.getByRole('button', { name: 'GET params → JSON' }).click();
    const input = page.getByLabel('Input:');

    await input.fill('?name=%E0%A4%A');
    await expect(page.getByText('The query string could not be parsed; check for invalid escapes')).toBeVisible();

    await input.fill('?name=DigDevBox%20Tools');
    await expect(page.getByText('Conversion failed')).toHaveCount(0);
    await expect(page.getByTestId('area-content')).toContainText('"name": "DigDevBox Tools"');
  });

  test('keeps the conversion controls usable without horizontal overflow on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByLabel('Input:').fill('{"name":"mobile check"}');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await expect(page.getByTestId('area-content')).toContainText('name=mobile%20check');
  });
});
