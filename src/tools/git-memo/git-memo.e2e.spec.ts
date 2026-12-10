import { type Page, expect, test } from '@playwright/test';

async function prepare(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}
async function mobileShell(page: Page) {
  const sider = page.locator('.n-layout-sider').first();
  await expect.poll(() => sider.evaluate(el => el.getBoundingClientRect().width)).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}

test.describe('P1 browser acceptance - Git Commands Cheat Sheet', () => {
  test.beforeEach(async ({ page }) => {
    await prepare(page);
    await page.goto('/git-memo/');
  });

  test('renders the reference sections and representative commands', async ({ page }) => {
    for (const heading of ['Configuration', 'Get started', 'Commit', 'I’ve made a mistake', 'Miscellaneous']) {
      await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    }
    await expect(page.locator('pre').filter({ hasText: 'git config --global user.name' }))
      .toContainText('git config --global user.email');
    await expect(page.locator('pre').filter({ hasText: 'git commit --amend --no-edit' })).toBeVisible();
    await expect(page.locator('pre').filter({ hasText: 'git reset HEAD~1' })).toBeVisible();
    await expect(page.locator('pre').filter({ hasText: 'git fetch origin' })).toBeVisible();
  });

  test('makes the destructive reset warning visible next to its command', async ({ page }) => {
    await expect(page.getByText('Warning:', { exact: true })).toBeVisible();
    await expect(page.locator('body')).toContainText('--hard discards uncommitted changes in the working tree and index.');
    await expect(page.locator('pre').filter({ hasText: 'git reset HEAD~1 --hard' })).toBeVisible();
  });

  test('keeps long code blocks within the page at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await mobileShell(page);
    const resetBlock = page.locator('pre').filter({ hasText: 'git reset --hard origin/' });
    await expect(resetBlock).toBeVisible();

    const geometry = await resetBlock.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        overflowX: style.overflowX,
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
      };
    });
    expect(['auto', 'scroll']).toContain(geometry.overflowX);
    expect(geometry.scrollWidth).toBeGreaterThan(geometry.clientWidth);

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await page.screenshot({ path: testInfo.outputPath('git-memo-320.png'), fullPage: true });
  });
});
