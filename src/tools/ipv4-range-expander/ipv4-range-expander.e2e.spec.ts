import { expect, test } from '@playwright/test';

test.describe('Tool - IPv4 range expander', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/ipv4-range-expander');
  });

  test('Has the current locked title', async ({ page }) => {
    await expect(page).toHaveTitle('IP Range to CIDR Converter - DigDevBox');
  });

  test('Calculates the covering CIDR for a valid IPv4 range', async ({ page }) => {
    await page.getByPlaceholder('Start IPv4 address...').fill('192.168.1.1');
    await page.getByPlaceholder('End IPv4 address...').fill('192.168.7.255');

    expect(await page.getByTestId('start-address.old').textContent()).toEqual('192.168.1.1');
    expect(await page.getByTestId('start-address.new').textContent()).toEqual('192.168.0.0');
    expect(await page.getByTestId('end-address.old').textContent()).toEqual('192.168.7.255');
    expect(await page.getByTestId('end-address.new').textContent()).toEqual('192.168.7.255');
    expect(await page.getByTestId('addresses-in-range.old').textContent()).toEqual('1,791');
    expect(await page.getByTestId('addresses-in-range.new').textContent()).toEqual('2,048');
    expect(await page.getByTestId('cidr.old').textContent()).toEqual('');
    expect(await page.getByTestId('cidr.new').textContent()).toEqual('192.168.0.0/21');
  });

  test('Calculates correctly for a range with a first octet below 128', async ({ page }) => {
    await page.getByPlaceholder('Start IPv4 address...').fill('10.0.0.1');
    await page.getByPlaceholder('End IPv4 address...').fill('10.0.0.17');

    expect(await page.getByTestId('start-address.old').textContent()).toEqual('10.0.0.1');
    expect(await page.getByTestId('start-address.new').textContent()).toEqual('10.0.0.0');
    expect(await page.getByTestId('end-address.old').textContent()).toEqual('10.0.0.17');
    expect(await page.getByTestId('end-address.new').textContent()).toEqual('10.0.0.31');
    expect(await page.getByTestId('addresses-in-range.old').textContent()).toEqual('17');
    expect(await page.getByTestId('addresses-in-range.new').textContent()).toEqual('32');
    expect(await page.getByTestId('cidr.old').textContent()).toEqual('');
    expect(await page.getByTestId('cidr.new').textContent()).toEqual('10.0.0.0/27');
  });

  test('Shows IPv4 validation feedback and recovers after a corrected address', async ({ page }) => {
    const start = page.getByPlaceholder('Start IPv4 address...');

    await start.fill('192.168.1.256');
    await expect(page.getByText('Invalid ipv4 address')).toBeVisible();
    await expect(page.getByTestId('result')).not.toBeVisible();

    await start.fill('192.168.1.1');
    await expect(page.getByText('Invalid ipv4 address')).toHaveCount(0);
    await expect(page.getByTestId('result')).toBeVisible();
  });

  test('Switches reversed endpoints and recovers with a valid CIDR result', async ({ page }) => {
    const start = page.getByPlaceholder('Start IPv4 address...');
    const end = page.getByPlaceholder('End IPv4 address...');

    await start.fill('192.168.2.1');
    await end.fill('192.168.1.1');
    await expect(page.getByText('Invalid combination of start and end IPv4 address')).toBeVisible();

    await page.getByRole('button', { name: 'Switch start and end IPv4 address' }).click();

    await expect(start).toHaveValue('192.168.1.1');
    await expect(end).toHaveValue('192.168.2.1');
    await expect(page.getByTestId('result')).toBeVisible();
    await expect(page.getByTestId('cidr.new')).toHaveText('192.168.0.0/22');
  });

  test('Keeps the IPv4 range converter usable at 320px without document overflow', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByPlaceholder('Start IPv4 address...').fill('10.0.0.1');
    await page.getByPlaceholder('End IPv4 address...').fill('10.0.0.17');
    await expect(page.getByTestId('cidr.new')).toHaveText('10.0.0.0/27');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('seo-p1-ipv4-range-expander-320.png'),
      fullPage: true,
    });
  });
});
