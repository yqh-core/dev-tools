import { Buffer } from 'node:buffer';
import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - Base64 File Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/base64-file-converter/');
  });

  const base64Input = (page: Page) => page.getByPlaceholder('Put your base64 file string here...');
  const fileOutput = (page: Page) => page.getByPlaceholder('File in base64 will be here');

  test('converts an uploaded text file into a MIME-qualified Base64 data URL', async ({ page }) => {
    const content = 'hello from DigDevBox';
    await page.locator('input[type="file"]').setInputFiles({
      name: 'sample.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from(content),
    });

    await expect(fileOutput(page)).toHaveValue(`data:text/plain;base64,${Buffer.from(content).toString('base64')}`);
  });

  test('blocks invalid Base64 and downloads a valid file with the requested name', async ({ page }) => {
    const input = base64Input(page);
    const previewButton = page.getByRole('button', { name: 'Preview image' });
    const downloadButton = page.getByRole('button', { name: 'Download file' });

    await expect(previewButton).toBeDisabled();
    await expect(downloadButton).toBeDisabled();

    await input.fill('not-base64!');
    await expect(page.getByText('Invalid base 64 string', { exact: true })).toBeVisible();
    await expect(previewButton).toBeDisabled();
    await expect(downloadButton).toBeDisabled();

    await input.fill(Buffer.from('hello world').toString('base64'));
    await page.getByPlaceholder('Download filename').fill('sample');
    await page.getByPlaceholder('Extension').fill('txt');
    await expect(downloadButton).toBeEnabled();

    const downloadPromise = page.waitForEvent('download');
    await downloadButton.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('sample.txt');
  });

  test('previews a valid PNG data URI', async ({ page }) => {
    await base64Input(page).fill(
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lX8AAAAASUVORK5CYII=',
    );
    await page.getByRole('button', { name: 'Preview image' }).click();

    const preview = page.locator('#previewContainer img');
    await expect(preview).toBeVisible();
    await expect.poll(() => preview.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(1);
  });

  test('keeps both conversion panels within a 320px mobile viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.locator('input[type="file"]').setInputFiles({
      name: 'mobile.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('mobile check'),
    });

    await expect(fileOutput(page)).toHaveValue(`data:text/plain;base64,${Buffer.from('mobile check').toString('base64')}`);
    await expect(base64Input(page)).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-base64-file-converter-320.png'),
      fullPage: true,
    });
  });
});
