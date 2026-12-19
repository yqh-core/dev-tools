import { type Page, expect, test } from '@playwright/test';

async function selectFormat(page: Page, testId: string, format: string) {
  await page.getByTestId(testId).locator('.c-select-input').click();
  await page.locator('.c-select-dropdown-option').getByText(format, { exact: true }).click();
}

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

  test('renders the Date & time workflow as primary and keeps JWT as a related task', async ({ page }) => {
    const workflow = page.locator('.workflow');
    await expect(workflow.locator('.workflow-current')).toContainText('Date Converter');
    await expect(workflow.locator('a.workflow-link[href*="/unix-timestamp-converter"]')).toBeVisible();
    await expect(workflow.locator('a.workflow-link[href*="/eta-calculator"]')).toBeVisible();
    await expect(workflow.locator('a.workflow-link[href*="/chronometer"]')).toBeVisible();
    await expect(page.locator('.related a[href*="/jwt-parser"]')).toBeVisible();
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

  test('detects negative seconds first and preserves manual millisecond selection', async ({ page }) => {
    const input = page.getByTestId('date-time-converter-input');
    const formatId = 'date-time-converter-format-select';

    await input.fill('-86400000');

    await expect(page.getByTestId(formatId)).toContainText('Unix timestamp');
    await expect(page.getByTestId('Unix timestamp')).toHaveValue('-86400000');
    await expect(page.getByTestId('Timestamp')).toHaveValue('-86400000000');
    await expect(page.getByTestId('UTC format')).toHaveValue('Fri, 07 Apr 1967 00:00:00 GMT');

    await selectFormat(page, formatId, 'Timestamp');
    await expect(page.getByTestId(formatId)).toContainText('Timestamp');
    await expect(page.getByTestId('Timestamp')).toHaveValue('-86400000');
    await expect(page.getByTestId('UTC format')).toHaveValue('Wed, 31 Dec 1969 00:00:00 GMT');

    await input.fill('-86400000000');
    await expect(page.getByTestId(formatId)).toContainText('Timestamp');
    await expect(page.getByTestId('Timestamp')).toHaveValue('-86400000000');
    await expect(page.getByTestId('UTC format')).toHaveValue('Fri, 07 Apr 1967 00:00:00 GMT');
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

test.describe('Date Converter Chinese first-visit workflow', () => {
  test.use({ locale: 'zh-CN' });

  test.beforeEach(async ({ page }) => {
    await page.goto('/date-converter/');
  });

  test('localizes the Date-primary workflow and retains JWT related navigation', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');

    const workflow = page.locator('.workflow');
    await expect(workflow.locator('.workflow-head')).toContainText('日期与时间');
    await expect(workflow.locator('.workflow-current')).toContainText('日期格式转换');
    await expect(workflow.locator('a.workflow-link[href*="/unix-timestamp-converter"]'))
      .toContainText('Unix 时间戳转换');
    await expect(workflow.locator('a.workflow-link[href*="/eta-calculator"]')).toBeVisible();
    await expect(workflow.locator('a.workflow-link[href*="/chronometer"]')).toBeVisible();
    await expect(page.locator('.related a[href*="/jwt-parser"]')).toBeVisible();
  });
});

test.describe('Date Converter strict calendar validation', () => {
  test.use({ locale: 'en-GB', timezoneId: 'Europe/Paris' });

  test.beforeEach(async ({ page }) => {
    await page.goto('/date-converter/');
  });

  test('rejects impossible RFC 3339 dates and accepts a real leap day', async ({ page }) => {
    const input = page.getByTestId('date-time-converter-input');
    const formatId = 'date-time-converter-format-select';

    await input.fill('2023-02-31T12:00:00Z');
    await selectFormat(page, formatId, 'RFC 3339');
    await expect(page.getByTestId('RFC 3339')).toHaveValue('');
    await expect(page.getByTestId('ISO 8601')).toHaveValue('');

    await input.fill('2024-02-29T12:00:00Z');
    await selectFormat(page, formatId, 'RFC 3339');
    await expect(page.getByTestId('RFC 3339')).toHaveValue(/^2024-02-29T/);
  });

  test('rejects an RFC 7231 weekday that does not match its calendar date', async ({ page }) => {
    const input = page.getByTestId('date-time-converter-input');

    await input.fill('Mon, 06 Nov 1994 08:49:37 GMT');
    await expect(page.getByTestId('RFC 7231')).toHaveValue('');
    await expect(page.getByTestId('UTC format')).toHaveValue('');

    await input.fill('Sun, 06 Nov 1994 08:49:37 GMT');
    await expect(page.getByTestId('RFC 7231')).toHaveValue('Sun, 06 Nov 1994 08:49:37 GMT');
    await expect(page.getByTestId('UTC format')).toHaveValue('Sun, 06 Nov 1994 08:49:37 GMT');
  });
});
