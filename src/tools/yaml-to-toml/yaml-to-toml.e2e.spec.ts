import { expect, test } from '@playwright/test';

test.describe('Tool - YAML to TOML', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/yaml-to-toml');
  });

  test('Has the directional converter title', async ({ page }) => {
    await expect(page).toHaveTitle('YAML to TOML Converter - DigDevBox');
  });

  test('Converts nested YAML mappings to TOML tables', async ({ page }) => {
    await page.getByTestId('input').fill([
      'foo: bar',
      'list:',
      '  name: item',
      '  another:',
      '    key: value',
      '    number: 1',
    ].join('\n'));

    await expect(page.getByTestId('area-content')).toContainText('[list]');
    await expect(page.getByTestId('area-content')).toContainText('[list.another]');
    await expect(page.getByTestId('area-content')).toContainText('key = "value"');
  });

  test('Keeps large integer values exact in the generated TOML', async ({ page }) => {
    await page.getByTestId('input').fill([
      'account_id: 9007199254740993',
      'max: 9223372036854775807',
      'min: -9223372036854775808',
    ].join('\n'));

    // The TOML serializer may insert valid digit separators for readability.
    // Normalize separators only between digits, preserving underscores in keys.
    const output = (await page.getByTestId('area-content').innerText())
      .replace(/(\d)_(?=\d)/g, '$1');
    expect(output).toContain('account_id = 9007199254740993');
    expect(output).toContain('max = 9223372036854775807');
    expect(output).toContain('min = -9223372036854775808');
  });

  test('Refuses integers outside TOML signed 64-bit range without partial output', async ({ page }) => {
    await page.getByTestId('input').fill('account_id: 9223372036854775808');
    await expect(page.locator('.feedback')).toContainText('signed 64-bit integer range');
    await expect(page.getByTestId('area-content')).toBeEmpty();
  });

  test('Shows a YAML-specific error for malformed YAML', async ({ page }) => {
    await page.getByTestId('input').fill('title: [broken');
    await expect(page.locator('.feedback')).toHaveText('Provided YAML is not valid.');
    await expect(page.getByTestId('area-content')).toBeEmpty();
  });

  test('Explains that TOML requires a top-level mapping', async ({ page }) => {
    await page.getByTestId('input').fill('- one\n- two');
    await expect(page.locator('.feedback')).toContainText('TOML requires a top-level mapping');
    await expect(page.getByTestId('area-content')).toBeEmpty();
  });

  test('Explains that TOML cannot represent YAML null values', async ({ page }) => {
    await page.getByTestId('input').fill('service:\n  enabled: null');
    await expect(page.locator('.feedback')).toContainText('TOML does not support null values');
    await expect(page.getByTestId('area-content')).toBeEmpty();
  });
});

test('Chinese converter and guide copy render at mobile and desktop sizes', async ({ browser }, testInfo) => {
  const context = await browser.newContext({ locale: 'zh-CN', viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  try {
    await page.goto('/yaml-to-toml/');
    await expect(page).toHaveTitle('YAML 转 TOML 转换器 - DigDevBox');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /在浏览器中把 YAML 文档转换为 TOML/,
    );
    await expect(page.locator('h1').first()).toContainText('YAML');

    await page.goto('/guides/yaml-to-toml/');
    await expect(page.locator('body')).toContainText('TOML 要求文档根节点是表');
    await expect(page.locator('body')).toContainText('没有 null 类型');
    await expect(page.locator('body')).toContainText('YAML 注释不会保留');

    for (const width of [320, 390, 1440]) {
      await page.setViewportSize({ width, height: width < 400 ? 844 : 900 });
      const geometry = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(geometry.document).toBeLessThanOrEqual(geometry.viewport);
      if (width === 390 || width === 1440) {
        await page.screenshot({
          path: testInfo.outputPath(`config-converter-yaml-to-toml-zh-${width}.png`),
          fullPage: true,
        });
      }
    }
  }
  finally {
    await context.close();
  }
});
