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

test.describe('P1 browser acceptance - Image Crop', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/image-crop/');
  });

  test('applies a square ratio, responds to pointer movement, and downloads the selected pixels', async ({ page }) => {
    await page.locator('input[type="file"]').setInputFiles(await makeImageFixture(page));
    await expect(page.getByTestId('source-info')).toContainText('40×20');
    await expect(page.getByTestId('crop-size')).toContainText('40×20');

    const ratioSelect = page.getByTestId('ratio');
    await ratioSelect.locator('.n-base-selection').click();
    const squareOption = page.getByText('1:1', { exact: true });
    await expect(squareOption).toBeVisible({ timeout: 10000 });
    await squareOption.click();
    await expect(ratioSelect).toContainText('1:1');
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

  test('fits a large source image to the available card width at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.locator('input[type="file"]').setInputFiles(await makeImageFixture(page, 1200, 600));
    await expect(page.getByTestId('source-info')).toContainText('1200×600');
    await expect(page.getByTestId('crop-stage')).toBeVisible();

    const stageBounds = await page.getByTestId('crop-stage').boundingBox();
    expect(stageBounds).not.toBeNull();
    expect(stageBounds!.width).toBeGreaterThanOrEqual(160);
    expect(stageBounds!.width).toBeLessThanOrEqual(240);

    await page.getByTestId('crop-submit').click();
    await expect(page.getByTestId('crop-result')).toContainText('1200×600');
    const output = page.getByTestId('crop-output');
    await expect.poll(() => output.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBe(1200);
    await expect.poll(() => output.evaluate(image => (image as HTMLImageElement).naturalHeight)).toBe(600);
    await expectNoHorizontalOverflow(page);
    await resetPageScroll(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-image-crop-320.png'),
      fullPage: true,
    });
  });
});
