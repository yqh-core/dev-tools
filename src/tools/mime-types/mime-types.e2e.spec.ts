import { type Page, expect, test } from '@playwright/test';

async function prepareBrowser(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}

async function expectMobileShell(page: Page) {
  const sider = page.locator('.n-layout-sider').first();
  await expect.poll(
    () => sider.evaluate(element => element.getBoundingClientRect().width),
  ).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}

test.describe('Tool - MIME type lookup and server config', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/mime-types');
  });

  test('generates Nginx, Apache and static hosting rules for a MIME type', async ({ page }) => {
    await page.getByPlaceholder('Select your mimetype here... (ex: application/pdf)').first().click();
    await page.locator('.c-select-dropdown-option').filter({ hasText: 'application/json' }).click();

    await expect(page.getByTestId('server-config')).toBeVisible();
    await expect(page.getByTestId('nginx-snippet')).toContainText('application/json json');
    await expect(page.getByTestId('apache-snippet')).toContainText('AddType application/json .json');
    await expect(page.getByTestId('headers-snippet')).toContainText('/*.json');
    await expect(page.getByTestId('headers-snippet')).toContainText('Content-Type: application/json');
  });

  test('generates snippets from the reverse extension lookup too', async ({ page }) => {
    await page.getByPlaceholder('Select your mimetype here... (ex: application/pdf)').nth(1).click();
    await page.locator('.c-select-dropdown-option').filter({ hasText: '.svg' }).click();

    await expect(page.getByTestId('server-config')).toBeVisible();
    await expect(page.getByTestId('nginx-snippet')).toContainText('image/svg+xml svg');
    await expect(page.getByTestId('apache-snippet')).toContainText('AddType image/svg+xml .svg');
    await expect(page.getByTestId('headers-snippet')).toContainText('/*.svg');
  });

  test('searches curated mappings by MIME type and extension and reports empty results', async ({ page }) => {
    const search = page.getByPlaceholder('Search the full list, e.g. json / audio / 3gp…');

    await search.fill('json');
    await expect(page.getByText('application/json', { exact: true })).toBeVisible();
    await expect(page.locator('body')).toContainText('.json');

    await search.fill('svg');
    await expect(page.getByText('image/svg+xml', { exact: true })).toBeVisible();
    await expect(page.locator('body')).toContainText('.svg');

    await search.fill('zzzznotamimetype');
    await expect(page.getByText('No matching mime type. Try a fragment like json, audio or svg.')).toBeVisible();
  });

  test('keeps MIME lookup results usable on narrow screens', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.reload();
    await expectMobileShell(page);

    const search = page.getByPlaceholder('Search the full list, e.g. json / audio / 3gp…');
    await search.fill('json');
    await expect(page.getByText('application/json', { exact: true })).toBeVisible();

    const mobileDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(mobileDimensions.documentWidth).toBeLessThanOrEqual(mobileDimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('mime-types-320.png'),
      fullPage: true,
    });

    await page.setViewportSize({ width: 390, height: 844 });
    const narrowDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(narrowDimensions.documentWidth).toBeLessThanOrEqual(narrowDimensions.viewportWidth);
  });
});
