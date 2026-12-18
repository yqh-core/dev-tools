import { expect, test } from '@playwright/test';

test.describe('P0 browser acceptance - JSON Prettify', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/json-prettify');
  });

  test('formats valid JSON, reports invalid input and recovers after correction', async ({ page }) => {
    const input = page.getByPlaceholder('Paste your raw JSON here...');
    const formatted = page.getByTestId('area-content');

    await input.fill('{"z": 1, "a": {"b": true}}');
    await expect(formatted).toContainText('"a": {');
    await expect(formatted).toContainText('"z": 1');

    const initialOutput = await formatted.innerText();
    expect(initialOutput.indexOf('"a"')).toBeLessThan(initialOutput.indexOf('"z"'));

    await input.fill('{"a":}');
    await expect(page.getByText(/JSON5:.*(?:at \\d+:\\d+|line \\d+, column \\d+)/)).toBeVisible();

    await input.fill('{"recovered":true}');
    await expect(formatted).toContainText('"recovered": true');
  });

  test('accepts JSON5 input and emits standards-compliant sorted JSON output', async ({ page }) => {
    const input = page.getByPlaceholder('Paste your raw JSON here...');
    const formatted = page.getByTestId('area-content');

    await input.fill(`{
      // JSON5 input syntax
      unquoted: 'single-quoted value',
      nested: { z: 1, a: 2, },
      values: [3, 1, ],
    }`);

    await expect(page.getByText('Provided JSON is not valid.', { exact: true })).toHaveCount(0);
    await expect(formatted).toContainText('"nested": {');
    await expect(formatted).toContainText('"a": 2');
    await expect(formatted).toContainText('"z": 1');
    await expect(formatted).toContainText('"unquoted": "single-quoted value"');
    await expect(formatted).toContainText('"values": [');
    await expect(formatted).toContainText('3,');
    await expect(formatted).toContainText('1');
  });

  test('persists raw input locally without sending the payload in a network request', async ({ page }) => {
    const input = page.getByPlaceholder('Paste your raw JSON here...');
    const formatted = page.getByTestId('area-content');
    const sentinel = 'P0A_JSON_FORMATTER_LOCAL_ONLY_SENTINEL_20261218';
    const payload = JSON.stringify({ ticket: sentinel, enabled: true });
    const observedRequests: string[] = [];

    page.on('request', (request) => {
      observedRequests.push(`${request.url()}\n${request.postData() ?? ''}`);
    });

    await input.fill(payload);
    await expect(formatted).toContainText(sentinel);
    await expect.poll(async () => page.evaluate(
      () => localStorage.getItem('json-prettify:raw-json'),
    )).toContain(sentinel);

    expect(observedRequests.join('\n')).not.toContain(sentinel);
  });

  test('accepts falsey JSON values and refuses integers that would be rounded', async ({ page }) => {
    const input = page.getByPlaceholder('Paste your raw JSON here...');
    const formatted = page.getByTestId('area-content');

    for (const value of ['false', 'null', '0']) {
      await input.fill(value);
      await expect(formatted).toContainText(value);
      await expect(page.getByText('Provided JSON is not valid.', { exact: true })).toHaveCount(0);
    }

    await input.fill('{"accountId":9007199254740993}');
    await expect(page.getByText(/Numeric value "9007199254740993".*prevent rounding/)).toBeVisible();
    await expect(formatted).toBeEmpty();
  });

  test('honors sort-key and indentation controls and copies the formatted result', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    const input = page.getByPlaceholder('Paste your raw JSON here...');
    const formatted = page.getByTestId('area-content');
    await input.fill('{"z":1,"a":2}');

    const sortSwitch = page.getByRole('switch');
    await expect(sortSwitch).toHaveCount(1);
    await sortSwitch.click();

    const unsortedOutput = await formatted.innerText();
    expect(unsortedOutput.indexOf('"z"')).toBeLessThan(unsortedOutput.indexOf('"a"'));

    const indent = page.locator('.n-input-number input');
    await indent.fill('2');
    await indent.press('Enter');
    await expect(formatted).toContainText('  "z": 1');

    const resultCard = page.locator('.c-card').filter({ has: formatted });
    await resultCard.getByRole('button').first().click();
    await expect.poll(async () => page.evaluate(async () => navigator.clipboard.readText()))
      .toContain('"z": 1');
  });

  test('keeps the formatter usable at 390px and 320px viewport widths', async ({ page }, testInfo) => {
    const input = page.getByPlaceholder('Paste your raw JSON here...');
    const formatted = page.getByTestId('area-content');
    await input.fill('{"mobile":{"works":true},"items":[1,2,3]}');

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
        path: testInfo.outputPath(`p0-seo-json-prettify-${width}.png`),
        fullPage: true,
      });
    }
  });
});
