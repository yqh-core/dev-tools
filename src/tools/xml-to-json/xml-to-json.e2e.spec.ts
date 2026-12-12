import { expect, test } from '@playwright/test';

test.describe('P1 browser acceptance - XML to JSON', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/xml-to-json/');
  });

  test('maps XML elements, attributes and text nodes into JSON', async ({ page }) => {
    await page.getByTestId('input').fill('<user id="1"><name>Alice</name></user>');

    const result = JSON.parse((await page.getByTestId('area-content').innerText()).trim());
    expect(result).toEqual({
      user: {
        _attributes: { id: '1' },
        name: { _text: 'Alice' },
      },
    });
  });

  test('preserves repeated XML child elements as a JSON array', async ({ page }) => {
    await page.getByTestId('input').fill('<root><item>first</item><item>second</item></root>');

    const result = JSON.parse((await page.getByTestId('area-content').innerText()).trim());
    expect(result.root.item).toEqual([
      { _text: 'first' },
      { _text: 'second' },
    ]);
  });

  test('shows invalid XML feedback and recovers after valid input', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('<root><item></root>');
    await expect(page.locator('.feedback')).toHaveText('Provided XML is not valid.');
    await expect(output).toBeEmpty();

    await input.fill('<root><item>fixed</item></root>');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('fixed');
  });

  test('downloads the converted JSON with the registered filename', async ({ page }) => {
    await page.getByTestId('input').fill('<root><item>download</item></root>');

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-button').click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe('converted.json');
  });

  test('keeps the XML input and JSON output usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('input').fill('<root><item>mobile</item></root>');

    await expect(page.getByTestId('area-content')).toContainText('mobile');
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('seo-p1-xml-to-json-320.png'),
      fullPage: true,
    });
  });
});
