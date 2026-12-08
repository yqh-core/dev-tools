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
