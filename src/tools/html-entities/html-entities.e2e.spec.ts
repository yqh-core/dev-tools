import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - HTML Entity Encoder & Decoder', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/html-entities/');
  });

  test('escapes HTML-sensitive characters and updates the output live', async ({ page }) => {
    await expect(page).toHaveTitle('HTML Entity Encoder & Decoder - DigDevBox');
    const input = page.getByPlaceholder('The string to escape');
    const output = page.getByPlaceholder('Your string escaped');

    await input.fill(`<a title="A & B">it's ready</a>`);
    await expect(output).toHaveValue('&lt;a title=&quot;A &amp; B&quot;&gt;it&#x27;s ready&lt;/a&gt;');
  });

  test('decodes named and numeric references without changing unrelated text', async ({ page }) => {
    const input = page.getByPlaceholder('The string to unescape');
    const output = page.getByPlaceholder('Your string unescaped');

    await input.fill('&lt;tag&gt; &amp; &#169; &copy;');
    await expect(output).toHaveValue('<tag> & © ©');
  });

  test('filters the real entity reference by name and meaning', async ({ page }) => {
    const search = page.getByPlaceholder(/Search by character, entity name or meaning/);
    await search.fill('em dash');

    const row = page.locator('.entities-row').filter({ hasText: '&mdash;' });
    await expect(row).toBeVisible();
    await expect(row).toContainText('Em dash');
    await expect(row).toContainText('&#8212;');
    await expect(row).toContainText('&#x2014;');
  });

  test('keeps both conversion panels and the reference table usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByPlaceholder('The string to escape').fill('<p>mobile & safe</p>');
    await expect(page.getByPlaceholder('Your string escaped')).toHaveValue('&lt;p&gt;mobile &amp; safe&lt;/p&gt;');
    await expect(page.locator('.entities-table')).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-html-entities-320.png'),
      fullPage: true,
    });
  });
});
