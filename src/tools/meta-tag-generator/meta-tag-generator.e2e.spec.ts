import { expect, test } from '@playwright/test';

test.describe('P1 browser acceptance - Open Graph Meta Generator', () => {
  test('generates valid Open Graph and Twitter markup from user input', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.addInitScript(() => {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      localStorage.setItem('isMenuCollapsed', 'true');
    });
    await page.goto('/og-meta-generator/');

    await page.getByPlaceholder('Enter the title of your website...').fill('DigDevBox share metadata');
    await page.getByPlaceholder('Enter the description of your website...').fill('A test description for a social share card.');
    await page.getByPlaceholder('Enter the url of your website...').fill('https://www.example.com/release/');
    await page.getByPlaceholder('The url of your website social image...').fill('https://www.example.com/social.png');

    const output = page.locator('pre').filter({ hasText: 'og:title' });
    await expect(output).toContainText('og:title');
    const markup = await output.innerText();
    expect(markup).toContain('content="DigDevBox share metadata"');
    expect(markup).toContain('content="A test description for a social share card."');
    expect(markup).toContain('https://www.example.com/social.png');
    expect(markup).toContain('twitter:card');
    expect(markup).not.toMatch(/<meta\b[^>]*\bvalue=/i);

    const sizes = await page.evaluate(() => ({
      document: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(sizes.document).toBeLessThanOrEqual(sizes.viewport);
    await output.scrollIntoViewIfNeeded();
    await page.screenshot({ path: testInfo.outputPath('p1-og-meta-generator-320.png'), fullPage: false });
  });
});
