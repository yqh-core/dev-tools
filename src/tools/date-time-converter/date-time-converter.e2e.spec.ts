import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('SEO existing-route acceptance - Date Converter', () => {
  test.use({ locale: 'en-GB', timezoneId: 'Europe/Paris' });

  test.beforeEach(async ({ page }) => {
    await page.goto('/date-converter/');
  });

  test('uses the protected date-format page title', async ({ page }) => {
    await expect(page).toHaveTitle('Date Converter — Formats, Time Zones and ISO 8601 - DigDevBox');
  });

  test('detects an ISO 8601 offset and produces stable date-format outputs', async ({ page }) => {
    const input = page.getByTestId('date-time-converter-input');
    const format = page.getByTestId('date-time-converter-format-select');

    await expect(format).toContainText('Timestamp');
    await input.fill('2023-04-12T23:10:24+02:00');

    await expect(format).toContainText('ISO 8601');
    await expect(page.getByTestId('ISO 8601')).toHaveValue('2023-04-12T23:10:24+02:00');
    await expect(page.getByTestId('ISO 9075')).toHaveValue('2023-04-12 23:10:24');
    await expect(page.getByTestId('JS locale date string')).toHaveValue(/^Wed Apr 12 2023 23:10:24 GMT\+0200/);
    await expect(page.getByTestId('Unix timestamp')).toHaveValue('1681333824');
    await expect(page.getByTestId('RFC 7231')).toHaveValue('Wed, 12 Apr 2023 21:10:24 GMT');
    await expect(page.getByTestId('RFC 3339')).toHaveValue('2023-04-12T23:10:24+02:00');
    await expect(page.getByTestId('Timestamp')).toHaveValue('1681333824000');
    await expect(page.getByTestId('UTC format')).toHaveValue('Wed, 12 Apr 2023 21:10:24 GMT');
    await expect(page.getByTestId('Mongo ObjectID')).toHaveValue('64371e400000000000000000');
    await expect(page.getByTestId('Excel date/time')).toHaveValue('45028.88222222222');
  });

  test('keeps all date conversion controls inside a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('date-time-converter-input').fill('2023-04-12T23:10:24+02:00');
    await expect(page.getByTestId('ISO 8601')).toHaveValue('2023-04-12T23:10:24+02:00');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p2-date-converter-320.png'),
      fullPage: true,
    });
  });
});
