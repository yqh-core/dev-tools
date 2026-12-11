import { expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: import('@playwright/test').Page) {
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

  test('keeps timestamp controls and converted values usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('unix-timestamp-converter-input').fill('1681333824000');

    await expect(page.getByTestId('unix-timestamp-converter-format-select')).toContainText('Timestamp');
    await expect(page.getByTestId('Timestamp')).toHaveValue('1681333824000');
    await expect(page.getByTestId('UTC format')).toHaveValue('Wed, 12 Apr 2023 21:10:24 GMT');
    await expectNoHorizontalOverflow(page);

    await page.screenshot({
      path: testInfo.outputPath('p0-seo-unix-timestamp-converter-320.png'),
      fullPage: true,
    });
  });
});
