import { expect, test } from '@playwright/test';

test.describe('Tool - text statistics', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/text-statistics');
  });

  test('explains the difference between visible characters and storage units', async ({ page }) => {
    await expect(page.getByTestId('counting-methodology')).toContainText('Unicode grapheme clusters');
    await expect(page.getByTestId('counting-methodology')).toContainText('UTF-16 code units');
    await expect(page.getByTestId('counting-methodology')).toContainText('UTF-8 bytes');
  });

  test('updates Unicode, word, line and paragraph metrics as text changes', async ({ page }) => {
    await page.getByTestId('text-input').locator('textarea').fill('Hello hello world.\n\nHello again!');
    await expect(page.getByTestId('words')).toContainText('5');
    await expect(page.getByTestId('unique-words')).toContainText('3');
    await expect(page.getByTestId('sentences')).toContainText('2');
    await expect(page.getByTestId('paragraphs')).toContainText('2');
    await expect(page.getByTestId('non-empty-lines')).toContainText('2');
  });

  test('distinguishes a joined emoji grapheme from code points and UTF-8 bytes', async ({ page }) => {
    await page.getByTestId('text-input').locator('textarea').fill('👨‍👩‍👧');
    await expect(page.getByTestId('graphemes')).toContainText('1');
    await expect(page.getByTestId('code-points')).toContainText('5');
    await expect(page.getByTestId('utf16')).toContainText('8');
    await expect(page.getByTestId('bytes')).toContainText('18');
  });

  test('checks a custom character budget using the selected Unicode counting unit', async ({ page }) => {
    await page.getByTestId('text-input').locator('textarea').fill('👨‍👩‍👧');
    const limitInput = page.getByTestId('character-limit-input');
    await limitInput.fill('1');
    await expect(page.getByTestId('character-limit-result')).toContainText('1 / 1');
    await expect(page.getByTestId('character-limit-result')).toContainText('At your custom limit');

    const unitSelect = page.getByTestId('character-limit-unit');
    await unitSelect.selectOption('bytes');
    await expect(unitSelect).toHaveValue('bytes');
    await expect(limitInput).toHaveValue('1');
    await expect(page.getByTestId('character-limit-result')).toContainText('18 / 1');
    await expect(page.getByTestId('character-limit-result')).toContainText('Over your limit by 17 (UTF-8 bytes).');

    await limitInput.fill('18');
    await expect(page.getByTestId('character-limit-result')).toContainText('18 / 18');
    await expect(page.getByTestId('character-limit-result')).toContainText('At your custom limit');
    await limitInput.fill('17');
    await expect(page.getByTestId('character-limit-result')).toContainText('Over your limit by 1 (UTF-8 bytes).');
    await limitInput.fill('');
    await expect(page.getByTestId('character-limit-result')).toHaveCount(0);
  });

  test('supports a custom reading speed and exposes a complete statistics summary', async ({ page }) => {
    await page.getByTestId('text-input').locator('textarea').fill('one two three four');
    await page.getByLabel('Reading speed in words per minute').fill('2');
    await expect(page.getByTestId('reading-time')).toContainText('2 min');
    await expect(page.getByTestId('copy-statistics')).toBeVisible();
  });

  test('exposes a native label and accepts keyboard entry', async ({ page }) => {
    const input = page.getByLabel('Your text');
    await expect(input).toBeVisible();
    await input.focus();
    await page.keyboard.type('one two three four');
    await expect(page.getByTestId('words')).toContainText('4');
  });

  test('keeps long-text analysis usable at 390px and 320px', async ({ page }, testInfo) => {
    const input = page.getByLabel('Your text');
    await input.fill(\`supercalifragilisticexpialidociouswithoutspaces supercalifragilisticexpialidociouswithoutspaces supercalifragilisticexpialidociouswithoutspaces  emoji 👨‍👩‍👧 statistics\`);
    const table = page.getByRole('table', { name: 'Top terms', exact: true });

    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await expect(input).toBeVisible();
      await expect(table).toBeVisible();
      await expect(table.getByRole('columnheader')).toHaveCount(3);
      expect(await table.locator('th').evaluateAll(headers => headers.every(header => header.getAttribute('scope') === 'col'))).toBe(true);
      await expect(page.getByTestId('top-terms-table-scroll')).toHaveCSS('overflow-x', 'auto');
      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      }));
      expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
      await page.screenshot({
        path: testInfo.outputPath(\`text-statistics-\${width}.png\`),
        fullPage: true,
      });
    }
  });

  test('shows zero metrics for empty input', async ({ page }) => {
    await expect(page.getByTestId('words')).toContainText('0');
    await expect(page.getByTestId('graphemes')).toContainText('0');
    await expect(page.getByTestId('bytes')).toContainText('0');
    await expect(page.getByTestId('paragraphs')).toContainText('0');
  });
  test('shows live top-term counts and updates the denominator when English stop words are excluded', async ({ page }) => {
    await page.getByTestId('text-input').locator('textarea').fill('the cat and the cat dog dog');
    await expect(page.getByTestId('term-denominator')).toContainText('7');
    await expect(page.getByTestId('top-terms')).toContainText('cat');
    await expect(page.getByTestId('top-terms')).toContainText('2');
    await page.getByTestId('exclude-stop-words').check();
    await expect(page.getByTestId('term-denominator')).toContainText('4');
    await expect(page.getByTestId('top-terms')).toContainText('50.0%');
  });

  test('estimates speaking time using an adjustable rate', async ({ page }) => {
    await page.getByTestId('text-input').locator('textarea').fill('one two three four');
    await page.getByLabel('Speaking speed in words per minute').fill('2');
    await expect(page.getByTestId('speaking-time')).toContainText('2 min');
  });
});
