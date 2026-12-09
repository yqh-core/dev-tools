import { expect, test } from '@playwright/test';

const iphoneSafariUserAgent = 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1';
const desktopChromeUserAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

test.describe('P1 browser acceptance - User Agent Parser', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/user-agent-parser/');
  });

  test('parses browser, engine, OS and Apple mobile device details', async ({ page }) => {
    await page.getByLabel('User agent string').fill(iphoneSafariUserAgent);

    await expect(page.getByText('Mobile Safari', { exact: true })).toBeVisible();
    await expect(page.getByText('WebKit', { exact: true })).toBeVisible();
    await expect(page.getByText('iOS', { exact: true })).toBeVisible();
    await expect(page.getByText('Apple', { exact: true })).toBeVisible();
    await expect(page.getByText('iPhone', { exact: true })).toBeVisible();
    await expect(page.getByText('mobile', { exact: true })).toBeVisible();
  });

  test('updates results for a new user agent and clears stale fields for empty input', async ({ page }) => {
    const input = page.getByLabel('User agent string');
    await input.fill(desktopChromeUserAgent);
    await expect(page.getByText('Chrome', { exact: true })).toBeVisible();
    await expect(page.getByText('Windows', { exact: true })).toBeVisible();

    await input.fill(iphoneSafariUserAgent);
    await expect(page.getByText('Mobile Safari', { exact: true })).toBeVisible();
    await expect(page.getByText('Chrome', { exact: true })).toHaveCount(0);

    await input.fill('');
    await expect(page.getByText('No browser name available')).toBeVisible();
    await expect(page.getByText('No engine name available')).toBeVisible();
    await expect(page.getByText('No OS name available')).toBeVisible();
    await expect(page.getByText('No device model available')).toBeVisible();
    await expect(page.getByText('No CPU architecture available')).toBeVisible();
  });

  test('keeps the user agent input and result cards within a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByLabel('User agent string').fill(iphoneSafariUserAgent);

    await expect(page.getByText('Mobile Safari', { exact: true })).toBeVisible();
    await expect(page.getByText('iPhone', { exact: true })).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('seo-p1-user-agent-parser-320.png'),
      fullPage: true,
    });
  });
});
