import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import {
  assertLiveDeploymentIdentity,
  inspectLiveDeploymentIdentity,
  inspectProvenDescendantDeploymentIdentity,
} from './deployment-identity.mjs';


describe('post-deploy smoke harness source', () => {
  it('loads smoke helpers from current Main while validating the deployable marker SHA separately', () => {
    const workflow = readFileSync(new URL('../../.github/workflows/post-deploy-seo-smoke.yml', import.meta.url), 'utf8');
    expect(workflow).toMatch(/production-smoke:[\\s\\S]*?ref:\\s*\\$\\{\\{\\s*needs\\.detect-site-changes\\.outputs\\.current_main_sha\\s*\\}\\}/);
    expect(workflow).toMatch(/TARGET_SHA:\\s*\\$\\{\\{\\s*needs\\.detect-site-changes\\.outputs\\.deploy_sha\\s*\\}\\}/);
  });
});

describe('production deployment identity', () => {
  const currentSha = 'a'.repeat(40);

  it('accepts an exact current Main build marker, homepage H1 and final URL', () => {
    expect(assertLiveDeploymentIdentity({
      expectedSha: currentSha,
      liveSha: currentSha,
      expectedH1: 'Tools for real developer tasks.',
      actualH1: 'Tools for real developer tasks.',
      expectedUrl: 'https://www.digdevbox.com/',
      actualUrl: 'https://www.digdevbox.com/',
      httpOk: true,
    })).toBe(true);
  });

  it('accepts the exact newer deployable Main SHA after a superseded trigger is ancestry-proven', () => {
    const newerMainDeploySha = 'b'.repeat(40);
    const result = inspectLiveDeploymentIdentity({
      expectedSha: newerMainDeploySha,
      liveSha: newerMainDeploySha,
      expectedH1: 'Tools for real developer tasks.',
      actualH1: 'Tools for real developer tasks.',
      expectedUrl: 'https://www.digdevbox.com/',
      actualUrl: 'https://www.digdevbox.com/',
      httpOk: true,
    });

    expect(result).toEqual({ matches: true, failures: [] });
  });

  it('rejects an unrelated live SHA even if it looks like a valid newer SHA', () => {
    const result = inspectLiveDeploymentIdentity({
      expectedSha: currentSha,
      liveSha: 'f'.repeat(40),
      expectedH1: 'Tools for real developer tasks.',
      actualH1: 'Tools for real developer tasks.',
      expectedUrl: 'https://www.digdevbox.com/',
      actualUrl: 'https://www.digdevbox.com/',
      httpOk: true,
    });

    expect(result.matches).toBe(false);
    expect(result.failures.join('; ')).toContain('live build SHA=' + 'f'.repeat(40));
    expect(() => assertLiveDeploymentIdentity({
      expectedSha: currentSha,
      liveSha: 'f'.repeat(40),
      expectedH1: 'Tools for real developer tasks.',
      actualH1: 'Tools for real developer tasks.',
      expectedUrl: 'https://www.digdevbox.com/',
      actualUrl: 'https://www.digdevbox.com/',
      httpOk: true,
    })).toThrow(/Production deployment identity mismatch/);
  });

  it('rejects a deployment that is not ready or has not reached the expected homepage', () => {
    const result = inspectLiveDeploymentIdentity({
      expectedSha: currentSha,
      liveSha: '',
      expectedH1: 'Tools for real developer tasks.',
      actualH1: '',
      expectedUrl: 'https://www.digdevbox.com/',
      actualUrl: 'https://www.digdevbox.com/maintenance',
      httpOk: false,
    });

    expect(result.matches).toBe(false);
    expect(result.failures).toContain('homepage response was not successful');
    expect(result.failures.join('; ')).toContain('live build SHA=missing');
    expect(result.failures.join('; ')).toContain('homepage URL=');
  });
});

describe('proven descendant Production build markers', () => {
  const targetSha = '1'.repeat(40);
  const liveSha = '2'.repeat(40);
  const currentMainSha = '3'.repeat(40);
  const check = {
    head_sha: liveSha,
    name: 'Cloudflare Pages: coderkit',
    status: 'completed',
    conclusion: 'success',
  };
  const baseIdentity = {
    targetSha,
    liveSha,
    currentMainSha,
    targetToLiveComparison: {
      status: 'ahead',
      total_commits: 1,
      commits: [{ sha: liveSha }],
      files: [
        { filename: 'product-api-studio/docs/scripts-and-assertions/index.html' },
        { filename: 'src/api-studio-product/production.e2e.spec.ts' },
      ],
    },
    liveToMainComparison: {
      status: 'ahead',
      total_commits: 1,
      commits: [{ sha: currentMainSha }],
      files: [
        { filename: 'DEVELOPER_HANDOFF.md' },
        { filename: 'ops/engineering-sessions/release-note.md' },
        { filename: 'strategy/ROADMAP.md' },
      ],
    },
    cloudflareCheck: check,
    expectedH1: 'Tools for real developer tasks.',
    actualH1: 'Tools for real developer tasks.',
    expectedUrl: 'https://www.digdevbox.com/',
    actualUrl: 'https://www.digdevbox.com/',
    httpOk: true,
  };

  it('accepts the observed later live build when both ancestry ranges contain only non-deployable changes', () => {
    expect(inspectProvenDescendantDeploymentIdentity(baseIdentity)).toEqual({
      matches: true,
      failures: [],
    });
  });

  it('supports a docs-only Verify commit without requiring a newer-than-target marker', () => {
    const result = inspectProvenDescendantDeploymentIdentity({
      ...baseIdentity,
      requireTargetAncestor: false,
      targetToLiveComparison: undefined,
    });
    expect(result).toEqual({ matches: true, failures: [] });
  });

  it('rejects any deployable site file between the selected target and the live marker', () => {
    const result = inspectProvenDescendantDeploymentIdentity({
      ...baseIdentity,
      targetToLiveComparison: {
        ...baseIdentity.targetToLiveComparison,
        files: [{ filename: 'src/pages/Home.page.vue' }],
      },
    });
    expect(result.matches).toBe(false);
    expect(result.failures.join('; ')).toContain('target-to-live ancestry contains deployable Main files');
  });

  it('rejects any deployable site file between the live marker and current Main', () => {
    const result = inspectProvenDescendantDeploymentIdentity({
      ...baseIdentity,
      liveToMainComparison: {
        ...baseIdentity.liveToMainComparison,
        files: [{ filename: 'src/pages/Home.page.vue' }],
      },
    });
    expect(result.matches).toBe(false);
    expect(result.failures.join('; ')).toContain('live-to-Main ancestry contains deployable Main files');
  });

  it('rejects diverged, behind, unrelated or unproven ancestry', () => {
    for (const status of ['diverged', 'behind', 'unknown', undefined]) {
      const result = inspectProvenDescendantDeploymentIdentity({
        ...baseIdentity,
        targetToLiveComparison: { ...baseIdentity.targetToLiveComparison, status },
      });
      expect(result.matches, String(status)).toBe(false);
    }
  });

  it('rejects an incomplete or potentially truncated compare response', () => {
    for (const comparison of [
      { status: 'ahead', total_commits: 2, commits: [{ sha: liveSha }], files: [] },
      { status: 'ahead', total_commits: 1, commits: [{ sha: liveSha }], files: Array.from({ length: 300 }, () => ({ filename: 'README.md' })) },
      { status: 'ahead', total_commits: 250, commits: [], files: [] },
    ]) {
      const result = inspectProvenDescendantDeploymentIdentity({
        ...baseIdentity,
        targetToLiveComparison: comparison,
      });
      expect(result.matches).toBe(false);
      expect(result.failures.join('; ')).toMatch(/incomplete or truncated|missing or may be truncated/);
    }
  });

  it('requires a successful Cloudflare Pages check for the exact live SHA', () => {
    for (const cloudflareCheck of [
      { ...check, head_sha: targetSha },
      { ...check, status: 'in_progress' },
      { ...check, conclusion: 'failure' },
      { ...check, name: 'Cloudflare Pages: apistudio' },
      null,
    ]) {
      const result = inspectProvenDescendantDeploymentIdentity({ ...baseIdentity, cloudflareCheck });
      expect(result.matches).toBe(false);
      expect(result.failures.join('; ')).toContain('exact Cloudflare Pages: coderkit check');
    }
  });

  it('requires the live marker, expected H1, final URL and healthy HTTP response to agree', () => {
    const cases = [
      { liveSha: 'f'.repeat(40) },
      { actualH1: 'Maintenance' },
      { actualUrl: 'https://www.digdevbox.com/maintenance' },
      { httpOk: false },
    ];
    for (const overrides of cases) {
      expect(inspectProvenDescendantDeploymentIdentity({ ...baseIdentity, ...overrides }).matches).toBe(false);
    }
  });
});
