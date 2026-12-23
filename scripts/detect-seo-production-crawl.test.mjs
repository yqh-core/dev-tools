import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { classifyProductionCrawl, isDeployableSiteFile, isTargetCurrentMain } from './detect-seo-production-crawl.mjs';

describe('SEO production crawl change classification', () => {
  it('skips project-control documentation without waiting for a deployment', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_branch: 'main' },
      changedFiles: [
        'DEVELOPER_HANDOFF.md',
        'strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md',
        'ops/engineering-sessions/2026-11-30.md',
        'README.md',
      ],
    });

    expect(decision.shouldRun).toBe(false);
    expect(decision.waitForDeploy).toBe(false);
    expect(decision.deployableFiles).toEqual([]);
  });

  it('waits for the exact deployment when a product source, asset or locale changes', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_branch: 'main' },
      changedFiles: [
        'src/pages/Home.page.vue',
        'locales/en.yml',
        'public/social/home.png',
        'functions/api/example.js',
      ],
    });

    expect(decision.shouldRun).toBe(true);
    expect(decision.waitForDeploy).toBe(true);
    expect(decision.deployableFiles).toHaveLength(4);
    expect(decision.siteScope).toBe('main');
    expect(decision.siteMatrix.include.map(site => site.slug)).toEqual(['main']);
  });

  it('does not launch live crawls for classifier, detector or test-only changes', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_branch: 'main' },
      changedFiles: [
        'scripts/lib/site-file-classifier.mjs',
        'scripts/lib/site-file-classifier.test.mjs',
        'scripts/detect-seo-production-crawl.mjs',
        'scripts/detect-seo-production-crawl.test.mjs',
        'scripts/seo-crawl-gate.test.mjs',
      ],
    });
    expect(decision.shouldRun).toBe(false);
    expect(decision.siteScope).toBe('none');
    expect(decision.siteMatrix.include).toEqual([]);
  });

  it('keeps workflow orchestration changes Main-only and reserves full scope for shared crawl-gate changes', () => {
    const workflowChange = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_branch: 'main' },
      changedFiles: ['.github/workflows/seo-production-crawl.yml'],
    });
    const gateChange = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_branch: 'main' },
      changedFiles: ['scripts/seo-crawl-gate.mjs'],
    });

    expect(workflowChange.shouldRun).toBe(true);
    expect(workflowChange.waitForDeploy).toBe(false);
    expect(workflowChange.siteScope).toBe('main');
    expect(workflowChange.siteMatrix.include.map(site => site.slug)).toEqual(['main']);

    expect(gateChange.shouldRun).toBe(true);
    expect(gateChange.waitForDeploy).toBe(false);
    expect(gateChange.siteScope).toBe('all');
    expect(gateChange.siteMatrix.include).toHaveLength(9);
  });

  it('runs the IPv4 follow-up crawl after production smoke workflow changes, Main only', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_branch: 'main' },
      changedFiles: ['.github/workflows/post-deploy-seo-smoke.yml'],
    });

    expect(decision.shouldRun).toBe(true);
    expect(decision.waitForDeploy).toBe(false);
    expect(decision.siteScope).toBe('main');
    expect(decision.siteMatrix.include.map(site => site.slug)).toEqual(['main']);
    expect(decision.crawlControlChanged).toBe(true);
    expect(decision.deployableFiles).toEqual([]);
  });

  it('runs the crawl against current Production without a deployment wait for crawler-only changes', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_branch: 'main' },
      changedFiles: [
        '.github/workflows/seo-production-crawl.yml',
        'scripts/seo-crawl-gate.mjs',
        'scripts/detect-seo-production-crawl.mjs',
        'scripts/detect-seo-production-crawl.test.mjs',
      ],
    });

    expect(decision.shouldRun).toBe(true);
    expect(decision.waitForDeploy).toBe(false);
    expect(decision.crawlControlChanged).toBe(true);
  });

  it('waits for deployment-producing build scripts and build-marker helpers', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_branch: 'main' },
      changedFiles: [
        'scripts/build-seo.mjs',
        'scripts/build-main-or-api-studio.mjs',
        'scripts/lib/build-marker.mjs',
      ],
    });

    expect(decision.shouldRun).toBe(true);
    expect(decision.waitForDeploy).toBe(true);
    expect(decision.deployableFiles).toHaveLength(3);
  });

  it('waits when crawler controls and deployable product files change together', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_branch: 'main' },
      changedFiles: [
        '.github/workflows/seo-production-crawl.yml',
        'src/pages/Home.page.vue',
      ],
    });

    expect(decision.shouldRun).toBe(true);
    expect(decision.waitForDeploy).toBe(true);
  });

  it('skips a successful but superseded Main Verify event without waiting for an old deployment', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: {
        conclusion: 'success',
        head_branch: 'main',
        head_sha: 'a'.repeat(40),
      },
      currentMainSha: 'b'.repeat(40),
      changedFiles: ['src/tools/example/example.vue'],
    });

    expect(decision.shouldRun).toBe(false);
    expect(decision.waitForDeploy).toBe(false);
    expect(decision.siteScope).toBe('none');
    expect(decision.siteMatrix.include).toEqual([]);
    expect(decision.reason).toMatch(/superseded/);
  });

  it('continues a superseded Verify crawl only after the detector proves later Main commits are non-deployable', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: {
        conclusion: 'success',
        head_branch: 'main',
        head_sha: 'a'.repeat(40),
      },
      currentMainSha: 'b'.repeat(40),
      mainAdvanceComparison: {
        status: 'ahead',
        base_commit: { sha: 'a'.repeat(40) },
        merge_base_commit: { sha: 'a'.repeat(40) },
        total_commits: 1,
        commits: [{ sha: 'b'.repeat(40) }],
        files: [{ filename: 'docs/seo/checkpoint.md', status: 'modified' }],
      },
      changedFiles: ['src/tools/json-to-get-params/json-to-get-params.vue'],
    });

    expect(decision.shouldRun).toBe(true);
    expect(decision.waitForDeploy).toBe(true);
    expect(decision.siteScope).toBe('main');
    expect(decision.siteMatrix.include.map(site => site.slug)).toEqual(['main']);
    expect(decision.deployableFiles).toEqual(['src/tools/json-to-get-params/json-to-get-params.vue']);
  });

  it('rejects a superseded Verify event when the ancestry proof contains deployable changes', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: {
        conclusion: 'success',
        head_branch: 'main',
        head_sha: 'a'.repeat(40),
      },
      currentMainSha: 'b'.repeat(40),
      changedFiles: ['src/tools/example/example.vue'],
      mainAdvanceComparison: {
        status: 'ahead',
        base_commit: { sha: 'a'.repeat(40) },
        merge_base_commit: { sha: 'a'.repeat(40) },
        total_commits: 1,
        commits: [{ sha: 'b'.repeat(40) }],
        files: [{ filename: 'src/pages/Home.page.vue', status: 'modified' }],
      },
    });

    expect(decision.shouldRun).toBe(false);
    expect(decision.siteScope).toBe('none');
  });

  it('uses the shared fail-closed ancestry verifier before accepting a superseded Verify event', () => {
    const detector = readFileSync(
      new URL('./detect-seo-production-crawl.mjs', import.meta.url),
      'utf8',
    );
    expect(detector).toContain('inspectNonDeployableMainAdvance');
    expect(detector).toContain('/compare/\' + source.head_sha + \'...\' + currentMainSha');
    expect(detector).toContain('comparison: mainAdvanceComparison');
  });

  it('loads the current Main detector for workflow_run events so stale commits can self-skip', () => {
    const workflow = readFileSync(
      new URL('../.github/workflows/seo-production-crawl.yml', import.meta.url),
      'utf8',
    );

    expect(workflow).toContain("ref: ${{ github.event.workflow_run.head_branch == 'main' && 'main' || github.sha }}");
    expect(workflow).not.toContain("ref: ${{ github.event.workflow_run.head_branch == 'main' && github.event.workflow_run.head_sha || github.sha }}");
    const newline = String.fromCharCode(10);
    const waitJob = workflow.split('  wait-for-deploy:' + newline)[1]?.split(newline + '  crawl:')[0] ?? '';
    const crawlJob = workflow.split(newline + '  crawl:')[1] ?? '';
    expect(waitJob).toContain('target_is_current: ${{ steps.wait.outputs.target_is_current }}');
    expect(waitJob).toContain('id: wait');
    // The wait logic is isolated in a Node helper and always runs from current Main.
    expect(waitJob).toContain('ref: main');
    expect(waitJob).toContain('run: node scripts/wait-for-seo-production-deploy.mjs');
    expect(crawlJob).toContain('needs: [detect-site-changes, wait-for-deploy]');
    expect(crawlJob).toContain("needs.wait-for-deploy.outputs.target_is_current == 'true'");
    expect(crawlJob).not.toContain('confirm-current-main');
  });

  it('rejects a crawl target when Main advances during the deployment wait', () => {
    const targetSha = 'a'.repeat(40);
    const currentMainBeforeWait = targetSha;
    const currentMainAfterWait = 'b'.repeat(40);

    expect(isTargetCurrentMain(targetSha, currentMainBeforeWait)).toBe(true);
    // Simulate Main advancing after the initial check but before deployment completes.
    expect(isTargetCurrentMain(targetSha, currentMainAfterWait)).toBe(false);
    expect(isTargetCurrentMain(targetSha, '')).toBe(false);
  });

  it('skips failed Verify runs and successful runs from non-main branches', () => {
    const failed = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'failure', head_branch: 'main' },
      changedFiles: ['src/pages/Home.page.vue'],
    });
    const preview = classifyProductionCrawl({
      eventName: 'workflow_run',
      source: { conclusion: 'success', head_branch: 'feature/home-copy' },
      changedFiles: ['src/pages/Home.page.vue'],
    });

    expect(failed.shouldRun).toBe(false);
    expect(failed.waitForDeploy).toBe(false);
    expect(preview.shouldRun).toBe(false);
    expect(preview.waitForDeploy).toBe(false);
  });

  it('runs the scheduled weekly crawl across all nine sites while manual defaults remain Main-only', () => {
    const scheduled = classifyProductionCrawl({ eventName: 'schedule' });
    expect(scheduled.shouldRun).toBe(true);
    expect(scheduled.waitForDeploy).toBe(false);
    expect(scheduled.siteScope).toBe('all');
    expect(scheduled.siteMatrix.include).toHaveLength(9);
    expect(scheduled.siteMatrix.include.map(site => site.slug)).toEqual([
      'main', 'digimg', 'ip-locator', 'streamplay', 'tts-reader',
      'imageforge', 'forge-notes', 'fangdai', 'geek-typing',
    ]);

    for (const eventName of ['workflow_dispatch', 'push']) {
      const decision = classifyProductionCrawl({ eventName });
      expect(decision.shouldRun).toBe(true);
      expect(decision.waitForDeploy).toBe(false);
      expect(decision.siteScope).toBe('main');
      expect(decision.siteMatrix.include.map(site => site.slug)).toEqual(['main']);
    }
  });

  it('allows the full nine-site audit only through explicit manual selection', () => {
    const decision = classifyProductionCrawl({
      eventName: 'workflow_dispatch',
      requestedScope: 'all',
    });
    expect(decision.shouldRun).toBe(true);
    expect(decision.waitForDeploy).toBe(false);
    expect(decision.siteScope).toBe('all');
    expect(decision.siteMatrix.include).toHaveLength(9);
  });

  it('rejects an unsupported manual crawl scope instead of widening silently', () => {
    expect(() => classifyProductionCrawl({
      eventName: 'workflow_dispatch',
      requestedScope: 'unknown',
    })).toThrow(/Unsupported manual crawl scope/);
  });

  it('keeps explicit production file boundaries rather than treating every Markdown file as a deployment', () => {
    expect(isDeployableSiteFile('src/pages/Home.page.vue')).toBe(true);
    expect(isDeployableSiteFile('locales/zh.yml')).toBe(true);
    expect(isDeployableSiteFile('product-api-studio/docs/first-request/index.html')).toBe(false);
    expect(isDeployableSiteFile('src/api-studio-product/entry.ts')).toBe(false);
    expect(isDeployableSiteFile('strategy/README.md')).toBe(false);
    expect(isDeployableSiteFile('ops/runbook.md')).toBe(false);
    expect(isDeployableSiteFile('DEVELOPER_HANDOFF.md')).toBe(false);
  });
});
