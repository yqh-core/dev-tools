import { expect, test } from '@playwright/test';

async function chooseXmlMode(page: import('@playwright/test').Page, optionLabel: string) {
  const label = page.getByText('Mode', { exact: true });
  await expect(label).toHaveCount(1);
  const select = label.locator('xpath=..').locator('.c-select');
  await expect(select).toHaveCount(1);
  await select.locator('.c-select-input').click();

  const option = select.locator('.c-select-dropdown-option').filter({ hasText: optionLabel });
  await expect(option).toBeVisible();
  await option.click();
  await expect(select.locator('.c-select-input')).toHaveText(optionLabel);
}

test.describe('Tool - XML formatter', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/xml-formatter');
  });

  test('Has the current locked title', async ({ page }) => {
    await expect(page).toHaveTitle('XML Formatter — Beautify, Validate and Minify XML');
  });

  test('XML is converted into a human readable format', async ({ page }) => {
    await page.getByTestId('input').fill('<foo><bar>baz</bar><bar>baz</bar></foo>');

    const formattedXml = await page.getByTestId('area-content').innerText();

    expect(formattedXml.trim()).toEqual(`
<foo>
  <bar>baz</bar>
  <bar>baz</bar>
</foo>`.trim());
  });

  test('minifies XML while preserving text content', async ({ page }) => {
    await chooseXmlMode(page, 'Minify (strip tags spacing)');
    await page.getByTestId('input').fill('<root>\n  <item>two words</item>\n</root>');

    await expect(page.getByText('Minified XML', { exact: true })).toBeVisible();
    await expect(page.getByTestId('area-content')).toContainText('<root><item>two words</item></root>');
  });

  test('shows malformed XML feedback and recovers after corrected input', async ({ page }) => {
    const input = page.getByTestId('input');
    const output = page.getByTestId('area-content');

    await input.fill('<root><item></root>');
    await expect(page.locator('.feedback')).toHaveText('Provided XML is not valid.');
    await expect(output).toBeEmpty();

    await input.fill('<root><item>fixed</item></root>');
    await expect(page.locator('.feedback')).toHaveCount(0);
    await expect(output).toContainText('fixed');
  });

  test('keeps the formatter usable at 320px without document overflow', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('input').fill('<root><item>mobile</item></root>');

    await expect(page.getByTestId('area-content')).toContainText('mobile');
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('p2-seo-xml-formatter-320.png'),
      fullPage: true,
    });
  });
});
