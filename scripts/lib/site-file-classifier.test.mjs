import { describe, expect, it } from 'vitest';
import { isCrawlControlFile, isDeployableSiteFile } from './site-file-classifier.mjs';

describe('shared production deployment boundary', () => {
  it('does not treat the versioned SEO knowledge base as a website release', () => {
    for (const file of [
      'docs/seo/README.md',
      'docs/seo/PROFILE.md',
      'docs/seo/CONSTRAINTS.md',
      'docs/seo/skill/SKILL.md',
      'docs/seo/briefs/2026-12-09-numeronym-generator-post-freeze-review.md',
      'docs/seo/methodology/acceptance-2026-12-09-route-inventory.md',
    ]) {
      expect(isDeployableSiteFile(file), file).toBe(false);
    }
    expect(isDeployableSiteFile('src/seo/route-inventory.ts')).toBe(true);
    expect(isDeployableSiteFile('scripts/build-seo.mjs')).toBe(true);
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
      'scripts/seo-crawl-gate.mjs',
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
