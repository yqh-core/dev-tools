import { expect, test } from '@playwright/test';

const ULID_REGEX = /^[0-9A-HJKMNP-TV-Z]{26}$/;

function expectUlids(values: string[], count: number) {
  expect(values).toHaveLength(count);
  for (const value of values) {
    expect(value).toMatch(ULID_REGEX);
  }
}

test.describe('P0 browser acceptance - ULID Generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ulid-generator');
  });

  test('renders the existing page title', async ({ page }) => {
    await expect(page).toHaveTitle('ULID Generator — Time-Ordered, Sortable IDs Online - DigDevBox');
  });

  test('refresh generates a different valid ULID', async ({ page }) => {
    const output = page.getByTestId('ulids').locator('pre');
    const first = (await output.innerText()).trim();
    expectUlids([first], 1);

    await page.getByTestId('refresh').click();
    const refreshed = (await output.innerText()).trim();
    expect(refreshed).not.toBe(first);
    expectUlids([refreshed], 1);
  });

  test('respects the requested quantity in Raw format', async ({ page }) => {
    const quantity = page.locator('.n-input-number input');
    const output = page.getByTestId('ulids').locator('pre');
    await expect(quantity).toHaveCount(1);

    await quantity.fill('3');
    await page.getByTestId('refresh').click();

    const values = (await output.innerText()).trim().split(/\r?\n/);
    expectUlids(values, 3);
  });

  test('serializes the requested quantity as a JSON array', async ({ page }) => {
    const quantity = page.locator('.n-input-number input');
    const output = page.getByTestId('ulids').locator('pre');

    await page.getByRole('button', { name: 'JSON', exact: true }).click();
    await quantity.fill('4');
    await page.getByTestId('refresh').click();

    const parsed: unknown = JSON.parse(await output.innerText());
    expect(Array.isArray(parsed)).toBe(true);
    expectUlids(parsed as string[], 4);
  });

  test('copies the selected JSON output to the clipboard', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: 'JSON', exact: true }).click();
    await page.getByTestId('refresh').click();

    const output = page.getByTestId('ulids').locator('pre');
    const expected = await output.innerText();

    await page.getByRole('button', { name: 'Copy', exact: true }).click();
    await expect.poll(async () => page.evaluate(async () => navigator.clipboard.readText()))
      .toBe(expected);
  });

  test('keeps the generated output within a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    const quantity = page.locator('.n-input-number input');
    await quantity.fill('5');
    await page.getByTestId('refresh').click();

    await expect(page.getByTestId('ulids')).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('p0-seo-ulid-generator-320.png'),
      fullPage: true,
    });
  });
});
