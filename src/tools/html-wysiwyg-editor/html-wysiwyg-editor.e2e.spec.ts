import { type Page, expect, test } from '@playwright/test';

const DRAFT_KEY = 'html-wysiwyg-editor--html';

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

test.describe('P1 browser acceptance - HTML WYSIWYG Editor', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/html-wysiwyg-editor/');
  });

  test('exposes accessible names for formatting controls and writes real formatted HTML', async ({ page }) => {
    const editor = page.locator('.ProseMirror[contenteditable="true"]');
    const boldButton = page.getByRole('button', { name: 'Bold' });

    await expect(editor).toBeVisible();
    await expect(boldButton).toBeVisible();

    await editor.fill('Accessible formatting test');
    await editor.press('Control+A');
    await boldButton.click();

    await expect(editor.locator('strong')).toHaveText('Accessible formatting test');
    const output = page.locator('[data-test-id="area-content"]');
    await expect(output).toContainText('<strong>Accessible formatting test</strong>');
    await expect(output.locator('[contenteditable="true"]')).toHaveCount(0);
  });

  test('persists the editor draft in this browser and restores it after reload', async ({ page }) => {
    const editor = page.locator('.ProseMirror[contenteditable="true"]');
    await editor.fill('Draft survives reload');
    await expect(editor).toContainText('Draft survives reload');

    await expect.poll(
      () => page.evaluate(key => localStorage.getItem(key), DRAFT_KEY),
    ).toContain('Draft survives reload');

    await page.reload();
    await expect(page.locator('.ProseMirror[contenteditable="true"]')).toContainText('Draft survives reload');
    await expect(page.locator('[data-test-id="area-content"]')).toContainText('Draft survives reload');
  });

  test('keeps the toolbar usable and the document inside 320px and 390px viewports', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await expectMobileShell(page);
    await resetScroll(page);

    const toolbar = page.locator('.menu-bar');
    const toolbarGeometry = await toolbar.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
        overflowX: style.overflowX,
      };
    });
    expect(toolbarGeometry.overflowX).toBe('auto');
    expect(toolbarGeometry.scrollWidth).toBeGreaterThan(toolbarGeometry.clientWidth);

    const redoButton = page.getByRole('button', { name: 'Redo' });
    const initialScrollLeft = await toolbar.evaluate(element => element.scrollLeft);
    await toolbar.evaluate((element) => {
      element.scrollLeft = element.scrollWidth;
    });
    const scrolledLeft = await toolbar.evaluate(element => element.scrollLeft);
    expect(scrolledLeft).toBeGreaterThan(initialScrollLeft);
    await expect(redoButton).toBeVisible();
    await toolbar.evaluate((element) => {
      element.scrollLeft = 0;
    });

    await page.screenshot({
      path: testInfo.outputPath('html-wysiwyg-editor-320.png'),
      fullPage: true,
    });

    const mobileDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(mobileDimensions.documentWidth).toBeLessThanOrEqual(mobileDimensions.viewportWidth);
    await expect(page.getByRole('button', { name: 'Redo' })).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    const narrowDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(narrowDimensions.documentWidth).toBeLessThanOrEqual(narrowDimensions.viewportWidth);
  });
});
