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

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

async function selectOption(
  page: Page,
  selectLabel: string,
  option: string,
  optionIndex: number,
  searchTerm?: string,
) {
  const label = page.locator('label').filter({ hasText: selectLabel });
  await expect(label).toHaveCount(1);
  const select = label.locator('xpath=..').locator('.c-select-input');
  await expect(select).toHaveCount(1);
  await select.focus();
  await select.press('Enter');

  const dropdown = select.locator('xpath=..').locator('.c-select-dropdown');
  await expect(dropdown).toBeVisible();

  if (searchTerm) {
    const searchInput = select.locator('input.search-input');
    await expect(searchInput).toBeVisible();
    await searchInput.fill(searchTerm);
    // The searchable select can retain related EAP matches; choose the exact requested method.
    const matchingOption = dropdown
      .locator('.c-select-dropdown-option')
      .filter({ hasText: new RegExp(`^${option}import { Buffer } from 'node:buffer';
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

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

async function selectOption(
  page: Page,
  selectLabel: string,
  option: string,
  optionIndex: number,
  searchTerm?: string,
) {
  const label = page.locator('label').filter({ hasText: selectLabel });
  await expect(label).toHaveCount(1);
  const select = label.locator('xpath=..').locator('.c-select-input');
  await expect(select).toHaveCount(1);
  await select.focus();
  await select.press('Enter');

  const dropdown = select.locator('xpath=..').locator('.c-select-dropdown');
  await expect(dropdown).toBeVisible();

  if (searchTerm) {
    const searchInput = select.locator('input.search-input');
    await expect(searchInput).toBeVisible();
) });
    await expect(matchingOption).toHaveCount(1);
    await matchingOption.click();
    await expect(select).toContainText(option);
    return;
  }
  else {
    for (let index = 0; index < optionIndex; index++) {
      await page.keyboard.press('ArrowDown');
    }
  }

  await page.keyboard.press('Enter');
  await expect(select).toContainText(option);
}

test.describe('P1 browser acceptance - WiFi QR Code Generator', () => {
  test('generates WPA, open-network and WPA2-EAP QR codes locally and downloads a valid PNG', async ({ page }, testInfo) => {
    const relayCalls: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === '/api/apiproxy') {
        relayCalls.push(request.url());
      }
    });

    await page.goto('/wifi-qrcode-generator/');
    await expect(page).toHaveTitle('WiFi QR Code Generator — Create Network Login QR Codes - DigDevBox');
    const ssidInput = page.getByPlaceholder('Your WiFi SSID...');
    const passwordInput = page.getByPlaceholder('Your WiFi Password...');
    const qrImage = page.locator('img[alt="wifi-qrcode"]');

    await ssidInput.fill('Studio-WiFi');
    await passwordInput.fill('sample-wifi-password');
    await expect(qrImage).toBeVisible();
    await expect(qrImage).toHaveAttribute('src', /^data:image\/png;base64,/);
    const wpaQr = await qrImage.getAttribute('src');
    await page.getByRole('checkbox', { name: 'Hidden SSID' }).check();
    await expect.poll(() => qrImage.getAttribute('src')).not.toBe(wpaQr);

    const hiddenQr = await qrImage.getAttribute('src');
    await selectOption(page, 'Encryption method', 'No password', 0);
    await expect(passwordInput).toHaveCount(0);
    await expect.poll(() => qrImage.getAttribute('src')).not.toBe(hiddenQr);
    const openNetworkQr = await qrImage.getAttribute('src');
    expect(openNetworkQr).toMatch(/^data:image\/png;base64,/);

    await selectOption(page, 'Encryption method', 'WPA2-EAP', 3);
    await page.getByPlaceholder('Your WiFi Password...').fill('sample-enterprise-password');
    await page.getByPlaceholder('Your EAP Identity...').fill('developer@example.test');
    await selectOption(page, 'EAP method', 'PEAP', 0, 'PEAP');
    await selectOption(page, 'EAP Phase 2 method', 'MSCHAPV2', 1);
    await expect(qrImage).toBeVisible();
    await expect(qrImage).toHaveAttribute('src', /^data:image\/png;base64,/);
    await expect.poll(() => qrImage.getAttribute('src')).not.toBe(openNetworkQr);

    const download = await downloadPng(page);
    expect(download.filename).toBe('qr-code.png');
    expect(download.bytes.subarray(0, 8)).toEqual(pngSignature);
    expect(download.bytes.readUInt32BE(16)).toBe(1024);
    expect(download.bytes.readUInt32BE(20)).toBe(1024);
    expect(relayCalls).toEqual([]);

    await page.setViewportSize({ width: 320, height: 844 });
    await expectNoHorizontalOverflow(page);
    await page.screenshot({ path: testInfo.outputPath('seo-p1-wifi-qr-code-generator-320.png'), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await expectNoHorizontalOverflow(page);
  });

  test('clears an existing QR code when the SSID is emptied', async ({ page }) => {
    await page.goto('/wifi-qrcode-generator/');
    const ssidInput = page.getByPlaceholder('Your WiFi SSID...');
    await ssidInput.fill('Temporary-Network');
    await page.getByPlaceholder('Your WiFi Password...').fill('temporary-password');
    const qrImage = page.locator('img[alt="wifi-qrcode"]');
    await expect(qrImage).toBeVisible();
    await ssidInput.fill('');
    await expect(qrImage).toHaveCount(0);
  });
});
