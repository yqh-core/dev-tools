import { Buffer } from 'node:buffer';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { expect, test } from '@playwright/test';

interface CspObservation {
  disposition: string
  effectiveDirective: string
  blockedURI: string
  sourceFile: string
  lineNumber: number
  candidateReportOnly: boolean
}

interface CapturedObservation extends CspObservation {
  route: string
  viewport: number
}

declare global {
  interface Window {
    __digdevboxCspObservations?: CspObservation[]
    __digdevboxCspReportOnlyProbe?: boolean
  }
}

test('observes the script-only Report-Only policy without blocking real tool flows', async ({ page }, testInfo) => {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
    }
    catch {
      // A restricted storage environment must not block CSP observation.
    }
    const unsafeInlineToken = String.raw`'unsafe-inline'`;
    const safeLocation = (value: string): string => {
      if (!value || ['inline', 'eval', 'wasm-eval', 'self', 'data', 'blob'].includes(value)) {
        return value;
      }

      try {
        const url = new URL(value, window.location.href);
        return `${url.origin}${url.pathname}`;
      }
      catch {
        return value.slice(0, 160);
      }
    };

    window.__digdevboxCspObservations = [];
    window.addEventListener('securitypolicyviolation', (rawEvent) => {
      const event = rawEvent as SecurityPolicyViolationEvent;
      const policy = event.originalPolicy ?? '';
      window.__digdevboxCspObservations?.push({
        disposition: event.disposition,
        effectiveDirective: event.effectiveDirective,
        blockedURI: safeLocation(event.blockedURI),
        sourceFile: safeLocation(event.sourceFile),
        lineNumber: event.lineNumber,
        candidateReportOnly: policy.includes('script-src') && !policy.includes(unsafeInlineToken),
      });
    });
  });
  await page.route(/^https:\/\/[^/]*(?:googletagmanager|cloudflareinsights|googlesyndication|doubleclick|adtrafficquality|amplitude)[^/]*\//i, route => route.abort());

  const unsafeInlineToken = String.raw`'unsafe-inline'`;
  const observations: CapturedObservation[] = [];
  const viewports = [
    { width: 390, height: 844 },
    { width: 1440, height: 900 },
  ] as const;
  const routes = ['/', '/json-workspace/', '/jwt-parser/', '/toml-to-json'] as const;

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response, `Expected a document response for ${route}`).not.toBeNull();
      expect(response!.status(), `Unexpected HTTP status for ${route}`).toBe(200);

      const headers = response!.headers();
      const reportOnly = headers['content-security-policy-report-only'] ?? '';
      const enforcing = headers['content-security-policy'] ?? '';

      expect(reportOnly).toContain('script-src \'self\'');
      expect(reportOnly).not.toContain(unsafeInlineToken);
      expect(enforcing).toContain('default-src \'self\'');
      expect(enforcing).toContain('script-src \'self\'');
      expect(enforcing).toContain(unsafeInlineToken);
      expect(reportOnly.split(';').map(directive => directive.trim().split(' ')[0])).toEqual(['script-src']);

      if (route === '/') {
        await expect(page.locator('.home-hero-preview')).toBeVisible();
      }
      else if (route === '/json-workspace/') {
        await expect(page.getByTestId('workflow-disclosure')).toBeVisible();
        await expect(page.getByTestId('step-0-next')).toBeVisible();
      }
      else if (route === '/jwt-parser/') {
        await expect(page.getByTestId('jwt-unverified')).toContainText('signature is not verified');
        await expect(page.getByText('JOSE Header', { exact: true })).toBeVisible();
      }
      else {
        // Exercise the actual TOML parser under the stricter Report-Only candidate.
        // The previous observation found an eval report from iarna-toml-esm;
        // this flow proves the conversion still returns usable output.
        await page.getByTestId('input').fill('title = "Preview probe"\n[service]\nenabled = true');
        await expect(page.getByTestId('area-content')).toContainText('"title": "Preview probe"');
        await expect(page.getByTestId('area-content')).toContainText('"enabled": true');
      }

      // Deliberately exercise the stricter Report-Only rule. The current enforcing
      // policy still allows inline scripts, so this harmless probe must execute;
      // the candidate policy must report it without blocking it.
      await page.evaluate(() => {
        const probe = document.createElement('script');
        probe.textContent = 'window.__digdevboxCspReportOnlyProbe = true;';
        document.head.append(probe);
      });
      await expect.poll(() => page.evaluate(() => window.__digdevboxCspReportOnlyProbe === true)).toBe(true);

      // Let asynchronous external-script decisions and browser violation events settle.
      await page.waitForTimeout(350);
      const current = await page.evaluate(() => window.__digdevboxCspObservations ?? []);
      observations.push(...current.map(item => ({ ...item, route, viewport: viewport.width })));
    }
  }

  const enforcedViolations = observations.filter(item => item.disposition === 'enforce');
  const candidateViolations = observations.filter(item => item.candidateReportOnly);
  const reportOnlyInlineProbes = candidateViolations.filter(item => item.blockedURI === 'inline');

  const observationJson = JSON.stringify(observations, null, 2);
  const summary = {
    totalEvents: observations.length,
    existingEnforcedEvents: enforcedViolations.length,
    candidateReportOnlyEvents: candidateViolations.length,
    reportOnlyInlineProbeEvents: reportOnlyInlineProbes.length,
  };
  const observationPath = testInfo.outputPath('csp-report-only-observations.json');
  const summaryPath = testInfo.outputPath('csp-report-only-summary.json');
  await mkdir(dirname(observationPath), { recursive: true });
  await writeFile(observationPath, observationJson, 'utf8');
  await writeFile(summaryPath, JSON.stringify(summary, null, 2), 'utf8');

  await testInfo.attach('csp-report-only-observations.json', {
    body: Buffer.from(observationJson),
    contentType: 'application/json',
  });
  await testInfo.attach('csp-report-only-summary.json', {
    body: Buffer.from(JSON.stringify(summary, null, 2)),
    contentType: 'application/json',
  });

  // Existing enforcing-policy violations are retained as diagnostic evidence;
  // they are not attributed to this Report-Only candidate and must not be erased.
  // The probe proves that the Report-Only policy is actually observed, remains
  // non-enforcing, and does not prevent the script from running.
  expect(reportOnlyInlineProbes.length).toBeGreaterThan(0);
  expect(candidateViolations.every(item => item.disposition === 'report')).toBe(true);
});

test('observes API Debugger script Worker under the script-only Report-Only policy', async ({ browser }, testInfo) => {
  const baseUrl = String(testInfo.project.use.baseURL ?? 'https://csp-observe.coderkit.pages.dev');
  const viewports = [
    { width: 390, height: 844 },
    { width: 1440, height: 900 },
  ] as const;
  const observations: Array<{
    route: string
    viewport: number
    workerUrls: string[]
    workerResponses: Array<{
      path: string
      status: number
      enforcingPolicy: string
      reportOnlyPolicy: string
    }>
    nonWorkerScriptPolicies: string[]
    cspConsole: string[]
    securityPolicyEvents: CspObservation[]
    relayRequests: number
    runnerSummary: string
    runnerResultText: string
    scriptErrorCount: number
  }> = [];

  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    const workerUrls: string[] = [];
    const workerResponses: Array<{
      path: string
      status: number
      enforcingPolicy: string
      reportOnlyPolicy: string
    }> = [];
    const cspConsole: string[] = [];
    const nonWorkerScriptPolicies: string[] = [];
    let relayRequests = 0;

    await page.addInitScript(() => {
      try {
        localStorage.setItem('digdevbox.analytics-consent.v1', 'rejected');
      }
      catch {
        // A restricted storage environment must not block CSP observation.
      }
      const safeLocation = (value: string): string => {
        if (!value || ['inline', 'eval', 'wasm-eval', 'self', 'data', 'blob'].includes(value)) {
          return value;
        }
        try {
          const url = new URL(value, window.location.href);
          return url.origin + url.pathname;
        }
        catch {
          return value.slice(0, 160);
        }
      };
      window.__digdevboxCspObservations = [];
      window.addEventListener('securitypolicyviolation', (rawEvent) => {
        const event = rawEvent as SecurityPolicyViolationEvent;
        const policy = event.originalPolicy ?? '';
        window.__digdevboxCspObservations?.push({
          disposition: event.disposition,
          effectiveDirective: event.effectiveDirective,
          blockedURI: safeLocation(event.blockedURI),
          sourceFile: safeLocation(event.sourceFile),
          lineNumber: event.lineNumber,
          candidateReportOnly: policy.includes('script-src') && !policy.includes('\'unsafe-inline\''),
        });
      });
    });
    await page.route(/^https:\/\/[^/]*(?:googletagmanager|cloudflareinsights|googlesyndication|doubleclick|adtrafficquality|amplitude)[^/]*\//i, route => route.abort());

    page.on('worker', (worker) => {
      const url = new URL(worker.url());
      workerUrls.push(url.pathname);
    });
    page.on('response', (response) => {
      const request = response.request();
      const url = new URL(response.url());
      // Do not persist request payloads, query strings, cookies or credentials.
      if (request.resourceType() === 'worker' || /script-worker/i.test(url.pathname)) {
        const headers = response.headers();
        workerResponses.push({
          path: url.pathname,
          status: response.status(),
          enforcingPolicy: headers['content-security-policy'] ?? '',
          reportOnlyPolicy: headers['content-security-policy-report-only'] ?? '',
        });
      }
      else if (request.resourceType() === 'script' && url.origin === new URL(baseUrl).origin) {
        nonWorkerScriptPolicies.push(response.headers()['content-security-policy'] ?? '');
      }
    });
    page.on('console', (message) => {
      const value = message.text();
      if (/content security policy|unsafe-eval|refused to evaluate|securitypolicyviolation/i.test(value)) {
        cspConsole.push(value.slice(0, 500));
      }
    });
    page.on('request', (request) => {
      if (new URL(request.url()).pathname === '/api/apiproxy') {
        relayRequests += 1;
      }
    });
    await page.route('**/api/apiproxy', route => route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        url: 'https://api.example.test/csp-worker-probe',
        status: 200,
        statusText: 'OK',
        headers: { 'content-type': 'application/json' },
        body: '{"ok":true}',
        elapsedMs: 2,
      }),
    }));

    const response = await page.goto(new URL('/api-debugger/', baseUrl).toString());
    expect(response, 'Expected a document response for API Debugger').not.toBeNull();
    expect(response!.status()).toBe(200);
    const documentHeaders = response!.headers();
    expect(documentHeaders['content-security-policy-report-only']).toContain('script-src \'self\'');
    expect(documentHeaders['content-security-policy-report-only']).not.toContain('\'unsafe-eval\'');
    expect(documentHeaders['content-security-policy']).toContain('default-src \'self\'');
    expect(documentHeaders['content-security-policy']).not.toContain('\'unsafe-eval\'');

    await page.locator('[data-test-id="url-input"] input').fill('https://api.example.test/csp-worker-probe');
    await page.locator('[data-test-id="script-test"] textarea').fill([
      'pm.test("CSP Worker script executes", () => pm.expect(pm.response.code).to.equal(200));',
      'pm.test("direct Worker network stays blocked", () => {',
      '  let blocked = false;',
      '  try { fetch("https://example.invalid/csp-worker-probe"); } catch (error) { blocked = String(error).includes("sandbox"); }',
      '  pm.expect(blocked).to.equal(true);',
      '});',
    ].join('\n'));
    await page.locator('[data-test-id="save-name"] input').fill('CSP Worker probe');
    await page.getByTestId('save-request').click();
    await expect(page.getByTestId('saved-item')).toHaveCount(1);

    await page.getByTestId('run-collection').click();
    const summary = page.getByTestId('runner-summary');
    await expect(summary).toContainText('1/1 sent');
    await expect(summary).toContainText('pm.test 2/2');
    const runnerResult = page.getByTestId('runner-result-row').first();
    await expect(runnerResult).toContainText('PASS');
    await expect(runnerResult).toContainText('200');
    const scriptErrors = page.getByTestId('runner-script-error');
    await expect(scriptErrors).toHaveCount(0);

    await page.waitForTimeout(350);
    const securityPolicyEvents = await page.evaluate(() => window.__digdevboxCspObservations ?? []);
    observations.push({
      route: '/api-debugger/',
      viewport: viewport.width,
      workerUrls,
      workerResponses,
      nonWorkerScriptPolicies,
      cspConsole,
      securityPolicyEvents,
      relayRequests,
      runnerSummary: (await summary.innerText()).replace(/\s+/g, ' ').trim(),
      runnerResultText: (await runnerResult.innerText()).replace(/\s+/g, ' ').trim(),
      scriptErrorCount: await scriptErrors.count(),
    });
    await context.close();
  }

  const observationJson = JSON.stringify(observations, null, 2);
  const observationPath = testInfo.outputPath('csp-api-debugger-worker-observations.json');
  await mkdir(dirname(observationPath), { recursive: true });
  await writeFile(observationPath, observationJson, 'utf8');
  await testInfo.attach('csp-api-debugger-worker-observations.json', {
    body: Buffer.from(observationJson),
    contentType: 'application/json',
  });

  expect(observations).toHaveLength(2);
  expect(observations.every(item => item.relayRequests === 1)).toBe(true);
  expect(observations.every(item => item.workerUrls.length > 0)).toBe(true);
  expect(observations.every(item => item.workerResponses.some(response => response.status === 200))).toBe(true);
  const unsafeEvalToken = String.raw`'unsafe-eval'`;
  expect(
    observations.every(item => item.workerResponses.every(response =>
      response.path.startsWith('/assets/script-worker-')
        && response.enforcingPolicy.includes(String.raw`default-src 'none'`)
        && response.enforcingPolicy.includes(String.raw`script-src 'unsafe-eval'`)
        && !response.enforcingPolicy.includes(String.raw`script-src 'self'`)
        && response.enforcingPolicy.includes(String.raw`connect-src 'none'`)
        && response.enforcingPolicy.includes(String.raw`worker-src 'none'`)
        && response.reportOnlyPolicy.includes(String.raw`script-src 'self'`)
        && !response.reportOnlyPolicy.includes(unsafeEvalToken),
    )),
  ).toBe(true);
  expect(observations.every(item => item.nonWorkerScriptPolicies.every(policy => !policy.includes(unsafeEvalToken)))).toBe(true);
  expect(observations.every(item => item.runnerSummary.includes('1/1 sent') && item.runnerSummary.includes('0 failed') && item.runnerSummary.includes('pm.test 2/2'))).toBe(true);
  expect(observations.every(item => item.runnerResultText.includes('PASS') && item.runnerResultText.includes('200'))).toBe(true);
  expect(observations.every(item => item.scriptErrorCount === 0)).toBe(true);
});
