# API Studio workspace semantics, production release reconciliation, and portfolio continuation

**Date:** 2026-11-30  
**Main merge SHA:** `13536d063f0f762d0539b1cbe63d59d2c0510e89`  
**Related:** [PR #358](https://github.com/yqh-core/dev-tools/pull/358), [Issue #356](https://github.com/yqh-core/dev-tools/issues/356), [Issue #303](https://github.com/yqh-core/dev-tools/issues/303)

## Delivered

PR #358 merged a page-level visually hidden H1, **API Studio request workspace**, inside the existing single `main` landmark in `src/pages/ApiStudio.page.vue`. The E2E test now asserts exactly one `main` and that the H1 is inside it. No request, environment, collection, relay, persistence, or privacy behavior changed.

Exact PR-head evidence:
- CI [#46427697193](https://github.com/yqh-core/dev-tools/actions/runs/46427697193): SUCCESS.
- Verify [#46427697125](https://github.com/yqh-core/dev-tools/actions/runs/46427697125): SUCCESS, 19/19 workflow steps; the dedicated API Studio browser suite completed 36/36.
- Cloudflare branch Preview for PR head `1ab12d4769f9535dee0a9709c6e2fc49b7cb0be6`: succeeded.

Merge-SHA `13536d0` deployments:
- [Cloudflare Pages: coderkit](https://github.com/yqh-core/dev-tools/runs/141944910570): SUCCESS.
- [Cloudflare Pages: apistudio](https://github.com/yqh-core/dev-tools/runs/141945506665): SUCCESS.

At the audit snapshot, Main-push CI [#46445785582](https://github.com/yqh-core/dev-tools/actions/runs/46445785582) and Verify [#46445785482](https://github.com/yqh-core/dev-tools/actions/runs/46445785482) remained IN_PROGRESS with no failed steps observed; the dedicated API Studio E2E step was still running. Re-poll before reporting terminal results. Pages deployment success is not a substitute for production route/relay smoke.

## Main smoke failure: evidence and diagnosis

Post-deploy smoke [#46427928664](https://github.com/yqh-core/dev-tools/actions/runs/46427928664) for trigger/current Main SHA `c21e4042c78ff7bb7a62b86c5c091a3f1e9a499f` failed before crawler-facing assertions.

The classifier selected target `2fecd81307b30b69e23c3eef5403ee8e0d7f74d1`; the actual Main Production homepage returned HTTP 200 and the expected H1, but served marker `27b50082e47798fa0aa613b9c51ba35d5f5e6a78` through all 20 polls. Exact Pages check for `27b5008` was SUCCESS ([#141877827888](https://github.com/yqh-core/dev-tools/runs/141877827888)). The workflow timed out after five minutes because marker equality failed. The SEO/canonical/robots/sitemap/route assertions did not run, so this is a deployment-identity classification/wait failure, not proof of a website content defect.

Classifier log named these as deployable files on `2fecd`:
- `scripts/lib/deployment-identity.mjs`
- `scripts/lib/deployment-identity.test.mjs`
- `scripts/post-deploy-workflow.test.mjs`

These are control-plane/test assets, not Main rendered-site inputs. PR #357 correctly added trigger-to-current-Main ancestry checks, but the current-trigger/non-superseded case still exposes a classifier boundary problem. Do not accept arbitrary newer markers. A safe recovery requires proof that target is ancestor of the live marker, the live marker is ancestor/equal to current Main, the exact Cloudflare `coderkit` check for the live SHA succeeded, and the live homepage marker, H1 and final URL all match, with Main revalidated during polling. Alternatively correct the classifier so only genuine Main deploy inputs select the wait target, with regression tests.

Issue #356 remains OPEN. The next post-merge Main smoke for `13536d0` must be inspected before closure.

## API Studio production boundary

The independent Pages deployment check for `13536d0` is SUCCESS, but the dedicated post-merge API Studio production smoke was not yet surfaced at this snapshot. The prior [#46427928556](https://github.com/yqh-core/dev-tools/actions/runs/46427928556) was triggered on documentation-only `c21e404`; its `production-smoke` job was SKIPPED. Its overall workflow state must not be mistaken for API Studio Production acceptance.

The research browser could not open the custom host during this inspection; this is an access/tool limitation, not a service outage claim. Wait for the dedicated exact-SHA production smoke and inspect its real terminal jobs/artifacts.

## Automation audit carry-forward

Live inventory still has two enabled schedules. Weekday Product UX QA's latest successful run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered only Main ETA Calculator #250 on 2026-11-27. Older API Studio run `3831f5e8-8a18-8323-8697-d84c8e89ed33` used a mocked relay and is not live relay evidence. API Studio Product Execution's latest actual run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically on 2026-11-29 with no deliverable; the older DigImg #41 result belongs to a different run. Weekly SEO Growth Review is absent from the live inventory; historical failure `ade0917c-4d2c-832a-a089-299479899fc3` generated no work. Keep the full run audit in `2026-11-30-long-term-roadmap-and-automation-audit.md`; do not alter current schedule IDs, timezone, cadence, or enabled state.

## P2 scope check

The current Collection Runner already renders run status (all passed / failures / cancelled / stopped early), request totals and pass/fail/not-run counts, assertion/script-test counts, per-request details and errors, cancel, Run again, Dismiss, and a redacted text report with copy/download actions. Its main task E2E verifies saved request and selected-environment reuse after reload. Avoid a duplicate summary/reuse feature. The next API Studio P2 change must follow a reproduced first-use or result-comprehension friction in #303 and must re-read `docs/api-studio/PM_SUPPORT_MATRIX.md` before scripting changes. Keep unsupported `pm.*` APIs fail-closed and the documented malicious-code sandbox residual explicit.

## Other release evidence and portfolio guardrails

The nine-target crawl audit [#46432789404](https://github.com/yqh-core/dev-tools/actions/runs/46432789404) succeeded (Main plus eight satellite targets; independent API Studio is not part of that matrix). Technical crawl QA is not GSC/AdSense growth evidence.

Keep the 10-site strategy: individual visual identities, shared UX/research/accessibility/content/release method, bot.abacus.ai-inspired restraint and color coordination adapted per brand, no portfolio-wide skin. Main remains task-first with five groups, API Studio flagship, API Debugger quick path and complete tools catalogue; don't reopen the homepage without a measured gap. Low-sample GSC/GA4/AdSense stays monitor-only. Preserve DigImg Windows Runner owner gate A-D, StreamPlay/IP Locator selective maintenance, Forge Notes editorial support, HOLD/MAINTAIN ONLY/FROZEN tiers, Issue #221 relay/account/capacity gates and Issue #219 naming/CNIPA UNKNOWN state. No Cloudflare account settings, WAF, Durable Object, billing, secrets or DNS changed here.

## Next queue

1. Re-poll Main-push CI and Verify to terminal status.
2. Inspect exact-SHA API Studio production smoke and real route/relay behavior.
3. Inspect the new post-merge Main smoke; if it fails, fix classifier/lineage tests and keep Issue #356 open. Close only on exact Main Production acceptance.
4. Resume #303 with one evidence-backed P2 slice; no speculative feature parity.


## TERMINAL FOLLOW-UP — 2026-11-30 23:19 Asia/Tokyo

This follow-up supersedes the pending states recorded at the earlier audit snapshot:

- **Merged Main commit `13536d0` CI:** [#46445785582](https://github.com/yqh-core/dev-tools/actions/runs/46445785582) COMPLETED SUCCESS.
- **Merged Main commit Verify:** [#46445785482](https://github.com/yqh-core/dev-tools/actions/runs/46445785482) COMPLETED SUCCESS.
- **Main Production smoke:** [#46446667540](https://github.com/yqh-core/dev-tools/actions/runs/46446667540) COMPLETED SUCCESS on exact SHA `13536d063f0f762d0539b1cbe63d59d2c0510e89`. Logs confirm exact Cloudflare Pages identity, homepage H1, canonical host, robots.txt, sitemap, legacy noindex, selected tool/guide routes, Googlebot/browser metadata parity and six social-card responses.
- **API Studio Production smoke:** [#46446667611](https://github.com/yqh-core/dev-tools/actions/runs/46446667611) COMPLETED SUCCESS on the same exact SHA. Logs confirm the custom production host homepage, privacy route and `/app/` noindex workspace; Playwright production assertions include seven canonical public routes, workspace exclusion from sitemap, empty-on-open/no-auto-send behavior and a 320px workspace viewport.
- **Nine-target production crawl:** [#46446667609](https://github.com/yqh-core/dev-tools/actions/runs/46446667609) COMPLETED SUCCESS; duplicate/recheck [#46447883707](https://github.com/yqh-core/dev-tools/actions/runs/46447883707) COMPLETED SUCCESS. This covers Main plus eight configured satellite targets; it is not product usage/indexing/revenue evidence and does not include API Studio's independent host.
- **Documentation PR #359 checks:** [CI #46447078483](https://github.com/yqh-core/dev-tools/actions/runs/46447078483) COMPLETED SUCCESS; [Verify #46447078499](https://github.com/yqh-core/dev-tools/actions/runs/46447078499) COMPLETED SUCCESS. The docs branch is green and ready to merge.
- **Lineage fix PR #360:** open as [#360](https://github.com/yqh-core/dev-tools/pull/360), branch `fix/proven-live-marker-lineage-20261130`. Its latest CI/Verify for head `14e75ee` were still running at this snapshot with no failures observed. It now adds the three smoke-helper/control files to the explicit non-deployable set, plus an ancestry + exact Pages-check fallback for later live markers. Do not mark #356 fixed until #360 checks, merge, and a real post-merge production smoke prove the docs/control-only case.

The PR #358 workspace semantic repair is therefore production-accepted. Main/API Studio release acceptance and the nine-target technical crawl are complete for SHA `13536d0`; no claim is made here about GSC traffic, AdSense revenue or all ten products being visually redesigned.
