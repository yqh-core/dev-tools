import { expect, test } from '@playwright/test';

test.describe('RMB uppercase formatter range and precision', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      localStorage.setItem('isMenuCollapsed', 'true');
    });
    await page.goto('/rmb-uppercase/');
  });

  test('shows the 16-digit supported boundary and rejects the first larger value', async ({ page }) => {
    const amount = page.getByPlaceholder('输入金额数字，如 1234.56、107000、0.07');
    const result = page.getByLabel('中文大写：');

    await amount.fill('10000000000000000');
    await expect(page.getByText('整数部分最多支持 16 位数字（万亿级）')).toBeVisible();
    await expect(result).toHaveCount(0);

    await amount.fill('9999999999999999');
    await expect(page.getByText('整数部分最多支持 16 位数字（万亿级）')).toHaveCount(0);
    await expect(result).toHaveValue('玖仟玖佰玖拾玖万亿玖仟玖佰玖拾玖亿玖仟玖佰玖拾玖万玖仟玖佰玖拾玖元整');
  });

  test('rejects sub-fen precision instead of silently truncating and recovers', async ({ page }) => {
    const amount = page.getByPlaceholder('输入金额数字，如 1234.56、107000、0.07');
    const result = page.getByLabel('中文大写：');

    await amount.fill('12.345');
    await expect(page.getByText('小数部分最多支持两位（角、分）')).toBeVisible();
    await expect(result).toHaveCount(0);

    await amount.fill('12.34');
    await expect(page.getByText('小数部分最多支持两位（角、分）')).toHaveCount(0);
    await expect(result).toHaveValue('壹拾贰元叁角肆分');
  });

  test('applies prefix and yuan/circle options to the formatted amount', async ({ page }) => {
    const amount = page.getByPlaceholder('输入金额数字，如 1234.56、107000、0.07');
    await amount.fill('1234.56');
    await page.getByRole('checkbox', { name: '加「人民币」前缀' }).check();
    await page.getByRole('checkbox', { name: '用「元」（不勾选则用「圆」）' }).uncheck();
    await expect(page.getByLabel('中文大写：')).toHaveValue('人民币壹仟贰佰叁拾肆圆伍角陆分');
  });

  test('wraps the complete uppercase result at 320px and keeps the copy control available', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    const amount = page.getByPlaceholder('输入金额数字，如 1234.56、107000、0.07');
    const expected = '玖仟玖佰玖拾玖万亿玖仟玖佰玖拾玖亿玖仟玖佰玖拾玖万玖仟玖佰玖拾玖元整';

    await amount.fill('9999999999999999');
    const result = page.getByLabel('中文大写：');
    await expect(result).toHaveValue(expected);
    await expect(result).toBeVisible();

    const layout = await result.evaluate((element) => {
      const textarea = element as HTMLTextAreaElement;
      return {
        tagName: textarea.tagName,
        scrollHeight: textarea.scrollHeight,
        clientHeight: textarea.clientHeight,
        scrollWidth: textarea.scrollWidth,
        clientWidth: textarea.clientWidth,
      };
    });
    expect(layout.tagName).toBe('TEXTAREA');
    expect(layout.scrollHeight).toBeLessThanOrEqual(layout.clientHeight + 2);
    expect(layout.scrollWidth).toBeLessThanOrEqual(layout.clientWidth + 2);

    const copyControl = page.locator('.input-wrapper').filter({ has: result }).getByRole('button');
    await expect(copyControl).toBeVisible();
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await result.scrollIntoViewIfNeeded();
    await page.screenshot({
      path: testInfo.outputPath('rmb-uppercase-long-result-320.png'),
      fullPage: true,
    });
  });

  test('keeps error and result states readable within a 320px viewport', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 320, height: 844 });
    const amount = page.getByPlaceholder('输入金额数字，如 1234.56、107000、0.07');
    const optionLabels = page.locator('.rmb-uppercase-options .n-checkbox__label');

    await expect(optionLabels).toHaveCount(2);
    const firstOption = await optionLabels.nth(0).boundingBox();
    const secondOption = await optionLabels.nth(1).boundingBox();
    expect(firstOption).not.toBeNull();
    expect(secondOption).not.toBeNull();
    expect(firstOption?.height ?? Number.POSITIVE_INFINITY).toBeLessThanOrEqual(28);
    expect(secondOption?.height ?? Number.POSITIVE_INFINITY).toBeLessThanOrEqual(28);
    expect(secondOption!.y).toBeGreaterThan(firstOption!.y);

    await amount.fill('10000000000000000');
    const errorMessage = page.getByText('整数部分最多支持 16 位数字（万亿级）');
    await expect(errorMessage).toBeVisible();
    await errorMessage.scrollIntoViewIfNeeded();
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
    await page.screenshot({ path: testInfo.outputPath('rmb-uppercase-error-320.png'), fullPage: true });

    await amount.fill('1234.56');
    const result = page.getByLabel('中文大写：');
    await expect(result).toHaveValue('壹仟贰佰叁拾肆元伍角陆分');
    await expect(result).toBeVisible();
    await result.scrollIntoViewIfNeeded();
    const resultDimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(resultDimensions.documentWidth).toBeLessThanOrEqual(resultDimensions.viewportWidth);
    await page.screenshot({ path: testInfo.outputPath('rmb-uppercase-result-320.png'), fullPage: true });
  });
});
