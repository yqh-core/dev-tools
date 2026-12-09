import { expect, test } from '@playwright/test';

test.describe('P0 browser acceptance - UUID Generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uuid-generator');
  });

  test('generates RFC 4122 v4 batches and supports refresh and copy', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    await page.getByRole('button', { name: 'v4', exact: true }).click();
    const quantity = page.getByPlaceholder('UUID quantity');
    await quantity.fill('3');
    await quantity.press('Enter');

    const output = page.getByPlaceholder('Your uuids');
    await expect.poll(async () => (await output.inputValue()).split('\n').length).toBe(3);

    const values = (await output.inputValue()).split('\n');
    expect(values).toHaveLength(3);
    for (const value of values) {
      expect(value).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    }

    await page.getByRole('button', { name: 'Refresh', exact: true }).click();
    await expect.poll(async () => (await output.inputValue()).split('\n').length).toBe(3);

    await page.getByRole('button', { name: 'Copy', exact: true }).click();
    await expect.poll(async () => page.evaluate(async () => navigator.clipboard.readText()))
      .toBe(await output.inputValue());
  });

  test('generates the standard DNS namespace v3 and v5 vectors', async ({ page }) => {
    const output = page.getByPlaceholder('Your uuids');

    await page.getByRole('button', { name: 'v3', exact: true }).click();
    await page.getByRole('button', { name: 'DNS', exact: true }).click();
    await page.getByPlaceholder('Name', { exact: true }).fill('www.widgets.com');
    await expect(output).toHaveValue('3d813cbb-47fb-32ba-91df-831e1593ac29');

    await page.getByRole('button', { name: 'v5', exact: true }).click();
    await expect(output).toHaveValue('21f7f8de-8051-5b89-8680-0195ef798b6a');

    await page.getByRole('button', { name: 'NIL', exact: true }).click();
    await expect(output).toHaveValue('00000000-0000-0000-0000-000000000000');
  });

  test('shows invalid namespace feedback instead of exposing a generated value', async ({ page }) => {
    await page.getByRole('button', { name: 'v3', exact: true }).click();
    const namespace = page.getByPlaceholder('Namespace');
    await namespace.fill('not-a-uuid');

    await expect(page.getByText('Invalid UUID', { exact: true })).toBeVisible();
    await expect(page.getByPlaceholder('Your uuids')).toHaveValue('');
  });

  test('keeps batch output within a 320px mobile viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    const quantity = page.getByPlaceholder('UUID quantity');
    await quantity.fill('3');
    await quantity.press('Enter');

    const output = page.getByPlaceholder('Your uuids');
    await expect(output).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('p0-seo-uuid-generator-320.png'),
      fullPage: true,
    });
  });
});
