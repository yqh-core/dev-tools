import { type Page, type TestInfo, expect, test } from '@playwright/test';

const SECRET_VALUE = 'api-studio-qa-secret-2026';

interface RelayPayload {
  url: string
  method: string
  headers: { name: string; value: string }[]
  body: string
};

async function renamePendingNode(page: Page, name: string) {
  const input = page.locator('.api-rename').last();
  await expect(input).toBeVisible();
  await input.fill(name);
  await input.press('Enter');
  await expect(page.locator(`[data-test-id="tree-row"][data-node-name="${name}"]`)).toBeVisible();
}

async function createFolder(page: Page, name: string) {
  await page.getByTestId('add-folder').click();
  await renamePendingNode(page, name);
}

async function createNestedFolder(page: Page, parentName: string, name: string) {
  const parent = page.locator(`[data-test-id="tree-row"][data-node-name="${parentName}"]`);
  // Inline tree actions are revealed on hover, matching the visible product interaction.
  await parent.hover();
  await parent.getByRole('button', { name: 'More actions' }).click();
  await page.getByText('Add folder', { exact: true }).click();
  await renamePendingNode(page, name);
}

async function createRequest(page: Page, folderName: string, name: string, url: string) {
  const folder = page.locator(`[data-test-id="tree-row"][data-node-name="${folderName}"]`);
  // Add-request is also a hover-revealed row action in the actual workspace.
  await folder.hover();
  await folder.getByTestId('add-request-into').click();
  await renamePendingNode(page, name);

  const requestRow = page.locator(`[data-test-id="tree-row"][data-node-name="${name}"]`);
  await requestRow.getByTestId('tree-method').click();
  const urlInput = page.getByTestId('editor-url');
  await urlInput.fill(url);
  await urlInput.press('Tab');
  await page.getByTestId('add-assertion').click();
  await expect(page.getByTestId('assertion-expected')).toHaveValue('200');
}

async function addEnvironmentVariable(page: Page, name: string, value: string, secret = false) {
  await page.getByTestId('new-var-name').fill(name);
  await page.getByTestId('new-var-value').fill(value);
  if (secret) {
    await page.getByTestId('new-var-secret').check();
  }
  await page.getByTestId('add-variable').click();
  await expect(page.locator(`[data-test-id="var-row"][data-var-name="${name}"]`)).toBeVisible();
}

async function revealCollectionRunHistory(page: Page) {
  const summary = page.getByTestId('collection-run-history').locator('summary');
  await expect(summary).toBeVisible();

  // Discover the real scroll chain from the target. CSS class names alone do
  // not prove that an element owns the scroll range at this viewport.
  const scrollState = await summary.evaluate((target) => {
    const scrollables: Element[] = [];
    const scrollers: Array<{
      tag: string;
      className: string;
      overflowY: string;
      before: number;
      after: number;
      maxScrollTop: number;
    }> = [];

    let ancestor = target.parentElement;
    while (ancestor) {
      const style = window.getComputedStyle(ancestor);
      const maxScrollTop = Math.max(0, ancestor.scrollHeight - ancestor.clientHeight);
      if (['auto', 'scroll', 'overlay'].includes(style.overflowY) && maxScrollTop > 1) {
        const before = ancestor.scrollTop;
        ancestor.scrollTop = 0;
        scrollables.push(ancestor);
        scrollers.push({
          tag: ancestor.tagName.toLowerCase(),
          className: typeof ancestor.className === 'string' ? ancestor.className : '',
          overflowY: style.overflowY,
          before,
          after: ancestor.scrollTop,
          maxScrollTop,
        });
      }
      ancestor = ancestor.parentElement;
    }

    const root = document.scrollingElement;
    if (root && !scrollables.includes(root) && root.scrollHeight - root.clientHeight > 1) {
      const before = root.scrollTop;
      root.scrollTop = 0;
      scrollers.push({
        tag: root.tagName.toLowerCase(),
        className: 'document.scrollingElement',
        overflowY: window.getComputedStyle(root).overflowY,
        before,
        after: root.scrollTop,
        maxScrollTop: root.scrollHeight - root.clientHeight,
      });
    }

    const rect = target.getBoundingClientRect();
    return {
      rect: { top: rect.top, right: rect.right, bottom: rect.bottom, left: rect.left },
      viewport: {
        width: document.documentElement.clientWidth,
        height: document.documentElement.clientHeight,
      },
      scrollers,
      documentScrollTop: root?.scrollTop ?? window.scrollY,
    };
  });

  const scrollReset = scrollState.scrollers.every((scroller) => scroller.after <= 1);
  expect(scrollReset, `History scroll chain did not return to its top: ${JSON.stringify(scrollState)}`).toBe(true);
  await expect(summary).toBeInViewport();
  await expect.poll(() => summary.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return Boolean(hit && (hit === element || element.contains(hit)));
  })).toBe(true);

  // Exercise the same real disclosure interaction available to mouse and touch users.
  await summary.click({ timeout: 5_000 });
}
async function runJourney(page: Page, viewportName: string, testInfo: TestInfo) {
  const relayUrls: string[] = [];
  await page.route('**/api/apiproxy', async (route) => {
    const payload = route.request().postDataJSON() as RelayPayload;
    relayUrls.push(payload.url);
    const upstreamFailure = new URL(payload.url).pathname === '/fail';
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        url: payload.url,
        status: upstreamFailure ? 503 : 200,
        statusText: upstreamFailure ? 'Service Unavailable' : 'OK',
        headers: { 'content-type': 'application/json' },
        body: upstreamFailure ? '{"error":"synthetic upstream failure"}' : '{"ok":true}',
        elapsedMs: 7,
      }),
    });
  });

  await page.addInitScript((consentKey) => {
    localStorage.setItem(consentKey, 'rejected');
  }, 'digdevbox.analytics-consent.v1');

  await page.goto('/app/');
  await expect(page.getByTestId('api-studio-root')).toBeVisible();

  // Set up a named environment in the visible UI; this must stay local.
  await page.getByTestId('manage-environments').click();
  await expect(page.getByTestId('environment-management')).toBeVisible();
  await page.getByTestId('new-environment-name').fill('QA');
  await page.getByTestId('create-environment').click();
  await expect(page.getByTestId('env-select')).toContainText('QA');
  await page.getByTestId('scope-environment').click();
  await addEnvironmentVariable(page, 'baseUrl', 'https://api.test');
  await addEnvironmentVariable(page, 'qaToken', SECRET_VALUE, true);
  await expect.poll(() => relayUrls.length).toBe(0);
  await page.getByTestId('close-env-manager').click();

  // Build a nested, explicitly ordered collection using the normal editor UI.
  await createFolder(page, 'Users');
  await createNestedFolder(page, 'Users', 'Read flows');
  await createRequest(page, 'Read flows', 'List users', '{{baseUrl}}/users?token={{qaToken}}');
  await createRequest(page, 'Read flows', 'Create user', '{{baseUrl}}/fail');
  await createRequest(page, 'Read flows', 'Needs region', '{{baseUrl}}/{{regionPath}}');

  const nestedFolder = page.locator('[data-test-id="tree-row"][data-node-name="Read flows"]');
  await nestedFolder.getByRole('button', { name: 'Collapse' }).click();
  await expect(nestedFolder).toHaveAttribute('aria-expanded', 'false');
  await expect.poll(() => relayUrls.length).toBe(0);

  // First explicit run: two real mocked relay calls, followed by a local NOT SENT.
  await page.getByTestId('run-collection').click();
  await expect(page.getByTestId('run-result-status')).toContainText('Completed');
  await expect(page.getByTestId('run-result')).toContainText('3/3 requests');
  const firstResults = page.getByTestId('run-request-result');
  await expect(firstResults).toHaveCount(3);
  await expect(firstResults.nth(0)).toHaveAttribute('data-outcome', 'passed');
  await expect(firstResults.nth(1)).toHaveAttribute('data-outcome', 'failed');
  await expect(firstResults.nth(2)).toHaveAttribute('data-outcome', 'not-sent');
  expect(relayUrls).toHaveLength(2);
  expect(relayUrls[0]).toBe(`https://api.test/users?token=${SECRET_VALUE}`);
  expect(relayUrls[1]).toBe('https://api.test/fail');

  // Filter/open the failed request, repair its assertion, and prove this is local-only.
  await page.getByTestId('run-filter-failed').click();
  const failedResult = page.getByTestId('run-request-result').filter({ hasText: 'Create user' });
  await expect(failedResult).toHaveCount(1);
  await failedResult.locator('summary').click();
  await failedResult.getByTestId('run-request-open').click();
  await expect(page.getByTestId('editor-url')).toHaveValue('{{baseUrl}}/fail');
  await page.getByTestId('assertion-expected').fill('503');
  await page.getByTestId('assertion-expected').press('Tab');
  await expect.poll(() => relayUrls.length).toBe(2);

  // Open the NOT SENT request without sending it, then repair its missing variable.
  await page.getByTestId('run-filter-not-sent').click();
  const notSentResult = page.getByTestId('run-request-result').filter({ hasText: 'Needs region' });
  await expect(notSentResult).toHaveCount(1);
  await notSentResult.locator('summary').click();
  await notSentResult.getByTestId('run-request-open').click();
  await expect(page.getByTestId('editor-url')).toHaveValue('{{baseUrl}}/{{regionPath}}');
  await expect.poll(() => relayUrls.length).toBe(2);

  await page.getByTestId('manage-environments').click();
  await expect(page.getByTestId('env-manager')).toBeVisible();
  await page.getByTestId('scope-environment').click();
  await addEnvironmentVariable(page, 'regionPath', 'health');
  await page.getByTestId('close-env-manager').click();

  const repairedRequest = page.locator('[data-test-id="tree-row"][data-node-name="Needs region"]');
  await expect(repairedRequest.getByTestId('readiness-badge')).toHaveCount(0);
  await expect.poll(() => relayUrls.length).toBe(2);

  // Only this deliberate second run sends the repaired third request.
  await page.getByTestId('run-collection').click();
  await expect(page.getByTestId('run-result-status')).toHaveText('All checks passed');
  await expect.poll(() => relayUrls.length).toBe(5);
  await expect(page.getByTestId('run-result')).toContainText('3/3 requests');
  const secondResults = page.getByTestId('run-request-result');
  await expect(secondResults).toHaveCount(3);
  for (let index = 0; index < 3; index++) {
    await expect(secondResults.nth(index)).toHaveAttribute('data-outcome', 'passed');
  }
  expect(relayUrls.slice(2)).toEqual([
    `https://api.test/users?token=${SECRET_VALUE}`,
    'https://api.test/fail',
    'https://api.test/health',
  ]);

  // Exported diagnostics redact the marked secret; the raw value never appears in the report.
  const reportDetails = page.locator('.api-run-text-report');
  await reportDetails.locator('summary').click();
  await expect(reportDetails).toHaveAttribute('open', '');
  const report = page.getByTestId('run-text-report');
  await expect(report).toContainText('[REDACTED-Secret]');
  await expect(report).not.toContainText(SECRET_VALUE);

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(dimensions.document, `${viewportName} workspace must not overflow horizontally`).toBeLessThanOrEqual(dimensions.viewport);

  // Two complete runs are retained in a browser-local metadata-only history.
  const history = page.getByTestId('collection-run-history');
  await revealCollectionRunHistory(page);
  await page.screenshot({ path: testInfo.outputPath(`integrated-journey-${viewportName}.png`), fullPage: true });
  const historyItems = history.getByTestId('collection-run-history-item');
  await expect(historyItems).toHaveCount(2);
  const storageKey = ['api-studio', 'collection-run-history'].join(':');
  const historyRaw = await page.evaluate(key => localStorage.getItem(key), storageKey);
  expect(historyRaw).toBeTruthy();
  expect(historyRaw).not.toContain(SECRET_VALUE);
  expect(historyRaw).not.toContain('https://api.test');
  expect(historyRaw).not.toContain('token=');
  const envelope = JSON.parse(historyRaw!) as { version: number; entries: Record<string, unknown>[] };
  expect(envelope.version).toBe(1);
  expect(Object.keys(envelope.entries[0]).sort()).toEqual([
    'assertionsPassed', 'assertionsTotal', 'cancelled', 'collectionName', 'durationMs',
    'environmentName', 'failed', 'finishedAt', 'id', 'notSent', 'passed', 'results',
    'resultsTruncated', 'scriptTestsPassed', 'scriptTestsTotal', 'sent', 'startedAt',
    'stoppedEarly', 'total',
  ]);
  expect(Object.keys((envelope.entries[0].results as Record<string, unknown>[])[0]).sort()).toEqual([
    'elapsedMs', 'errorOrigin', 'id', 'method', 'name', 'passed', 'sent', 'status',
  ]);

  // Reload restores both runs. Opening and filtering a historical run must not contact Relay.
  await page.reload();
  await expect(page.getByTestId('api-studio-root')).toBeVisible();
  const reloadedHistory = page.getByTestId('collection-run-history');
  await revealCollectionRunHistory(page);
  const reloadedItems = reloadedHistory.getByTestId('collection-run-history-item');
  await expect(reloadedItems).toHaveCount(2);
  const firstRun = reloadedItems.last();
  await firstRun.getByTestId('collection-run-history-open').click();
  const historicalDetail = reloadedHistory.getByTestId('collection-run-history-detail');
  await expect(historicalDetail).toBeVisible();
  await expect(historicalDetail.getByTestId('collection-run-history-result')).toHaveCount(3);
  await historicalDetail.getByTestId('collection-run-history-filter-failed').click();
  await expect(historicalDetail.getByTestId('collection-run-history-result')).toHaveCount(1);
  await expect(historicalDetail.getByTestId('collection-run-history-result')).toHaveAttribute('data-outcome', 'failed');
  await historicalDetail.getByTestId('collection-run-history-filter-not-sent').click();
  await expect(historicalDetail.getByTestId('collection-run-history-result')).toHaveCount(1);
  await expect(historicalDetail.getByTestId('collection-run-history-result')).toHaveAttribute('data-outcome', 'not-sent');
  await historicalDetail.getByTestId('collection-run-history-download').click();
  expect(relayUrls).toHaveLength(5);

  // Clear one run, then clear all; neither action is allowed to re-run a request.
  await firstRun.getByTestId('collection-run-history-delete').click();
  await expect(reloadedItems).toHaveCount(1);
  page.once('dialog', dialog => dialog.accept());
  await reloadedHistory.getByTestId('collection-run-history-clear').click();
  await expect(reloadedItems).toHaveCount(0);
  expect(relayUrls).toHaveLength(5);

  // Browser storage quota failures must not hide the current live run result.
  await page.evaluate((key) => {
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name: string, value: string) {
      if (name === key) {
        throw new DOMException('Synthetic quota exceeded', 'QuotaExceededError');
      }
      return originalSetItem.call(this, name, value);
    };
  }, storageKey);
  await page.getByTestId('run-collection').click();
  await expect(page.getByTestId('run-result-status')).toHaveText('All checks passed');
  await expect(page.getByTestId('collection-run-history-notice')).toContainText('only available in this tab');
  expect(relayUrls).toHaveLength(8);
}

for (const viewport of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]) {
  test(`completes the integrated environment → collection → diagnose → recover journey on ${viewport.name}`, async ({ browser }, testInfo) => {
    // Each viewport is a separate task-level test so desktop + mobile work cannot
    // consume a single default 30-second test budget.
    test.setTimeout(90_000);
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
    try {
      await runJourney(await context.newPage(), viewport.name, testInfo);
    }
    finally {
      await context.close();
    }
  });
}
