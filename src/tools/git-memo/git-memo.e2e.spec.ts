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
    { message: 'mobile navigation should be collapsed before responsive assertions and screenshots' },
  ).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}

async function resetPageScroll(page: Page) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    for (const element of document.querySelectorAll<HTMLElement>('*')) {
      if (element.scrollTop > 0) {
        element.scrollTop = 0;
      }
    }
  });
}

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('P1 browser acceptance - Git Commands Cheat Sheet', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/git-memo/');
  });

  test('renders the core Git task sections and reference commands', async ({ page }) => {
    await expect(page).toHaveTitle('Git Commands Cheat Sheet — Common Commands & Undo - DigDevBox');
    await expect(page.getByRole('heading', { name: 'Configuration', level: 2 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Get started', level: 2 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Commit', level: 2 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'I’ve made a mistake', level: 2 })).toBeVisible();
    await expect(page.locator('pre').filter({ hasText: /git config --global user\.name "\[name\]"/ })).toBeVisible();
    await expect(page.getByText('git commit --amend --no-edit', { exact: true })).toBeVisible();
  });

  test('clearly warns that hard reset discards uncommitted work', async ({ page }) => {
    await expect(page.getByText(/--hard discards uncommitted changes in the working tree and index/)).toBeVisible();
    await expect(page.getByText('git reset HEAD~1 --hard', { exact: true })).toBeVisible();
    await expect(page.locator('pre').filter({ hasText: /git reset --hard origin\/\[branch-name\]/ })).toBeVisible();
  });

  test('keeps command examples usable without document overflow at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await expectMobileShell(page);
    await expect(page.getByRole('heading', { name: 'Get started', level: 2 })).toBeVisible();

    const codeBlock = page.locator('pre').first();
    await expect(codeBlock).toBeVisible();
    await expect(codeBlock).toHaveCSS('overflow-x', 'auto');
    await expectNoHorizontalOverflow(page);
    await resetPageScroll(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-git-memo-320.png'),
      fullPage: true,
    });
  });
});
