import { expect, test } from '@playwright/test';

test.describe('Tool - URL Parser', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/url-parser/');
  });

  test('extracts URL components and preserves repeated query parameters', async ({ page }) => {
    const urlInput = page.getByLabel('Your url to parse:');
    await urlInput.fill(
      'https://alice:secret@example.com:8443/docs/page?tag=alpha&tag=beta&campaign=launch%20day#results',
    );

    await expect(page.getByLabel('Protocol')).toHaveValue('https:');
    await expect(page.getByLabel('Username')).toHaveValue('alice');
    await expect(page.getByLabel('Password')).toHaveValue('secret');
    await expect(page.getByLabel('Hostname')).toHaveValue('example.com');
    await expect(page.getByLabel('Port')).toHaveValue('8443');
    await expect(page.getByLabel('Path')).toHaveValue('/docs/page');
    await expect(page.getByLabel('Params')).toHaveValue('?tag=alpha&tag=beta&campaign=launch%20day');

    const displayedValues = await page.locator('input').evaluateAll(inputs =>
      inputs.map(input => (input as HTMLInputElement).value),
    );
    expect(displayedValues).toContain('alpha');
    expect(displayedValues).toContain('beta');
    expect(displayedValues).toContain('launch day');
  });

  test('clears parsed fields for an invalid URL and recovers after valid input', async ({ page }) => {
    const urlInput = page.getByLabel('Your url to parse:');

    await urlInput.fill('this is not a URL');
    await expect(page.getByLabel('Hostname')).toHaveValue('');
    await expect(page.getByLabel('Protocol')).toHaveValue('');

    await urlInput.fill('https://recovered.example/status?ready=true');
    await expect(page.getByLabel('Hostname')).toHaveValue('recovered.example');
    await expect(page.getByLabel('Params')).toHaveValue('?ready=true');
  });

  test('keeps URL parsing usable without horizontal page overflow on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByLabel('Your url to parse:').fill('https://example.com/path?campaign=mobile');

    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await expect(page.getByLabel('Hostname')).toHaveValue('example.com');
  });
});
