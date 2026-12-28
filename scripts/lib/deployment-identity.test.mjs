import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import {
  assertLiveDeploymentIdentity,
  inspectLiveDeploymentIdentity,
  inspectNonDeployableMainAdvance,
  inspectProvenDescendantDeploymentIdentity,
  readCloudflareDeploymentPreviewUrl,
} from './deployment-identity.mjs';
import { waitForExactProductionDeployment } from '../wait-for-seo-production-deploy.mjs';


describe('post-deploy smoke harness source', () => {
  it('loads smoke helpers from current Main while validating the deployable marker SHA separately', () => {
    const workflow = readFileSync(new URL('../../.github/workflows/post-deploy-seo-smoke.yml', import.meta.url), 'utf8');
    expect(workflow).toContain('ref: ${{ needs.detect-site-changes.outputs.current_main_sha }}');
    expect(workflow).toContain('TARGET_SHA: ${{ needs.detect-site-changes.outputs.deploy_sha }}');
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


describe('non-deployable Main advances after release classification', () => {
  const classifiedMainSha = 'a'.repeat(40);
  const observedMainSha = 'b'.repeat(40);
  const docsOnlyComparison = {
    status: 'ahead',
    base_commit: { sha: classifiedMainSha },
    merge_base_commit: { sha: classifiedMainSha },
    total_commits: 1,
    commits: [{ sha: observedMainSha }],
    files: [{ filename: 'docs/seo/methodology/checkpoint.md', status: 'modified' }],
  };

  it('accepts the same Main SHA without needing a comparison', () => {
    expect(inspectNonDeployableMainAdvance({
      classifiedMainSha,
      observedMainSha: classifiedMainSha,
    })).toEqual({ matches: true, failures: [], advanced: false });
  });

  it('accepts a complete ancestry proof when every later change is non-deployable', () => {
    expect(inspectNonDeployableMainAdvance({
      classifiedMainSha,
      observedMainSha,
      comparison: docsOnlyComparison,
    })).toEqual({ matches: true, failures: [], advanced: true });
  });

  it('rejects any later Main commit containing deployable site files', () => {
    const result = inspectNonDeployableMainAdvance({
      classifiedMainSha,
      observedMainSha,
      comparison: {
        ...docsOnlyComparison,
        files: [
          { filename: 'docs/seo/checkpoint.md', status: 'modified' },
          { filename: 'src/tools/random-port-generator/random-port-generator.vue', status: 'modified' },
        ],
      },
    });
    expect(result.matches).toBe(false);
    expect(result.failures.join('; ')).toContain('deployable site files');
  });

  it('fails closed for divergent, incomplete, truncated and unknown-path comparisons', () => {
    const comparisons = [
      { ...docsOnlyComparison, status: 'behind' },
      { ...docsOnlyComparison, base_commit: { sha: 'c'.repeat(40) } },
      { ...docsOnlyComparison, merge_base_commit: { sha: 'c'.repeat(40) } },
      { ...docsOnlyComparison, commits: [] },
      { ...docsOnlyComparison, total_commits: 250, commits: [] },
      { ...docsOnlyComparison, files: Array.from({ length: 300 }, () => ({ filename: 'README.md' })) },
      { ...docsOnlyComparison, files: [{ status: 'modified' }] },
      { ...docsOnlyComparison, files: [{ filename: 'renamed.md', status: 'renamed' }] },
      { ...docsOnlyComparison, files: [{ filename: 'docs/seo/new.md', previous_filename: 'src/pages/old.vue', status: 'renamed' }] },
    ];
    for (const comparison of comparisons) {
      expect(inspectNonDeployableMainAdvance({
        classifiedMainSha,
        observedMainSha,
        comparison,
      }).matches).toBe(false);
    }
  });
});

describe('SEO Production deployment wait accepts only proven non-deployable Main advances', () => {
  const targetSha = '1'.repeat(40);
  const currentMainSha = '2'.repeat(40);
  const comparison = {
    status: 'ahead',
    base_commit: { sha: targetSha },
    merge_base_commit: { sha: targetSha },
    total_commits: 1,
    commits: [{ sha: currentMainSha }],
    files: [{ filename: 'docs/seo/checkpoint.md', status: 'modified' }],
  };

  it('accepts a docs-only Main advance that occurs during the exact target deployment wait', async () => {
    let checkRequests = 0;
    let mainRequests = 0;
    const fetchImpl = async (url) => {
      if (url.endsWith('/commits/main')) {
        mainRequests++;
        return new Response(JSON.stringify({
          sha: mainRequests === 1 ? targetSha : currentMainSha,
        }), { status: 200 });
      }
      if (url.endsWith('/compare/' + targetSha + '...' + currentMainSha)) {
        return new Response(JSON.stringify(comparison), { status: 200 });
      }
      if (url.endsWith('/commits/' + targetSha + '/check-runs')) {
        checkRequests++;
        return new Response(JSON.stringify({
          check_runs: checkRequests >= 2 ? [{
            head_sha: targetSha,
            name: 'Cloudflare Pages: coderkit',
            status: 'completed',
            conclusion: 'success',
          }] : [],
        }), { status: 200 });
      }
      throw new Error('Unexpected GitHub request: ' + url);
    };

    const result = await waitForExactProductionDeployment({
      eventName: 'workflow_run',
      targetSha,
      repository: 'yqh-core/dev-tools',
      token: 'test-token',
      waitForDeploy: true,
      fetchImpl,
      timeoutSignal: () => undefined,
      sleepImpl: async () => {},
      maxAttempts: 3,
    });

    expect(result.targetIsCurrent).toBe(true);
    expect(result.deploymentCompleted).toBe(true);
    expect(result.reason).toContain('non-deployable');
    expect(checkRequests).toBe(2);
  });

  it('stops the deployment wait when Main advances to a deployable commit', async () => {
    let checkRequests = 0;
    let mainRequests = 0;
    const fetchImpl = async (url) => {
      if (url.endsWith('/commits/main')) {
        mainRequests++;
        return new Response(JSON.stringify({
          sha: mainRequests === 1 ? targetSha : currentMainSha,
        }), { status: 200 });
      }
      if (url.endsWith('/compare/' + targetSha + '...' + currentMainSha)) {
        return new Response(JSON.stringify({
          ...comparison,
          files: [{ filename: 'src/pages/Home.page.vue', status: 'modified' }],
        }), { status: 200 });
      }
      if (url.endsWith('/commits/' + targetSha + '/check-runs')) {
        checkRequests++;
        return new Response(JSON.stringify({ check_runs: [] }), { status: 200 });
      }
      throw new Error('Unexpected GitHub request: ' + url);
    };

    const result = await waitForExactProductionDeployment({
      eventName: 'workflow_run',
      targetSha,
      repository: 'yqh-core/dev-tools',
      token: 'test-token',
      waitForDeploy: true,
      fetchImpl,
      timeoutSignal: () => undefined,
      sleepImpl: async () => {},
    });

    expect(result.targetIsCurrent).toBe(false);
    expect(result.deploymentCompleted).toBe(false);
    expect(result.reason).toContain('deployable');
    expect(checkRequests).toBe(0);
  });
});


describe('Cloudflare deployment preview URL', () => {
  const sha = 'a'.repeat(40);
  const check = {
    head_sha: sha,
    name: 'Cloudflare Pages: coderkit',
    status: 'completed',
    conclusion: 'success',
    output: {
      summary: '<p><strong>Preview URL:</strong><br><a href=\'https://8f44c8f0.coderkit.pages.dev\'>8f44c8f0.coderkit.pages.dev</a></p>',
    },
  };

  it('extracts the deployment-specific preview origin from the exact successful Pages check', () => {
    expect(readCloudflareDeploymentPreviewUrl(check, sha)).toBe('https://8f44c8f0.coderkit.pages.dev');
  });

  it('rejects a check for another SHA, project, status or conclusion', () => {
    expect(readCloudflareDeploymentPreviewUrl({ ...check, head_sha: 'b'.repeat(40) }, sha)).toBe('');
    expect(readCloudflareDeploymentPreviewUrl({ ...check, name: 'Cloudflare Pages: apistudio' }, sha)).toBe('');
    expect(readCloudflareDeploymentPreviewUrl({ ...check, status: 'in_progress' }, sha)).toBe('');
    expect(readCloudflareDeploymentPreviewUrl({ ...check, conclusion: 'failure' }, sha)).toBe('');
  });

  it('rejects arbitrary hosts and lookalike pages.dev domains', () => {
    for (const href of [
      'https://evil.example/',
      'https://8f44c8f0.coderkit.pages.dev.evil.example/',
      'http://8f44c8f0.coderkit.pages.dev/',
      'https://coderkit.pages.dev/',
    ]) {
      const unsafe = { ...check, output: { summary: '<a href=\'' + href + '\'>preview</a>' } };
      expect(readCloudflareDeploymentPreviewUrl(unsafe, sha), href).toBe('');
    }
  });
});
