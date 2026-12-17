import process from 'node:process';
import { type Page, type Request, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - IPv4 Subnet Calculator', () => {
  const failedFirstPartyAssets = new WeakMap<Page, string[]>();
  const firstPartyOrigin = new URL(process.env.BASE_URL ?? 'http://localhost:5050').origin;

  const isFirstPartyAsset = (request: Request) => {
    const resourceType = request.resourceType();
    if (resourceType !== 'script' && resourceType !== 'stylesheet') {
      return false;
    }
    return new URL(request.url()).origin === firstPartyOrigin;
  };

  test.beforeEach(async ({ page }) => {
    const failures: string[] = [];
    failedFirstPartyAssets.set(page, failures);

    // Install before navigation so the listener sees the initial app entry
    // and any route-specific imports. The failed Production URL is confirmed to
    // be a first-party script, but its exact position in the served asset graph
    // is not yet attributed.
    page.on('response', (response) => {
      const request = response.request();
      const status = response.status();
      // A 304 is a valid cache revalidation response for an existing asset.
      if (isFirstPartyAsset(request) && !response.ok() && status !== 304) {
        failures.push(`${request.url()} → HTTP ${status}`);
      }
    });
    page.on('requestfailed', (request) => {
      if (isFirstPartyAsset(request)) {
        failures.push(`${request.url()} → ${request.failure()?.errorText ?? 'request failed'}`);
      }
    });

    await page.goto('/ipv4-subnet-calculator/');
  });

  const input = (page: Page) => page.getByPlaceholder('The ipv4 address...');

  const row = (page: Page, label: string) =>
    page.getByText(label, { exact: true }).locator('xpath=..');

  test('loads every first-party JavaScript and CSS resource successfully', async ({ page }) => {
    await expect(input(page)).toBeVisible();
    await expect(row(page, 'Network address')).toContainText('192.168.0.0');
    expect(failedFirstPartyAssets.get(page)).toEqual([]);
  });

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
