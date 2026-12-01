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
        const consent = page.locator('#digdevbox-analytics-consent');
        if (await consent.isVisible()) {
          await consent.getByRole('button', { name: 'Reject analytics' }).click();
        }
        await page.getByTestId('home-demo-run').click();
        await expect(page.locator('.home-hero-preview pre code')).toContainText('OUT');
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
        await page.getByTestId('input').fill('title = "Preview probe"\\n[service]\\nenabled = true');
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
