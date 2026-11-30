import { describe, expect, it } from 'vitest';
import { findLatestDeployableCommit } from './detect-post-deploy-release.mjs';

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
