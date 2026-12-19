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

test.describe('Unix timestamp converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/unix-timestamp-converter');
  });

  test('renders the Date & time workflow as primary', async ({ page }) => {
    const workflow = page.locator('.workflow');
    await expect(workflow.locator('.workflow-current')).toContainText('Unix Timestamp Converter');
    await expect(workflow.locator('a.workflow-link[href*="/date-converter"]')).toBeVisible();
    await expect(workflow.locator('a.workflow-link[href*="/eta-calculator"]')).toBeVisible();
    await expect(workflow.locator('a.workflow-link[href*="/chronometer"]')).toBeVisible();
    await expect(page.locator('.related a[href*="/jwt-parser"]')).toBeVisible();
  });

  test('Format is auto detected from a unix timestamp and the date is correctly converted', async ({ page }) => {
    const initialFormat = await page.getByTestId('unix-timestamp-converter-format-select').innerText();
    expect(initialFormat.trim()).toEqual('Unix timestamp');

    await page.getByTestId('unix-timestamp-converter-input').fill('1681333824');

    const detectedFormat = await page.getByTestId('unix-timestamp-converter-format-select').innerText();
    expect(detectedFormat.trim()).toEqual('Unix timestamp');

    expect((await page.getByTestId('Unix timestamp').inputValue()).trim()).toEqual('1681333824');
    expect((await page.getByTestId('Timestamp').inputValue()).trim()).toEqual('1681333824000');
    expect((await page.getByTestId('UTC format').inputValue()).trim()).toEqual('Wed, 12 Apr 2023 21:10:24 GMT');
  });

  test('recognizes millisecond timestamps and converts them back to epoch seconds', async ({ page }) => {
    await page.getByTestId('unix-timestamp-converter-input').fill('1681333824000');

    await expect(page.getByTestId('unix-timestamp-converter-format-select')).toContainText('Timestamp');
    await expect(page.getByTestId('Timestamp')).toHaveValue('1681333824000');
    await expect(page.getByTestId('Unix timestamp')).toHaveValue('1681333824');
    await expect(page.getByTestId('UTC format')).toHaveValue('Wed, 12 Apr 2023 21:10:24 GMT');
  });

  test('converts pre-epoch seconds and lets users choose milliseconds for an ambiguous value', async ({ page }) => {
    const input = page.getByTestId('unix-timestamp-converter-input');
    const formatId = 'unix-timestamp-converter-format-select';

    await input.fill('-86400000');

    // A short negative integer matches both widths; seconds remain the auto-detection default.
    await expect(page.getByTestId(formatId)).toContainText('Unix timestamp');
    await expect(page.getByTestId('Unix timestamp')).toHaveValue('-86400000');
    await expect(page.getByTestId('Timestamp')).toHaveValue('-86400000000');
    await expect(page.getByTestId('UTC format')).toHaveValue('Fri, 07 Apr 1967 00:00:00 GMT');

    // Preserve manual unit choice: the same digits can mean milliseconds (one day before epoch).
    await selectFormat(page, formatId, 'Timestamp');
    await expect(page.getByTestId(formatId)).toContainText('Timestamp');
    await expect(page.getByTestId('Timestamp')).toHaveValue('-86400000');
    await expect(page.getByTestId('UTC format')).toHaveValue('Wed, 31 Dec 1969 00:00:00 GMT');
  });

  test('auto-detects a longer negative millisecond timestamp', async ({ page }) => {
    const input = page.getByTestId('unix-timestamp-converter-input');
    await input.fill('-86400000000');

    await expect(page.getByTestId('unix-timestamp-converter-format-select')).toContainText('Timestamp');
    await expect(page.getByTestId('Timestamp')).toHaveValue('-86400000000');
    await expect(page.getByTestId('Unix timestamp')).toHaveValue('-86400000');
    await expect(page.getByTestId('UTC format')).toHaveValue('Fri, 07 Apr 1967 00:00:00 GMT');
  });

  test('keeps timestamp controls and converted values usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('unix-timestamp-converter-input').fill('1681333824000');

    await expect(page.getByTestId('unix-timestamp-converter-format-select')).toContainText('Timestamp');
    const secondsOutput = page.getByTestId('Unix timestamp');
    const millisecondsOutput = page.getByTestId('Timestamp');
    const utcOutput = page.getByTestId('UTC format');
    await expect(secondsOutput).toHaveValue('1681333824');
    await expect(millisecondsOutput).toHaveValue('1681333824000');
    await expect(utcOutput).toHaveValue('Wed, 12 Apr 2023 21:10:24 GMT');
    await expect(utcOutput).toBeVisible();

    // Verify the rendered 13-digit value fits the actual input text area.
    // This measures the browser's current font and available content width rather than
    // assuming a fixed input width that varies with the responsive label.
    const measurements = await millisecondsOutput.evaluate((element) => {
      const input = element as HTMLInputElement;
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      const style = getComputedStyle(input);
      if (!context) {
        return { fits: false, renderedTextWidth: 0, availableTextWidth: 0, fontSize: style.fontSize };
      }

      context.font = style.font;
      const renderedTextWidth = context.measureText(input.value).width;
      const availableTextWidth = input.clientWidth
        - Number.parseFloat(style.paddingLeft)
        - Number.parseFloat(style.paddingRight);
      return {
        fits: renderedTextWidth <= availableTextWidth,
        renderedTextWidth,
        availableTextWidth,
        fontSize: style.fontSize,
      };
    });

    // Capture the actual 13-digit result before strict assertions so failures retain visual evidence.
    await millisecondsOutput.scrollIntoViewIfNeeded();
    await page.screenshot({
      path: testInfo.outputPath('p0-seo-unix-timestamp-converter-320.png'),
    });

    expect(measurements.fontSize).toBe('12px');
    expect(
      measurements.fits,
      `13-digit value width ${measurements.renderedTextWidth.toFixed(1)}px exceeds input text area ${measurements.availableTextWidth.toFixed(1)}px at ${measurements.fontSize}`,
    ).toBe(true);
    await expectNoHorizontalOverflow(page);
  });
});

test.describe('Unix Timestamp Converter Chinese first-visit workflow', () => {
  test.use({ locale: 'zh-CN' });

  test.beforeEach(async ({ page }) => {
    await page.goto('/unix-timestamp-converter/');
  });

  test('localizes the Date-primary workflow and retains JWT related navigation', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');

    const workflow = page.locator('.workflow');
    await expect(workflow.locator('.workflow-head')).toContainText('日期与时间');
    await expect(workflow.locator('.workflow-current')).toContainText('Unix 时间戳转换');
    await expect(workflow.locator('a.workflow-link[href*="/date-converter"]'))
      .toContainText('日期格式转换');
    await expect(workflow.locator('a.workflow-link[href*="/eta-calculator"]')).toBeVisible();
    await expect(workflow.locator('a.workflow-link[href*="/chronometer"]')).toBeVisible();
    await expect(page.locator('.related a[href*="/jwt-parser"]')).toBeVisible();
  });
});

test.describe('Unix Timestamp Converter strict calendar validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/unix-timestamp-converter/');
  });

  test('rejects impossible RFC 3339 dates and accepts a real leap day', async ({ page }) => {
    const input = page.getByTestId('unix-timestamp-converter-input');
    const formatId = 'unix-timestamp-converter-format-select';

    await input.fill('2023-02-31T12:00:00Z');
    await selectFormat(page, formatId, 'RFC 3339');
    await expect(page.getByTestId('RFC 3339')).toHaveValue('');
    await expect(page.getByTestId('ISO 8601')).toHaveValue('');

    await input.fill('2024-02-29T12:00:00Z');
    await selectFormat(page, formatId, 'RFC 3339');
    await expect(page.getByTestId('RFC 3339')).toHaveValue(/^2024-02-29T/);
  });

  test('rejects an RFC 7231 weekday that does not match its calendar date', async ({ page }) => {
    const input = page.getByTestId('unix-timestamp-converter-input');
    const formatId = 'unix-timestamp-converter-format-select';

    await input.fill('Mon, 06 Nov 1994 08:49:37 GMT');
    await selectFormat(page, formatId, 'UTC format');
    await expect(page.getByTestId('UTC format')).toHaveValue('');

    await input.fill('Sun, 06 Nov 1994 08:49:37 GMT');
    await expect(page.getByTestId('UTC format')).toHaveValue('Sun, 06 Nov 1994 08:49:37 GMT');
  });
});
