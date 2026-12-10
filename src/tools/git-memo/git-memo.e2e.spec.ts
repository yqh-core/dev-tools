import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - Git Commands Cheat Sheet', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/git-memo/');
  });

  test('renders the core Git task sections and copyable command examples', async ({ page }) => {
    await expect(page).toHaveTitle('Git Commands Cheat Sheet — Common Commands & Undo - DigDevBox');
    await expect(page.getByRole('heading', { name: 'Configuration', level: 2 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Get started', level: 2 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Commit', level: 2 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'I’ve made a mistake', level: 2 })).toBeVisible();
    await expect(page.getByText('git config --global user.name "[name]"', { exact: true })).toBeVisible();
    await expect(page.getByText('git commit --amend --no-edit', { exact: true })).toBeVisible();
  });

  test('clearly warns that hard reset discards uncommitted work', async ({ page }) => {
    await expect(page.getByText(/--hard discards uncommitted changes in the working tree and index/)).toBeVisible();
    await expect(page.getByText('git reset HEAD~1 --hard', { exact: true })).toBeVisible();
    await expect(page.getByText('git reset --hard origin/[branch-name]', { exact: true })).toBeVisible();
  });

  test('keeps the command reference readable and horizontally contained at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await expect(page.getByRole('heading', { name: 'Get started', level: 2 })).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-git-memo-320.png'),
      fullPage: true,
    });
  });
});
