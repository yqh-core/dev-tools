import { expect, test } from '@playwright/test';

test.describe('Tool - TOML to YAML', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/toml-to-yaml');
  });

  test('Has the directional converter title', async ({ page }) => {
    await expect(page).toHaveTitle('TOML to YAML Converter - DigDevBox');
  });

  test('Converts dotted TOML tables to nested YAML mappings', async ({ page }) => {
    await page.getByTestId('input').fill([
      'foo = "bar"',
      '',
      '[list]',
      'name = "item"',
      '[list.another]',
      'key = "value"',
    ].join('\n'));

    await expect(page.getByTestId('area-content')).toContainText('foo: bar');
    await expect(page.getByTestId('area-content')).toContainText('list:');
    await expect(page.getByTestId('area-content')).toContainText('another:');
    await expect(page.getByTestId('area-content')).toContainText('key: value');
  });

  test('Shows a TOML-specific error for malformed TOML', async ({ page }) => {
    await page.getByTestId('input').fill('title = [');
    await expect(page.locator('.feedback')).toHaveText('Provided TOML is not valid.');
    await expect(page.getByTestId('area-content')).toBeEmpty();
  });
});


test('Chinese converter and guide copy render at mobile and desktop sizes', async ({ browser }, testInfo) => {
  const context = await browser.newContext({ locale: 'zh-CN', viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  try {
    await page.goto('/toml-to-yaml/');
    await expect(page).toHaveTitle('TOML 转 YAML 转换器 - DigDevBox');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /在浏览器中把 TOML 文档转换为 YAML/,
    );
    await expect(page.locator('h1').first()).toContainText('TOML');

    await page.goto('/guides/toml-to-yaml/');
    await expect(page.locator('body')).toContainText('TOML 注释属于源文件文本');
    await expect(page.locator('body')).toContainText('不会复制到 YAML');
    await expect(page.locator('body')).toContainText('表数组');

    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: width < 400 ? 844 : 900 });
      const geometry = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(geometry.document).toBeLessThanOrEqual(geometry.viewport);
      if (width === 390 || width === 1440) {
        await page.screenshot({
          path: testInfo.outputPath('config-converter-toml-to-yaml-zh-' + width + '.png'),
          fullPage: true,
        });
      }
    }
  }
  finally {
    await context.close();
  }
});
