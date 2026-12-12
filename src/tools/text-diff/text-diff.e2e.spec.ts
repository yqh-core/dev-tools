import { expect, test } from '@playwright/test';

test.describe('P1 browser acceptance - Text Diff', () => {
  test('edits both Monaco panes and renders the original and revised text at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.addInitScript(() => {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      localStorage.setItem('isMenuCollapsed', 'true');
    });
    await page.goto('/text-diff/');

    const editors = page.locator('.monaco-diff-editor .monaco-editor');
    await expect(editors).toHaveCount(2, { timeout: 30000 });
    const original = editors.nth(0);
    const modified = editors.nth(1);
    await expect(original.locator('.view-lines')).toContainText('original text');
    await expect(modified.locator('.view-lines')).toContainText('modified text');

    await original.click({ position: { x: 60, y: 20 } });
    await page.keyboard.press('Control+A');
    await page.keyboard.type('before release');
    await page.keyboard.press('Enter');
    await page.keyboard.type('keep this line');

    await modified.click({ position: { x: 60, y: 20 } });
    await page.keyboard.press('Control+A');
    await page.keyboard.type('after release');
    await page.keyboard.press('Enter');
    await page.keyboard.type('keep this line');

    await expect(original.locator('.view-lines')).toContainText('before release');
    await expect(modified.locator('.view-lines')).toContainText('after release');
    await expect(original.locator('.view-lines')).toContainText('keep this line');
    await expect(modified.locator('.view-lines')).toContainText('keep this line');

    const sizes = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(sizes.document).toBeLessThanOrEqual(sizes.viewport);
    await page.screenshot({ path: testInfo.outputPath('p1-text-diff-320.png'), fullPage: false });
  });
});
