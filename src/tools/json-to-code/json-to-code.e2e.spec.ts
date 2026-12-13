import { expect, test } from '@playwright/test';

test.describe('JSON to Code shared generator', () => {
  test('standalone generator preserves JSON keys, handles heterogeneous arrays and fits mobile', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/json-to-code/');

    await page.getByTestId('json-to-code-root-name').fill('123 root');
    const fixture = JSON.stringify({
      'display-name': 'Ada',
      'foo-bar': 'one',
      'foo bar': 'two',
      'values': ['text', 7],
    });
    await page.getByTestId('json-to-code-input').fill(fixture);

    const output = page.getByTestId('json-to-code-output').getByTestId('area-content');
    await expect(output).toContainText('export interface Model123Root');
    await expect(output).toContainText('"display-name": string');
    await expect(output).toContainText('"foo-bar": string');
    await expect(output).toContainText('"foo bar": string');
    await expect(output).toContainText('(string | number)[]');

    const width = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(width.document).toBeLessThanOrEqual(width.viewport);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-json-to-code-320.png'),
      fullPage: true,
    });

    await page.getByTestId('json-to-code-input').fill('{invalid json');
    await expect(page.getByText('Generation failed')).toBeVisible();
    await expect(page.getByTestId('json-to-code-output')).toHaveCount(0);
  });

  test('JSON Workspace Generate Types uses the same generator core', async ({ page }) => {
    await page.goto('/json-workspace/');
    await page.getByTestId('json-input').fill(JSON.stringify({
      'display-name': 'Ada',
      'values': ['text', 7],
    }));
    await page.getByTestId('step-0-next').click();
    await page.getByText('Generate Types', { exact: true }).click();

    const output = page.getByTestId('step-1-output').getByTestId('area-content');
    await expect(output).toContainText('export interface Root');
    await expect(output).toContainText('"display-name": string');
    await expect(output).toContainText('(string | number)[]');
  });
});
