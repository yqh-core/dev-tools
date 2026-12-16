import { expect, test } from '@playwright/test';

function expectValidPort(value: string) {
  expect(value).toMatch(/^\d{1,5}$/);
  const port = Number(value);
  expect(port).toBeGreaterThanOrEqual(1024);
  expect(port).toBeLessThanOrEqual(65535);
}

test.describe('Production-mode browser acceptance - Random Port Generator', () => {
  test('loads all route assets, refreshes a valid port and copies the exact result', async ({ page }) => {
    const failedAssets: string[] = [];
    page.on('response', (response) => {
      const url = new URL(response.url());
      if (
        url.pathname.startsWith('/assets/')
        && /\.(?:js|css)$/.test(url.pathname)
        && !response.ok()
      ) {
        failedAssets.push(url.pathname + ' → HTTP ' + response.status());
      }
    });

    await page.goto('/random-port-generator/');
    const output = page.locator('.port');
    await expect(output).toHaveText(/^\d{1,5}$/);
    expectValidPort((await output.innerText()).trim());

    await page.waitForLoadState('networkidle');
    expect(failedAssets).toEqual([]);

    await page.getByRole('button', { name: 'Refresh', exact: true }).click();
    const refreshedValue = (await output.innerText()).trim();
    expectValidPort(refreshedValue);

    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: 'Copy', exact: true }).click();
    await expect.poll(async () => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(refreshedValue);
  });

  test('keeps the port and actions inside a 320px viewport', async ({ page }, testInfo) => {
    await page.goto('/random-port-generator/');
    await page.setViewportSize({ width: 320, height: 844 });
    const output = page.locator('.port');
    await expect(output).toHaveText(/^\d{1,5}$/);
    expectValidPort((await output.innerText()).trim());
    await expect(page.getByRole('button', { name: 'Copy', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Refresh', exact: true })).toBeVisible();

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('random-port-generator-320.png'),
      fullPage: true,
    });
  });
});
