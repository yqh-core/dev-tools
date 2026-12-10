import { type Page, expect, test } from '@playwright/test';

async function prepare(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}
async function mobileShell(page: Page) {
  const sider = page.locator('.n-layout-sider').first();
  await expect.poll(() => sider.evaluate(el => el.getBoundingClientRect().width)).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}
async function noOverflow(page: Page) {
  const { documentWidth, viewportWidth } = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(documentWidth).toBeLessThanOrEqual(viewportWidth);
}
const inputPlaceholder = 'Paste JSON or a query string, e.g. a=1&b[x]=2';
const output = (page: Page) => page.locator('[data-test-id="area-content"]');

test.describe('P1 browser acceptance - JSON to Query String Converter', () => {
  test.beforeEach(async ({ page }) => {
    await prepare(page);
    await page.goto('/json-to-get-params/');
  });

  test('encodes nested JSON and reserved characters into GET parameters', async ({ page }) => {
    await page.getByPlaceholder(inputPlaceholder).fill(JSON.stringify({
      name: 'Ada Lovelace',
      tags: ['alpha beta', 'x&y'],
      filters: { active: true },
    }));
    await expect(output(page)).toContainText('name=Ada%20Lovelace');
    await expect(output(page)).toContainText('tags%5B0%5D=alpha%20beta');
    await expect(output(page)).toContainText('tags%5B1%5D=x%26y');
    await expect(output(page)).toContainText('filters%5Bactive%5D=true');
  });

  test('parses a full URL, nested bracket paths, indexed arrays and plus-space values', async ({ page }) => {
    await page.getByRole('button', { name: 'GET params → JSON' }).click();
    await page.getByPlaceholder(inputPlaceholder).fill(
      'https://example.com/search?name=Ada+Lovelace&filter%5Bactive%5D=true&items%5B0%5D=one&items%5B1%5D=two',
    );
    await expect(output(page)).toContainText('"name": "Ada Lovelace"');
    await expect(output(page)).toContainText('"active": "true"');
    await expect(output(page)).toContainText('"items": [');
    await expect(output(page)).toContainText('"one"');
    await expect(output(page)).toContainText('"two"');
  });

  test('reports malformed JSON and percent escapes, then recovers', async ({ page }) => {
    const input = page.getByPlaceholder(inputPlaceholder);
    await input.fill('{"name":');
    await expect(page.getByText('Conversion failed', { exact: true })).toBeVisible();
    await expect(page.locator('.c-alert')).toContainText('JSON parse failed:');

    await input.fill('{"name":"Ada"}');
    await expect(page.locator('.c-alert')).toHaveCount(0);
    await expect(output(page)).toContainText('name=Ada');

    await page.getByRole('button', { name: 'GET params → JSON' }).click();
    await input.fill('q=%E0%A4%A');
    await expect(page.locator('.c-alert')).toContainText('The query string could not be parsed');
  });

  test('rejects prototype-mutating paths without polluting Object.prototype', async ({ page }) => {
    await page.getByRole('button', { name: 'GET params → JSON' }).click();
    await page.getByPlaceholder(inputPlaceholder).fill('__proto__[digdevboxPolluted]=yes');
    await expect(page.locator('.c-alert')).toContainText('The query string could not be parsed');
    const polluted = await page.evaluate(() => Object.prototype.hasOwnProperty.call({}, 'digdevboxPolluted'));
    expect(polluted).toBe(false);
  });

  test('keeps both conversion directions within 320px and 390px viewports', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await mobileShell(page);
    await page.getByPlaceholder(inputPlaceholder).fill('{"name":"Ada Lovelace","nested":{"flag":true}}');
    await expect(output(page)).toContainText('name=Ada');
    await noOverflow(page);
    await page.screenshot({ path: testInfo.outputPath('json-to-get-params-320.png'), fullPage: true });

    await page.getByRole('button', { name: 'GET params → JSON' }).click();
    await page.getByPlaceholder(inputPlaceholder).fill('https://example.com/?a=1&b[x]=two');
    await expect(output(page)).toContainText('"x": "two"');
    await noOverflow(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await noOverflow(page);
  });
});
