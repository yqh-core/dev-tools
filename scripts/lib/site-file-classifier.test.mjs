import { describe, expect, it } from 'vitest';
import { isCrawlControlFile, isDeployableSiteFile } from './site-file-classifier.mjs';

describe('shared production deployment boundary', () => {
  it('does not treat SEO knowledge-base documents as a site deployment', () => {
    for (const file of [
      'docs/seo/README.md',
      'docs/seo/PROFILE.md',
      'docs/seo/CONSTRAINTS.md',
      'docs/seo/skill/SKILL.md',
      'docs/seo/methodology/next-execution-backlog-2026-12-08.md',
      'docs/seo/briefs/2026-12-09-numeronym-generator-post-freeze-review.md',
    ]) {
      expect(isDeployableSiteFile(file), file).toBe(false);
    }
    // Do not turn this into a blanket docs/** exclusion.
    expect(isDeployableSiteFile('docs/site-copy/landing-page.md')).toBe(true);
    expect(isDeployableSiteFile('src/seo/routes.ts')).toBe(true);
    expect(isDeployableSiteFile('scripts/build-seo.mjs')).toBe(true);
  });

  it('treats source-tree tests and repository node checks as non-deployable', () => {
    for (const file of [
      'src/tools/json-viewer/json-viewer.e2e.spec.ts',
      'src/tools/password-generator/password-generator.e2e.spec.ts',
      'src/tools/uuid-generator/uuid-generator.e2e.spec.ts',
      'src/tools/regex-memo/regex-memo.e2e.spec.ts',
      'src/tools/example/example.service.test.ts',
      'src/tools/example/example.e2e.ts',
      'scripts/workflow-action-runtime.node-check.mjs',
      'scripts/another-helper.test.mjs',
    ]) {
      expect(isDeployableSiteFile(file), file).toBe(false);
    }
    for (const file of [
      'src/tools/json-viewer/json-viewer.vue',
      'src/tools/password-generator/password-generator.tool.vue',
      'src/tools/uuid-generator/uuid-generator.vue',
      'src/tools/regex-memo/regex-memo.vue',
      'src/seo/routes.ts',
      'scripts/build-seo.mjs',
      'scripts/legacy-noindex.mjs',
      'locales/en.yml',
      'public/_headers',
    ]) {
      expect(isDeployableSiteFile(file), file).toBe(true);
    }
    // Fail closed for unrecognized paths rather than silently skipping new site inputs.
    expect(isDeployableSiteFile('src/features/new-runtime/unknown.ts')).toBe(true);
  });
  it('skips only explicit control-plane paths and project documentation', () => {
    for (const file of [
      '.github/workflows/verify.yml',
      'strategy/ROADMAP.md',
      'ops/engineering-sessions/session.md',
      'README.md',
      'CONTRIBUTING.md',
      'DEVELOPER_HANDOFF.md',
      'START_HERE.md',
      'product-api-studio/docs/first-request/index.html',
      'src/api-studio-product/entry.ts',
      'scripts/build-api-studio.mjs',
      'scripts/api-studio-seo.mjs',
      'scripts/detect-seo-production-crawl.mjs',
      'scripts/wait-for-seo-production-deploy.mjs',
      'scripts/seo-crawl-gate.mjs',
      'scripts/html-href-attributes.mjs',
      'scripts/detect-post-deploy-release.mjs',
      'scripts/lib/deployment-identity.mjs',
      'scripts/lib/deployment-identity.test.mjs',
      'scripts/post-deploy-workflow.test.mjs',
      'scripts/detect-api-studio-smoke.mjs',
      'scripts/detect-api-studio-smoke.test.mjs',
      'scripts/lib/site-file-classifier.mjs',
      'scripts/lib/deployment-polling.mjs',
  'scripts/lib/http-status-checker-production-smoke.mjs',
  'scripts/lib/http-status-checker-production-smoke.test.mjs',
      'scripts/lib/unit-converter-production-smoke.mjs',
      'scripts/lib/crontab-generator-production-smoke.mjs',
      'scripts/smoke-crontab-generator-production.mjs',
      'scripts/smoke-unit-converter-production.mjs',
      'scripts/unit-converter-production-smoke.node-check.mjs',
      'scripts/workflow-validation-ownership.check.mjs',
      'src/pages/homepage-visual-baseline.e2e.spec.ts',
      'src/tools/crontab-generator/cron-schedule.test.ts',
      'src/tools/crontab-generator/crontab-generator.e2e.spec.ts',
      'src/tools/pdf-merge/pdf-lib-test-adapter.fixture.mjs',
      'src/tools/pdf-merge/pdf-lib-test-adapter.fixture.d.mts',
    ]) {
      expect(isDeployableSiteFile(file), file).toBe(false);
    }
  });

  it('keeps every known site/build generator deployable', () => {
    for (const file of [
      'src/App.vue',
      'src/pages/Home.page.vue',
      'locales/en.yml',
      'locales/zh.yml',
      'scripts/build-main-or-api-studio.mjs',
      'scripts/build-seo.mjs',
      'scripts/build-main-or-api-studio.mjs',
      'scripts/build-dd-tokens.mjs',
      'scripts/legacy-canonical.mjs',
      'scripts/legacy-noindex.mjs',
      'scripts/lib/build-marker.mjs',
      'scripts/lib/build-marker.d.mts',
      'public/_headers',
      'functions/api/apiproxy.js',
    ]) {
      expect(isDeployableSiteFile(file), file).toBe(true);
    }
  });

  it('distinguishes crawler-only changes from deployment-producing build changes', () => {
    expect(isCrawlControlFile('.github/workflows/seo-production-crawl.yml')).toBe(true);
    expect(isCrawlControlFile('scripts/detect-seo-production-crawl.mjs')).toBe(false);
    expect(isCrawlControlFile('scripts/detect-seo-production-crawl.test.mjs')).toBe(false);
    expect(isCrawlControlFile('scripts/lib/site-file-classifier.mjs')).toBe(false);
    expect(isCrawlControlFile('scripts/lib/site-file-classifier.test.mjs')).toBe(false);
    expect(isCrawlControlFile('scripts/seo-crawl-gate.test.mjs')).toBe(false);
    expect(isCrawlControlFile('scripts/seo-crawl-gate.mjs')).toBe(true);
    expect(isCrawlControlFile('scripts/build-seo.mjs')).toBe(false);
    expect(isCrawlControlFile('scripts/lib/build-marker.mjs')).toBe(false);
  });

  it('waits for a deploy when control-plane and build files change together', () => {
    const files = [
      'scripts/seo-crawl-gate.mjs',
      'scripts/build-seo.mjs',
      'strategy/ROADMAP.md',
    ];
    const deployable = files.filter(isDeployableSiteFile);
    expect(deployable).toEqual(['scripts/build-seo.mjs']);
  });
});
