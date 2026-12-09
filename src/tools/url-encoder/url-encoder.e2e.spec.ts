import { expect, test } from '@playwright/test';

test.describe('Tool - URL Encoder', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/url-encoder/');
  });

  test('round-trips reserved URL characters with component percent-encoding', async ({ page }) => {
    const original = 'https://example.com/a path?x=1&y=two#section';
    const encoded = 'https%3A%2F%2Fexample.com%2Fa%20path%3Fx%3D1%26y%3Dtwo%23section';

    await page.getByLabel('Your string :').fill(original);
    await expect(page.getByLabel('Your string encoded :')).toHaveValue(encoded);

    await page.getByLabel('Your encoded string :').fill(encoded);
    await expect(page.getByLabel('Your string decoded :')).toHaveValue(original);
  });

  test('shows malformed escape feedback and recovers after valid input', async ({ page }) => {
    await page.getByLabel('Your encoded string :').fill('%E0%A4%A');
    await expect(page.getByText('Impossible to parse this string', { exact: true })).toBeVisible();

    await page.getByLabel('Your encoded string :').fill('Hello%20world');
    await expect(page.getByText('Impossible to parse this string', { exact: true })).toHaveCount(0);
    await expect(page.getByLabel('Your string decoded :')).toHaveValue('Hello world');
  });

  test('keeps encode and decode workflows usable without horizontal overflow at 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.getByLabel('Your string :').fill('mobile check');
    await expect(page.getByLabel('Your string encoded :')).toHaveValue('mobile%20check');
    await page.getByLabel('Your encoded string :').fill('mobile%20check');
    await expect(page.getByLabel('Your string decoded :')).toHaveValue('mobile check');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  });
});
