import { expect, test } from '@playwright/test';

test.describe('Tool - Outlook Safe Links batch decoder', () => {
  test('makes batch decoding primary and explains its security boundary', async ({ page }) => {
    await page.goto('/safelink-decoder');

    await expect(page.getByRole('heading', { level: 1, name: 'Outlook Safe Links Batch Decoder' })).toBeVisible();
    await expect(page.getByTestId('safelink-batch')).toBeVisible();

    const guide = page.getByTestId('safelink-guide');
    await expect(guide).toContainText('does not fetch, open, scan or certify a destination');
    await expect(guide).toContainText('does not replace, disable or bypass that protection');
    await expect(guide).toContainText('up to five nested layers');
    await expect(guide.getByRole('link', { name: /URL Parser/ })).toHaveAttribute('href', '/url-parser/');
    await expect(guide.getByRole('link', { name: /Outlook Safe Links guide/ }))
      .toHaveAttribute('href', 'https://notes.digdevbox.com/posts/outlook-safelinks-decoder-guide');

    const single = page.getByTestId('safelink-single');
    await expect(single.locator('summary')).toContainText('Decode a single Outlook Safe Links URL');
    await single.locator('summary').click();
    await single.getByPlaceholder('Paste one Outlook Safe Links URL...').fill(
      'https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fdocs&data=example',
    );
    await expect(single.getByTestId('area-content')).toContainText('https://example.com/docs');
  });

  test('unwraps a nested Outlook Safe Links URL in the optional single-link workflow', async ({ page }) => {
    await page.goto('/safelink-decoder');
    const single = page.getByTestId('safelink-single');
    await single.locator('summary').click();

    const inner = 'https://eur01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fdocs';
    const outer = `https://nam01.safelinks.protection.outlook.com/?url=${encodeURIComponent(inner)}`;

    await single.getByPlaceholder('Paste one Outlook Safe Links URL...').fill(outer);
    await expect(single.getByTestId('area-content')).toContainText('https://example.com/docs');
  });

  test('decodes multiple links locally, shows URL context and isolates row failures', async ({ page }) => {
    await page.goto('/safelink-decoder');

    const valid = 'https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fdocs';
    const invalid = 'https://not-safelinks.example/?url=https%3A%2F%2Fattacker.example';
    const inner = 'https://eur01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.org%2Fguide';
    const nested = `https://nam01.safelinks.protection.outlook.com/?url=${encodeURIComponent(inner)}`;
    const textarea = page.getByTestId('safelink-batch-input').locator('textarea');
    const batch = page.getByTestId('safelink-batch');
    const requestedLinks: string[] = [];
    const urlsThatMustNeverBeFetched = new Set([
      valid,
      invalid,
      nested,
      'https://example.com/docs',
      'https://example.org/guide',
      'https://attacker.example',
    ]);

    page.on('request', (request) => {
      if (urlsThatMustNeverBeFetched.has(request.url())) {
        requestedLinks.push(request.url());
      }
    });

    await textarea.fill(`${valid}\n\n${invalid}\n${nested}`);
    await page.getByTestId('safelink-batch-decode').click();

    const results = page.getByTestId('safelink-batch-result');
    await expect(results).toHaveCount(3);
    await expect(results.nth(0)).toHaveAttribute('data-test-line', '1');
    await expect(results.nth(1)).toHaveAttribute('data-test-line', '3');
    await expect(results.nth(2)).toHaveAttribute('data-test-line', '4');
    await expect(results.nth(0)).toHaveAttribute('data-test-status', 'success');
    await expect(results.nth(0).getByTestId('safelink-batch-decoded-url')).toHaveText('https://example.com/docs');
    await expect(results.nth(0).getByTestId('safelink-batch-result-details'))
      .toHaveText('Destination: https · example.com · 1 wrapper layer(s)');
    await expect(results.nth(1)).toHaveAttribute('data-test-status', 'error');
    await expect(results.nth(1)).toContainText('Invalid SafeLinks URL provided');
    await expect(results.nth(2).getByTestId('safelink-batch-decoded-url')).toHaveText('https://example.org/guide');
    await expect(results.nth(2).getByTestId('safelink-batch-result-details'))
      .toHaveText('Destination: https · example.org · 2 wrapper layer(s)');
    await expect(page.getByTestId('safelink-batch-summary')).toHaveText('2 of 3 links decoded; 1 failed.');
    await expect(batch.getByRole('link')).toHaveCount(0);
    expect(page.url()).toContain('/safelink-decoder');
    expect(requestedLinks).toEqual([]);

    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (value: string) => {
            document.documentElement.setAttribute('data-copied-results', value);
          },
        },
      });
    });
    await page.getByTestId('safelink-batch-copy').click();
    await expect(page.locator('html')).toHaveAttribute(
      'data-copied-results',
      'https://example.com/docs\nhttps://example.org/guide',
    );

    await textarea.fill(valid);
    await expect(results).toHaveCount(0);
    await expect(page.getByTestId('safelink-batch-summary')).toHaveCount(0);
    await expect(page.getByTestId('safelink-batch-copy-status')).toHaveCount(0);
  });

  test('keeps batch and message workflows usable at 320px and 390px', async ({ page }) => {
    await page.goto('/safelink-decoder');

    const messageSection = page.getByTestId('safelink-message');
    await messageSection.locator('summary').click();
    await expect(page.getByTestId('safelink-batch-input')).toBeVisible();
    await expect(page.getByTestId('safelink-batch-decode')).toBeVisible();
    await expect(messageSection.getByTestId('safelink-message-input')).toBeVisible();
    await expect(messageSection.getByTestId('safelink-message-extract')).toBeVisible();

    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
    }
  });

  test('extracts Outlook links from pasted email text without rendering or network requests', async ({ page }) => {
    await page.goto('/safelink-decoder');

    const first = 'https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fdocs';
    const second = 'https://eur01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.org%2Fguide';
    const message = `Hi team, see ${first}.
Forwarded: <a href="${second}">review</a><img src="https://tracker.example/pixel">`;
    const requestedTargets = new Set([
      first,
      second,
      'https://example.com/docs',
      'https://example.org/guide',
      'https://tracker.example/pixel',
    ]);
    const requestedLinks: string[] = [];
    const section = page.getByTestId('safelink-message');

    page.on('request', (request) => {
      if (requestedTargets.has(request.url())) {
        requestedLinks.push(request.url());
      }
    });

    await section.locator('summary').click();
    await expect(section).toContainText('Processed locally in this browser');
    page.on('request', request => requests.push(request.url()));

    await section.getByTestId('safelink-message-input').locator('textarea').fill(message);
    await section.getByTestId('safelink-message-extract').click();

    const results = section.getByTestId('safelink-message-result');
    await expect(results).toHaveCount(2);
    await expect(results.nth(0)).toContainText('Line 1');
    await expect(results.nth(1)).toContainText('Line 2');
    await expect(section.getByTestId('safelink-message-decoded-url').nth(0)).toHaveText('https://example.com/docs');
    await expect(section.getByTestId('safelink-message-decoded-url').nth(1)).toHaveText('https://example.org/guide');
    await expect(section.getByTestId('safelink-message-summary')).toHaveText('2 of 2 extracted links decoded; 0 failed.');
    await expect(section.getByRole('link')).toHaveCount(0);
    expect(page.url()).toContain('/safelink-decoder');
    expect(requestedLinks).toEqual([]);

    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (value: string) => {
            document.documentElement.setAttribute('data-copied-message-results', value);
          },
        },
      });
    });
    await section.getByTestId('safelink-message-copy').click();
    await expect(page.locator('html')).toHaveAttribute(
      'data-copied-message-results',
      'https://example.com/docs\nhttps://example.org/guide',
    );

    await section.getByTestId('safelink-message-input').locator('textarea').fill('This message has no Outlook links.');
    await section.getByTestId('safelink-message-extract').click();
    await expect(section.getByRole('status')).toContainText('No Outlook Safe Links URLs were found');
  });

  test('supports the whole-message workflow with keyboard-only navigation and announced feedback', async ({ page }) => {
    await page.goto('/safelink-decoder');

    const section = page.getByTestId('safelink-message');
    const summary = section.locator('summary');
    const input = section.getByTestId('safelink-message-input').locator('textarea');
    const extract = section.getByTestId('safelink-message-extract');
    const copy = section.getByTestId('safelink-message-copy');

    // Focus the disclosure, then perform every workflow action with the keyboard.
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(input).toBeVisible();

    await page.keyboard.press('Tab');
    await expect(input).toBeFocused();
    await page.keyboard.type('Review this link: https://nam01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fkeyboard');

    await page.keyboard.press('Tab');
    await expect(extract).toBeFocused();
    await page.keyboard.press('Enter');

    await expect(section.getByTestId('safelink-message-summary')).toHaveText('1 of 1 extracted links decoded; 0 failed.');
    await expect(section.getByTestId('safelink-message-decoded-url')).toHaveText('https://example.com/keyboard');

    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (value: string) => {
            document.documentElement.setAttribute('data-keyboard-copied-message', value);
          },
        },
      });
    });

    await page.keyboard.press('Tab');
    await expect(copy).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('html')).toHaveAttribute(
      'data-keyboard-copied-message',
      'https://example.com/keyboard',
    );
    await expect(section.getByText('Decoded destinations copied.')).toBeVisible();
  });
});
