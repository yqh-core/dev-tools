import { type Page, expect, test } from '@playwright/test';

function settingInput(page: Page, label: string) {
  return page.getByText(label, { exact: true }).locator('xpath=..').locator('input');
}

async function setSetting(page: Page, label: string, value: string) {
  const input = settingInput(page, label);
  await input.fill(value);
  await input.press('Enter');
}

async function assertNoHorizontalOverflow(page: Page) {
  const geometry = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(geometry.document).toBeLessThanOrEqual(geometry.viewport);
}

test.describe('P1 browser acceptance - PX to REM Converter', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/px-rem-converter/');
  });

  test('converts multiple pixel values using the default root size', async ({ page }) => {
    const input = page.getByLabel('Values:');
    const output = page.getByTestId('area-content');
    await input.fill('16px, 24px\n32px');

    await expect(output).toContainText('16px → 1rem');
    await expect(output).toContainText('24px → 1.5rem');
    await expect(output).toContainText('32px → 2rem');
  });

  test('honors a custom root size and decimal precision', async ({ page }) => {
    const input = page.getByLabel('Values:');
    const output = page.getByTestId('area-content');

    await setSetting(page, 'Root font size', '20');
    await setSetting(page, 'Decimals', '2');
    await input.fill('21px 15px');

    await expect(output).toContainText('21px → 1.05rem');
    await expect(output).toContainText('15px → 0.75rem');
  });

  test('switches to rem-to-px and marks unparseable tokens', async ({ page }) => {
    const input = page.getByLabel('Values:');
    const output = page.getByTestId('area-content');
    await page.getByRole('button', { name: 'rem → px', exact: true }).click();
    await input.fill('1rem, 1.5rem; 2rem oops');

    await expect(output).toContainText('1rem → 16px');
    await expect(output).toContainText('1.5rem → 24px');
    await expect(output).toContainText('2rem → 32px');
    await expect(output).toContainText('oops → —');
  });

  test('copies batch results and remains usable at 320px', async ({ page }, testInfo) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    const input = page.getByLabel('Values:');
    const output = page.getByTestId('area-content');
    await input.fill('16px 24px');

    const resultCard = page.locator('.c-card').filter({ has: output });
    await resultCard.getByRole('button').first().click();
    await expect.poll(async () => page.evaluate(async () => navigator.clipboard.readText()))
      .toContain('16px → 1rem');

    await page.setViewportSize({ width: 320, height: 844 });
    await expect(input).toBeVisible();
    await expect(output).toBeVisible();
    await assertNoHorizontalOverflow(page);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-px-rem-converter-320.png'),
      fullPage: true,
    });
  });
});
