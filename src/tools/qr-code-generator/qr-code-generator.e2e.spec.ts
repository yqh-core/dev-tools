import { Buffer } from 'node:buffer';
import { readFile } from 'node:fs/promises';
import { type Page, expect, test } from '@playwright/test';

const pngSignature = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);

async function downloadPng(page: Page) {
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download qr-code' }).click();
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

test.describe('P1 browser acceptance - QR Code Generator', () => {
  test('updates a text or URL QR code and downloads a valid PNG without using a relay', async ({ page }, testInfo) => {
    const relayCalls: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === '/api/apiproxy') {
        relayCalls.push(request.url());
      }
    });

    await rejectOptionalAnalytics(page);
    await page.goto('/qrcode-generator/');
    await expect(page).toHaveTitle('QR Code Generator — Create & Download Custom QR Codes - DigDevBox');
    const qrImage = page.locator('.n-image img').last();
    await expect(qrImage).toHaveAttribute('src', /^data:image\/png;base64,/);
    const initialQr = await qrImage.getAttribute('src');
    await page.getByPlaceholder('Your link or text...').fill('https://example.com/docs?source=qr&mode=offline');
    await expect.poll(() => qrImage.getAttribute('src')).not.toBe(initialQr);
    await expect(qrImage).toHaveAttribute('src', /^data:image\/png;base64,/);

    const download = await downloadPng(page);
    expect(download.filename).toBe('qr-code.png');
    expect(download.bytes.subarray(0, 8)).toEqual(pngSignature);
    expect(download.bytes.readUInt32BE(16)).toBe(1024);
    expect(download.bytes.readUInt32BE(20)).toBe(1024);
    expect(relayCalls).toEqual([]);

    await page.setViewportSize({ width: 320, height: 844 });
    await expectMobileMenuCollapsed(page);
    await expectNoHorizontalOverflow(page);
    await resetScrollContainers(page);
    await page.screenshot({ path: testInfo.outputPath('seo-p1-qr-code-generator-320.png'), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await expectNoHorizontalOverflow(page);
  });
});
