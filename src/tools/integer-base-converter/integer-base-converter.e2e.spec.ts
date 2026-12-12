import { type Locator, type Page, expect, test } from '@playwright/test';

async function prepareBrowser(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    localStorage.setItem('isMenuCollapsed', 'true');
  });
}

async function expectMobileShell(page: Page) {
  const sider = page.locator('.n-layout-sider').first();
  await expect.poll(
    () => sider.evaluate(element => element.getBoundingClientRect().width),
    { message: 'mobile navigation should be collapsed before layout assertions and screenshots' },
  ).toBeLessThanOrEqual(1);
  await expect(page.locator('.overlay')).toBeHidden();
}

async function resetPageScroll(page: Page) {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    for (const element of document.querySelectorAll<HTMLElement>('*')) {
      if (element.scrollTop > 0) {
        element.scrollTop = 0;
      }
    }
  });
}

async function setNumberInput(locator: Locator, value: string) {
  await locator.fill(value);
  await locator.press('Tab');
}

test.describe('P1 browser acceptance - Integer Base Converter', () => {
  test.beforeEach(async ({ page }) => {
    await prepareBrowser(page);
    await page.goto('/base-converter/');
  });

  test('converts decimal integers into the standard target bases and custom base 64', async ({ page }) => {
    await page.getByPlaceholder('Put your number here (ex: 42)').fill('255');

    await expect(page.getByLabel('Binary (2)')).toHaveValue('11111111');
    await expect(page.getByLabel('Octal (8)')).toHaveValue('377');
    await expect(page.getByLabel('Decimal (10)')).toHaveValue('255');
    await expect(page.getByLabel('Hexadecimal (16)')).toHaveValue('ff');
    await expect(page.getByLabel('Base64 (64)')).toHaveValue('3/');

    const numericInputs = page.locator('.n-input-number input');
    await setNumberInput(numericInputs.nth(1), '64');
    await expect(page.getByPlaceholder('Base 64 will be here...')).toHaveValue('3/');
  });

  test('retains exact precision for integers larger than JavaScript safe integer range', async ({ page }) => {
    await page.getByPlaceholder('Put your number here (ex: 42)')
      .fill('42540766411283223938465490632011909384');

    await expect(page.getByLabel('Decimal (10)'))
      .toHaveValue('42540766411283223938465490632011909384');
    await expect(page.getByLabel('Hexadecimal (16)'))
      .toHaveValue('20010db8000085a300000000ac1f8908');
  });

  test('shows the invalid digit and base in the error state, then recovers after correction', async ({ page }) => {
    await page.getByPlaceholder('Put your number here (ex: 42)').fill('102');
    const numericInputs = page.locator('.n-input-number input');
    await setNumberInput(numericInputs.nth(0), '2');

    await expect(page.locator('.n-alert')).toContainText('Invalid digit "2" for base 2.');

    await page.getByPlaceholder('Put your number here (ex: 42)').fill('101');
    await expect(page.locator('.n-alert')).toHaveCount(0);
    await expect(page.getByLabel('Decimal (10)')).toHaveValue('5');
  });

  test('keeps conversion outputs readable and within 320px and 390px viewports', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.reload();
    await expectMobileShell(page);

    await page.getByPlaceholder('Put your number here (ex: 42)').fill('255');
    const hexOutput = page.getByPlaceholder('Hexadecimal version will be here...');
    await hexOutput.scrollIntoViewIfNeeded();
    await expect(hexOutput).toBeVisible();
    await expect(hexOutput).toHaveValue('ff');

    // Keep the functional assertion above, but capture the genuine top-of-page view.
    await resetPageScroll(page);

    const mobileDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(mobileDimensions.documentWidth).toBeLessThanOrEqual(mobileDimensions.viewportWidth);

    await page.screenshot({
      path: testInfo.outputPath('integer-base-converter-320.png'),
      fullPage: true,
    });

    await page.setViewportSize({ width: 390, height: 844 });
    const narrowDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(narrowDimensions.documentWidth).toBeLessThanOrEqual(narrowDimensions.viewportWidth);
  });
});
