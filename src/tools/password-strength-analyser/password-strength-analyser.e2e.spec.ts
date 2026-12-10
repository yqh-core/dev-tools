import { type Page, expect, test } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: document.documentElement.clientWidth,
  }));
  expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
}

test.describe('Tool - Password strength analyser', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/password-strength-analyser');
  });

  test('Has correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Password Strength Checker — Entropy & Crack-Time Estimate - DigDevBox');
  });

  test('Computes the brute force attack time of a password', async ({ page }) => {
    await page.getByTestId('password-input').fill('ABCabc123!@#');

    const crackDuration = await page.getByTestId('crack-duration').textContent();

    expect(crackDuration).toEqual('15,091 millennia, 3 centuries');
  });

  test('recomputes estimates as the password changes and states the model limitation', async ({ page }) => {
    const passwordInput = page.getByTestId('password-input');
    const duration = page.getByTestId('crack-duration');

    await passwordInput.fill('a');
    await expect(duration).toHaveText('Instantly');
    await passwordInput.fill('ABCabc123!@#');
    await expect(duration).toHaveText('15,091 millennia, 3 centuries');
    await expect(page.getByText(/does not take into account the possibility of a dictionary attack/)).toBeVisible();
  });

  test('keeps password estimation local and readable at 320px', async ({ page }, testInfo) => {
    const relayCalls: string[] = [];
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === '/api/apiproxy') {
        relayCalls.push(request.url());
      }
    });

    await page.setViewportSize({ width: 320, height: 844 });
    await page.getByTestId('password-input').fill('ABCabc123!@#');
    await expect(page.getByTestId('crack-duration')).toHaveText('15,091 millennia, 3 centuries');
    await expectNoHorizontalOverflow(page);
    expect(relayCalls).toEqual([]);
    await page.screenshot({
      path: testInfo.outputPath('seo-p1-password-strength-320.png'),
      fullPage: true,
    });
  });
});
