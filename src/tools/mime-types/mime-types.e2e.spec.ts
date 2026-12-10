import { type Page, expect, test } from '@playwright/test';

async function prepareBrowser(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}

async function expectMobileShell(page: Page) {
  const sider = page.locator('.n-layout-sider').first();
  await expect.poll(() => sider.evaluate(element => element.getBoundingClientRect().width)).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}

async function selectMimeOption(page: Page, cardHeading: string, optionText: string) {
  // The global header also contains a language c-select. Scope to the actual MIME tool card.
  const card = page.locator('.c-card').filter({
    has: page.getByRole('heading', { name: cardHeading, exact: true }),
  });
  const select = card.locator('.c-select');
  await expect(select).toBeVisible();
  await select.locator('.c-select-input').click();
  const dropdownSearch = select.locator('input.search-input');
  await expect(dropdownSearch).toBeVisible();
  await dropdownSearch.fill(optionText);
  const option = select.getByText(optionText, { exact: true });
  await expect(option).toBeVisible();
  await option.click();
}

function visibleSearchResult(page: Page, mimeType: string) {
  // The searchable c-select keeps its unmounted option rows hidden in the DOM.
  // Scope to the rendered result cards so those hidden options cannot win a text locator.
  return page.locator('.c-card').filter({ hasText: mimeType }).last();
}

test.describe('Tool - MIME type lookup and server config', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/mime-types');
  });

  test('generates Nginx, Apache and static hosting rules for a MIME type', async ({ page }) => {
    await selectMimeOption(page, 'Mime type to extension', 'application/json');

    await expect(page.getByTestId('server-config')).toBeVisible();
    await expect(page.getByTestId('nginx-snippet')).toContainText('application/json json');
    await expect(page.getByTestId('apache-snippet')).toContainText('AddType application/json .json');
    await expect(page.getByTestId('headers-snippet')).toContainText('/*.json');
    await expect(page.getByTestId('headers-snippet')).toContainText('Content-Type: application/json');
  });

  test('generates snippets from the reverse extension lookup too', async ({ page }) => {
    await selectMimeOption(page, 'File extension to mime type', '.svg');

    await expect(page.getByTestId('server-config')).toBeVisible();
    await expect(page.getByTestId('nginx-snippet')).toContainText('image/svg+xml svg');
    await expect(page.getByTestId('apache-snippet')).toContainText('AddType image/svg+xml .svg');
    await expect(page.getByTestId('headers-snippet')).toContainText('/*.svg');
  });

  test('searches curated mappings by MIME type and extension and reports empty results', async ({ page }) => {
    const search = page.getByPlaceholder('Search the full list, e.g. json / audio / 3gp…');

    await search.fill('application/json');
    const jsonResult = visibleSearchResult(page, 'application/json');
    await expect(jsonResult).toBeVisible();
    await expect(jsonResult).toContainText('.json');

    await search.fill('svg');
    const svgResult = visibleSearchResult(page, 'image/svg+xml');
    await expect(svgResult).toBeVisible();
    await expect(svgResult).toContainText('.svg');

    await search.fill('no-such-mime-entry-xyz');
    await expect(page.getByText('No matching mime type. Try a fragment like json, audio or svg.', { exact: true })).toBeVisible();
  });

  test('keeps generated server snippets and lookup usable at 320px and 390px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.reload();
    await expectMobileShell(page);
    await selectMimeOption(page, 'Mime type to extension', 'application/json');

    await expect(page.getByTestId('nginx-snippet')).toContainText('application/json json');
    await expect(page.getByTestId('apache-snippet')).toContainText('AddType application/json .json');
    await expect(page.getByTestId('headers-snippet')).toContainText('Content-Type: application/json');

    const search = page.getByPlaceholder('Search the full list, e.g. json / audio / 3gp…');
    await search.fill('json');
    await expect(visibleSearchResult(page, 'application/json')).toBeVisible();

    const mobileDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(mobileDimensions.documentWidth).toBeLessThanOrEqual(mobileDimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('seo-p2-mime-types-320.png'),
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
