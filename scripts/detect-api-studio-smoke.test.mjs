import { describe, expect, it } from 'vitest';
import { classifyApiStudioSmoke, isApiStudioFile } from './detect-api-studio-smoke.mjs';

describe('API Studio production smoke change detection', () => {
  it('skips docs-only commits instead of falling back to an ancestor product SHA', () => {
    const decision = classifyApiStudioSmoke({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_sha: 'docs-commit-sha' },
      changedFiles: [
        'DEVELOPER_HANDOFF.md',
        'strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md',
      ],
    });

    expect(decision).toEqual({
      shouldSmoke: false,
      deploySha: 'docs-commit-sha',
      waitForDeploy: false,
      reason: 'The exact Verify commit did not change API Studio; skip the product-specific smoke.',
    });
  });

  it('waits for the exact current SHA when an API Studio page changes', () => {
    const decision = classifyApiStudioSmoke({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_sha: 'api-studio-commit-sha' },
      changedFiles: ['src/pages/ApiStudio.page.vue'],
    });

    expect(decision.shouldSmoke).toBe(true);
    expect(decision.deploySha).toBe('api-studio-commit-sha');
    expect(decision.waitForDeploy).toBe(true);
  });

  it('keeps the exact path allowlist for product code, relay and build assets', () => {
    expect(isApiStudioFile('product-api-studio/docs/first-request/index.html')).toBe(true);
    expect(isApiStudioFile('src/tools/api-debugger/response.ts')).toBe(true);
    expect(isApiStudioFile('src/api-studio-product/entry.ts')).toBe(true);
    expect(isApiStudioFile('scripts/build-api-studio.mjs')).toBe(true);
    expect(isApiStudioFile('scripts/build-main-or-api-studio.mjs')).toBe(true);
    expect(isApiStudioFile('scripts/api-studio-seo.mjs')).toBe(true);
    expect(isApiStudioFile('functions/api/apiproxy.js')).toBe(true);
    expect(isApiStudioFile('src/themes/api-studio.ts')).toBe(true);
    expect(isApiStudioFile('functions/api/relay-limiter/index.js')).toBe(true);
    expect(isApiStudioFile('src/pages/Home.page.vue')).toBe(false);
    expect(isApiStudioFile('strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md')).toBe(false);
  });

  it('skips a production smoke when the Verify workflow failed', () => {
    const decision = classifyApiStudioSmoke({
      eventName: 'workflow_run',
      source: { conclusion: 'failure', head_sha: 'failed-verify-sha' },
      changedFiles: ['src/pages/ApiStudio.page.vue'],
    });

    expect(decision.shouldSmoke).toBe(false);
    expect(decision.deploySha).toBe('failed-verify-sha');
    expect(decision.waitForDeploy).toBe(false);
  });

  it('preserves manual dispatch against the currently served host without waiting for a deployment', () => {
    const decision = classifyApiStudioSmoke({
      eventName: 'workflow_dispatch',
      currentSha: 'manual-current-sha',
    });

    expect(decision.shouldSmoke).toBe(true);
    expect(decision.deploySha).toBe('manual-current-sha');
    expect(decision.waitForDeploy).toBe(false);
  });
});
