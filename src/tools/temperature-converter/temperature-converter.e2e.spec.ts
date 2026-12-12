import { type Page, expect, test } from '@playwright/test';

function scaleInput(page: Page, scale: string) {
  return page.locator('.n-input-group').filter({
    has: page.getByText(scale, { exact: true }),
  }).locator('input');
}

async function assertNoHorizontalOverflow(page: Page) {
  const geometry = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(geometry.document).toBeLessThanOrEqual(geometry.viewport);
}

test.describe('P1 browser acceptance - Temperature Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/temperature-converter/');
  });

  test('converts a 100 Celsius reference value across all eight scales', async ({ page }) => {
    await scaleInput(page, 'Celsius').fill('100');

    const expected = [
      ['Kelvin', '373.15'],
      ['Fahrenheit', '212'],
      ['Rankine', '671.67'],
      ['Delisle', '0'],
      ['Newton', '33'],
      ['Réaumur', '80'],
      ['Rømer', '60'],
    ] as const;

    for (const [scale, value] of expected) {
      await expect(scaleInput(page, scale)).toHaveValue(value);
    }
  });

  test('recalculates when Fahrenheit becomes the source scale', async ({ page }) => {
    await scaleInput(page, 'Fahrenheit').fill('32');

    await expect(scaleInput(page, 'Celsius')).toHaveValue('0');
    await expect(scaleInput(page, 'Kelvin')).toHaveValue('273.15');
    await expect(scaleInput(page, 'Réaumur')).toHaveValue('0');
  });

  test('keeps all eight scale inputs usable at 320px and 390px', async ({ page }, testInfo) => {
    const relayCalls: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === '/api/apiproxy') {
        relayCalls.push(request.url());
      }
    });

    await scaleInput(page, 'Celsius').fill('100');
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await assertNoHorizontalOverflow(page);
      for (const scale of ['Kelvin', 'Celsius', 'Fahrenheit', 'Rankine', 'Delisle', 'Newton', 'Réaumur', 'Rømer']) {
        await expect(scaleInput(page, scale)).toBeVisible();
      }
      if (width === 320) {
        await page.screenshot({
          path: testInfo.outputPath('seo-p1-temperature-converter-320.png'),
          fullPage: true,
        });
      }
    }
    expect(relayCalls).toEqual([]);
  });
});
