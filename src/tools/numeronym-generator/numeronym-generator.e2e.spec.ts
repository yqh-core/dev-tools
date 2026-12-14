import { expect, test } from '@playwright/test';

test.describe('Tool - Numeronym generator', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/numeronym-generator');
  });

  test('Has correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Numeronym Generator — i18n, a11y & k8s - DigDevBox');
  });

  test('a numeronym is generated when a word is entered', async ({ page }) => {
    await page.getByTestId('word-input').locator('textarea').fill('internationalization');
    expect(await page.getByTestId('numeronym').inputValue()).toEqual('i18n');
    await expect(page.getByTestId('single-letter-count')).toContainText('20 letters counted');
    await expect(page.getByTestId('numeronym-breakdown')).toContainText('i + 18 middle letters + n = i18n');
  });

  test('converts multiple words with free-text separators and provides copyable results', async ({ page }) => {
    await page.getByTestId('word-input').locator('textarea').fill('internationalization, accessibility; Kubernetes\nmultilingualization');
    await expect(page.getByTestId('batch-numeronyms').locator('textarea')).toHaveValue('i18n\na11y\nK8s\nm17n');
    await expect(page.getByTestId('numeronym-batch-table')).toContainText('internationalization');
    await expect(page.getByTestId('numeronym-batch-table')).toContainText('20');
    await expect(page.getByTestId('numeronym-batch-table')).toContainText('i + 18 middle letters + n = i18n');
  });

  test('handles Unicode words and compound words in one batch', async ({ page }) => {
    await page.getByTestId('word-input').locator('textarea').fill('JavaScript, Über; café\ncross-platform\ndon\'t\nこんにちは');
    await expect(page.getByTestId('batch-numeronyms').locator('textarea')).toHaveValue('J8t\nÜ2r\nc2é\nc11m\nd2t\nこ3は');
  });

  test('looks up established terms and leaves unsupported forms visible', async ({ page }) => {
    await page.getByTestId('word-input').locator('textarea').fill('o11y p13n e2e');
    const table = page.getByTestId('numeronym-batch-table');
    await expect(table).toContainText('observability');
    await expect(table).toContainText('personalization');
    await expect(table).toContainText('Not in the reference list');
    await expect(page.getByTestId('batch-numeronyms').locator('textarea')).toHaveValue('observability\npersonalization');
  });

  test('explains why short single words remain unchanged', async ({ page }) => {
    await page.getByTestId('word-input').locator('textarea').fill('abc');
    expect(await page.getByTestId('numeronym').inputValue()).toEqual('abc');
    await expect(page.getByTestId('short-word-note')).toContainText('three letters or fewer');
  });

  test('marks short batch terms and excludes unchanged words from Copy All', async ({ page }) => {
    await page.getByTestId('word-input').locator('textarea').fill('internationalization, fox, accessibility, k8s, api');
    const table = page.getByTestId('numeronym-batch-table');
    await expect(table).toContainText('Too short — unchanged');
    await expect(page.getByTestId('batch-numeronyms').locator('textarea')).toHaveValue('i18n\na11y\nKubernetes');
    await expect(page.getByTestId('numeronym-batch')).toContainText('short words remain visible in the table but are omitted from Copy All');
  });

  test('offers one-click examples and shows the real output immediately', async ({ page }) => {
    await expect(page.getByTestId('numeronym-quick-examples')).toBeVisible();

    await page.getByTestId('try-internationalization').click();
    await expect(page.getByTestId('numeronym')).toHaveValue('i18n');
    await expect(page.getByTestId('single-letter-count')).toContainText('20 letters counted');

    await page.getByTestId('word-input').locator('textarea').fill('');
    await page.getByTestId('try-accessibility').click();
    await expect(page.getByTestId('numeronym')).toHaveValue('a11y');

    await page.getByTestId('word-input').locator('textarea').fill('');
    await page.getByTestId('try-kubernetes').click();
    await expect(page.getByTestId('numeronym')).toHaveValue('K8s');
  });

  test('shows a useful reference table when empty', async ({ page }) => {
    const examples = page.getByTestId('numeronym-examples');
    await expect(examples).toContainText('internationalization');
    await expect(examples).toContainText('accessibility');
    await expect(examples).toContainText('Kubernetes');
    await expect(examples).toContainText('personalization');
    await expect(examples).toContainText('observability');
    await expect(page.getByTestId('numeronym-reference').locator('tbody tr')).toHaveCount(11);
  });

  test('provides an accessible input name and labelled table columns', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Word, phrase, or list of terms', exact: true });
    await expect(input).toBeVisible();
    const reference = page.getByRole('table', { name: 'Common developer numeronym reference', exact: true });
    await expect(reference.getByRole('columnheader')).toHaveCount(3);
    expect(await reference.locator('th').evaluateAll(headers => headers.every(header => header.getAttribute('scope') === 'col'))).toBe(true);
    await expect(page.getByTestId('numeronym-reference-scroll')).toHaveCSS('overflow-x', 'auto');
  });

  test('supports keyboard-only quick examples', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Word, phrase, or list of terms', exact: true });
    const firstExample = page.getByTestId('try-internationalization');
    await input.focus();
    await page.keyboard.press('Tab');
    await expect(firstExample).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('numeronym')).toHaveValue('i18n');
  });

  test('keeps reference and batch tables within 390px and 320px viewports', async ({ page }, testInfo) => {
    const input = page.getByRole('textbox', { name: 'Word, phrase, or list of terms', exact: true });
    const reference = page.getByRole('table', { name: 'Common developer numeronym reference', exact: true });
    const batch = page.getByRole('table', { name: 'Generated numeronym results', exact: true });
    const assertPageFits = async () => {
      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      }));
      expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
    };

    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await expect(reference).toBeVisible();
      await assertPageFits();
      await page.screenshot({
        path: testInfo.outputPath(\`numeronym-reference-\${width}.png\`),
        fullPage: true,
      });

      await input.fill('internationalization, supercalifragilisticexpialidocious; accessibility\nmultilingualization');
      await expect(batch).toBeVisible();
      await expect(batch.getByRole('columnheader')).toHaveCount(4);
      await expect(batch.locator('th').evaluateAll(headers => headers.every(header => header.getAttribute('scope') === 'col'))).toBe(true);
      await expect(page.getByTestId('numeronym-batch-scroll')).toHaveCSS('overflow-x', 'auto');
      await assertPageFits();
      await page.screenshot({
        path: testInfo.outputPath(\`numeronym-batch-\${width}.png\`),
        fullPage: true,
      });
      await input.fill('');
    }
  });

});