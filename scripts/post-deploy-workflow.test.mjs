import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const workflowPath = fileURLToPath(new URL('../.github/workflows/post-deploy-seo-smoke.yml', import.meta.url));
const workflow = readFileSync(workflowPath, 'utf8');
const productionJob = workflow.split('\n  production-smoke:\n')[1] ?? '';

describe('post-deploy production checkout contract', () => {
  it('checks out the exact deployable SHA selected by the classifier, not the trigger commit', () => {
    expect(productionJob).toMatch(/uses: actions\/checkout@v4[\s\S]*?ref: \$\{\{ needs\.detect-site-changes\.outputs\.deploy_sha \}\}/);
    expect(productionJob).not.toMatch(/workflow_run\.head_sha \|\| github\.sha/);
  });

  it('uses the same classified deploy SHA for the Pages marker check', () => {
    expect(productionJob).toMatch(/TARGET_SHA: \$\{\{ needs\.detect-site-changes\.outputs\.deploy_sha \}\}/);
  });
});