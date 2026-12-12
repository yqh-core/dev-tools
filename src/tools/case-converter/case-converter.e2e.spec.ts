import { expect, test } from '@playwright/test';

test.describe('P1 browser acceptance - Case Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/case-converter/');
  });

  test('generates the expected common case variants from one input', async ({ page }) => {
    await page.getByLabel('Your string:').fill('Hello World');

    const expected = [
      ['Lowercase:', 'hello world'],
      ['Uppercase:', 'HELLO WORLD'],
      ['Camelcase:', 'helloWorld'],
      ['Constantcase:', 'HELLO_WORLD'],
      ['Dotcase:', 'hello.world'],
      ['Paramcase:', 'hello-world'],
      ['Pascalcase:', 'HelloWorld'],
      ['Snakecase:', 'hello_world'],
    ] as const;

    for (const [label, value] of expected) {
      await expect(page.getByLabel(label)).toHaveValue(value);
    }
  });

  test('recomputes derived fields when the source string changes', async ({ page }) => {
    await page.getByLabel('Your string:').fill('API response key');

    await expect(page.getByLabel('Camelcase:')).toHaveValue('apiResponseKey');
    await expect(page.getByLabel('Constantcase:')).toHaveValue('API_RESPONSE_KEY');
    await expect(page.getByLabel('Snakecase:')).toHaveValue('api_response_key');
  });

  test('keeps the source and case outputs usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByLabel('Your string:').fill('mobile layout check');

    await expect(page.getByLabel('Camelcase:')).toHaveValue('mobileLayoutCheck');
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('seo-p1-case-converter-320.png'),
      fullPage: true,
    });
  });
});
