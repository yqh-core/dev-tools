import { expect, test } from '@playwright/test';

test.describe('Tool - Regex Tester isolated execution', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/regex-tester');
  });

  test('does not apply replacement when the pattern is empty', async ({ page }) => {
    await page.getByTestId('regex-input').locator('textarea').fill('');
    await page.getByLabel('Text to match:').fill('alpha beta');
    await page.getByLabel('Replacement:').fill('#');

    await expect(page.getByText('No match')).toBeVisible();
    await expect(page.locator('pre').first()).toHaveText('alpha beta');
  });

  test('explains common JavaScript tokens and flags, and flags syntax it cannot explain', async ({ page }) => {
    const panel = page.getByTestId('pattern-explanation');
    const slash = String.fromCharCode(92);
    await page.getByTestId('regex-input').locator('textarea').fill(`^(?<id>[A-Z]{2}${slash}d+)$`);
    await expect(panel).toContainText('Pattern explanation');
    await expect(panel).toContainText('named capture group called "id"');
    await expect(panel).toContainText('Matches one ASCII digit');
    await expect(panel).toContainText('Active flags');
    await expect(panel).toContainText('Finds all matches');

    await page.getByTestId('regex-input').locator('textarea').fill(`(?P<name>foo)${slash}K`);
    await expect(panel).toContainText('Python-style named groups are not JavaScript RegExp syntax');
    await expect(panel.getByText('Review syntax')).toHaveCount(2);
  });


  test('supports sticky matching, explains the y flag and updates results reactively', async ({ page }) => {
    await page.getByTestId('regex-input').locator('textarea').fill('a');
    await page.getByLabel('Text to match:').fill('a a');
    const panel = page.getByTestId('pattern-explanation');
    await page.getByText('Sticky (y)', { exact: true }).click();
    await expect(panel).toContainText('Sticky mode');
    await expect(page.locator('tbody tr')).toHaveCount(1, { timeout: 5000 });

    await page.getByText('Sticky (y)', { exact: true }).click();
    await expect(panel).not.toContainText('Sticky mode');
    await expect(page.locator('tbody tr')).toHaveCount(2, { timeout: 5000 });
  });

  test('clears sticky mode when a preset without y is selected', async ({ page }) => {
    await page.getByText('Sticky (y)', { exact: true }).click();
    const presetField = page.getByText('Verified presets:').locator('..');
    await presetField.locator('.c-select-input').click();
    await presetField.locator('.c-select-dropdown-option').filter({ hasText: 'IPv4 address' }).click();
    await page.getByLabel('Text to match:').fill('Server: 192.168.1.42');
    await expect(page.getByTestId('pattern-explanation')).not.toContainText('Sticky mode');
    await expect(page.locator('tbody tr').first().locator('td').nth(2)).toContainText('192.168.1.42', { timeout: 5000 });
  });

  test('supports named groups and JavaScript replacement tokens', async ({ page }) => {
    await page.getByTestId('regex-input').locator('textarea').fill('(?<word>hello)');
    await page.getByLabel('Text to match:').fill('hello world');
    await page.getByLabel('Replacement:').fill('$<word>!');
    await expect(page.locator('pre').first()).toContainText('hello! world');
    await expect(page.getByText(/"word" = hello \[0 - 5\]/)).toBeVisible();
  });

  test('terminates catastrophic backtracking and recovers for the next request', async ({ page }) => {
    await page.getByTestId('regex-input').locator('textarea').fill('^(a+)+$');
    await page.getByLabel('Text to match:').fill(`${'a'.repeat(36)}!`);
    await expect(page.getByText(/Timed out after 300ms/)).toBeVisible({ timeout: 5000 });

    await page.getByTestId('regex-input').locator('textarea').fill('a+');
    await page.getByLabel('Text to match:').fill('aaaa');
    await expect(page.locator('tbody tr').first().locator('td').nth(2)).toContainText('aaaa', { timeout: 5000 });
    await expect(page.getByText(/Timed out after/)).toHaveCount(0);
  });

  test('shows invalid-pattern errors and recovers after correction', async ({ page }) => {
    await page.getByTestId('regex-input').locator('textarea').fill('(');
    await page.getByLabel('Text to match:').fill('hello');
    await expect(page.getByText(/Invalid regex:/)).toBeVisible();

    await page.getByTestId('regex-input').locator('textarea').fill('hello');
    await expect(page.locator('tbody tr').first().locator('td').nth(2)).toContainText('hello', { timeout: 5000 });
  });

  test('supports keyboard input and remains within a 390px viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByLabel('Regex to test:').focus();
    await page.keyboard.type('\\d+');
    await page.getByLabel('Text to match:').fill('Order 123');
    await page.getByLabel('Replacement:').fill('#$&');
    await expect(page.locator('pre').first()).toContainText('Order #123', { timeout: 5000 });

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  });

  test('applies a verified JavaScript preset', async ({ page }) => {
    const presetField = page.getByText('Verified presets:').locator('..');
    await presetField.locator('.c-select-input').click();
    await presetField.locator('.c-select-dropdown-option').filter({ hasText: 'IPv4 address' }).click();
    await page.getByLabel('Text to match:').fill('Server: 192.168.1.42');
    await expect(page.locator('tbody tr').first().locator('td').nth(2)).toContainText('192.168.1.42', { timeout: 5000 });
  });

  test('reorders named test cases and shows full-match index and source range', async ({ page }) => {
    await page.getByTestId('regex-input').locator('textarea').fill('(?<word>foo)');

    await page.getByRole('button', { name: 'Add test case' }).click();
    await page.getByLabel('Test case name').first().locator('input').fill('First case');
    await page.getByLabel('Test case input').first().locator('textarea').fill('no match');

    await page.getByRole('button', { name: 'Add test case' }).click();
    await page.getByLabel('Test case name').last().locator('input').fill('Second case');
    await page.getByLabel('Test case input').last().locator('textarea').fill('xxxxfoo!');

    await page.getByRole('button', { name: 'Move test case up' }).last().click();

    const firstCase = page.locator('.regex-test-case').first();
    await expect(firstCase.getByLabel('Test case name').locator('input')).toHaveValue('Second case');
    await expect(firstCase.locator('[role="status"]')).toHaveText('PASS');
    await expect(firstCase).toContainText('index 4');
    await expect(firstCase).toContainText('range [4, 7)');
    await expect(firstCase).toContainText('Named group word');
  });

  test('runs named positive and negative test cases with an aggregate summary', async ({ page }) => {
    await page.getByTestId('regex-input').locator('textarea').fill('^ORD-[0-9]{4}$');
    await page.getByRole('button', { name: 'Add test case' }).click();
    await page.getByLabel('Test case name').last().locator('input').fill('Valid order');
    await page.getByLabel('Test case input').last().locator('textarea').fill('ORD-0042');

    await page.getByRole('button', { name: 'Add test case' }).click();
    await page.getByLabel('Test case name').last().locator('input').fill('Too short');
    await page.getByLabel('Test case input').last().locator('textarea').fill('ORD-42');
    await page.getByLabel('Expected to match').last().uncheck();

    await expect(page.getByText('2 / 2 test cases passed')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('PASS', { exact: true })).toHaveCount(2);
    await page.getByLabel('Test case input').first().locator('textarea').fill('ORD-42');
    await expect(page.getByText('1 / 2 test cases passed')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('FAIL', { exact: true })).toHaveCount(1);
  });
  test('validates Unicode property escapes with the active u flag', async ({ page }) => {
    await page.getByTestId('regex-input').locator('textarea').fill('\\p{L}+');
    await page.getByLabel('Text to match:').fill('abc αβ 123');

    const panel = page.getByTestId('pattern-explanation');
    await expect(panel).toContainText('Unicode code-point mode');
    await expect(page.getByText(/Invalid regex:/)).toHaveCount(0);
    await expect(page.locator('tbody tr')).toHaveCount(2, { timeout: 5000 });
  });

  test('switches u and v flags mutually exclusively', async ({ page }) => {
    const pattern = page.getByTestId('regex-input').locator('textarea');
    const panel = page.getByTestId('pattern-explanation');

    await pattern.fill('[\\p{Letter}--\\p{ASCII}]+');
    await page.getByText('Unicode Sets (v)', { exact: true }).click();
    await page.getByLabel('Text to match:').fill('abc αβ 123');

    await expect(panel).toContainText('Unicode sets mode');
    await expect(panel).not.toContainText('Unicode code-point mode');
    await expect(page.getByText(/Invalid regex:/)).toHaveCount(0);
    await expect(page.locator('tbody tr')).toHaveCount(1, { timeout: 5000 });
    await expect(page.locator('tbody tr').first().locator('td').nth(2)).toHaveText('αβ');

    await page.getByText('Unicode(u)', { exact: true }).click();
    await expect(page.getByText(/Invalid regex:/)).toHaveCount(1);
    await pattern.fill('\\p{L}+');
    await expect(panel).toContainText('Unicode code-point mode');
    await expect(panel).not.toContainText('Unicode sets mode');
    await expect(page.getByText(/Invalid regex:/)).toHaveCount(0);
  });
});
