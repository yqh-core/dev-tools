import { expect, test } from '@playwright/test';

test.describe('P2 existing-route acceptance - JSON Minify', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/json-minify/');
  });

  test('minifies JSON5 input into compact strict JSON', async ({ page }) => {
    await page.getByTestId('input').fill('{foo: \'bar\', list: [1, 2,],}');
    await expect(page.getByTestId('area-content')).toContainText('{"foo":"bar","list":[1,2]}');
  });

  test('shows malformed-input feedback, recovers and clears the output', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('{foo: }');
    await expect(page.locator('.feedback')).toHaveText('Provided JSON is not valid.');
    await expect(output).toBeEmpty();

    await input.fill('{server: {port: 8080}}');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('{"server":{"port":8080}}');

    await input.fill('');
    await expect(output).toBeEmpty();
  });

  test('downloads the minified JSON with its registered filename', async ({ page }) => {
    await page.getByTestId('input').fill('{name: "Ada", active: true,}');
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-button').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('minified.json');
  });

  test('keeps JSON input and compact output usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('input').fill('{service: {name: "api", port: 8080}}');
    await expect(page.getByTestId('area-content')).toContainText('{"service":{"name":"api","port":8080}}');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('seo-p2-json-minify-320.png'),
      fullPage: true,
    });
  });
});
