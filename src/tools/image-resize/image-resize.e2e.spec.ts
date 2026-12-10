import { Buffer } from 'node:buffer';
import { type Page, expect, test } from '@playwright/test';

async function makeImageFixture(page: Page, width = 40, height = 20) {
  const bytes = await page.evaluate(async ({ width, height }) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('2d canvas context unavailable');
    }
    context.fillStyle = '#FF0000';
    const halfWidth = Math.floor(width / 2);
    context.fillRect(0, 0, halfWidth, height);
    context.fillStyle = '#00FF00';
    context.fillRect(halfWidth, 0, width - halfWidth, height);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(value => value ? resolve(value) : reject(new Error('PNG fixture encoding failed')), 'image/png');
    });
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  }, { width, height });

  return {
    name: 'fixture.png',
    mimeType: 'image/png',
    buffer: Buffer.from(bytes),
  };
}

async function prepareBrowser(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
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

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - Image Resize', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/image-resize/');
  });

  test('locks aspect ratio, resizes the image, and downloads the matching dimensions', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.locator('input[type="file"]').setInputFiles(await makeImageFixture(page));
    await expect(page.getByTestId('source-info')).toContainText('40×20');

    const width = page.getByTestId('target-width').locator('input:visible');
    const height = page.getByTestId('target-height').locator('input:visible');
    await expect(width).toBeVisible();
    await expect(height).toBeVisible();
    await width.fill('80');
    await width.press('Tab');
    await expect(width).toHaveValue('80');
    await expect(height).toHaveValue('40');

    await page.getByTestId('resize-submit').click();
    await expect(page.getByTestId('resize-result')).toContainText('80×40');
    const output = page.getByTestId('resize-output');
    await expect.poll(() => output.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(80);
    await expect.poll(() => output.evaluate(image => (image as HTMLImageElement).naturalHeight)).toBe(40);
    await expectNoHorizontalOverflow(page);
    await resetPageScroll(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-image-resize-320.png'),
      fullPage: true,
    });

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('resize-download').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('fixture-80x40.png');
  });

  test('allows independent dimensions and exposes quality for a supported lossy format', async ({ page }) => {
    await page.locator('input[type="file"]').setInputFiles(await makeImageFixture(page));
    await expect(page.getByTestId('source-info')).toContainText('40×20');

    await page.getByTestId('lock-aspect').click();
    const width = page.getByTestId('target-width').locator('input:visible');
    const height = page.getByTestId('target-height').locator('input:visible');
    await expect(width).toBeVisible();
    await expect(height).toBeVisible();
    await width.fill('64');
    await width.press('Tab');
    await height.fill('24');
    await height.press('Tab');

    const formatSelect = page.getByTestId('output-type');
    await formatSelect.locator('.n-base-selection').click();
    const jpegOption = page.getByText('JPEG', { exact: true });
    await expect(jpegOption).toBeVisible({ timeout: 10000 });
    await jpegOption.click();
    await expect(formatSelect).toContainText('JPEG');
    await expect(page.getByTestId('quality')).toBeVisible();

    await page.getByTestId('resize-submit').click();
    await expect(page.getByTestId('resize-result')).toContainText('64×24');

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('resize-download').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('fixture-64x24.jpg');
  });
});
