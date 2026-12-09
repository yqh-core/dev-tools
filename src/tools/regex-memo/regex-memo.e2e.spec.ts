import { expect, test } from '@playwright/test';

test.describe('P0 browser acceptance - Regex Memo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/regex-memo');
  });

  test('renders the reference sections, tables and trusted source links', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Normal characters', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Quantifiers', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Grouping and capturing', exact: true })).toBeVisible();

    await expect(page.getByRole('table').first()).toBeVisible();
    expect(await page.getByRole('table').count()).toBeGreaterThan(0);

    await expect(page.getByRole('link', { name: 'MDN', exact: true }))
      .toHaveAttribute('href', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions');
    await expect(page.getByRole('link', { name: 'RegExplained', exact: true }))
      .toHaveAttribute('href', 'https://leaverou.github.io/regexplained/');
  });

  test('contains narrow-screen tables and code without page-level horizontal overflow', async ({ page }, testInfo) => {
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await expect(page.getByRole('heading', { name: 'Normal characters', exact: true })).toBeVisible();
      await expect(page.getByRole('table').first()).toBeVisible();

      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      }));
      expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

      await page.screenshot({
        path: testInfo.outputPath('p0-seo-regex-memo-' + width + '.png'),
        fullPage: true,
      });
    }
  });
});
