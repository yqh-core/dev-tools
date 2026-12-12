import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const POSTMAN_SECRET = 'postman-environment-secret-qa';

const environmentFile = JSON.stringify({
  id: 'qa-environment-id',
  name: 'QA',
  _postman_variable_scope: 'environment',
  _postman_exported_at: '2026-12-03T00:00:00.000Z',
  _postman_exported_using: 'Postman/12',
  values: [
    { key: 'baseUrl', value: 'https://qa.api.example.test', type: 'default', enabled: true },
    { key: 'token', value: POSTMAN_SECRET, type: 'secret', enabled: true },
    { key: 'disabledKey', value: 'disabled-value', type: 'any', enabled: false },
    { key: 'emptyValue', value: '', type: 'default', enabled: true },
  ],
});

for (const viewport of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  test(`Postman Environment import, conflict resolution and safe export work on ${viewport.name}`, async ({ browser }, testInfo) => {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
    const page = await context.newPage();
    let relayCalls = 0;
    await page.route('**/api/apiproxy', async (route) => {
      relayCalls++;
      await route.fulfill({ status: 500, body: 'Unexpected relay call during local environment import/export.' });
    });

    await page.goto('/app/');
    await expect(page.getByTestId('api-studio-root')).toBeVisible();
    await expect(page.getByText('No requests yet')).toBeVisible();
    expect(relayCalls).toBe(0);

    await page.getByTestId('manage-environments').click();
    await page.getByTestId('new-environment-name').fill('QA');
    await page.getByTestId('create-environment').click();
    await expect(page.getByTestId('env-select')).toContainText('QA');

    // Existing environment value and a broader Global value make the merge and
    // disabled-variable shadowing rules observable.
    await page.getByTestId('scope-environment').click();
    await page.getByTestId('new-var-name').fill('baseUrl');
    await page.getByTestId('new-var-value').fill('https://old.api.example.test');
    await page.getByTestId('add-variable').click();
    await page.getByTestId('scope-global').click();
    await page.getByTestId('new-var-name').fill('disabledKey');
    await page.getByTestId('new-var-value').fill('global-fallback-must-not-resolve');
    await page.getByTestId('add-variable').click();
    await page.getByTestId('scope-environment').click();
    expect(relayCalls).toBe(0);

    await page.getByTestId('import-postman-environment').click();
    await page.getByTestId('postman-environment-file').setInputFiles({
      name: 'qa.postman_environment.json',
      mimeType: 'application/json',
      buffer: Buffer.from(environmentFile),
    });
    const preview = page.getByTestId('postman-environment-preview');
    await expect(preview).toBeVisible();
    await expect(preview).toContainText('4 variable(s)');
    await expect(preview).toContainText('1 secret');
    await expect(preview).toContainText('1 disabled');
    await expect(preview).not.toContainText(POSTMAN_SECRET);
    await expect(page.getByTestId('postman-environment-mode')).toHaveValue('merge');
    await expect(page.getByTestId('postman-environment-conflicts')).toBeVisible();

    const baseUrlConflict = page.getByTestId('postman-environment-conflicts').locator('select').first();
    await baseUrlConflict.selectOption('incoming');
    expect(relayCalls).toBe(0);

    await page.getByTestId('apply-postman-environment-import').click();
    await expect(page.getByTestId('postman-environment-preview')).toHaveCount(0);
    const baseUrlRow = page.locator('[data-test-id="var-row"][data-var-name="baseUrl"]');
    await expect(baseUrlRow.getByTestId('var-value')).toHaveValue('https://qa.api.example.test');
    const tokenRow = page.locator('[data-test-id="var-row"][data-var-name="token"]');
    await expect(tokenRow.getByTestId('var-value')).toHaveAttribute('type', 'password');
    const disabledRow = page.locator('[data-test-id="var-row"][data-var-name="disabledKey"]');
    await expect(disabledRow.getByTestId('var-enabled-disabledKey')).not.toBeChecked();

    const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem('api-debugger:env') || '{}'));
    expect(persisted.envs.QA).toMatchObject({
      baseUrl: 'https://qa.api.example.test',
      token: POSTMAN_SECRET,
      disabledKey: 'disabled-value',
      emptyValue: '',
    });
    expect(persisted.global.disabledKey).toBe('global-fallback-must-not-resolve');
    expect(persisted.variableMetadata.envs.QA).toEqual({
      token: { enabled: true, type: 'secret' },
      disabledKey: { enabled: false, type: 'any' },
    });
    expect(relayCalls).toBe(0);

    const safeDownloadPromise = page.waitForEvent('download');
    await page.getByTestId('export-postman-environment').click();
    const safeDownload = await safeDownloadPromise;
    const safePath = await safeDownload.path();
    expect(safePath).toBeTruthy();
    const safeJson = readFileSync(safePath!, 'utf8');
    const safeFile = JSON.parse(safeJson) as { _postman_variable_scope: string; values: Record<string, unknown>[] };
    expect(safeFile._postman_variable_scope).toBe('environment');
    const safeToken = safeFile.values.find(item => item.key === 'token');
    expect(safeToken).toEqual({ key: 'token', value: '', type: 'secret', enabled: true });
    expect(safeJson).not.toContain(POSTMAN_SECRET);
    expect(safeFile.values.find(item => item.key === 'disabledKey')).toEqual({
      key: 'disabledKey', value: 'disabled-value', type: 'any', enabled: false,
    });

    page.once('dialog', dialog => dialog.accept());
    const fullDownloadPromise = page.waitForEvent('download');
    await page.getByTestId('export-postman-environment-with-secrets').click();
    const fullDownload = await fullDownloadPromise;
    const fullPath = await fullDownload.path();
    expect(fullPath).toBeTruthy();
    const fullJson = readFileSync(fullPath!, 'utf8');
    expect(fullJson).toContain(POSTMAN_SECRET);

    await page.reload();
    await expect(page.getByTestId('api-studio-root')).toBeVisible();
    await page.getByTestId('manage-environments').click();
    await expect(page.locator('[data-test-id="var-row"][data-var-name="token"]').getByTestId('var-value')).toHaveAttribute('type', 'password');
    await expect(page.locator('[data-test-id="var-row"][data-var-name="disabledKey"]').getByTestId('var-enabled-disabledKey')).not.toBeChecked();
    expect(relayCalls).toBe(0);

    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
    await page.screenshot({ path: testInfo.outputPath(`postman-environment-${viewport.name}.png`), fullPage: true });
    await context.close();
  });
}
