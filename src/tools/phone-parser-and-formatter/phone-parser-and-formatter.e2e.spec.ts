import { readFile } from 'node:fs/promises';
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

test.describe('Tool - Phone parser and formatter', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/phone-parser-and-formatter');
  });

  test('Has correct title', async ({ page }) => {
    await expect(page).toHaveTitle('International Phone Number Parser & Formatter — E.164 - DigDevBox');
  });

  test('labels the ISO country code and full country name separately', async ({ page }) => {
    await page.getByPlaceholder('Enter a phone number').fill('+1 650-253-0000');

    const isoRow = page.locator('tr').filter({ hasText: 'ISO country code' });
    const countryNameRow = page.locator('tr').filter({ hasText: 'Country name' });
    await expect(isoRow).toContainText('US');
    await expect(countryNameRow).toContainText('United States');

    const labels = await page.locator('tr td:first-child').allTextContents();
    expect(new Set(labels).size).toBe(labels.length);
  });

  test('offers spreadsheet-safe and raw CSV exports without silently changing raw values', async ({ page }, testInfo) => {
    await page.getByTestId('batch-phone-numbers').fill([
      '+1 650-253-0000',
      '+44 20 7031 3000',
      'not-a-number',
      '=HYPERLINK("https://example.com","Open")',
    ].join('\n'));

    const results = page.getByTestId('batch-results');
    await expect(results).toContainText('4 numbers processed');
    await expect(results).toContainText('+16502530000');
    await expect(results).toContainText('+442070313000');
    await expect(results).toContainText('United States');
    await expect(results).toContainText('United Kingdom');
    await expect(results).toContainText('Could not parse this number');

    const safeDownloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download spreadsheet-safe CSV' }).click();
    const safeDownload = await safeDownloadPromise;
    expect(safeDownload.suggestedFilename()).toBe('phone-number-results-spreadsheet-safe.csv');

    const safeCsvPath = testInfo.outputPath('phone-number-results-spreadsheet-safe.csv');
    await safeDownload.saveAs(safeCsvPath);
    const safeCsv = await readFile(safeCsvPath, 'utf8');
    expect(safeCsv).toContain('"United States"');
    expect(safeCsv).toContain('"United Kingdom"');
    expect(safeCsv).toContain('"Could not parse this number"');
    expect(safeCsv).toContain('"\t+1 650-253-0000"');
    expect(safeCsv).toContain('"\t=HYPERLINK(""https://example.com"",""Open"")"');

    const rawDownloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download raw CSV' }).click();
    const rawDownload = await rawDownloadPromise;
    expect(rawDownload.suggestedFilename()).toBe('phone-number-results.csv');

    const rawCsvPath = testInfo.outputPath('phone-number-results.csv');
    await rawDownload.saveAs(rawCsvPath);
    const rawCsv = await readFile(rawCsvPath, 'utf8');
    expect(rawCsv).toContain('"United States"');
    expect(rawCsv).toContain('"+1 650-253-0000"');
    expect(rawCsv).toContain('"=HYPERLINK(""https://example.com"",""Open"")"');
    expect(rawCsv).not.toContain('"\t=HYPERLINK');
  });

  test('rejects batches above the documented 200-number limit', async ({ page }) => {
    const numbers = Array.from({ length: 201 }, () => '+1 650-253-0000').join('\n');
    await page.getByTestId('batch-phone-numbers').fill(numbers);

    await expect(page.getByTestId('batch-limit-error')).toContainText('Maximum 200');
    await expect(page.getByTestId('batch-results')).toHaveCount(0);
  });

  test('rejects overlong batch lines and recovers after correction', async ({ page }) => {
    const batch = page.getByTestId('batch-phone-numbers');
    await batch.fill('1'.repeat(101));
    await expect(page.getByTestId('batch-line-error')).toContainText('100 characters or fewer');
    await expect(page.getByTestId('batch-results')).toHaveCount(0);

    await batch.fill('+1 650-253-0000');
    await expect(page.getByTestId('batch-line-error')).toHaveCount(0);
    await expect(page.getByTestId('batch-results')).toContainText('1 numbers processed');
    await expect(page.getByTestId('batch-results')).toContainText('United States');
  });

  test('keeps single-number details and batch controls usable at 320px and 390px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.reload();
    await expectMobileShell(page);

    await page.getByPlaceholder('Enter a phone number').fill('+1 650-253-0000');
    await expect(page.locator('tr').filter({ hasText: 'ISO country code' })).toContainText('US');
    await page.getByTestId('batch-phone-numbers').fill([
      '+1 650-253-0000',
      '+44 20 7031 3000',
    ].join('\n'));

    const results = page.getByTestId('batch-results');
    await expect(results).toContainText('2 numbers processed');
    await expect(results).toContainText('United States');
    await expect(results).toContainText('United Kingdom');

    const mobileDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(mobileDimensions.documentWidth).toBeLessThanOrEqual(mobileDimensions.viewportWidth);

    await resetPageScroll(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p2-phone-parser-320.png'),
      fullPage: true,
    });

    await page.setViewportSize({ width: 390, height: 844 });
    const narrowDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(narrowDimensions.documentWidth).toBeLessThanOrEqual(narrowDimensions.viewportWidth);
  });
});
