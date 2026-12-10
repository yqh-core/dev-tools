import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs/promises';
import { type Page, expect, test } from '@playwright/test';

const pngSignature = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);

async function downloadBytes(page: Page, selector: string) {
  const downloadPromise = page.waitForEvent('download');
  await page.locator(selector).click();
  const download = await downloadPromise;
  const path = await download.path();
  expect(path).toBeTruthy();
  return { filename: download.suggestedFilename(), bytes: await readFile(path!) };
}

async function rejectOptionalAnalytics(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}

async function resetScrollContainers(page: Page) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    for (const element of document.querySelectorAll<HTMLElement>('*')) {
      if (element.scrollTop > 0) {
        element.scrollTop = 0;
      }
    }
  });
}

async function expectMobileMenuCollapsed(page: Page) {
  const sider = page.locator('.n-layout-sider').first();
  await expect.poll(
    () => sider.evaluate(element => element.getBoundingClientRect().width),
    { message: 'mobile navigation drawer should be fully collapsed before screenshot' },
  ).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

async function expectPngDimensions(bytes: Buffer, size: number) {
  expect(bytes.subarray(0, 8)).toEqual(pngSignature);
  expect(bytes.readUInt32BE(16)).toBe(size);
  expect(bytes.readUInt32BE(20)).toBe(size);
}

async function readCornerPixel(page: Page, imageUrl: string) {
  return page.evaluate(async (url) => {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Could not read generated image: ${response.status}`);
    }
    const bitmap = await createImageBitmap(await response.blob());
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Canvas 2D context is unavailable');
    }
    context.drawImage(bitmap, 0, 0);
    const pixel = Array.from(context.getImageData(0, 0, 1, 1).data);
    bitmap.close();
    return pixel;
  }, imageUrl);
}

test.describe('P1 browser acceptance - Favicon Generator', () => {
  test('exports a multi-size ICO, correctly sized PNG icons and an HTML snippet', async ({ page }, testInfo) => {
    await rejectOptionalAnalytics(page);
    await page.goto('/favicon-generator/');
    const generateButton = page.getByTestId('favicon-submit');
    await expect(generateButton).toBeDisabled();

    const sourceBase64 = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 32;
      const context = canvas.getContext('2d');
      if (!context) {
        throw new Error('Canvas 2D context is unavailable');
      }
      context.fillStyle = '#138a55';
      context.fillRect(24, 8, 16, 16);
      return canvas.toDataURL('image/png').split(',')[1] ?? '';
    });
    await page.locator('input[type="file"]').setInputFiles({
      name: 'brand-source.png', mimeType: 'image/png', buffer: Buffer.from(sourceBase64, 'base64'),
    });
    await expect(page.getByTestId('source-info')).toContainText('64×32');
    await expect(generateButton).toBeEnabled();
    await page.getByRole('radio', { name: 'Keep transparency' }).check();
    await generateButton.click();
    await expect(page.getByTestId('favicon-result')).toBeVisible();
    await expect(page.locator('[data-test-id="png-row"]')).toHaveCount(2);

    const appleTouchUrl = await page.locator('a[download="apple-touch-icon.png"]').getAttribute('href');
    if (!appleTouchUrl) {
      throw new Error('Apple touch icon download URL is missing');
    }
    expect(await readCornerPixel(page, appleTouchUrl)).toEqual([0, 0, 0, 0]);

    const ico = await downloadBytes(page, 'a[download="favicon.ico"]');
    expect(ico.filename).toBe('favicon.ico');
    expect(ico.bytes.readUInt16LE(0)).toBe(0);
    expect(ico.bytes.readUInt16LE(2)).toBe(1);
    expect(ico.bytes.readUInt16LE(4)).toBe(3);
    const icoEntries = [0, 1, 2].map((index) => {
      const entry = 6 + index * 16;
      const offset = ico.bytes.readUInt32LE(entry + 12);
      const length = ico.bytes.readUInt32LE(entry + 8);
      expect(offset + length).toBeLessThanOrEqual(ico.bytes.length);
      expect(ico.bytes.subarray(offset, offset + 8)).toEqual(pngSignature);
      return [ico.bytes[entry], ico.bytes[entry + 1]];
    });
    expect(icoEntries).toEqual([[16, 16], [32, 32], [48, 48]]);

    const appleTouch = await downloadBytes(page, 'a[download="apple-touch-icon.png"]');
    expect(appleTouch.filename).toBe('apple-touch-icon.png');
    await expectPngDimensions(appleTouch.bytes, 180);
    const appIcon = await downloadBytes(page, 'a[download="icon-512.png"]');
    expect(appIcon.filename).toBe('icon-512.png');
    await expectPngDimensions(appIcon.bytes, 512);
    await expect(page.getByTestId('html-snippet')).toContainText('apple-touch-icon');

    await page.setViewportSize({ width: 320, height: 844 });
    await expectMobileMenuCollapsed(page);
    await expectNoHorizontalOverflow(page);
    await resetScrollContainers(page);
    await page.screenshot({ path: testInfo.outputPath('seo-p1-favicon-generator-320.png'), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await expectNoHorizontalOverflow(page);
  });

  test('fills transparent image pixels with white when the white background is selected', async ({ page }) => {
    await rejectOptionalAnalytics(page);
    await page.goto('/favicon-generator/');
    const sourceBase64 = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 32;
      const context = canvas.getContext('2d');
      if (!context) {
        throw new Error('Canvas 2D context is unavailable');
      }
      context.fillStyle = '#138a55';
      context.fillRect(24, 8, 16, 16);
      return canvas.toDataURL('image/png').split(',')[1] ?? '';
    });
    await page.locator('input[type="file"]').setInputFiles({
      name: 'transparent-source.png', mimeType: 'image/png', buffer: Buffer.from(sourceBase64, 'base64'),
    });
    await page.getByRole('radio', { name: 'Fill white' }).check();
    await page.getByTestId('favicon-submit').click();
    await expect(page.getByTestId('favicon-result')).toBeVisible();
    const appleTouchUrl = await page.locator('a[download="apple-touch-icon.png"]').getAttribute('href');
    if (!appleTouchUrl) {
      throw new Error('Apple touch icon download URL is missing');
    }
    expect(await readCornerPixel(page, appleTouchUrl)).toEqual([255, 255, 255, 255]);
  });
});
