# DigDevBox SEO execution checkpoint — 2026-12-12

**Current Main:** `f11f7fa1c98e738797ece80626696c16b51d154a` (PR #527 squash integration).  
**Scope:** existing DigDevBox main-site routes, SEO discovery checks and commercialization records only.

## Current Main integration update — 2026-12-12 15:40 UTC

- PR #527 exact head `55a4e0abb12cf08f0c501557b83ce6dd2916f118` merged as `f11f7fa1c98e738797ece80626696c16b51d154a`. Exact-head CI #48989992984 and independent Verify #48989992975 both SUCCESS. Main Chromium E2E, typecheck/build, SEO example coverage, crawler self-tests, responsive screenshots/uploads, artifact validation and aggregate Build all passed. CoderKit Preview for the exact candidate succeeded.
- Post-merge Main CI #48991761941: SUCCESS. Post-merge Main Verify #48991762046: IN PROGRESS at the latest poll; no post-merge Main completion or Production publish is claimed.
- PR #528 closed unmerged as superseded by #527. The exact #527 tree includes `.github/workflows/post-deploy-seo-smoke.yml` and `scripts/post-deploy-workflow.test.mjs`; the combined exact-head checks covered both.
- PR #517 pre-integration exact head `59c53409aad988d2350ae0f2ce0d836e5bcc55bd` had CI #48985160012 and Verify #48985159986 SUCCESS. Main then advanced, leaving that branch one commit behind and non-mergeable. A clean current-Main replacement branch is being prepared; no old-head result is reused for its eventual validation.
- Commercialization status unchanged: AdSense is BLOCKED on current owner-side Sites, Policy Center and Privacy & messaging / certified TCF CMP evidence (Issue #196); API Studio business/team packaging remains deferred pending demonstrated demand and security/retention/support/cost design (Issue #303); JSON Workspace stays free/local-first/no-account, with saved-workspace continuity an unvalidated hypothesis.
- Scope remains main-site only. No new routes/guides, S1′ protected copy, canonical/robots/Sitemap/locale policy, ads/consent, payment/account/storage, Production settings or spend changed. No traffic, GSC, GA4, Bing performance, rankings, search-performance or analytics data was accessed.


## Latest continuation — 2026-12-12

- #517 is current-head CI-successful at `59c53409aad988d2350ae0f2ce0d836e5bcc55bd`; CI #48985160012 SUCCESS. Verify #48985159986 remains in progress on Main Chromium E2E; no predecessor result is substituted.
- #527 (`d5160819...`) and #528 (`838501f5...`) have successful exact-head CI/Verify, with respectively 490 and 445 Main Chromium tests. Their 28 + 2 changed paths do not overlap. A combined tree based on latest Main `c414078...` has been prepared as commit `62d2e010ec1f4518a35cffa07a27aa5fed47092a`, with parent history retaining both PR heads and current Main. It is not yet attached to a branch, so no CI/Verify has started on it.
- This prepared tree now contains six additional, source-audited P1 existing-route acceptance specs: Image Compressor, Images to PDF, Text Diff, RSA Key Pair Generator, WHOIS/RDAP Lookup and Open Graph Meta Generator. They are wired into the existing Main Verify selection and ownership manifest; one non-secret responsive screenshot artifact group is added. RSA's generated private key is expressly excluded from screenshots.
- The combined candidate does not add routes or guides, edit S1′ page copy, change canonical/robots/Sitemap/locale policy, change production or analytics configuration, or request AdSense review.
- AdSense remains blocked on current owner-side Sites, Policy center and Privacy & messaging / TCF CMP evidence in Issue #196. The repository's GA4 analytics prompt is not evidence of AdSense CMP state.
- JSON Workspace remains full free/local-first/no-account; API Studio's paid team route remains a future hypothesis pending demonstrated demand and the required server-side security/retention/support/cost model.
- No traffic, GSC, GA4, Bing performance, ranking, search-performance or analytics data was accessed. No merge or Production deployment is claimed.

## Scope and release boundaries

- Do not start the combined branch or its exact-head validation until PR #517's current Main Chromium cohort reaches terminal status. Keep one shared browser cohort at a time.
- After #517 terminates, attach the prepared commit to #527's branch only with a non-force expected-head lease, then run CI and independent Verify on the exact new head. Close #528 as superseded only after verifying the combined tree contains its two files and PR #527 points to the combined commit.
- Do not merge or deploy without all exact-head/release checks and the repository's separate production gate.
- Preserve S1′ editorial freeze and the current canonical URL inventory. No thin/doorway pages or keyword volume claims.
- Continue to avoid traffic, GSC, GA4, Bing, rank, search-performance and analytics queries.

---


## Owner constraints retained

- Do not query or report traffic, Google Search Console, GA4, Bing performance, rankings, search-performance reports or analytics.
- Keep S1′ protected titles, H1s, descriptions, body, FAQs, examples and locale copy frozen.
- Prefer source-backed improvements to existing canonical routes; do not add thin pages or grow the directory for keyword coverage.
- Keep img.digdevbox.com and other subdomains/repositories outside this main-site workstream.
- No production deployment, payment provider, paid spend, AdSense review, new ad placements or changes to consent/configuration are authorized by this record.

## Active GitHub work

| PR | Current head / state | Current decision |
|---|---|---|
| [#510](https://github.com/yqh-core/dev-tools/pull/510) | Merged as be619a5bc04915e5ed2778bab3eea04588001608 on 2026-12-12; pre-merge exact-head CI, Verify and Pages Preview checks succeeded. | Integrated: four standalone tools no longer receive fabricated related-tool links. The combined Main deployment is being checked by the post-deploy smoke workflow. |
| [#512](https://github.com/yqh-core/dev-tools/pull/512) | Merged as b06ca5af44a727d961cfb5579549915eaae51211 on 2026-12-12; pre-merge exact-head CI, Verify (439 Chromium tests) and Pages Preview checks succeeded. | Integrated: obsolete Verify events are skipped, with current-Main confirmation after the deployment wait. Post-merge Main CI, Verify and deployment smoke are in progress. |
| [#514](https://github.com/yqh-core/dev-tools/pull/514) | 1ec87bbe75ef1a937e75b2ca20de322eaf3233da; latest tip uses [skip ci], with no checks on that exact head. | Existing Unix Timestamp and PDF Signature Checker acceptance changes; NOT REVALIDATED on latest tip. Parent-head results are not substituted. |
| [#515](https://github.com/yqh-core/dev-tools/pull/515) | 36c6aafe095eed4c035803973bb3779a543ab64a; latest tip uses [skip ci], with no checks on that exact head. | Seven existing-route acceptance and homepage static-discovery guard; NOT REVALIDATED on latest tip. Parent-head results are not substituted. |
| [#517](https://github.com/yqh-core/dev-tools/pull/517) | 5e18f7a4d0f295a04bbc1ac81a47cb1ff499fc35 before this checkpoint's documentation update. | Draft documentation/README checkpoint. The canonical README generator change is deliberately not executed or validated; keep Draft until a separate validation is completed. |
| [#518](https://github.com/yqh-core/dev-tools/pull/518) | Fixed lint import order in new head 485b72e54e438b53764a00d5fa3ba899debad04e. | The previous exact-head CI failed only on sort-imports for LinkTooLargeError. The import order was corrected. New exact-head CI and independent Verify were in progress when this checkpoint was written; do not call it green, mergeable or production-released until they complete successfully. |

No stale workflow result, Preview pass, parent-head run or old Main commit is treated as validation for a newer head.

## Product and commercialization decision

The existing JSON Workspace remains a complete free, local-first editor/workbench. Its source-confirmed differentiation is the linked multi-step workflow, not a basic formatter. The current pipeline has state-file import/export and a URL-fragment share mechanism; it does not have cloud sync, server-backed collections, named persistent workspaces, version history, access-controlled shares or collaboration.

- Keep the free core useful without account creation.
- Treat optional saved-workspace continuity as a candidate hypothesis only; no user willingness-to-pay evidence or recurring pain has been established.
- Do not add a paywall to current local editing, remote data storage, accounts, checkout or subscription until repeated concrete workflow evidence and a privacy/security/support design exist.
- AdSense remains blocked on current owner-side Sites and Policy Center evidence tracked by [Issue #196](https://github.com/yqh-core/dev-tools/issues/196). Historical screenshots, ads.txt presence and missing report rows do not establish current approval. Do not request review based on them.
- No DigDevBox price, provider, entitlement, paid conversion, revenue or payment readiness is established.

The detailed decision is recorded in [main-site commercialization execution — 2026-12-12](../commercialization/main-site-commercialization-execution-2026-12-12.md) and the source/competitor inventory in [JSON Workspace commercial position — 2026-12-12](../market-research/json-workspace-commercial-position-2026-12-12.md).

## Technical crawl boundary

The latest saved crawl is a representative 50-page sample from 2026-12-10, not a complete crawl of all tool routes. It found HTTP 200 and one H1 for the pages in that sample, with no broken internal links, redirect chains or duplicate H1s reported within that limited sample. Its 50-page limit was reached. Do not repeat a sitewide crawl without a concrete code/indexability/rendering question that the result can resolve.

## Next execution order

1. Finish the exact-head CI and Verify cycle on PR #518 after the import-order correction; inspect the final checks and browser evidence before any integration decision.
2. Preserve #510 and #512 exact-head green evidence; do not treat either as merged or Production-released. Their runtime changes remain separately release-gated.
3. Revalidate #514 and #515 only as part of a deliberate combined browser-validation cohort, not by replaying individual tiny runs or borrowing parent-head results.
4. Keep #517 Draft until the README generator is exercised by its required tests/build review; documentation-only [skip ci] status is not execution validation.
5. Keep the free JSON Workspace and defer remote continuity, pricing and payment until actual repeated-user-job evidence exists.
6. Resolve AdSense only after owner-side current Sites and Policy Center evidence is supplied; do not substitute analytics or stale screenshots.

## Evidence classification

- **VERIFIED:** GitHub repository metadata, PR heads, exact check states described above, source branch changes and the observed lint failure/fix.
- **IN PROGRESS:** new exact-head CI/Verify for PR #518 at the time of writing.
- **RECOMMENDATION:** preserve the free local-first core and gate monetization on concrete recurring value.
- **BLOCKED:** current AdSense account status; current user willingness to pay; Production integration/release authorization.
- **NOT ESTABLISHED:** SEO lift, paid conversion, DigDevBox price, revenue or market demand.

No traffic, Search Console, Analytics, ranking or search-performance data was requested or used for this checkpoint. No paid tool, external spend, ad review, payment setup, production deployment, DNS/Cloudflare change, protected page-copy edit or new URL was made.


## README link output check — 2026-12-12

A static inspection of the generated-tools block in the branch README found 121 tool links. All 121 use the canonical https://www.digdevbox.com host and a trailing-slash route; no host/path normalization mismatch was found in the current README output.

This is a static-output check only. The README generator itself was not executed: an isolated repository clone could not be obtained because the execution environment could not resolve github.com. Therefore the build-time scripts/sync-readme.mjs --check remains the required pending validation for PR #517. Do not mark the generator change validated from this static check.


## Main integration update — 2026-12-12

- PR #510 merged to Main as be619a5bc04915e5ed2778bab3eea04588001608.
- PR #512 merged to Main as b06ca5af44a727d961cfb5579549915eaae51211. Main now contains both changes.
- Main CI #48831259099 completed SUCCESS. Main Verify #48831259173 remains in progress. Post-deploy SEO smoke #48831261713 FAILED its exact Production identity gate: after 6 live-marker probes / about 60 seconds, the homepage still exposed build SHA 8f35f01861355c65fac28dd29799627dba6d07b5, while latest deployable Main was b06ca5af44a727d961cfb5579549915eaae51211. H1 `Tools for real developer tasks.` and final URL `https://www.digdevbox.com/` matched, but no new Production build was proven. This is not a confirmed page-content regression.
- The SEO production crawl workflow run #48831261999 correctly classified the earlier be619a Verify event as superseded after Main advanced to b06ca5, then skipped that stale event. The current Main Verify result is the only event allowed to classify the new crawl; this avoids crawling an outdated intermediate Main commit.
- The current integration has not queried traffic, GSC, GA4, Bing, rankings or analytics. The SEO production crawl is a technical URL/content/metadata check only.

PR #518 has a corrected exact head 485b72e54e438b53764a00d5fa3ba899debad04e. Its import-order lint failure is fixed and the new exact-head CI/Verify runs remain in progress. The branch was authored against the pre-integration Main baseline above; do not merge until checks finish and GitHub confirms the current merge state.


## Production identity diagnosis — 2026-12-12

### Exact observations

- PR #510 merge SHA: be619a5bc04915e5ed2778bab3eea04588001608. Its check-run list contained an in-progress `Cloudflare Pages: apistudio` check but no `Cloudflare Pages: coderkit` check.
- PR #512 merge SHA / current Main: b06ca5af44a727d961cfb5579549915eaae51211. At the latest check-run query, no Cloudflare Pages check was attached to this SHA.
- Historical known-good Main SHA 41612f5b95a7bde797c317a689590aec9afc32d3 had both exact-SHA `Cloudflare Pages: coderkit` and `Cloudflare Pages: apistudio` completed successfully (App ID 85455).
- Main CI on b06ca5af: SUCCESS. Main Verify: still IN PROGRESS at the latest check.
- Post-deploy SEO smoke #48831261713: FAILED in the superseded-trigger path after six live Homepage marker probes (about 60 seconds). The live marker was still 8f35f01861355c65fac28dd29799627dba6d07b5 while latest deployable Main was b06ca5af44a727d961cfb5579549915eaae51211. The homepage H1 and final canonical host URL matched expected values; only release identity/ancestry was unproven.
- SEO crawl run #48831261999: the old be619 event was correctly skipped as superseded. It did not run the current Main crawl.

### Release-gate interpretation

This does **not** prove a content regression or that Production has deployed either merge. A crawler-facing success cannot be claimed without the exact live build identity. The missing exact CoderKit check on the two merge SHAs and the still-old live marker require the Cloudflare `coderkit` Pages Production project to be checked for:
- Production branch = `main`;
- Build watch paths include the relevant `src/seo/**` build inputs and any required SEO asset/template generators;
- the Main commit actually produced a Production deployment with its immutable commit hash and successful deploy stage.

No Cloudflare Pages account credential/management connector was available in this session, so project settings, build-watch paths, notification policies, tokens, DNS and Pages deployment configuration were not changed. Do not infer the cause from the missing check-run alone.

### Bounded wait observation

Issue [#400](https://github.com/yqh-core/dev-tools/issues/400) already records a real Main release where the exact `Cloudflare Pages: coderkit` check needed 36 unsuccessful observations before completing, with roughly 6m28s from first to final observation. The current superseded-trigger branch polls the homepage marker only six times at 10-second intervals, then fails. The non-superseded branch already has a 90-attempt exact-check wait. This mismatch is now recorded for a narrowly scoped gate correction: preserve all exact SHA/ancestry/current-Main fail-closed assertions, and do not replace the poller with an unproven check_run event path. The existing Issue #400 requires three comparable releases before making statistical polling-efficiency claims; none are made here.

## Current validation and release holds

- PR #518 corrected head `485b72e54e438b53764a00d5fa3ba899debad04e`: CI SUCCESS, independent Verify SUCCESS, and Cloudflare Pages coderkit + apistudio Preview checks SUCCESS. GitHub now reports `mergeable=true`, `mergeable_state=clean`. The branch is based on pre-integration Main 8f35f018 and is two commits behind current Main; changed files are limited to the JSON Workspace state-link implementation/tests and its reliability note. Hold merge until the current Main Verify run #48831259173 and production smoke run #48831261713 finish, to avoid advancing Main during the active browser validation.
- PR #517 remains Draft. The README script still requires a real `pnpm build:main` / `scripts/sync-readme.mjs --check` execution; static inspection of 121 generated README links is not a substitute.
- Do not treat the two code merges as Production release confirmation. Do not request a Search Console inspection, AdSense review, or payment setup on the basis of these checks.


## Production smoke recovery — 2026-12-12

The first superseded-trigger smoke attempt failed before Cloudflare finished its Pages build. A retry was performed only after the exact Main deployment check completed successfully.

- Cloudflare `Cloudflare Pages: coderkit` check for Main SHA `b06ca5af44a727d961cfb5579549915eaae51211`: **SUCCESS**, completed at 2026-12-11 17:05:27 UTC (Cloudflare App ID 85455; latest commit displayed as b06ca5a).
- First post-deploy smoke attempt #48831261713 (attempt 1): failed after six 10-second homepage marker probes; the live marker was still the previous `8f35f018` build.
- The same workflow's failed Production smoke job was rerun as attempt 2 after the exact Cloudflare check succeeded. Job `150150579094` completed all steps successfully:
  - Exact live marker and ancestry accepted for `b06ca5af44a727d961cfb5579549915eaae51211`.
  - Production homepage H1, canonical host, robots.txt and sitemap.xml passed.
  - Legacy archive noindex checks and selected crawler-facing landing routes passed.
  - Six route-specific 1200×630 social cards returned HTTP 200 with correct metadata and unique URLs.
  - Unit Converter production route/content passed.
  - Crontab Generator production route and five-field Unix contract passed.
  - Both apex and www production hosts served the enforcing CSP and no Preview-only Report-Only header.
- The retry's smoke job steps all completed successfully. The workflow run was still finalizing at the latest poll; do not label the whole workflow terminal SUCCESS until GitHub reports that terminal state.
- The original stale Verify event was therefore recovered against the current Main release; this was not a second deployment, a code change or a traffic/analytics review.

### Superseded-branch retry correction

The current superseded-Verify branch uses 6 × 10-second live-marker probes while the standard exact Cloudflare check path uses up to 90 × 10-second attempts. The exact Coderkit deployment was completed 4m27s after the first post-deploy run started, so the 60-second superseded branch could not cover the observed provider build interval. Align that branch with the existing 90-attempt bounded wait, preserving exact SHA, Main ancestry, no-cache live-marker and fail-closed checks. Keep this as one focused workflow/test PR after the currently running Main and JSON Workspace Verify lanes finish; do not change the polling interval or claim provider-build savings from this sample.

The latest Main Verify `#48831259173` and PR #518 independent Verify `#48830565504` were still running when this section was recorded. No additional browser-validation cohort was started.


### Latest run-state poll — 2026-12-12

- Cloudflare Pages `coderkit` exact Main check on b06ca5af: SUCCESS at 17:05:27 UTC.
- Post-deploy smoke Production job `150150579094` on retry attempt 2: **SUCCESS**. It accepted the exact live build SHA b06ca5af and passed crawler-facing route/metadata checks, six social-card responses, Unit Converter, Crontab Generator, legacy noindex and enforcing CSP. The parent workflow still has its separate `production-homepage-visual` job in progress, so the full workflow is not yet reported terminal SUCCESS.
- PR #518 exact CI + Verify + both Pages Preview checks: SUCCESS; GitHub reports clean mergeability. Do not merge during current Main Verify.


## JSON Workspace branch alignment — 2026-12-12

PR #518's exact-head CI, independent Verify and both Pages Preview checks passed, and GitHub reported the old PR mergeable. However, its branch was based on the prior Main `8f35f018`, not current Main `b06ca5af`. In accordance with the repository's no-stale-branch integration rule, the same five changed files were transplanted into one commit on a clean branch from current Main:

- New branch: `fix/json-workspace-state-import-bounds-main-20261212`
- New current-Main-based commit: `de2413f9c1e3fa732aa1afe1937510dccf9f5a79`
- Compare against current Main: exactly 1 commit ahead, 0 behind; exactly the five intended JSON Workspace source/test/evidence files differ.
- No tests have yet been run on the new Main-based head. Do not reuse old PR checks as evidence for the new SHA. Open the replacement PR and run exact-head CI/Verify only after current Main Verify #48831259173 reaches a terminal result, so there is no competing full browser-validation cohort.


## Next current-Main product-quality candidates — 2026-12-12

Two clean one-commit branches were prepared from current Main `b06ca5af44a727d961cfb5579549915eaae51211`; neither branch has been opened as a PR or validated yet, and no prior-branch check is being reused:

| Candidate | Branch / head | Scope | Integration gate |
|---|---|---|---|
| JSON Workspace state import/pipeline bound | `fix/json-workspace-state-import-bounds-main-20261212` / `de2413f9c1e3fa732aa1afe1937510dccf9f5a79` | Five files: existing workspace state import/export/link size bounds, 64-step cap, tests and evidence. Compare: 1 commit ahead, 0 behind current Main. | Open replacement PR and run exact-head CI/Verify after current Main Verify completes. |
| RMB Uppercase range/precision correctness | `fix/rmb-uppercase-range-precision-main-20261212` / `7c4f848f6d2bb165cb6bcf5d8f2129647269a6e8` | Seven files: existing model/UI, 16-digit integer / 2-decimal precision validation, unit/browser tests and Verify registration. No new route or protected SEO copy. Compare: 1 commit ahead, 0 behind current Main. | Prior branch `f75f5506` had passing exact-head CI/Verify and Pages previews, but its checks are NOT reused for this current-Main head. Open PR and rerun exact-head checks in the next validation cohort. |

Current Main Verify `#48831259173` remains in its single broad Chromium E2E step. Do not open either PR until that run reaches a terminal state; this prevents competing full browser-validation cohorts. The old PR #518/#513 branches remain untouched until the current-Main replacement PRs pass and are integrated.


## Bounded deployment-wait correction prepared — 2026-12-12

A focused Main-based branch is prepared for the evidenced superseded-trigger timeout:

- Branch: `fix/post-deploy-seo-smoke-bounded-wait-main-20261212`
- Commit: `640754ed6bab475c20cf46bd1bb4f4131769fc7f`
- Compare against current Main b06ca5af: 1 commit ahead / 0 behind; exactly two files.
- `.github/workflows/post-deploy-seo-smoke.yml`: superseded-trigger live-marker poll increases from 6 to 90 attempts at the unchanged 10-second interval, matching the existing standard release-wait ceiling.
- `scripts/post-deploy-workflow.test.mjs`: assertion/name updated to require the 90-probe bound and retained 10-second interval.
- All fail-closed SHA, current Main, ancestry, live marker and no-cache checks remain unchanged. No check_run.completed shortcut is added.
- No PR or tests have been opened for this commit yet. Wait for current Main Verify #48831259173 to finish before opening any new full browser-validation PR.


## Main verification and replacement PR state — 2026-12-12

- Main CI run #48831259099: SUCCESS.
- Main independent Verify #48831259173: terminal SUCCESS; Main browser suite, all responsive evidence uploads, validation aggregate all passed. API Studio lane skipped by the main-site-only path classifier.
- Post-deploy SEO smoke #48831261713 attempt 2: terminal SUCCESS (the production-smoke job and separate homepage visual job both passed).
- Current-Main input-boundary validation is consolidated in [PR #519](https://github.com/yqh-core/dev-tools/pull/519):
  - Initial head `725d9f7f7942f0cb2ac73d5028d3c9e2e1f2a99e` failed the workflow ownership count because inherited action inventory still expected 16 checkout references; current Main actually has 17. The exact assertion was retained.
  - Updated head `68d43af3b7ce8c812efb91c4a52e2524e3cd406d` fixes the inventory to the observed 17. The classifier's 34 focused checks now pass (33 general ownership/SEO checks and the previously failing action inventory is being rechecked on the new head); the new exact CI run #48834502531 is active and Verify #48834502267 is queued/starting. Both Pages Preview outcomes remain pending at this poll.
  - Do not merge #519 until exact-head CI, independent Verify and both Pages Preview checks all pass and GitHub reports mergeable.
- Old PR #518 and #513 remain open as fallbacks only; their stale-base checks are not used for #519. Close them only after #519 has fully passed or been integrated.


## Latest PR #519 poll — 2026-12-12

- PR: https://github.com/yqh-core/dev-tools/pull/519
- Current exact head: `68d43af3b7ce8c812efb91c4a52e2524e3cd406d`; base Main: `b06ca5af44a727d961cfb5579549915eaae51211`.
- Exact-head CI run #48834502531: **SUCCESS** (Lint, worker lint/bundle, unit tests, type checks and build completed).
- Exact-head Verify run #48834502267: **IN PROGRESS**. Main validation has reached the broad Chromium E2E step; no failed steps observed at this poll. API Studio lane skipped by the main-site-only scope classifier.
- Exact classifier checks on both CI and Verify: SUCCESS.
- Cloudflare Pages `apistudio` check: IN PROGRESS. The current CoderKit Preview result has not yet been returned; therefore the two-Preview requirement is not complete.
- GitHub currently reports mergeable=true / mergeable_state=unstable while the required checks are active. **Do not merge** until the exact new head has CI, Verify, CoderKit + API Studio Preview success and mergeability is clean.
- The first head `725d9f7f` failed only because the shared workflow inventory still expected 16 checkout action references; the source-confirmed Main count is 17. The assertion was kept and corrected to 17 in current head `68d43af3`. No validation from the failed first head is reused.


## Continuation update — 2026-12-12 04:16 UTC

- Main baseline advanced through documentation-only PR [#526](https://github.com/yqh-core/dev-tools/pull/526), squash merge `d1f54ddbc1a0941228abfcad3038cab37376ff9b`. The merged research note records official competitor packaging evidence for JSON Hero, JSONata Studio, JSONPath Playground and FormatJSON. It explicitly classifies competitor offers as product-positioning evidence, not DigDevBox demand, willingness to pay or revenue.
- PR #525 remains open, not deployed: [existing-route acceptance and homepage discovery](https://github.com/yqh-core/dev-tools/pull/525), current branch head `32492b33ea1260fd3025fdf08b727e012ea48e4d`, based on prior Main `d2da3244b58313d0c434fad83c9086c567de767a`. The earlier exact-head CI/Verify found one padding lint error and one real 320px Unix Timestamp text-fit failure (489 Chromium passes, 1 failure); both have been corrected in the current candidate. The compact copyable field now styles the actual nested input at 12px, and the mobile test captures the converted value before asserting fit with a width-specific diagnostic. New exact-head CI, Verify and Pages checks were still in progress at this checkpoint; no parent-head validation is reused and no merge/deploy claim is made.
- Commercial decision unchanged: preserve the JSON Workspace free/local-first core; optional continuity remains a hypothesis only until repeated workflow pain is evidenced. No price, payment provider, checkout, paid entitlement, cloud storage or account system is approved. AdSense Issue #196 remains blocked on current owner-side Sites and Policy Center evidence; ads.txt or historical screenshots are not approval evidence.
- This continuation did not query traffic, Search Console, GA4, Bing performance, rankings, search-performance or analytics. No protected S1′ copy, route, sitemap, canonical, robots, consent, Cloudflare or Production configuration was changed.


## Follow-up correction — 2026-12-12 04:28 UTC

- Exact-head result for PR #525 completed: CI passed, API Studio validation passed, and Cloudflare Pages preview for apistudio and coderkit succeeded; Main Validation failed only on the 320px Unix Timestamp result-fit assertion. Browser measured 13-digit value width 132.3px against 116px available at 16px. This is a real UI defect, not a test-only issue.
- During follow-up, the old candidate branch became unavailable for further updates. PR #525 was closed as superseded, not merged. Its changes were carried forward to new PR [#527](https://github.com/yqh-core/dev-tools/pull/527), branch `fix/unix-timestamp-compact-input-20261212`. The shared `InputCopyable.vue` was restored to a valid Vue SFC structure and the compact rule now targets the actual nested native `.input` element. The E2E keeps one screenshot capture before the strict width assertion. Candidate head: `78d0178f35cbc7ebb44703b7e88e3fd1bc7eda37`.
- PR #527 currently has a mergeable branch but exact-head checks are not complete yet (Cloudflare Pages preview was still running at checkpoint time). Do not merge or deploy until CI, main validation, API Studio validation and required previews complete successfully.
- No production configuration, protected S1′ copy, sitemap, canonical, robots, ads or payment settings changed. No traffic or analytics were queried.
