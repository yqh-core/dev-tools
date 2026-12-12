import { expect, test } from '@playwright/test';

test.describe('P1 browser acceptance - YAML Prettify', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/yaml-prettify');
  });

  test('formats valid YAML, reports invalid input and recovers after correction', async ({ page }) => {
    const input = page.getByPlaceholder('Paste your raw YAML here...');
    const formatted = page.getByTestId('area-content');

    await input.fill('service:\n  name: api\n  enabled: true\n  ports:\n    - 8080');
    await expect(formatted).toContainText('service:');
    await expect(formatted).toContainText('name: api');
    await expect(formatted).toContainText('- 8080');

    await input.fill('items: [one, two');
    await expect(page.getByText('Provided YAML is not valid.', { exact: true })).toBeVisible();

    await input.fill('recovered: true');
    await expect(formatted).toContainText('recovered: true');
  });

  test('honors key sorting and indentation controls and copies the formatted result', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    const input = page.getByPlaceholder('Paste your raw YAML here...');
    const formatted = page.getByTestId('area-content');
    await input.fill('z:\n  child: true\na: 2');

    const sortSwitch = page.getByRole('switch');
    await expect(sortSwitch).toHaveCount(1);
    await sortSwitch.click();

    const sortedOutput = await formatted.innerText();
    expect(sortedOutput.indexOf('a: 2')).toBeLessThan(sortedOutput.indexOf('z:'));

    const indent = page.locator('.n-input-number input');
    await indent.fill('4');
    await indent.press('Enter');
    await expect(formatted).toContainText('    child: true');

    const resultCard = page.locator('.c-card').filter({ has: formatted });
    await resultCard.getByRole('button').first().click();
    await expect.poll(async () => page.evaluate(async () => navigator.clipboard.readText()))
      .toContain('child: true');
  });

  test('keeps the formatter usable at 390px and 320px viewport widths', async ({ page }, testInfo) => {
    const input = page.getByPlaceholder('Paste your raw YAML here...');
    const formatted = page.getByTestId('area-content');
    await input.fill('service:\n  enabled: true\n  items:\n    - alpha\n    - beta');

    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await expect(input).toBeVisible();
      await expect(formatted).toBeVisible();

      const dimensions = await page.evaluate(() => ({
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
      }));
      expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

      await page.screenshot({
        path: testInfo.outputPath(`p1-seo-yaml-prettify-${width}.png`),
        fullPage: true,
      });
    }
  });
});
