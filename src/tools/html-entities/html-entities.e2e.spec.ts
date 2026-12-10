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
    { message: 'mobile navigation should be collapsed before layout assertions and screenshots' },
  ).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}

async function resetScroll(page: Page) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    for (const element of document.querySelectorAll<HTMLElement>('*')) {
      if (element.scrollTop > 0) {
        element.scrollTop = 0;
      }
    }
  });
}

test.describe('P1 browser acceptance - HTML Entities', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/html-entities/');
  });

  test('escapes the five HTML-sensitive characters without claiming to sanitize markup', async ({ page }) => {
    await page.getByPlaceholder('The string to escape').fill('<div title="A & B">it\'s &copy; ©</div>');

    await expect(page.getByPlaceholder('Your string escaped'))
      .toHaveValue('&lt;div title=&quot;A &amp; B&quot;&gt;it&#39;s &amp;copy; ©&lt;/div&gt;');
  });

  test('unescapes common named and numeric character references', async ({ page }) => {
    await page.getByPlaceholder('The string to unescape')
      .fill('&lt;div title=&quot;A &amp; B&quot;&gt;it&#39;s &amp;copy;&lt;/div&gt;');

    await expect(page.getByPlaceholder('Your string unescaped'))
      .toHaveValue('<div title="A & B">it\'s &copy;</div>');
  });

  test('searches the entity reference by meaning and reports empty results', async ({ page }) => {
    const search = page.getByPlaceholder('Search by character, entity name or meaning, e.g. &amp; · em dash · copyright…');
    const rows = page.locator('.entities-row').filter({ hasNot: page.locator('.entities-head') });

    await search.fill('em dash');
    await expect(rows).toHaveCount(1);
    await expect(rows.first()).toContainText('&mdash;');
    await expect(rows.first()).toContainText('&#8212;');
    await expect(rows.first()).toContainText('&#x2014;');

    await search.fill('copyright');
    await expect(rows).toContainText('&copy;');

    await search.fill('not-a-real-entity-query');
    await expect(page.getByText('No matching entity. Try another keyword.')).toBeVisible();
    await expect(rows).toHaveCount(0);
  });

  test('keeps the wide reference table internally scrollable without widening the page on mobile', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await expectMobileShell(page);
    await resetScroll(page);

    const table = await page.locator('.entities-table').evaluate(element => ({
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
    }));
    expect(table.scrollWidth).toBeGreaterThan(table.clientWidth);

    const mobileDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(mobileDimensions.documentWidth).toBeLessThanOrEqual(mobileDimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('html-entities-320.png'),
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
