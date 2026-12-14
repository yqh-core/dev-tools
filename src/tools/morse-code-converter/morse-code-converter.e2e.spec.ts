import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('SEO existing-route acceptance - Morse Code Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      localStorage.setItem('isMenuCollapsed', 'true');
    });
    await page.goto('/morse-code-converter/');
  });

  const input = (page: Page) => page.getByPlaceholder('Type letters/digits, or Morse code such as ... --- ...');
  const output = (page: Page) => page.getByTestId('morse-code-output');

  test('encodes letters, digits, punctuation and word boundaries', async ({ page }) => {
    await input(page).fill('SOS, OK?');
    await expect(output(page)).toContainText('... --- ... --..-- / --- -.- ..--..');
  });

  test('rejects unsupported CJK and emoji rather than silently dropping them, then recovers', async ({ page }) => {
    await input(page).fill('HELLO 世界😀');
    await expect(page.getByRole('alert')).toContainText('Unsupported character(s): 世 界 😀.');
    await expect(output(page)).toHaveCount(0);

    await input(page).fill('HELLO');
    await expect(page.getByRole('alert')).toHaveCount(0);
    await expect(output(page)).toContainText('.... . .-.. .-.. ---');
  });

  test('decodes pipe-separated words and rejects unknown Morse groups', async ({ page }) => {
    await page.getByRole('button', { name: 'Morse code → Text' }).click();
    await input(page).fill('... --- ... | --- -.-');
    await expect(output(page)).toContainText('SOS OK');

    await input(page).fill('... ........ ---');
    await expect(page.getByRole('alert')).toContainText('Unknown Morse sequence(s): "........"');
    await expect(output(page)).toHaveCount(0);

    await input(page).fill('... , ---');
    await expect(page.getByRole('alert')).toContainText('Morse input may contain only dots, dashes, whitespace, and slash word separators.');
  });

  test('keeps the converter inside a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await input(page).fill('SOS 2026');
    await expect(output(page)).toContainText('... --- ... / ..--- ----- ..--- -....');
    await expectNoHorizontalOverflow(page);
    await page.screenshot({ path: testInfo.outputPath('seo-p2-morse-code-converter-320.png'), fullPage: true });
  });
});
