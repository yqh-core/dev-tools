import { expect, test } from '@playwright/test';

test.describe('Tool - Prepare Deployment', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/prepare-deployment/');
  });

  const report = (page: import('@playwright/test').Page) => page.getByTestId('pd-report');
  const gate = (page: import('@playwright/test').Page) => report(page).getByTestId('pd-gate');

  test('keeps the release gate NOT_ASSESSED when no project input is supplied', async ({ page }) => {
    await page.getByTestId('pd-assess').click();

    await expect(report(page)).toBeVisible();
    await expect(gate(page)).toHaveText('NOT_ASSESSED');
    await expect(report(page).getByText('Provide at least one project file to assess.')).toBeVisible();
  });

  test('loads the known-good sample and derives READY from its files', async ({ page }) => {
    await page.getByTestId('pd-sample').click();

    await expect(gate(page)).toHaveText('READY');
    await expect(report(page).getByText('No blocking or warning findings in the provided files.')).toBeVisible();
    await expect(report(page)).toContainText('package.json');
    await expect(report(page)).toContainText('package-lock.json');
  });

  test('blocks a malformed package manifest with a stable finding', async ({ page }) => {
    await page.getByLabel('package.json').fill('{ "name": "broken", ');
    await page.getByTestId('pd-assess').click();

    await expect(gate(page)).toHaveText('BLOCKED');
    await expect(report(page).getByTestId('pd-issue-PD-DEP-001')).toBeVisible();
    await expect(report(page)).toContainText('package.json is not valid JSON');
  });

  test('blocks a pull_request_target workflow that checks out untrusted PR head code', async ({ page }) => {
    await page.getByLabel('CI workflow').fill([
      'name: ci',
      'on: pull_request_target',
      'jobs:',
      '  test:',
      '    steps:',
      '      - uses: actions/checkout@v4',
      '        with:',
      ['          ref: 
    ].join('\n'));
    await page.getByTestId('pd-assess').click();

    await expect(gate(page)).toHaveText('BLOCKED');
    await expect(report(page).getByTestId('pd-issue-PD-CI-001')).toBeVisible();
  });

  test('blocks a hard-coded credential without treating a fake value as a placeholder', async ({ page }) => {
    await page.getByLabel('package.json').fill(JSON.stringify({
      name: 'demo-service',
      version: '1.0.0',
      engines: { node: '>=20' },
      scripts: { build: 'vite build' },
      api_key: 'demo_test_credential_12345',
    }, null, 2));
    await page.getByLabel('Lockfile content').fill('{ "lockfileVersion": 3 }');
    await page.getByTestId('pd-assess').click();

    await expect(gate(page)).toHaveText('BLOCKED');
    await expect(report(page).getByTestId('pd-issue-PD-SEC-001')).toBeVisible();
    await expect(report(page)).toContainText('Hardcoded credential in package.json');
  });

  test('lets critical Trivy evidence drive the shared release gate to BLOCKED', async ({ page }) => {
    await page.getByLabel('Scanner results').fill(JSON.stringify({
      SchemaVersion: 2,
      Results: [{
        Target: 'demo-image',
        Vulnerabilities: [{
          VulnerabilityID: 'CVE-2024-0001',
          PkgName: 'openssl',
          Severity: 'CRITICAL',
          Title: 'Critical test fixture',
        }],
      }],
    }));
    await page.getByTestId('pd-assess').click();

    await expect(gate(page)).toHaveText('BLOCKED');
    await expect(report(page).getByTestId('pd-issue-TRIVY-CVE-2024-0001-openssl')).toBeVisible();
    await expect(report(page)).toContainText('Critical test fixture');
  });

  test('keeps warning-only projects at READY_WITH_WARNINGS', async ({ page }) => {
    await page.getByLabel('package.json').fill(JSON.stringify({ name: 'demo', version: '1.0.0' }, null, 2));
    await page.getByLabel('Lockfile content').fill('{ "lockfileVersion": 3 }');
    await page.getByLabel('Dockerfile').fill('FROM node:20.11.1-alpine\nCMD ["node", "server.js"]');
    await page.getByLabel('CI workflow').fill('name: ci\non: [push]\njobs:\n  build:\n    steps:\n      - run: npm run build');
    await page.getByTestId('pd-assess').click();

    await expect(gate(page)).toHaveText('READY_WITH_WARNINGS');
    await expect(report(page).getByTestId('pd-issue-PD-DEP-003')).toBeVisible();
    await expect(report(page).getByTestId('pd-issue-PD-DOC-003')).toBeVisible();
    await expect(report(page).getByTestId('pd-issue-PD-CI-002')).toBeVisible();
  });

  test('exports JSON and Markdown reports and copies the Markdown summary', async ({ page }) => {
    await page.getByTestId('pd-sample').click();
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    const jsonDownloadPromise = page.waitForEvent('download');
    await page.getByTestId('pd-export-json').click();
    const jsonDownload = await jsonDownloadPromise;
    expect(jsonDownload.suggestedFilename()).toMatch(/^prepare-deployment-report.*\.json$/);

    const markdownDownloadPromise = page.waitForEvent('download');
    await page.getByTestId('pd-export-md').click();
    const markdownDownload = await markdownDownloadPromise;
    expect(markdownDownload.suggestedFilename()).toMatch(/^prepare-deployment-report.*\.md$/);

    await page.getByRole('button', { name: 'Copy Markdown' }).click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('**Gate: READY**');
  });

  test('keeps the report readable without horizontal overflow at 320px', async ({ page }) => {
    await page.getByTestId('pd-sample').click();
    await page.setViewportSize({ width: 320, height: 720 });

    await expect(gate(page)).toHaveText('READY');
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  });
});
, '{{ github.event.pull_request.head.ref }}'].join(''),
    ].join('\n'));
    await page.getByTestId('pd-assess').click();

    await expect(gate(page)).toHaveText('BLOCKED');
    await expect(report(page).getByTestId('pd-issue-PD-CI-001')).toBeVisible();
  });

  test('blocks a hard-coded credential without treating a fake value as a placeholder', async ({ page }) => {
    await page.getByLabel('package.json').fill(JSON.stringify({
      name: 'demo-service',
      version: '1.0.0',
      engines: { node: '>=20' },
      scripts: { build: 'vite build' },
      api_key: 'demo_test_credential_12345',
    }, null, 2));
    await page.getByLabel('Lockfile content').fill('{ "lockfileVersion": 3 }');
    await page.getByTestId('pd-assess').click();

    await expect(gate(page)).toHaveText('BLOCKED');
    await expect(report(page).getByTestId('pd-issue-PD-SEC-001')).toBeVisible();
    await expect(report(page)).toContainText('Hardcoded credential in package.json');
  });

  test('lets critical Trivy evidence drive the shared release gate to BLOCKED', async ({ page }) => {
    await page.getByLabel('Scanner results').fill(JSON.stringify({
      SchemaVersion: 2,
      Results: [{
        Target: 'demo-image',
        Vulnerabilities: [{
          VulnerabilityID: 'CVE-2024-0001',
          PkgName: 'openssl',
          Severity: 'CRITICAL',
          Title: 'Critical test fixture',
        }],
      }],
    }));
    await page.getByTestId('pd-assess').click();

    await expect(gate(page)).toHaveText('BLOCKED');
    await expect(report(page).getByTestId('pd-issue-TRIVY-CVE-2024-0001-openssl')).toBeVisible();
    await expect(report(page)).toContainText('Critical test fixture');
  });

  test('keeps warning-only projects at READY_WITH_WARNINGS', async ({ page }) => {
    await page.getByLabel('package.json').fill(JSON.stringify({ name: 'demo', version: '1.0.0' }, null, 2));
    await page.getByLabel('Lockfile content').fill('{ "lockfileVersion": 3 }');
    await page.getByLabel('Dockerfile').fill('FROM node:20.11.1-alpine\nCMD ["node", "server.js"]');
    await page.getByLabel('CI workflow').fill('name: ci\non: [push]\njobs:\n  build:\n    steps:\n      - run: npm run build');
    await page.getByTestId('pd-assess').click();

    await expect(gate(page)).toHaveText('READY_WITH_WARNINGS');
    await expect(report(page).getByTestId('pd-issue-PD-DEP-003')).toBeVisible();
    await expect(report(page).getByTestId('pd-issue-PD-DOC-003')).toBeVisible();
    await expect(report(page).getByTestId('pd-issue-PD-CI-002')).toBeVisible();
  });

  test('exports JSON and Markdown reports and copies the Markdown summary', async ({ page }) => {
    await page.getByTestId('pd-sample').click();
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);

    const jsonDownloadPromise = page.waitForEvent('download');
    await page.getByTestId('pd-export-json').click();
    const jsonDownload = await jsonDownloadPromise;
    expect(jsonDownload.suggestedFilename()).toMatch(/^prepare-deployment-report.*\.json$/);

    const markdownDownloadPromise = page.waitForEvent('download');
    await page.getByTestId('pd-export-md').click();
    const markdownDownload = await markdownDownloadPromise;
    expect(markdownDownload.suggestedFilename()).toMatch(/^prepare-deployment-report.*\.md$/);

    await page.getByRole('button', { name: 'Copy Markdown' }).click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('**Gate: READY**');
  });

  test('keeps the report readable without horizontal overflow at 320px', async ({ page }) => {
    await page.getByTestId('pd-sample').click();
    await page.setViewportSize({ width: 320, height: 720 });

    await expect(gate(page)).toHaveText('READY');
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
    }));
    expect(dimensions.documentWidth).toBeLessThanOrEqual(dimensions.viewportWidth);
  });
});
