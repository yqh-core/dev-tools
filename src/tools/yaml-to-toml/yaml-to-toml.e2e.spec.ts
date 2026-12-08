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
