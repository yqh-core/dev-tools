import { Buffer } from 'node:buffer';
import { type Page, expect, test } from '@playwright/test';

async function makeNoiseImage(page: Page) {
  const bytes = await page.evaluate(async () => {
    const width = 512;
    const height = 512;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('2d canvas context unavailable');
    }

    const image = context.createImageData(width, height);
    let seed = 0x13579BDF;
    for (let i = 0; i < image.data.length; i += 4) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      image.data[i] = seed & 255;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      image.data[i + 1] = seed & 255;
      seed = (seed * 1664525 + 1013904223) >>> 0;
      image.data[i + 2] = seed & 255;
      image.data[i + 3] = 255;
    }
    context.putImageData(image, 0, 0);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(value => value ? resolve(value) : reject(new Error('PNG fixture encoding failed')), 'image/png');
    });
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  });

  return { name: 'fixture.png', mimeType: 'image/png', buffer: Buffer.from(bytes) };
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

async function prepareBrowser(page: Page) {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
  // Keep the test independent of the optional first-party funnel beacon.
  await page.route('https://metrics.digdevbox.com/collect', route => route.abort());
}

async function expectNoHorizontalOverflow(page: Page) {
  const sizes = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(sizes.document).toBeLessThanOrEqual(sizes.viewport);
}

test.describe('P1 browser acceptance - Image Compressor', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/image-compress/');
  });

  test('compresses a local image to a real JPEG download without an upload request', async ({ page }, testInfo) => {
    const taskRequests: string[] = [];
    page.on('request', (request) => {
      if (request.resourceType() === 'fetch' || request.resourceType() === 'xhr') {
        taskRequests.push(request.url());
      }
    });

    await page.locator('input[type="file"]').setInputFiles(await makeNoiseImage(page));
    await expect(page.getByTestId('source-info')).toContainText('fixture.png');
    await expect(page.getByTestId('output-type')).toBeVisible();
    await page.getByTestId('compress-submit').click();
    await expect(page.getByTestId('compress-result')).toBeVisible();
    await expect(page.getByTestId('compress-summary')).toContainText('70');

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('compress-download').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('fixture-compressed.jpg');
    const bytes = await readDownload(await download.createReadStream());
    expect(Array.from(bytes.subarray(0, 3))).toEqual([0xFF, 0xD8, 0xFF]);
    expect(taskRequests).toEqual([]);

    await expectNoHorizontalOverflow(page);
    await page.getByTestId('compress-result').scrollIntoViewIfNeeded();
    await page.screenshot({ path: testInfo.outputPath('p1-image-compress-320.png'), fullPage: false });
  });

  test('uses the target-size encoder path and never returns a file over its requested ceiling', async ({ page }) => {
    await page.locator('input[type="file"]').setInputFiles(await makeNoiseImage(page));
    const target = page.getByTestId('target-kb').locator('input:visible');
    await target.fill('200');
    await target.press('Tab');
    await page.getByTestId('compress-submit').click();
    await expect(page.getByTestId('compress-result')).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('compress-download').click();
    const download = await downloadPromise;
    const bytes = await readDownload(await download.createReadStream());
    expect(bytes.byteLength).toBeLessThanOrEqual(200 * 1024);
  });
});
