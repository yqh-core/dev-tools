import { expect, test } from '@playwright/test';

// Keep the default browser zone non-UTC so selecting UTC exercises a real change.
test.use({ timezoneId: 'Asia/Tokyo' });

async function assertNoHorizontalOverflow(page: import('@playwright/test').Page) {
  const geometry = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(geometry.document).toBeLessThanOrEqual(geometry.viewport);
}

test('Cron Generator validates Unix syntax and previews the next five runs', async ({ page }, testInfo) => {
  const relayRequests: string[] = [];
  const expressionLeakRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/api/apiproxy')) {
      relayRequests.push(request.url());
    }
    const payload = `${request.url()}\n${request.postData() || ''}`;
    if (payload.includes('*/5') || payload.includes('0 9 * * 1-5') || payload.includes('@reboot')) {
      expressionLeakRequests.push(request.url());
    }
  });

  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async (value: string) => Reflect.set(window, '__cronClipboard', value) },
    });
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/crontab-generator/');
  await expect(page.getByTestId('cron-tool')).toBeVisible();

  const expression = page.locator('.cron-tool__expression input');
  await expect(expression).toHaveValue('*/5 * * * *');
  await expect(page.getByTestId('cron-meaning')).toContainText(/5 minutes/i);
  await expect(page.getByTestId('cron-run')).toHaveCount(5);
  await page.getByTestId('cron-preset-every-fifteen').click();
  await expect(expression).toHaveValue('*/15 * * * *');
  await page.getByTestId('cron-preset-every-five').click();

  await expression.focus();
  await page.keyboard.press('Tab');
  await expect(page.getByTestId('cron-copy')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('cron-copy')).toContainText('Copied');
  expect(await page.evaluate(() => Reflect.get(window, '__cronClipboard'))).toBe('*/5 * * * *');

  await page.getByTestId('cron-preset-weekdays').click();
  await expect(expression).toHaveValue('0 9 * * 1-5');
  await expect(page.getByTestId('cron-meaning')).toContainText(/Monday|weekday/i);
  await page.getByText('Edit by field', { exact: true }).click();
  await page.getByTestId('cron-field-minute').locator('input').fill('30');
  await page.getByTestId('cron-field-hour').locator('input').fill('8');
  await page.getByTestId('cron-apply-fields').click();
  await expect(expression).toHaveValue('30 8 * * 1-5');
  await expect(page.getByTestId('cron-meaning')).toContainText(/08:30/);
  await page.getByText('Edit by field', { exact: true }).click();
  await page.getByText('Advanced display options', { exact: true }).click();
  await expect(page.getByTestId('cron-verbose-switch')).toBeVisible();
  await expect(page.getByTestId('cron-24-hour-switch')).toBeVisible();
  await page.getByTestId('cron-verbose-switch').click();
  await page.getByText('Advanced display options', { exact: true }).click();
  await page.getByTestId('cron-preset-weekly').click();
  await expect(expression).toHaveValue('0 9 * * 1');
  await page.getByTestId('cron-preset-weekdays').click();

  const timezoneSelect = page.getByTestId('cron-timezone');
  await timezoneSelect.locator('.n-base-selection').click();
  // NSelect v2.35 focuses its internal filter input when the menu opens;
  // the menu itself is teleported to the body, outside the select root.
  await page.keyboard.type('UTC');
  const utcOption = page.locator('.n-base-select-menu .n-base-select-option')
    .filter({ hasText: /^UTC$/ });
  await expect(utcOption).toBeVisible();
  await utcOption.click();
  await expect(timezoneSelect).toContainText('UTC');
  await expect(page.getByTestId('cron-run')).toHaveCount(5);
  await expect(page.getByTestId('cron-next-runs')).toContainText('UTC');

  await expression.fill('0 9 * JAN MON-FRI');
  await expect(page.getByTestId('cron-valid-result')).toBeVisible();
  await expression.fill('@reboot');
  await expect(page.getByTestId('cron-event-based')).toBeVisible();
  await expect(page.getByTestId('cron-next-runs')).toHaveCount(0);

  await expression.fill('0 0 0 * * *');
  await expect(page.getByTestId('cron-validation-error')).toBeVisible();
  await expect(page.getByTestId('cron-next-runs')).toHaveCount(0);
  await page.getByTestId('cron-preset-weekdays').click();

  for (const width of [320, 360, 390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await assertNoHorizontalOverflow(page);
    await expect(expression).toBeVisible();
    await expect(page.getByTestId('cron-preset-weekdays')).toBeVisible();
    await page.screenshot({
      path: testInfo.outputPath(`crontab-generator-${width}.png`),
      fullPage: true,
    });
  }

  expect(relayRequests).toEqual([]);
  expect(expressionLeakRequests).toEqual([]);
});

test('Cron Generator explains five-field Unix cron in Chinese', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'zh-CN', viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  try {
    await page.goto('/crontab-generator/');
    await expect(page.getByText('创建 Cron 排期', { exact: true })).toBeVisible();
    await expect(page.getByText('接下来五次执行时间', { exact: true })).toBeVisible();
    await expect(page.locator('.guide-intro')).toContainText('标准五字段 Unix cron');
    await expect(page.getByTestId('cron-run')).toHaveCount(5);
    await expect(page.getByTestId('cron-meaning')).toContainText(/分钟/);
    await assertNoHorizontalOverflow(page);
  }
  finally {
    await context.close();
  }
});
