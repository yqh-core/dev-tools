import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const workflowPath = fileURLToPath(new URL('../.github/workflows/post-deploy-seo-smoke.yml', import.meta.url));
const workflow = readFileSync(workflowPath, 'utf8');
const productionJob = workflow.split('\n  production-smoke:\n')[1] ?? '';

describe('post-deploy production checkout contract', () => {
  it('checks out the classifier-proven current Main source for the smoke harness', () => {
    expect(productionJob).toMatch(/uses: actions\/checkout@v7.0.1[\s\S]*?ref: \$\{\{ needs\.detect-site-changes\.outputs\.current_main_sha \}\}/);
    expect(productionJob).not.toMatch(/workflow_run\.head_sha \|\| github\.sha/);
  });

  it('keeps the actual Production deployment identity separate from the test-harness checkout', () => {
    expect(productionJob).toMatch(/TARGET_SHA: \$\{\{ needs\.detect-site-changes\.outputs\.deploy_sha \}\}/);
    expect(productionJob).toMatch(/CURRENT_MAIN_SHA: \$\{\{ needs\.detect-site-changes\.outputs\.current_main_sha \}\}/);
  });
});

describe('post-deploy route build-marker parity contract', () => {
  it('accepts the proven live marker for control-only and manual smoke paths', () => {
    expect(productionJob).toContain('acceptedProductionBuildSha = liveSha;');
    expect(productionJob).toContain('acceptedProductionBuildSha = actualBuildSha;');
  });

  it('requires Googlebot and browser HTML for every priority route to match the accepted homepage build', () => {
    expect(productionJob).toContain('const botBuildSha = readBuildSha(bot.body);');
    expect(productionJob).toContain('const browserBuildSha = readBuildSha(browser.body);');
    expect(productionJob).toContain('botBuildSha !== acceptedProductionBuildSha');
    expect(productionJob).toContain('browserBuildSha !== botBuildSha');
    expect(productionJob).toContain('Production HTML build marker differs from the accepted homepage build');
    expect(productionJob).toContain("'/ipv4-subnet-calculator/'");
    expect(productionJob).toContain("'/phone-parser-and-formatter/'");
  });

  it('captures response-cache headers and bounded sequential probes before failing on mixed build markers', () => {
    expect(productionJob).toContain("'cf-cache-status'");
    expect(productionJob).toContain("'age'");
    expect(productionJob).toContain("'etag'");
    expect(productionJob).toContain("'last-modified'");
    expect(productionJob).toContain("'vary'");
    expect(productionJob).toContain("'cf-ray'");
    expect(productionJob).toContain('const sequentialProbes = [];');
    expect(productionJob).toContain("['normal-browser-repeat', browserUa]");
    expect(productionJob).toContain('await get(path, probeUa, 10_000)');
    expect(productionJob).toContain('Do not purge');
  });

  it('compares the exact accepted Pages deployment preview only as diagnostics while Production remains fail-closed', () => {
    expect(productionJob).toContain('acceptedCloudflarePreviewUrl = readCloudflareDeploymentPreviewUrl(cloudflareCheck, liveSha)');
    expect(productionJob).toContain('get(path, ua, 10000, acceptedCloudflarePreviewUrl)');
    expect(productionJob).toContain('get(path, browserUa, 10000, acceptedCloudflarePreviewUrl)');
    expect(productionJob).toContain('deploymentPreviewEvidence');
    expect(productionJob).toContain('Production HTML build marker differs from the accepted homepage build');
    expect(productionJob).toContain('throw new Error(path +');
  });

  it('runs the existing Phone Parser CSV browser regression against deployed Production', () => {
    const browserJob = workflow.split('production-homepage-visual:')[1] ?? '';
    expect(browserJob).toContain('src/tools/phone-parser-and-formatter/phone-parser-and-formatter.e2e.spec.ts');
    expect(browserJob).toContain('spreadsheet-safe and raw CSV exports');
  });
});

describe('post-deploy superseded-trigger contract', () => {
  it('passes the classifier-proven current Main identity into Production smoke', () => {
    expect(workflow).toMatch(/current_main_sha: \$\{\{ steps\.detect\.outputs\.current_main_sha \}\}/);
    expect(workflow).toMatch(/trigger_sha: \$\{\{ steps\.detect\.outputs\.trigger_sha \}\}/);
    expect(workflow).toMatch(/superseded_trigger: \$\{\{ steps\.detect\.outputs\.superseded_trigger \}\}/);
    expect(productionJob).toMatch(/CURRENT_MAIN_SHA: \$\{\{ needs\.detect-site-changes\.outputs\.current_main_sha \}\}/);
    expect(productionJob).toMatch(/SUPERSEDED_TRIGGER: \$\{\{ needs\.detect-site-changes\.outputs\.superseded_trigger \}\}/);
  });

  it('rechecks Main and bounds superseded-trigger recovery to the shared 90-probe ceiling', () => {
    expect(productionJob).toContain('/commits/main');
    expect(productionJob).toContain('Main advanced after release classification');
    expect(productionJob).toContain('attempts: 90');
    expect(productionJob).toContain('intervalMs: 10_000');
    expect(productionJob).toContain("Waiting for proven current Main Production marker (' + attempt + '/90):");
    expect(productionJob).toContain('assertLiveDeploymentIdentity');
    expect(productionJob).toContain('current Main Production marker');
  });

  it('keeps the exact coderkit SHA check and rejects any non-matching live marker', () => {
    expect(productionJob).toContain("item.head_sha === targetSha && item.name === 'Cloudflare Pages: coderkit'");
    expect(productionJob).toContain('readBuildSha(homepageHtml)');
  });

  it('reuses only the exact live SHA already accepted by exact or ancestry proof', () => {
    expect(productionJob).toContain('let acceptedProductionBuildSha = targetSha;');
    expect(productionJob).toContain('acceptedProductionBuildSha = identity.liveSha;');
    expect(productionJob).toContain('acceptedProductionBuildSha = homepageBuildSha;');
    expect(productionJob).toContain('actualBuildSha === acceptedProductionBuildSha');
    expect(productionJob).not.toContain('actualBuildSha === targetSha');
  });
});


it('rechecks Main and accepts only ancestry-proven non-deployable advances during either polling path', () => {
  expect(productionJob).toContain('async function assertMainIsStillCurrent()');
  expect(productionJob).toContain('await assertMainIsStillCurrent();');
  expect(productionJob).toContain('inspectNonDeployableMainAdvance');
  expect(productionJob).toContain('compareCommits(currentMainSha, observedMainSha)');
  expect(productionJob).toContain('Main advanced after release classification with deployable or unproven changes');
  expect(productionJob).toContain("error?.message?.startsWith('Main advanced after release classification')");
});


describe('post-deploy live marker lineage contract', () => {
  it('imports the fail-closed lineage verifier and compares target, live and current Main SHAs', () => {
    expect(productionJob).toContain('inspectProvenDescendantDeploymentIdentity');
    expect(productionJob).toContain('/compare/');
    expect(productionJob).toContain('/check-runs?per_page=100');
    expect(productionJob).toContain('Cloudflare Pages: coderkit');
    expect(productionJob).toContain('no deployable Main changes');
  });

  it('uses proven lineage for superseded, later-live and docs/control-only production paths', () => {
    expect(productionJob).toContain('requireTargetAncestor: true');
    expect(productionJob).toContain('requireTargetAncestor: false');
    expect(productionJob).toContain('proven-descendant-live-build-marker');
    expect(productionJob).toContain('Docs/control-only Verify commit cannot prove the current Production marker');
    expect(productionJob).toContain('assertMainIsStillCurrent');
  });

  it('does not accept an arbitrary different build marker without ancestry and exact Pages evidence', () => {
    expect(productionJob).toContain('liveSha: identity.liveSha');
    expect(productionJob).toContain('lineage.matches');
    expect(productionJob).toContain('both ancestry ranges contain no deployable Main changes');
    expect(productionJob).not.toContain('homepageBuildSha > targetSha');
    expect(productionJob).not.toContain('liveSha > targetSha');
  });
});


it('confirms the live marker after the target Pages check instead of accepting check completion alone', () => {
  const pagesSuccess = productionJob.indexOf("Cloudflare Pages deployment succeeded for exact commit");
  const liveProbe = productionJob.indexOf("const homepageResponse = await fetch(origin + '/', {", pagesSuccess);
  expect(pagesSuccess).toBeGreaterThan(-1);
  expect(liveProbe).toBeGreaterThan(pagesSuccess);
  expect(productionJob.slice(pagesSuccess, liveProbe)).not.toContain('return { done: true');
});


it('does not let a failed exact Pages check pass through the exact-marker path', () => {
  const failedCheckGate = productionJob.indexOf("if (check?.status === 'completed' && check.conclusion !== 'success')");
  const exactMarkerAcceptance = productionJob.indexOf("if (exactHomepageReady)");
  expect(failedCheckGate).toBeGreaterThan(-1);
  expect(exactMarkerAcceptance).toBeGreaterThan(failedCheckGate);
});


describe('post-deploy workflow avoids unrelated Main production runs', () => {
  it('retains the existing production-smoke job name but gates it on the exact release classifier', () => {
    expect(workflow).toMatch(/should_smoke: \$\{\{ steps\.detect\.outputs\.should_smoke \}\}/);
    expect(productionJob).toContain("if: ${{ needs.detect-site-changes.outputs.should_smoke == 'true' }}");
  });

  it('supports Production homepage visual checks selected by the release classifier', () => {
    expect(workflow).toMatch(/check_homepage_visual: \$\{\{ steps\.detect\.outputs\.check_homepage_visual \}\}/);
    expect(workflow).toContain("if: needs.detect-site-changes.outputs.check_homepage_visual == 'true' && needs.production-smoke.result == 'success'");
  });
});
