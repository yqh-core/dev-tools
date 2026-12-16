import { expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: import('@playwright/test').Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P2 existing-route acceptance - JSON to XML', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/json-to-xml/');
  });

  test('converts nested JSON objects into XML elements', async ({ page }) => {
    await page.getByTestId('input').fill('{"root":{"item":"one","nested":{"value":"two"}}}');
    await expect(page.getByTestId('area-content')).toContainText('<root><item>one</item><nested><value>two</value></nested></root>');
  });

  test('refuses precision-losing numbers and recovers when exact identifiers are quoted', async ({ page }) => {
    const source = page.getByTestId('input');
    const result = page.getByTestId('area-content');

    await source.fill('{ root: { id: 9007199254740993 } }');
    await expect(page.locator('.feedback')).toContainText('cannot be safely round-tripped');
    await expect(result).toBeEmpty();

    await source.fill('{ root: { amount: 0.10000000000000001 } }');
    await expect(page.locator('.feedback')).toContainText('cannot be safely round-tripped');
    await expect(result).toBeEmpty();

    await source.fill('{ root: { id: "9007199254740993" } }');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(result).toContainText('<root><id>9007199254740993</id></root>');
  });

  test('overrides the source root element name without changing nested elements', async ({ page }) => {
    await page.getByTestId('input').fill('{"source":{"item":"value"}}');
    await page.getByTestId('root-element-name').fill('document');
    await expect(page.getByTestId('area-content')).toContainText('<document><item>value</item></document>');
  });

  test('wraps multiple top-level object properties in the custom root element', async ({ page }) => {
    await page.getByTestId('input').fill('{"id":7,"name":"Ada"}');
    await page.getByTestId('root-element-name').fill('document');
    await expect(page.getByTestId('area-content')).toContainText('<document><id>7</id><name>Ada</name></document>');
  });

  test('keeps a custom root above a single top-level array property', async ({ page }) => {
    await page.getByTestId('input').fill('{"people":[{"name":"Ada"},{"name":"Lin"}]}');
    await page.getByTestId('root-element-name').fill('document');
    await page.getByTestId('array-item-name').fill('person');
    await expect(page.getByTestId('area-content')).toContainText('<document><person><name>Ada</name></person><person><name>Lin</name></person></document>');
  });

  test('renames repeated array elements while preserving each object value', async ({ page }) => {
    await page.getByTestId('input').fill('{"root":{"people":[{"name":"Ada"},{"name":"Lin"}]}}');
    await page.getByTestId('array-item-name').fill('person');
    const output = page.getByTestId('area-content');
    await expect(output).toContainText('<person><name>Ada</name></person>');
    await expect(output).toContainText('<person><name>Lin</name></person>');
    await expect(output).not.toContainText('<people>');
  });

  test('preserves __proto__ as JSON data while renaming nested arrays', async ({ page }) => {
    await page.getByTestId('input').fill('{"__proto__":{"people":[{"name":"Ada"}]}}');
    await page.getByTestId('array-item-name').fill('person');
    await expect(page.getByTestId('area-content')).toContainText('<__proto__><person><name>Ada</name></person></__proto__>');
  });

  test('preserves values from multiple arrays when they share a custom item name', async ({ page }) => {
    await page.getByTestId('input').fill('{"root":{"people":[{"name":"Ada"}],"pets":[{"name":"Mochi"}]}}');
    await page.getByTestId('array-item-name').fill('entry');
    const output = page.getByTestId('area-content');
    await expect(output).toContainText('<entry><name>Ada</name></entry>');
    await expect(output).toContainText('<entry><name>Mochi</name></entry>');
  });

  test('accepts Unicode letters in a custom XML root name', async ({ page }) => {
    await page.getByTestId('input').fill('{"source":{"item":"value"}}');
    await page.getByTestId('root-element-name').fill('文档');
    await expect(page.getByTestId('area-content')).toContainText('<文档><item>value</item></文档>');
  });

  test('wraps top-level arrays of primitive values in one custom document root', async ({ page }) => {
    await page.getByTestId('input').fill('["one",2,true]');
    await page.getByTestId('root-element-name').fill('values');
    await expect(page.getByTestId('area-content')).toContainText('<values><item>one</item><item>2</item><item>true</item></values>');
  });

  test('rejects invalid XML element names and recovers after correction', async ({ page }) => {
    await page.getByTestId('input').fill('{"source":{"item":"value"}}');
    const rootName = page.getByTestId('root-element-name');
    await rootName.fill('bad name');
    await expect(page.locator('.feedback')).toContainText('Do not use converter-reserved names');
    await expect(page.getByTestId('area-content')).toBeEmpty();

    await rootName.fill('_text');
    await expect(page.locator('.feedback')).toContainText('Do not use converter-reserved names');

    // XML NameChar does not include every Unicode Number-category symbol (e.g. U+00B2).
    await rootName.fill('valid²');
    await expect(page.locator('.feedback')).toContainText('Do not use converter-reserved names');
    await expect(page.getByTestId('area-content')).toBeEmpty();

    await rootName.fill('valid-root');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(page.getByTestId('area-content')).toContainText('<valid-root><item>value</item></valid-root>');

    await page.getByTestId('array-item-name').fill('_attributes');
    await expect(page.locator('.feedback')).toContainText('Do not use converter-reserved names');
    await expect(page.getByTestId('area-content')).toBeEmpty();

    await page.getByTestId('array-item-name').fill('entry');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(page.getByTestId('area-content')).toContainText('<valid-root><item>value</item></valid-root>');
  });

  test('serializes attributes and escapes XML attribute and text values', async ({ page }) => {
    await page.getByTestId('input').fill('{root: {_attributes: {note: \'A & B < C > D "quote"\'}, item: {_text: \'<value>\'}}}');
    const output = page.getByTestId('area-content');
    await expect(output).toContainText('note="A &amp; B &lt; C &gt; D &quot;quote&quot;"');
    await expect(output).toContainText('&lt;value&gt;');
  });

  test('preserves repeated array items as repeated XML elements by default', async ({ page }) => {
    await page.getByTestId('input').fill('{"root":{"item":[{"_text":"first"},{"_text":"second"}]}}');
    const output = page.getByTestId('area-content');
    await expect(output).toContainText('<item>first</item>');
    await expect(output).toContainText('<item>second</item>');
  });

  test('shows malformed JSON feedback and recovers after corrected input', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('{root: }');
    await expect(page.locator('.feedback')).toHaveText('Provided JSON is not valid.');
    await expect(output).toBeEmpty();

    await input.fill('{"root":{"item":"recovered"}}');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('<root><item>recovered</item></root>');
  });

  test('downloads the converted XML with its registered filename', async ({ page }) => {
    await page.getByTestId('input').fill('{"root":{"item":"download"}}');
    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('download-button').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('converted.xml');
  });

  test('keeps JSON input and XML output usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('input').fill('{"root":{"item":"mobile"}}');
    await expect(page.getByTestId('area-content')).toContainText('<root><item>mobile</item></root>');
    await expectNoHorizontalOverflow(page);

    await page.screenshot({
      path: testInfo.outputPath('seo-p2-json-to-xml-320.png'),
      fullPage: true,
    });
  });
});
