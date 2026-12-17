import { type Locator, type Page, expect, test } from '@playwright/test';

async function chooseOption(select: Locator, label: string) {
  const dropdown = select.locator('.c-select-dropdown');
  await select.locator('.c-select-input').click();
  await expect(dropdown).toBeVisible();
  await select.getByText(label, { exact: true }).click();
  await expect(dropdown).toBeHidden();
}

async function assertNoHorizontalOverflow(page: Page) {
  const geometry = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(geometry.document).toBeLessThanOrEqual(geometry.viewport);
}

test('English Unit Converter distinguishes SI decimal and IEC binary storage units', async ({ page }, testInfo) => {
  const relayCalls: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/api/apiproxy') {
      relayCalls.push(request.url());
    }
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/unit-converter/');
  await expect(page.getByTestId('unit-converter')).toBeVisible();
  await expect(page.getByText('Category', { exact: true })).toBeVisible();
  await expect(page.getByText('From unit', { exact: true })).toBeVisible();

  const valueInput = page.getByLabel('Value');
  const category = page.getByTestId('unit-converter-category');
  await chooseOption(category, 'Data storage');
  const source = page.getByTestId('unit-converter-source-unit');
  await valueInput.fill('1');
  await chooseOption(source, 'MB — megabyte (SI decimal)');
  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="B"]')).toContainText('1000000');
  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="MB"]')).toHaveAttribute('data-input', 'true');

  await chooseOption(source, 'MiB — mebibyte (IEC binary)');
  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="B"]')).toContainText('1048576');
  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="MiB"]')).toHaveAttribute('data-input', 'true');

  await chooseOption(category, 'Mass');
  await chooseOption(source, 'kg — kilogram');
  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="kg"]')).toBeVisible();
  await chooseOption(category, 'Force');
  await chooseOption(source, 'N — newton');
  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="N"]')).toBeVisible();

  for (const width of [320, 360, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await assertNoHorizontalOverflow(page);
    await expect(category).toBeVisible();
    await expect(valueInput).toBeVisible();
    await expect(source).toBeVisible();
    await expect(page.locator('.unit-converter__table th:last-child')).toHaveCSS('white-space', 'nowrap');
    await expect(page.locator('.unit-converter__number').first()).toHaveCSS('white-space', 'nowrap');
    const tableGeometry = await page.locator('.unit-converter__table-wrap').evaluate(element => ({
      clientWidth: element.clientWidth,
      scrollWidth: element.scrollWidth,
    }));
    await expect(page.locator('.unit-converter__table-wrap')).toHaveAttribute('tabindex', '0');
    if (width <= 360) {
      expect(tableGeometry.scrollWidth).toBeGreaterThan(tableGeometry.clientWidth);
      await expect(page.getByText('On very narrow screens, scroll horizontally to compare every unit without shortening numeric values.')).toBeVisible();
    }
    else {
      expect(tableGeometry.scrollWidth).toBeLessThanOrEqual(tableGeometry.clientWidth);
    }
    await page.screenshot({ path: testInfo.outputPath(['unit-converter-en-', String(width), '.png'].join('')), fullPage: true });
  }
  expect(relayCalls).toEqual([]);
});

test('Chinese Unit Converter localizes category/unit names and keeps symbols intact', async ({ browser }, testInfo) => {
  const context = await browser.newContext({ locale: 'zh-CN', viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const relayCalls: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === '/api/apiproxy') {
      relayCalls.push(request.url());
    }
  });

  try {
    await page.goto('/unit-converter/');
    await expect(page.getByText('单位类别', { exact: true })).toBeVisible();
    await expect(page.getByText('原单位', { exact: true })).toBeVisible();

    const valueInput = page.getByLabel('数值');
    const category = page.getByTestId('unit-converter-category');
    await chooseOption(category, '数据存储');
    const source = page.getByTestId('unit-converter-source-unit');
    await valueInput.fill('1');
    await chooseOption(source, 'MiB — 兆二进制字节（IEC）');
    await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="B"]')).toContainText('1048576');
    await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="MiB"]')).toHaveAttribute('data-input', 'true');

    await chooseOption(category, '质量');
    await expect(source.locator('.c-select-input')).toContainText('千克');
    await chooseOption(category, '力');
    await expect(source.locator('.c-select-input')).toContainText('牛顿');

    for (const width of [320, 360, 390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await assertNoHorizontalOverflow(page);
      await expect(page.locator('.unit-converter__table th:last-child')).toHaveCSS('white-space', 'nowrap');
      await expect(page.locator('.unit-converter__number').first()).toHaveCSS('white-space', 'nowrap');
      const tableGeometry = await page.locator('.unit-converter__table-wrap').evaluate(element => ({
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
      }));
      await expect(page.locator('.unit-converter__table-wrap')).toHaveAttribute('tabindex', '0');
      if (width <= 360) {
        expect(tableGeometry.scrollWidth).toBeGreaterThan(tableGeometry.clientWidth);
        await expect(page.getByText('在较窄屏幕上可横向滚动查看全部单位，数值精度不会被截短。')).toBeVisible();
      }
      else {
        expect(tableGeometry.scrollWidth).toBeLessThanOrEqual(tableGeometry.clientWidth);
      }
      await page.screenshot({ path: testInfo.outputPath(['unit-converter-zh-', String(width), '.png'].join('')), fullPage: true });
    }
    expect(relayCalls).toEqual([]);
  }
  finally {
    await context.close();
  }
});

test('converts extreme finite Fahrenheit values without intermediate overflow', async ({ page }) => {
  await page.goto('/unit-converter/');

  const category = page.getByTestId('unit-converter-category');
  await chooseOption(category, 'Temperature');
  const source = page.getByTestId('unit-converter-source-unit');
  await chooseOption(source, '°F — degree Fahrenheit');

  const valueInput = page.getByLabel('Value');
  await valueInput.fill(Number.MAX_VALUE.toString());
  await valueInput.press('Tab');

  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="°C"]'))
    .toContainText('9.987184e+307');
  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="°F"]'))
    .toContainText('1.797693e+308');
  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="K"]'))
    .toContainText('9.987184e+307');
});

test('preserves representable linear conversions near the numeric limit', async ({ page }) => {
  await page.goto('/unit-converter/');

  const category = page.getByTestId('unit-converter-category');
  await chooseOption(category, 'Length');
  const source = page.getByTestId('unit-converter-source-unit');
  await chooseOption(source, 'km — kilometre');

  const valueInput = page.getByLabel('Value');
  await valueInput.fill(Number.MAX_VALUE.toString());
  await valueInput.press('Tab');

  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="km"]'))
    .toContainText('1.797693e+308');
  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="mi"]'))
    .toContainText('1.117035e+308');
  await expect(page.locator('[data-test-id="unit-converter-result-row"][data-unit="m"]'))
    .toContainText('—');
});
