import { Buffer } from 'node:buffer';
import { type Page, expect, test } from '@playwright/test';

async function makeImageFixture(page: Page) {
  const bytes = await page.evaluate(async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 40;
    canvas.height = 20;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('2d canvas context unavailable');
    }
    context.fillStyle = '#FF0000';
    context.fillRect(0, 0, 20, 20);
    context.fillStyle = '#00FF00';
    context.fillRect(20, 0, 20, 20);
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((value) => value ? resolve(value) : reject(new Error('PNG fixture encoding failed')), 'image/png');
    });
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  });

  return {
    name: 'fixture.png',
    mimeType: 'image/png',
    buffer: Buffer.from(bytes),
  };
}

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - Image Crop', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/image-crop/');
  });

  test('applies a square ratio, responds to pointer movement, and downloads the selected pixels', async ({ page }) => {
    await page.locator('input[type="file"]').setInputFiles(await makeImageFixture(page));
    await expect(page.getByTestId('source-info')).toContainText('40×20');
    await expect(page.getByTestId('crop-size')).toContainText('40×20');

    await page.getByTestId('ratio').click();
    await page.getByRole('option', { name: '1:1', exact: true }).click();
    await expect(page.getByTestId('crop-size')).toContainText('20×20');

    const cropBox = page.getByTestId('crop-box');
    const initialLeft = await cropBox.evaluate(element => Number.parseFloat((element as HTMLElement).style.left));
    const bounds = await cropBox.boundingBox();
    expect(bounds).not.toBeNull();
    await page.mouse.move(bounds!.x + bounds!.width / 2, bounds!.y + bounds!.height / 2);
    await page.mouse.down();
    await page.mouse.move(bounds!.x + bounds!.width / 2 + 32, bounds!.y + bounds!.height / 2 + 16);
    await page.mouse.up();
    await expect.poll(() => cropBox.evaluate(element => Number.parseFloat((element as HTMLElement).style.left)))
      .toBeGreaterThan(initialLeft);
    await expect(page.getByTestId('crop-size')).toContainText('20×20');

    await page.getByTestId('crop-submit').click();
    await expect(page.getByTestId('crop-result')).toContainText('20×20');
    const output = page.getByTestId('crop-output');
    await expect.poll(() => output.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(20);
    await expect.poll(() => output.evaluate(image => (image as HTMLImageElement).naturalHeight)).toBe(20);

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('crop-download').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('fixture-crop-20x20.png');
  });

  test('keeps the full-image crop workflow usable without page overflow at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.locator('input[type="file"]').setInputFiles(await makeImageFixture(page));
    await expect(page.getByTestId('source-info')).toContainText('40×20');
    await expect(page.getByTestId('crop-stage')).toBeVisible();

    await page.getByTestId('crop-submit').click();
    await expect(page.getByTestId('crop-result')).toContainText('40×20');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-image-crop-320.png'),
      fullPage: true,
    });
  });
});
