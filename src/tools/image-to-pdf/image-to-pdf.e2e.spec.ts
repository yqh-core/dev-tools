import { Buffer } from 'node:buffer';
import { type Page, expect, test } from '@playwright/test';

async function makeImage(page: Page, width: number, height: number, color: string, name: string) {
  const bytes = await page.evaluate(async ({ width, height, color }) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('2d canvas context unavailable');
    }
    context.fillStyle = color;
    context.fillRect(0, 0, width, height);
    context.fillStyle = '#ffffff';
    context.fillRect(Math.floor(width / 4), Math.floor(height / 4), Math.floor(width / 2), Math.floor(height / 2));
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(value => value ? resolve(value) : reject(new Error('PNG fixture encoding failed')), 'image/png');
    });
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  }, { width, height, color });

  return { name, mimeType: 'image/png', buffer: Buffer.from(bytes) };
}

async function prepareBrowser(page: Page) {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}

async function readDownload(download: Awaited<ReturnType<import('@playwright/test').Download['createReadStream']>>) {
  if (!download) {
    throw new Error('download stream unavailable');
  }
  const chunks: Buffer[] = [];
  for await (const chunk of download) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

test.describe('P1 browser acceptance - Images to PDF', () => {
  test('keeps selected image order and creates a valid two-page PDF locally', async ({ page }, testInfo) => {
    await prepareBrowser(page);
    await page.goto('/image-to-pdf/');

    await page.locator('input[type="file"]').setInputFiles([
      await makeImage(page, 40, 20, '#cc3300', 'first.png'),
      await makeImage(page, 20, 40, '#0066cc', 'second.png'),
    ]);

    const rows = page.getByTestId('image-row');
    await expect(rows).toHaveCount(2);
    await expect(rows.nth(0)).toContainText('first.png');
    await expect(rows.nth(1)).toContainText('second.png');
    await expect(page.getByTestId('page-count')).toContainText('2');

    const margin = page.getByTestId('margin').locator('input:visible');
    await margin.fill('12');
    await margin.press('Tab');
    await page.getByTestId('pdf-submit').click();
    await expect(page.getByTestId('pdf-result')).toBeVisible();
    await expect(page.getByTestId('pdf-summary')).toContainText('2');

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('pdf-download').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('images.pdf');
    const bytes = await readDownload(await download.createReadStream());
    expect(bytes.toString('ascii', 0, 5)).toBe('%PDF-');
    const pdfText = bytes.toString('latin1');
    expect(pdfText.match(/\/Type\s+\/Page\b/g) ?? []).toHaveLength(2);

    const sizes = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(sizes.document).toBeLessThanOrEqual(sizes.viewport);
    await page.getByTestId('pdf-result').scrollIntoViewIfNeeded();
    await page.screenshot({ path: testInfo.outputPath('p1-image-to-pdf-320.png'), fullPage: false });
  });
});
