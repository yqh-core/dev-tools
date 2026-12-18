import { describe, expect, it } from 'vitest';
import { classifyProductionSmokeChanges, findLatestDeployableCommit, resolveCurrentMainRelease } from './detect-post-deploy-release.mjs';

describe('post-deploy release source detection', () => {
  it('skips docs and control commits, then waits for the latest deployable ancestor', async () => {
    const commits = {
      docs: {
        files: ['DEVELOPER_HANDOFF.md', 'strategy/ROADMAP.md'],
        parents: [{ sha: 'build' }],
      },
      build: {
        files: ['scripts/build-seo.mjs', 'scripts/lib/build-marker.mjs'],
        parents: [{ sha: 'older' }],
      },
      older: {
        files: ['src/pages/old-page.vue'],
        parents: [],
      },
    };
    const visited = [];
    const result = await findLatestDeployableCommit({
      headSha: 'docs',
      fetchCommit: async sha => {
        visited.push(sha);
        return commits[sha];
      },
    });

    expect(visited).toEqual(['docs', 'build']);
    expect(result).toEqual({
      deploySha: 'build',
      waitForDeploy: true,
      deployableFiles: ['scripts/build-seo.mjs', 'scripts/lib/build-marker.mjs'],
    });
  });

  it('does not wait for a site deployment when only control-plane scripts change', async () => {
    const result = await findLatestDeployableCommit({
      headSha: 'control',
      fetchCommit: async () => ({
        files: [
          'scripts/detect-seo-production-crawl.mjs',
          'scripts/detect-post-deploy-release.mjs',
          'scripts/lib/site-file-classifier.mjs',
        ],
        parents: [],
      }),
    });

    expect(result).toEqual({
      deploySha: 'control',
      waitForDeploy: false,
      deployableFiles: [],
    });
  });

  it('does wait for build scripts and locale/product source changes', async () => {
    for (const path of [
      'scripts/build-main-or-api-studio.mjs',
      'scripts/build-seo.mjs',
      'scripts/build-main-or-api-studio.mjs',
      'scripts/build-dd-tokens.mjs',
      'locales/zh.yml',
      'src/App.vue',
    ]) {
      const result = await findLatestDeployableCommit({
        headSha: 'target',
        fetchCommit: async () => ({ files: [path], parents: [] }),
      });
      expect(result.waitForDeploy, path).toBe(true);
      expect(result.deployableFiles).toEqual([path]);
    }
  });

  it('fails closed when the GitHub commit response reaches the 300-file cap', async () => {
    await expect(findLatestDeployableCommit({
      headSha: 'large',
      fetchCommit: async () => ({ files: Array.from({ length: 300 }, (_, i) => 'src/file-' + i + '.ts') }),
    })).rejects.toThrow('300-file commit limit');
  });
});


describe('current Main resolution for superseded Verify triggers', () => {
  it('keeps an exact current Verify SHA when Main has not advanced', async () => {
    const result = await resolveCurrentMainRelease({
      triggerSha: 'a'.repeat(40),
      currentMainSha: 'a'.repeat(40),
      fetchCommit: async sha => ({ sha, files: ['src/App.vue'], parents: [] }),
      compareCommits: async (base, head) => {
        expect(base).toBe('a'.repeat(40));
        expect(head).toBe('a'.repeat(40));
        return { status: 'identical' };
      },
    });

    expect(result).toMatchObject({
      deploySha: 'a'.repeat(40),
      waitForDeploy: true,
      triggerSha: 'a'.repeat(40),
      currentMainSha: 'a'.repeat(40),
      supersededTrigger: false,
      ancestryProven: true,
      compareStatus: 'identical',
    });
  });

  it('resolves the newer current Main deployment when the Verify trigger is an ancestor', async () => {
    const triggerSha = '1'.repeat(40);
    const currentMainSha = '2'.repeat(40);
    const result = await resolveCurrentMainRelease({
      triggerSha,
      currentMainSha,
      fetchCommit: async sha => {
        if (sha === triggerSha) {
          return { sha, files: ['strategy/older-note.md'], parents: [] };
        }
        expect(sha).toBe(currentMainSha);
        return { sha, files: ['src/App.vue', 'src/tools/homepage/index.ts'], parents: [] };
      },
      compareCommits: async (base, head) => {
        expect(base).toBe(triggerSha);
        expect(head).toBe(currentMainSha);
        return {
          status: 'ahead',
          ahead_by: 3,
          files: [
            { filename: 'src/App.vue', status: 'modified' },
            { filename: 'src/tools/homepage/index.ts', status: 'modified' },
          ],
        };
      },
    });

    expect(result).toMatchObject({
      deploySha: currentMainSha,
      waitForDeploy: true,
      triggerSha,
      currentMainSha,
      supersededTrigger: true,
      ancestryProven: true,
      compareStatus: 'ahead',
    });
  });

  it('rejects a diverged or unrelated live Main SHA before resolving a deployment', async () => {
    const fetchCommit = async () => {
      throw new Error('must not inspect deploy files before ancestry is proven');
    };

    await expect(resolveCurrentMainRelease({
      triggerSha: '1'.repeat(40),
      currentMainSha: '2'.repeat(40),
      fetchCommit,
      compareCommits: async () => ({ status: 'diverged', ahead_by: 2, behind_by: 1 }),
    })).rejects.toThrow(/not proven as an ancestor.*diverged/);
  });

  it('fails closed when GitHub cannot establish the trigger-to-Main relationship', async () => {
    await expect(resolveCurrentMainRelease({
      triggerSha: '1'.repeat(40),
      currentMainSha: '2'.repeat(40),
      fetchCommit: async () => ({ files: ['src/App.vue'], parents: [] }),
      compareCommits: async () => ({ status: 'unknown' }),
    })).rejects.toThrow(/compare status: unknown/);
  });
});


describe('Production smoke scope classification', () => {
  it('skips docs-only and API Studio-only Main changes', () => {
    for (const files of [
      ['START_HERE.md', 'strategy/roadmap.md'],
      ['src/api-studio-product/LandingPage.vue', 'product-api-studio/index.html'],
      ['.github/workflows/ci.yml', 'ops/engineering-sessions/runbook.md'],
    ]) {
      const result = classifyProductionSmokeChanges({ files });
      expect(result.shouldSmoke).toBe(false);
      expect(result.waitForDeploy).toBe(false);
      expect(result.checkHomepageVisual).toBe(false);
    }
  });

  it('runs the Crontab Generator route smoke without deploying when only its smoke contract changes', () => {
    const result = classifyProductionSmokeChanges({
      files: [
        'scripts/lib/crontab-generator-production-smoke.mjs',
        'scripts/smoke-crontab-generator-production.mjs',
      ],
    });
    expect(result.shouldSmoke).toBe(true);
    expect(result.waitForDeploy).toBe(false);
    expect(result.checkHomepageVisual).toBe(false);
  });

  it('runs control-only release checks without a site deployment when unrelated guards change', () => {
    const result = classifyProductionSmokeChanges({
      files: ['scripts/lib/deployment-identity.mjs', 'scripts/lib/deployment-polling.mjs'],
    });
    expect(result.shouldSmoke).toBe(true);
    expect(result.waitForDeploy).toBe(false);
    expect(result.checkHomepageVisual).toBe(false);
  });

  it('runs the live Production browser lane when the release classifier changes', () => {
    const result = classifyProductionSmokeChanges({
      files: ['scripts/detect-post-deploy-release.mjs'],
    });
    expect(result.shouldSmoke).toBe(true);
    expect(result.waitForDeploy).toBe(false);
    expect(result.checkHomepageVisual).toBe(true);
    expect(result.deployableFiles).toEqual([]);
  });

  it('runs the live Production browser regression when the smoke workflow contract changes', () => {
    const result = classifyProductionSmokeChanges({
      files: ['.github/workflows/post-deploy-seo-smoke.yml'],
    });
    expect(result.shouldSmoke).toBe(true);
    expect(result.waitForDeploy).toBe(false);
    expect(result.checkHomepageVisual).toBe(true);
  });

  it('runs the live Production homepage visual lane for homepage E2E spec changes without a site deploy', () => {
    const result = classifyProductionSmokeChanges({
      files: ['src/pages/homepage-visual-baseline.e2e.spec.ts'],
    });
    expect(result.shouldSmoke).toBe(true);
    expect(result.waitForDeploy).toBe(false);
    expect(result.checkHomepageVisual).toBe(true);
    expect(result.deployableFiles).toEqual([]);
    expect(result.controlFiles).toEqual(['src/pages/homepage-visual-baseline.e2e.spec.ts']);
  });

  it('runs exact release smoke and homepage visual checks for deployable Main changes', () => {
    const result = classifyProductionSmokeChanges({ files: ['src/pages/Home.page.vue', 'public/_headers'] });
    expect(result.shouldSmoke).toBe(true);
    expect(result.waitForDeploy).toBe(true);
    expect(result.checkHomepageVisual).toBe(true);
  });

  it('fails open when the changed-file scope is incomplete or truncated', () => {
    for (const input of [
      { files: [], complete: true },
      { files: ['strategy/roadmap.md'], complete: false },
      { files: Array.from({ length: 300 }, (_, i) => 'strategy/' + i + '.md') },
      { files: [null] },
    ]) {
      const result = classifyProductionSmokeChanges(input);
      expect(result.shouldSmoke).toBe(true);
      expect(result.waitForDeploy).toBe(true);
      expect(result.checkHomepageVisual).toBe(true);
    }
  });
});

describe('current Main resolution scopes smoke to changes since Verify', () => {
  it('skips a docs-only trigger and docs-only descendants', async () => {
    const triggerSha = '1'.repeat(40);
    const currentMainSha = '2'.repeat(40);
    const commits = {
      [triggerSha]: { files: ['strategy/roadmap.md'], parents: [] },
      [currentMainSha]: { files: ['ops/engineering-sessions/run.md'], parents: [{ sha: triggerSha }] },
    };
    const result = await resolveCurrentMainRelease({
      triggerSha,
      currentMainSha,
      fetchCommit: async sha => commits[sha],
      compareCommits: async () => ({
        status: 'ahead',
        files: [{ filename: 'ops/engineering-sessions/run.md', status: 'modified' }],
      }),
    });
    expect(result.shouldSmoke).toBe(false);
    expect(result.waitForDeploy).toBe(false);
  });

  it('runs the live homepage visual lane for a test-only Main commit without waiting for a deployment', async () => {
    const sha = '3'.repeat(40);
    const result = await resolveCurrentMainRelease({
      triggerSha: sha,
      currentMainSha: sha,
      fetchCommit: async () => ({
        files: ['src/pages/homepage-visual-baseline.e2e.spec.ts'],
        parents: [],
      }),
      compareCommits: async () => ({ status: 'identical' }),
    });
    expect(result).toMatchObject({
      deploySha: sha,
      waitForDeploy: false,
      shouldSmoke: true,
      checkHomepageVisual: true,
      supersededTrigger: false,
      compareStatus: 'identical',
    });
  });

  it('still runs when a later Main commit contains deployable files', async () => {
    const triggerSha = '1'.repeat(40);
    const currentMainSha = '2'.repeat(40);
    const commits = {
      [triggerSha]: { files: ['strategy/roadmap.md'], parents: [] },
      [currentMainSha]: { files: ['src/pages/Home.page.vue'], parents: [{ sha: triggerSha }] },
    };
    const result = await resolveCurrentMainRelease({
      triggerSha,
      currentMainSha,
      fetchCommit: async sha => commits[sha],
      compareCommits: async () => ({
        status: 'ahead',
        files: [{ filename: 'src/pages/Home.page.vue', status: 'modified' }],
      }),
    });
    expect(result.shouldSmoke).toBe(true);
    expect(result.waitForDeploy).toBe(true);
    expect(result.checkHomepageVisual).toBe(true);
  });
});
