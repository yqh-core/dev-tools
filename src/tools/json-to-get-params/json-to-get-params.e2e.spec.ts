import { type Page, expect, test } from '@playwright/test';

async function prepareBrowser(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}

async function expectMobileShell(page: Page) {
  const sider = page.locator('.n-layout-sider').first();
  await expect.poll(
    () => sider.evaluate(element => element.getBoundingClientRect().width),
    { message: 'mobile navigation should be collapsed before responsive assertions and screenshots' },
  ).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}

async function resetPageScroll(page: Page) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    for (const element of document.querySelectorAll<HTMLElement>('*')) {
      if (element.scrollTop > 0) {
        element.scrollTop = 0;
      }
    }
  });
}

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - JSON to Query String Converter', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/json-to-get-params/');
  });

  test('flattens nested JSON and percent-encodes values and bracket paths', async ({ page }) => {
    await expect(page).toHaveTitle('JSON to Query String Converter - DigDevBox');
    await page.getByPlaceholder(/Paste JSON or a query string/).fill(JSON.stringify({
      name: 'Ada Lovelace',
      meta: { tag: 'a b' },
      items: [1, 2],
    }));

    const output = page.getByTestId('area-content');
    await expect(output).toContainText('name=Ada%20Lovelace');
    await expect(output).toContainText('meta%5Btag%5D=a%20b');
    await expect(output).toContainText('items%5B0%5D=1');
    await expect(output).toContainText('items%5B1%5D=2');
  });

  test('refuses unsafe integers and precision-changing decimals without partial output', async ({ page }) => {
    const input = page.getByPlaceholder(/Paste JSON or a query string/);
    const output = page.getByTestId('area-content');

    await input.fill('{"account_id":9007199254740993}');
    await expect(page.getByText(/cannot be safely round-tripped by JavaScript Number/)).toBeVisible();
    await expect(output).toHaveCount(0);

    await input.fill('{"ratio":0.10000000000000001}');
    await expect(page.getByText(/cannot be safely round-tripped by JavaScript Number/)).toBeVisible();
    await expect(output).toHaveCount(0);
  });

  test('preserves quoted large identifiers and the safe-integer boundary', async ({ page }) => {
    await page.getByPlaceholder(/Paste JSON or a query string/).fill(
      '{"account_id":"9007199254740993","max_safe":9007199254740991,"min_safe":-9007199254740991}',
    );

    const output = page.getByTestId('area-content');
    await expect(output).toContainText('account_id=9007199254740993');
    await expect(output).toContainText('max_safe=9007199254740991');
    await expect(output).toContainText('min_safe=-9007199254740991');
  });

  test('rebuilds nested JSON from an encoded query string and a full URL', async ({ page }) => {
    await page.getByRole('button', { name: 'GET params → JSON' }).click();
    await page.getByPlaceholder(/Paste JSON or a query string/).fill(
      'https://example.test/search?name=Ada+Lovelace&tags%5B0%5D=json&tags%5B1%5D=tools',
    );

    const output = page.getByTestId('area-content');
    await expect(output).toContainText('"name": "Ada Lovelace"');
    await expect(output).toContainText('"tags": [');
    await expect(output).toContainText('"json"');
    await expect(output).toContainText('"tools"');
  });

  test('shows parse feedback for invalid JSON and invalid query escapes', async ({ page }) => {
    await page.getByPlaceholder(/Paste JSON or a query string/).fill('{broken');
    await expect(page.getByText(/JSON parse failed:/)).toBeVisible();

    // JSON syntax errors must remain distinct from precision warnings.
    await page.getByPlaceholder(/Paste JSON or a query string/).fill('Infinity');
    await expect(page.getByText(/JSON parse failed:/)).toBeVisible();

    await page.getByRole('button', { name: 'GET params → JSON' }).click();
    await page.getByPlaceholder(/Paste JSON or a query string/).fill('q=%ZZ');
    await expect(page.getByText('The query string could not be parsed; check for invalid escapes')).toBeVisible();
  });

  test('rejects prototype-mutating parameter paths', async ({ page }) => {
    await page.getByRole('button', { name: 'GET params → JSON' }).click();
    await page.getByPlaceholder(/Paste JSON or a query string/).fill('__proto__[digdevboxPolluted]=yes');

    await expect(page.getByText('The query string could not be parsed; check for invalid escapes')).toBeVisible();
    const polluted = await page.evaluate(() =>
      Object.prototype.hasOwnProperty.call({}, 'digdevboxPolluted'),
    );
    expect(polluted).toBe(false);
  });

  test('keeps bidirectional conversion usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await expectMobileShell(page);
    await page.getByPlaceholder(/Paste JSON or a query string/).fill('{"name":"mobile"}');
    await expect(page.getByTestId('area-content')).toContainText('name=mobile');
    await expectNoHorizontalOverflow(page);
    await resetPageScroll(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-json-to-get-params-320.png'),
      fullPage: true,
    });

    await page.getByRole('button', { name: 'GET params → JSON' }).click();
    await page.getByPlaceholder(/Paste JSON or a query string/).fill('name=mobile');
    await expect(page.getByTestId('area-content')).toContainText('"name": "mobile"');
    await expectNoHorizontalOverflow(page);
  });
});
