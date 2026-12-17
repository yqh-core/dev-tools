import { env } from 'node:process';
import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

const failedFirstPartyAssets = new WeakMap<Page, string[]>();

test.describe('P1 browser acceptance - IPv4 Subnet Calculator', () => {
  test.beforeEach(async ({ page }) => {
    const failures: string[] = [];
    const appOrigin = new URL(env.BASE_URL || 'http://localhost:5050').origin;
    failedFirstPartyAssets.set(page, failures);
    page.on('response', (response) => {
      const url = new URL(response.url());
      if (
        url.origin === appOrigin
        && url.pathname.startsWith('/assets/')
        && /\.(?:js|css)$/.test(url.pathname)
        && !response.ok()
      ) {
        failures.push(`${url.pathname} → HTTP ${response.status()}`);
      }
    });

    await page.goto('/ipv4-subnet-calculator/');
  });

  test.afterEach(async ({ page }) => {
    expect(
      failedFirstPartyAssets.get(page) ?? [],
      'IPv4 Subnet Calculator must not reference a missing first-party JS/CSS asset',
    ).toEqual([]);
  });

  const input = (page: Page) => page.getByPlaceholder('The ipv4 address...');

  const row = (page: Page, label: string) =>
    page.getByText(label, { exact: true }).locator('xpath=..');

  test('calculates the network, mask, usable range and broadcast address for the default subnet', async ({ page }) => {
    await expect(row(page, 'Network address')).toContainText('192.168.0.0');
    await expect(row(page, 'Network mask')).toContainText('255.255.255.0');
    await expect(row(page, 'CIDR notation')).toContainText('/24');
    await expect(row(page, 'First address')).toContainText('192.168.0.1');
    await expect(row(page, 'Last address')).toContainText('192.168.0.254');
    await expect(row(page, 'Broadcast address')).toContainText('192.168.0.255');
  });

  test('recalculates a custom CIDR range', async ({ page }) => {
    await input(page).fill('10.0.0.17/27');

    await expect(row(page, 'Network address')).toContainText('10.0.0.0');
    await expect(row(page, 'Network mask')).toContainText('255.255.255.224');
    await expect(row(page, 'CIDR notation')).toContainText('/27');
    await expect(row(page, 'Broadcast address')).toContainText('10.0.0.31');
  });

  test('moves to the next and previous network block', async ({ page }) => {
    await page.getByRole('button', { name: 'Next block' }).click();
    await expect(input(page)).toHaveValue('192.168.1.0/24');
    await expect(row(page, 'Network address')).toContainText('192.168.1.0');

    await page.getByRole('button', { name: 'Previous block' }).click();
    await expect(input(page)).toHaveValue('192.168.0.0/24');
    await expect(row(page, 'Network address')).toContainText('192.168.0.0');
  });

  test('rejects an invalid prefix and hides calculated results', async ({ page }) => {
    await input(page).fill('192.168.1.1/33');

    await expect(page.getByText('We cannot parse this address, check the format', { exact: true })).toBeVisible();
    await expect(page.getByText('Network address', { exact: true })).toHaveCount(0);
  });

  test('keeps the subnet table accessible in a 320px mobile viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await input(page).fill('10.0.0.17/27');

    const scrollContainer = page.locator('.overflow-x-auto').filter({ hasText: 'Network address' });
    await expect(scrollContainer).toBeVisible();
    await expect(row(page, 'Network address')).toContainText('10.0.0.0');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-ipv4-subnet-calculator-320.png'),
      fullPage: true,
    });
  });
});
