import { expect, test } from '@playwright/test';

test.describe('P1 browser acceptance - Markdown to HTML', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/markdown-to-html/');
  });

  test('renders headings, emphasis, lists and links as HTML', async ({ page }) => {
    await page.getByPlaceholder('Your Markdown content...').fill([
      '# Release notes',
      '',
      'Use **bold text** in the output.',
      '',
      '- First item',
      '- Second item',
      '',
      '[Docs](https://example.com/docs)',
    ].join('\n'));

    const output = page.getByTestId('area-content');
    await expect(output).toContainText('<h1>Release notes</h1>');
    await expect(output).toContainText('<strong>bold text</strong>');
    await expect(output).toContainText('<ul>');
    await expect(output).toContainText('<li>First item</li>');
    await expect(output).toContainText('<a href="https://example.com/docs">Docs</a>');
  });

  test('updates the HTML output as the Markdown input changes', async ({ page }) => {
    const input = page.getByPlaceholder('Your Markdown content...');
    const output = page.getByTestId('area-content');

    await input.fill('# First heading');
    await expect(output).toContainText('<h1>First heading</h1>');

    await input.fill('## Updated heading\n\nA new paragraph.');
    await expect(output).toContainText('<h2>Updated heading</h2>');
    await expect(output).toContainText('<p>A new paragraph.</p>');
  });

  test('opens a populated print document for the rendered Markdown', async ({ page }) => {
    await page.getByPlaceholder('Your Markdown content...').fill('# Print preview\n\n**Ready to print.**');

    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Print as PDF' }).click();
    const popup = await popupPromise;

    await expect(popup.locator('h1')).toHaveText('Print preview');
    await expect(popup.locator('strong')).toHaveText('Ready to print.');
    await popup.close();
  });

  test('keeps Markdown input and HTML output usable at 320px', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByPlaceholder('Your Markdown content...').fill('# Mobile output\n\nA short **responsive** example.');

    await expect(page.getByTestId('area-content')).toContainText('<h1>Mobile output</h1>');
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('seo-p1-markdown-to-html-320.png'),
      fullPage: true,
    });
  });
});
