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
      canvas.toBlob(value => value ? resolve(value) : reject(new Error('PNG fixture encoding failed')), 'image/png');
    });
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  });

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

test.describe('P1 browser acceptance - Image Color Picker', () => {
  test('samples a known pixel by touch and copies its exact HEX, RGB and HSL values at 320px', async ({ browser }, testInfo) => {
    const baseURL = testInfo.project.use.baseURL;
    expect(baseURL).toBeTruthy();
    const context = await browser.newContext({
      baseURL,
      viewport: { width: 320, height: 844 },
      hasTouch: true,
    });
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const page = await context.newPage();

    try {
      await page.addInitScript(() => {
        localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
        localStorage.setItem('isMenuCollapsed', 'true');
      });
      await page.goto('/image-color-picker/');
      await page.locator('input[type="file"]').setInputFiles(await makeImageFixture(page));

      const canvas = page.getByTestId('picker-canvas');
      await expect(canvas).toBeVisible();
      await expect.poll(() => canvas.evaluate(element => (element as HTMLCanvasElement).width)).toBe(40);
      await expect.poll(() => canvas.evaluate(element => (element as HTMLCanvasElement).height)).toBe(20);

      await expect.poll(() => canvas.evaluate((element) => {
        const data = (element as HTMLCanvasElement).getContext('2d')?.getImageData(25, 5, 1, 1).data;
        return data ? Array.from(data) : [];
      })).toEqual([0, 255, 0, 255]);
      await canvas.scrollIntoViewIfNeeded();
      const canvasBounds = await canvas.boundingBox();
      expect(canvasBounds).not.toBeNull();
      expect(canvasBounds!.width).toBeGreaterThanOrEqual(40);
      // Tap the centre of source pixel (25, 5), not its upper-left boundary.
      // Fractional centres avoid touch-coordinate rounding onto the preceding row.
      await canvas.tap({ position: { x: 25.5, y: 5.5 } });

      await expect(page.getByTestId('picker-result')).toContainText('#00FF00');
      await expect(page.getByTestId('value-rgb')).toHaveText('rgb(0, 255, 0)');
      await expect(page.getByTestId('value-hsl')).toHaveText('hsl(120, 100%, 50%)');
      await expect(page.getByTestId('picked-pos')).toHaveText('x=25 · y=5');

      await expectNoHorizontalOverflow(page);
      await resetPageScroll(page);
      await page.screenshot({
        path: testInfo.outputPath('seo-p1-image-color-picker-320.png'),
        fullPage: true,
      });

      await page.getByTestId('copy-hex').click();
      await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe('#00FF00');
    }
    finally {
      await context.close();
    }
  });
});
