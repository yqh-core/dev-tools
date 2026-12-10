import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import { PDFDocument } from '../../lib/pdf-lib.esm.min.js';

async function makePdf(label: string, pageWidths: number[]): Promise<Buffer> {
  const doc = await PDFDocument.create();
  pageWidths.forEach((width, index) => {
    const page = doc.addPage([width, 200]);
    page.drawText(`${label} page ${index + 1}`, { x: 18, y: 100, size: 14 });
  });
  return Buffer.from(await doc.save());
}

async function downloadPdf(page: Page, selector: string): Promise<{
  bytes: Buffer
  document: Awaited<ReturnType<typeof PDFDocument.load>>
}> {
  const link = page.locator(selector);
  await expect(link).toBeVisible();
  const downloadPromise = page.waitForEvent('download');
  await link.click();
  const download = await downloadPromise;
  const path = await download.path();
  expect(path).toBeTruthy();
  const bytes = await readFile(path!);
  const document = await PDFDocument.load(new Uint8Array(bytes));
  return { bytes, document };
}

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - local PDF tools', () => {
  test('merges PDF files in selection order and downloads a valid combined document', async ({ page }) => {
    await page.goto('/pdf-merge/');
    const first = await makePdf('first', [200, 210]);
    const second = await makePdf('second', [300]);

    await page.locator('input[type="file"]').setInputFiles([
      { name: 'first.pdf', mimeType: 'application/pdf', buffer: first },
      { name: 'second.pdf', mimeType: 'application/pdf', buffer: second },
    ]);
    const mergeButton = page.getByRole('button', { name: 'Merge PDFs' });
    await expect(mergeButton).toBeEnabled();
    await mergeButton.click();

    const { document } = await downloadPdf(page, 'a[download="merged.pdf"]');
    expect(document.getPageCount()).toBe(3);
    expect(document.getPages().map(p => p.getWidth())).toEqual([200, 210, 300]);
  });

  test('does not enable merge until at least two PDF files are selected', async ({ page }) => {
    await page.goto('/pdf-merge/');
    const mergeButton = page.getByRole('button', { name: 'Merge PDFs' });
    await expect(mergeButton).toBeDisabled();

    await page.locator('input[type="file"]').setInputFiles({
      name: 'one-page.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf('single', [200]),
    });
    await expect(mergeButton).toBeDisabled();
  });

  test('splits each page into a valid single-page PDF with deterministic filenames', async ({ page }) => {
    await page.goto('/pdf-split/');
    await page.locator('input[type="file"]').setInputFiles({
      name: 'three-pages.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf('source', [200, 210, 220]),
    });
    await expect(page.getByText(/This document has 3 pages\./)).toBeVisible();
    await page.getByRole('button', { name: 'Split PDF' }).click();

    const { document, bytes } = await downloadPdf(page, 'a[download="page-2.pdf"]');
    expect(document.getPageCount()).toBe(1);
    expect(document.getPage(0).getWidth()).toBe(210);
    expect(bytes.subarray(0, 5).toString('ascii')).toBe('%PDF-');
    await expect(page.locator('a[download="page-1.pdf"]')).toBeVisible();
    await expect(page.locator('a[download="page-3.pdf"]')).toBeVisible();
  });

  test('extracts an inclusive page range and preserves the selected source pages', async ({ page }) => {
    await page.goto('/pdf-split/');
    await page.locator('input[type="file"]').setInputFiles({
      name: 'four-pages.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf('source', [200, 210, 220, 230]),
    });
    await expect(page.getByText(/This document has 4 pages\./)).toBeVisible();
    await page.getByRole('radio', { name: 'Extract a page range' }).click();
    const pageInputs = page.getByRole('spinbutton');
    await expect(pageInputs).toHaveCount(2);
    await pageInputs.nth(0).fill('2');
    await pageInputs.nth(1).fill('3');
    await page.getByRole('button', { name: 'Split PDF' }).click();

    const { document } = await downloadPdf(page, 'a[download="pages-2-3.pdf"]');
    expect(document.getPageCount()).toBe(2);
    expect(document.getPages().map(p => p.getWidth())).toEqual([210, 220]);
  });

  test('compresses a text PDF without increasing its byte size and keeps the output readable', async ({ page }) => {
    await page.goto('/pdf-compress/');
    const source = await makePdf('compression', [200, 210]);
    await page.locator('input[type="file"]').setInputFiles({
      name: 'source.pdf',
      mimeType: 'application/pdf',
      buffer: source,
    });
    await page.getByRole('button', { name: 'Compress PDF' }).click();

    const { document, bytes } = await downloadPdf(page, 'a[download="compressed.pdf"]');
    expect(document.getPageCount()).toBe(2);
    expect(bytes.byteLength).toBeLessThanOrEqual(source.byteLength);
    await expect(page.getByText(/This PDF is already close to optimal/)).toHaveCount(0);
  });

  test('reports a text/vector PDF as already optimal when the output cannot be reduced', async ({ page }) => {
    await page.goto('/pdf-compress/');
    await page.locator('input[type="file"]').setInputFiles({
      name: 'small-text.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf('small', [200]),
    });
    await page.getByRole('button', { name: 'Compress PDF' }).click();

    await expect(page.getByText(/This PDF is already close to optimal/)).toBeVisible();
    await expect(page.locator('a[download="compressed.pdf"]')).toBeVisible();
  });

  test('requires non-empty watermark text and downloads a valid watermarked PDF', async ({ page }) => {
    await page.goto('/pdf-watermark/');
    await page.locator('input[type="file"]').setInputFiles({
      name: 'two-pages.pdf',
      mimeType: 'application/pdf',
      buffer: await makePdf('source', [200, 220]),
    });
    const watermarkInput = page.getByPlaceholder('e.g. CONFIDENTIAL');
    await watermarkInput.fill('   ');
    await page.getByRole('button', { name: 'Apply watermark' }).click();
    await expect(page.getByText('Enter the watermark text first.', { exact: true })).toBeVisible();

    await watermarkInput.fill('DRAFT');
    await page.getByRole('button', { name: 'Apply watermark' }).click();
    const { document } = await downloadPdf(page, 'a[download="watermarked.pdf"]');
    expect(document.getPageCount()).toBe(2);
  });

  test('keeps all four PDF tool layouts within 320px and 390px viewports', async ({ page }, testInfo) => {
    const routes = ['pdf-merge', 'pdf-split', 'pdf-compress', 'pdf-watermark'];
    for (const route of routes) {
      await page.setViewportSize({ width: 320, height: 844 });
      await page.goto(`/${route}/`);
      await expectNoHorizontalOverflow(page);
      await page.screenshot({
        path: testInfo.outputPath(`seo-pdf-${route}-320.png`),
        fullPage: true,
      });

      await page.setViewportSize({ width: 390, height: 844 });
      await expectNoHorizontalOverflow(page);
    }
  });
});
