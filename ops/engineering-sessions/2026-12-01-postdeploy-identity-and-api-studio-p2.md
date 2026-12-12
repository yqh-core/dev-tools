# API Studio latest delivery — 2026-12-01 after PR #380 Production acceptance

**Current Main:** e89d5613f6d6c522f947f0c177d6ce223225b366.

## PR #380 — reopen requests from Collection Runner results

- Merged as e89d5613f6d6c522f947f0c177d6ce223225b366 from tested head 458198bac8a159957afe889da92dc6284493f345.
- Exact-head CI #46611721283 and Verify #46611721230 SUCCESS; both CoderKit and API Studio Preview checks SUCCESS.
- PASS / FAIL / NOT SENT results reopen the exact saved request, expand nested ancestors, select/focus the row and load the editor without sending, running scripts, clearing the report or creating a new request.
- If a request has since been deleted, its historical result remains visible with an explicit unavailable state.
- Inline rename now updates the selected editor draft so a later save cannot restore the previous request name.
- Playwright regression checks cover nested folders, result classes, keyboard activation, deletion after run, responsive geometry, no report clearing and zero extra Relay calls. Guides and methods shipped in the same batch.

## Exact merge-SHA production evidence

- API Studio production smoke #46613720311: SUCCESS.
- Main post-deploy smoke #46613720271: SUCCESS, including homepage visual checks.
- Main CoderKit Pages production deployment check: SUCCESS. API Studio Pages deployment check was still in progress in the last check-run snapshot; confirm once without rerunning successful smoke.
- Main technical crawl #46613720436 passed deployment wait and was still crawling Main at the time of this note. It is not a full nine-site crawl.

## Competitor decisions

Keep API Studio's independent navy/violet/blue/mint product language. Abacus.AI inspires task-first task→interface→progress→result→next-action storytelling; JetBrains informs workspace hierarchy/context actions; GitHub Primer informs accessible semantics/focus; Postman informs response diagnosis and runner clarity; Bruno informs value-preserving OpenAPI sync. Do not copy a competitor skin, invent usage counters or require accounts to show value.

## Next bounded slice

1. Allow-listed error origin: local preflight, browser/network-to-Relay, Relay HTTP refusal, unreadable Relay response, script, assertion.
2. Distinguish upstream HTTP 4xx/5xx as a successfully sent request with response data, not a transport error.
3. Preserve redaction; expose retryability but never auto-replay. Retry only by explicit user action.
4. Add All / Failed / Not Sent filters only if they improve actual Runner use.
5. Test each category, no secret/header/body leaks, no automatic retry and one Relay call per deliberate Send.

Do not change owner-gated account, cost, network or SSRF policy under #221.

---
# 2026-12-01 — PR #369 merged: isolated CSP Preview evidence and permanent Production guard

## Release result

- PR [#368](https://github.com/yqh-core/dev-tools/pull/368) is merged as `adfac2c170658ff9c15fcd2f17f4fb2731842112`; UX/content method v1.7 and the ten-site handoff are now in Main.
- Earlier CSP draft PR #367 is CLOSED as superseded. It added the candidate header directly to the shared `public/_headers`, which would have made that candidate visible on Production after merge.
- Replacement PR [#369](https://github.com/yqh-core/dev-tools/pull/369) is merged as `a4894055aba5b280f04239c08dfb9b477742864b`. It does not add a Report-Only response directive to source `public/_headers`; the only source change there is a comment-only Preview rebuild marker.
- `scripts/apply-preview-csp-report-only.mjs` injects the candidate into generated `dist/_headers` only when both `CF_PAGES=1` and `CF_PAGES_BRANCH=csp-observe`. The existing enforcing policy remains unchanged; no candidate `unsafe-inline`, `unsafe-eval`, or `style-src` was added.
- The dedicated workflow resolves the latest build-input SHA from Git history, waits for the Cloudflare branch Preview to expose the matching `digdevbox-build-sha` marker, and only then runs browser tests. Workflow-only commits do not force an unnecessary website rebuild, while a reused/stale branch alias is not accepted.

## Exact evidence

- PR #369 pre-merge CI [#46560424577](https://github.com/yqh-core/dev-tools/actions/runs/46560424577): SUCCESS.
- PR #369 Verify [#46560424723](https://github.com/yqh-core/dev-tools/actions/runs/46560424723): SUCCESS, including standalone API Studio build and browser acceptance.
- Cloudflare CoderKit Preview deployed PR head `8cd3fd9`; API Studio Preview also succeeded.
- CSP Report-Only browser workflow [#46560424685](https://github.com/yqh-core/dev-tools/actions/runs/46560424685): SUCCESS, 1/1 Chromium test covering homepage, JSON Workspace, JWT Parser and real TOML → JSON conversion at 390×844 and 1440×900.
- Sanitized artifact [#15444329193](https://github.com/yqh-core/dev-tools/actions/runs/46560424685/artifacts/15444329193) was independently inspected: 32 events total; 12 existing `enforce`; 20 candidate `report`; 8 deliberate inline probe reports, 8 SODAR/AdSense reports, and 4 TOML ESM eval reports. The TOML converter returned expected title + boolean JSON at both viewports. Treat these as observations, not proof that all CSP dependencies have been remediated.
- No Production CSP/CORS, Relay, DO, WAF, DNS, billing or secret settings were changed by PR #369.

## Production response acceptance

This follow-up adds a permanent step to `.github/workflows/post-deploy-seo-smoke.yml`: after the Main Production deployment/crawler smoke, curl both `https://digdevbox.com/` and `https://www.digdevbox.com/`, follow canonical redirects, assert final HTTP 200, assert the existing enforcing `Content-Security-Policy` is present, and assert `Content-Security-Policy-Report-Only` is absent. This runtime guard complements the unit tests proving that `CF_PAGES_BRANCH=main` is a no-op.

The new guard has not run on Production until this workflow change is merged and its Main `verify` → post-deploy smoke completes successfully. Record the resulting run ID and final response evidence here; do not infer Production runtime status solely from the branch Preview.

## API Studio next functional acceptance

- The current production smoke in `src/api-studio-product/production.e2e.spec.ts` verifies seven public routes, privacy copy, empty/noindex workspace, no automatic Relay call, homepage and Guide 03.
- The more complete first-request journey in `src/api-studio-product/site.e2e.spec.ts` uses a Playwright-mocked Relay. It is not a live Production request.
- Issue #303 now carries the next bounded live acceptance: clean browser context; create a request and resolve a missing variable using the selected environment; confirm no Relay call while editing; perform exactly one explicit unauthenticated GET to `https://example.com/`; inspect status, timing and body; assert exactly one `/api/apiproxy` call and no automatic retry.
- If the current SSRF policy rejects that public test target, assert the actual rejection and stop. Do not broaden the allowlist, switch Relay mode, alter DO/account controls or perform a capacity/load test under owner-gated Issue #221.

---

# 2026-12-01 follow-up — visual review, Report-Only evidence and clean handoff

## API Studio / Main Production visual inspection

Downloaded and manually inspected the archived Production browser screenshots:
- API Studio smoke run [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419), artifact [#15402991339](https://github.com/yqh-core/dev-tools/actions/runs/46469660419/artifacts/15402991339): public homepage at desktop; workspace at 1440, 390 and 320px; Scripts & assertions Guide 03 at desktop and 320px.
- Main homepage run [#46469661014](https://github.com/yqh-core/dev-tools/actions/runs/46469661014), artifact [#15402267659](https://github.com/yqh-core/dev-tools/actions/runs/46469661014/artifacts/15402267659): desktop 1440 and mobile 390px.

Findings: API Studio's homepage has a coherent request → response → assertions → repeat task story; the guided demo is explicitly sample-only. Workspace controls distinguish collections, folders, environments and first-request actions. Key actions remain in the viewport at 320/390/1440; mobile controls stack instead of overflowing. Guide 03's tested sections use precise request/script/assertion terminology and explain execution order, scope and compatibility limits. Main's 390px first fold keeps search, task shortcuts and the API Studio entry visible; its local demo is labelled as not making an API call.

These screenshots do not prove the newly shipped readiness badges or the corrected first-request explicit Send on the custom Production host. That exact badge transition → one explicit Send → inspect status/timing/body journey remains UNKNOWN; do not report it as Production-accepted until exercised by a browser-capable run.

## CSP Report-Only Preview evidence

- Draft PR [#367](https://github.com/yqh-core/dev-tools/pull/367); browser workflow run [#46555935351](https://github.com/yqh-core/dev-tools/actions/runs/46555935351) PASS, 1/1 test across homepage, JSON Workspace and JWT Parser at 390×844 and 1440×900.
- Sanitized event artifact [#15443816402](https://github.com/yqh-core/dev-tools/actions/runs/46555935351/artifacts/15443816402) was downloaded and independently inspected: 22 events total; 8 existing `enforce`, 14 candidate `report`, including 6 deliberate inline-probe reports. The probe executed in every route/viewport combination, proving the candidate is non-enforcing and observed.
- Candidate reports comprised six third-party AdSense SODAR host events, two TOML ESM `eval` events and six intentional inline probes. The existing enforcing policy also blocked the SODAR host and TOML ESM `eval` (8 enforce events). The TOML parser/format route itself was not exercised; verify that specific user workflow before any CSP policy decision. Do not add `unsafe-eval`, relax allowlists or enforce this candidate merely to make warnings disappear.
- The initial browser assertion incorrectly treated all existing enforcing events as a Report-Only failure. A subsequent Playwright helper call also surfaced the expected Report-Only console warning as an exception. The test now classifies the two dispositions separately, injects the probe through the DOM, and persists the sanitized summary/observation JSON under `test-results/`.
- The browser test and artifact are green on run #11. Its sibling generic CI exposed one `no-console` lint error from a temporary diagnostic log; commit [#986213d](https://github.com/yqh-core/dev-tools/commit/986213df514b08e5726c67223fee17d1bb1adb34) removes that log. Run #12 is the exact-head rerun; keep PR #367 Draft until its CI, Verify and browser-preview checks all reach terminal success. No Production CSP/CORS, Relay, Worker, account or Cloudflare settings were changed.

## Clean documentation handoff

- PR [#368](https://github.com/yqh-core/dev-tools/pull/368) replaces old docs PR #365, which was closed as superseded after its branch diverged 42 commits ahead / 29 behind Main.
- #368 is a documentation-only branch based on current Main, ahead 16 / behind 0 at the latest comparison, and carries exactly eight documentation files. Four current-state documents now point to #368 and explicitly mark #365 closed.
- UX/content method is v1.7 (2026-12-01): current bounded translations from Bruno, Hoppscotch, JetBrains and Abacus; distinct visual identities across ten experiences; task-led homepage and professional, concise tool/tutorial copy; strict separation of browser/Preview/Production evidence.
- Re-run exact-head CI/Verify and required Preview checks after the latest documentation commits. Do not reuse checks from earlier #368 heads.

## Next actions

1. Finish the latest #368 exact-head CI/Verify and required Preview, then merge only if all applicable checks are terminal-success.
2. Finish #367 exact-head CI/Verify/Preview; keep it Draft and non-enforcing until the whole PR is green.
3. Run a real TOML parse/export journey under the current policy to understand the existing `toml-esm` eval block without loosening the policy.
4. Run API Studio custom-host Production first-request acceptance: inspect readiness badge/count updates, correct an invalid request using the selected environment, then perform one explicit Send and inspect status, duration and body.
5. Continue the ten-product matrix by investment tier. Low-sample GSC/GA4/AdSense stays monitor-only; no owner-gated Relay/account, trademark/CNIPA, Windows Runner or design-system gate bypass.

---

## MAIN MERGE UPDATE — 2026-12-01 (Asia/Tokyo)

- **Current Main:** `d4d5a7c4742a6091e275affcee0f9d2a81f49`. API Studio readiness PR [#366](https://github.com/yqh-core/dev-tools/pull/366) merged; Issue [#363](https://github.com/yqh-core/dev-tools/issues/363) CLOSED after exact merge-SHA Production smoke [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419): custom host `https://apistudio.digdevbox.com`, homepage/release marker, privacy boundary, workspace noindex and 5/5 Production Chromium tests (artifact `15402991339`). This does not certify owner-gated live Relay capacity/cost under #221.
- **Main production release:** merge-SHA CI [#46468778695](https://github.com/yqh-core/dev-tools/actions/runs/46468778695) SUCCESS; Verify [#46468778729](https://github.com/yqh-core/dev-tools/actions/runs/46468778729) SUCCESS; `coderkit` and `apistudio` Pages deployment checks SUCCESS. Main post-deploy smoke [#46469661014](https://github.com/yqh-core/dev-tools/actions/runs/46469661014) SUCCESS, including homepage visual acceptance at 390px and 1440px.
- **Main Consent/Settings UX shipped:** PR #257 merged as `00408c45cd476d9e4df3f8401911aa349a561d00`. Exact feature CI [#46114646316](https://github.com/yqh-core/dev-tools/actions/runs/46114646316) and Verify [#46114646197](https://github.com/yqh-core/dev-tools/actions/runs/46114646197) SUCCESS; merge-SHA CI [#46115256520](https://github.com/yqh-core/dev-tools/actions/runs/46115256520), Verify [#46115256493](https://github.com/yqh-core/dev-tools/actions/runs/46115256493), post-deploy smoke/homepage visual [#46115494339](https://github.com/yqh-core/dev-tools/actions/runs/46115494339), and nine-site crawl [#46115494350](https://github.com/yqh-core/dev-tools/actions/runs/46115494350) all SUCCESS. Main first-use consent is in normal flow, no fixed tool overlay; persistent Privacy settings, default-denied GA4, equal Accept/Reject, 44px targets, EN/ZH/live locale, keyboard/Escape/focus restore/revoke behavior. It is Main-only; satellite products and API Studio retain their own consent/brand treatment. Issue #257 is CLOSED; do not place it back in the WIP queue.
- **Main homepage demo + accent refinements shipped:** homepage task-demo PR #258 merged as `cb89b6bf3dd2c27e78f4c643921332d68f20aafb`; stateful JSON/JWT/Regex Run + Copy and mobile first-fold CTA were feature-E2E/screenshot accepted. Main violet/lavender accent PR #264 merged as `f03611f5d9d77d5dd186920fe5c65f9b72c3293c`; later Main `d4d5a7c` is a descendant of both. The current Main release CI/Verify, Pages Production and homepage visual smoke (390px/1440px) plus 9-site crawl all passed. Both issues #258/#263 are CLOSED; don't reopen those tasks. Keep the palette Main-only and preserve API Studio's independent navy/mint identity.
- **Nine-site production technical crawl:** [#46469660407](https://github.com/yqh-core/dev-tools/actions/runs/46469660407) completed SUCCESS across all nine targets and final quality gate. Total 557 URLs, zero redirect hops and zero crawler transport errors. Main 260/260 HTTP 200; DigImg 16/16; IP Locator 23/23; StreamPlay 29/29; TTS Reader 15/15; Forge Notes 128/128; Fangdai 23/23 and Geek Typing 18/18 (technical-health-only). ImageForge 44/45 HTTP 200 with one verified SiteOne Browserify/webworkify parser false positive (not a network request); only that one explicitly documented false positive was accepted. This is technical QA, not GSC traffic, revenue or AdSense evidence.
- **Accessibility classification — Main:** the latest report has 31 pages without a `<main>` landmark, 29 missing-H1/skipped-heading findings, 74 unlabeled form controls and one missing image alt. Those findings resolve to the `/legacy/*` noindex archive only; the missing alt is `/legacy/checkkeyword/`. Main's current indexable tool pages have titles, descriptions, canonicals, accessible link/button names and no report-wide missing-label defect. Preserve `X-Robots-Tag: noindex, follow`; do not reindex or bulk-retrofit the legacy archive just to improve the aggregate score.
- **Accessibility classification — StreamPlay:** all eight missing-`<main>` pages are Chinese `/zh/*` help/legal pages and all are `robotsIndex=0` / noindex in the same artifact. The ten English/indexable routes each have exactly one `<main>`; their labels, accessible link/button names and image alt passed. Do not reopen a broad StreamPlay accessibility PR for noindex pages; any future Chinese indexation decision must first review localization/content quality.
- **CORS source attribution corrected:** Cloudflare Pages officially lists `Access-Control-Allow-Origin: *` among default static-asset response headers; `_headers` can override/detach it for static assets, but does not apply to Pages Functions. Docs: https://developers.cloudflare.com/pages/configuration/serving-pages/ and https://developers.cloudflare.com/pages/configuration/headers/. The nine-site static finding is therefore an explained platform default, not a missing repo directive or confirmed vulnerability. Main Pages Functions/API/Worker source review found no app-owned wildcard emitter in `apiproxy.js`, `_ssrf.js`, `_middleware.ts` or the relay-limiter Worker. Remaining check is route-specific response behavior, not a global static-header change. Do not remove the public static default or change Cloudflare by assumption.
- **CSP source and safe next method:** Main's enforcing CSP comes from `public/_headers` blob `aac62695d8aac007773ce828f335f11992a715ab`, which currently allows `unsafe-inline` separately in script/style and `wasm-unsafe-eval`. Root `index.html` has external executable scripts plus non-executable JSON-LD; external `analytics-consent.js` dynamically loads GTM but does not use eval/innerHTML/inline handlers. Keep style-src separate (Vue/Naive UI may need dynamic style injection). Next safe task is a report-only script policy exercised on a real Cloudflare Preview with violation-event capture and consent/AdSense/tool-flow tests; do not enforce a stricter CSP until evidence is green. No CSP/CORS production settings were changed. Fangdai's 11 crawled HTML documents have no CSP; it remains a narrow MAINTAIN ONLY security item.
- **Current long-term memory PR:** [#368](https://github.com/yqh-core/dev-tools/pull/368) is the clean eight-file docs-only refresh based directly on current Main `d4d5a7c`; predecessor #365 is CLOSED as superseded and is not a merge target. Require exact-head CI, Verify and the required Preview checks before merge.
- **Portfolio next sequence:** after #368 is merged, finish the non-enforcing CSP Report-Only Preview experiment in [#367](https://github.com/yqh-core/dev-tools/pull/367), preserve its browser artifacts and review the TOML/AdSense observations before any policy decision. Then continue route-specific Pages Functions/Worker response review under #195/#259. Preserve ten distinct art directions and all owner gates; low-sample GSC/GA4/AdSense stays monitor-only.

---
---
---
---

# 2026-12-01 execution memory: post-deploy smoke, API Studio P2 and automation audit

**Repository Main at audit:** `de9192139414ace780c25bdaecb4e47c69ede7a4`  
**Active implementation PR:** [#364](https://github.com/yqh-core/dev-tools/pull/364)  
**Open acceptance issue:** [#356](https://github.com/yqh-core/dev-tools/issues/356)  
**Next API Studio P2:** [#363](https://github.com/yqh-core/dev-tools/issues/363)

## Exact observations

- Main CI #46456837484 and Verify #46456837489: SUCCESS. Pages `coderkit` and `apistudio` checks: SUCCESS on `de91921`.
- Production smoke #46457517906 / run 831: FAILURE in final homepage loop, after the first-stage live identity proof and legacy noindex checks succeeded. It accepted live SHA `de91921` as a descendant of deployable target `13536d0`, with successful exact Pages check and expected H1/HTTP 200. The second loop wrongly compared to old `TARGET_SHA=13536d0`, retried 20 times, then failed before remaining crawler assertions.
- PR #364 carries the exact accepted SHA forward. Verify #46458859169 is SUCCESS 19/19. CI #46458859503 had completed Lint, Relay lint/bundle, unit tests, typecheck, build, Noto font install, Chromium install; broad E2E was still IN_PROGRESS with no failure at the last poll. Latest surfaced run update timestamp had not moved since 2026-11-30T16:10:52Z. Cloudflare Pages `apistudio` Preview was also IN_PROGRESS. No merge or Production acceptance claim is made.
- API Studio app code remains at `13536d0`; exact custom-host Production smoke #46446667611 passed 5/5. The later workflow-only smoke #46457517895 skipped its product smoke job; skipped is not a new Production pass.
- Nine-site crawl #46446667609 performed all 9 crawl jobs and the final quality gate successfully. An audit of all 11 Verify-triggered events for the same SHA found only this first run executed the matrix. The subsequent 10 workflow successes had matrix crawl and gate SKIPPED. Issue #361 was corrected in a comment and closed not planned; do not implement more dedupe logic without evidence of a second actual matrix run.
- Competitor check: Bruno official changelog / v4.4.0 confirms invalid counts on folders/collections and OpenAPI preservation, and v4.3.0 confirms unresolved-variable info. Hoppscotch v2026.11 confirms personal/free versus shared/paid and workspace export. These support Issue #363's narrow local readiness approach.

## Product boundary

Issue #363 is prepared, not implemented. Readiness must call shared preflight internally but drop credential-bearing payload; return only reason codes + missing variable names; aggregate folder/root unique request counts; no network, relay, script, persistence, secret exposure or telemetry. Keep existing Send error path unchanged.

## Automation

Live inventory shows two schedules only; no new run result surfaced. UX QA latest actual successful run #e7fcdae2... tested only Main ETA Calculator; API Studio Product Execution latest actual #87c53430... failed generically without deliverable. Weekly SEO Growth Review absent. The full run record is in the existing automation audit.

## Next

1. Diagnose/finish PR #364 CI E2E and apistudio Preview to terminal success. Do not merge while in progress.
2. Merge #364 after full green gates; require new exact-Main Post-deploy smoke to pass all crawler assertions before closing #356.
3. Start #363 as the next code WIP only after #356 acceptance.


## Main merge follow-up — PR #364 landed

PR #364 merged as `7b9483141a65d47392f76a27a578f18ba4b0e70b`. Exact PR-head CI #46458859503 completed SUCCESS including Chromium E2E; Verify #46458859169 completed SUCCESS (19/19); Cloudflare `coderkit` Preview passed. The independent `apistudio` branch check remained in progress at merge; no API Studio application files changed and Verify covered the independent product build.

Merge-SHA Main CI #46461677999 and Verify #46461678056 started. At the last poll, CI had passed lint, Relay lint/bundle, unit tests and typecheck and was building; Verify had passed example audit and SEO gate self-check and was in typecheck/build. No failures were reported. The fresh Main Post-deploy smoke had not yet appeared because Verify was still in progress.

Issue #356 remains OPEN. Do not close until the new exact-SHA Main Post-deploy smoke has completed all crawler-facing assertions and final gate.


## Final release acceptance — 2026-12-01 00:32 Asia/Tokyo

The post-merge production smoke is now complete; this supersedes the earlier “pending” status above.

- Main CI #46461677999: SUCCESS. Main Verify #46461678056: SUCCESS.
- PR #364 merged at Main `7b9483141a65d47392f76a27a578f18ba4b0e70b`.
- Post-deploy SEO smoke #832 / run [#46462441616](https://github.com/yqh-core/dev-tools/actions/runs/46462441616): SUCCESS. Detector 7/7, production-smoke 7/7 and production-homepage-visual 12/12. The live visual job recorded actual 390px and 1440px evidence. It completed all crawler-facing assertions including canonical routes/host, robots/sitemap, legacy noindex, tool/guide/product links, browser/Googlebot metadata and social cards. Issue #356 was closed after this evidence.
- API Studio production detector #33 completed with `production-smoke=skipped`, because the docs/workflow-only Main commits did not modify API Studio application source. It is not a new product pass. The last full exact custom-host product smoke #46446667611 remains the current product Production evidence on unchanged app SHA `13536d0`.
- Same-SHA crawl correction: Issue #361 was closed NOT PLANNED after auditing 11 events: only the first performed the nine-site matrix/quality gate; ten later workflow-run events skipped all crawl jobs. No dedupe workflow code is justified.

## Automation inventory confirmation — 2026-12-01 00:32 Asia/Tokyo

Live inventory still contains exactly two enabled schedules. `Weekday Product UX QA` last ran 2026-11-27 and tested only Main ETA Calculator #250; next slot was 06:00 Tokyo on Dec 1. `API Studio Product Execution` last actual run was 2026-11-29 and failed generically with no deliverable; next slot was 23:00 Tokyo on Dec 1. The Weekly SEO Growth Review automation is absent. Schedule IDs, historical result IDs and attribution caveats remain in the 2026-11-30 automation audit. No manual reruns or schedule changes were made.

## Next bounded product task

Main production acceptance #356 is complete. Issue #363 can now start as the next API Studio code WIP. Keep the diagnostic path local/read-only; do not keep the `buildProxyPayload.payload` in collection-wide reactive state. The selected request uses its current editor draft and active environment, other requests use saved state; aggregate unique descendant request IDs; do not send, execute scripts, persist, log or transmit during preflight. Verify no relay call on render/focus/tree navigation and preserve the current Send preflight.


## API Studio P2 readiness slice — PR #366 opened

**Branch:** `feat/api-studio-request-readiness-20261201`  
**Current observed head:** `7d5a4450b8b6a21f227af634ac566ed2b372c66c`  
**PR:** https://github.com/yqh-core/dev-tools/pull/366

Implemented:
- `inspectRequestReadiness` returns only `needsAttention`, safe `reasonCodes`, and missing variable names. It reuses the existing request preflight and drops the resolved payload as a local temporary; no payload/credential data enters the return value.
- Auth validation errors now have non-secret error codes `auth-incomplete` / `auth-invalid`, while existing error strings and Send behavior remain unchanged.
- Collection-tree helper computes one affected-request count for each folder/root by traversing the complete tree, including collapsed descendants.
- API Studio view computes readiness locally from the selected environment; selected request uses the live unsaved editor draft, other requests use saved tree values.
- Request rows show a neutral, text-labelled Needs attention badge. Folder/root rows show affected-request counts. Tree aria-labels include reason/count, including safe missing variable names. No visual color-only state.

Test additions:
- engine unit coverage: blank URL, missing variables in URL/header/body/auth, incomplete and invalid auth, manual Authorization + API-key query collisions, no credential/payload in output, API-key incomplete.
- collection-tree unit coverage: nested folder/root aggregation, zero counts and callback once per leaf.
- Playwright E2E: nested tree states, collapsed descendants, selected-environment variable add/remove, unsaved editor-draft correction, keyboard label, 320/390/1440 overflow and zero relay requests.
- Initial CI for head `e623343` failed lint on use-before-define, extra blank lines and formatting in the newly added code. These were corrected: readiness label functions were moved after computed state, and formatting was aligned with repo lint rules. Latest head checks are running; do not report PASS until terminal success. The first E2E aria expectation was updated to name the missing variable.

No API Studio production behavior is changed by a build/deployment setting; this is client-side workspace UI only. Merge only after latest-head CI/Verify/Cloudflare Preview pass, then run the exact independent Production smoke for the merged app SHA.


## 2026-12-01 continuation — exact-head E2E contract correction

This section supersedes the initial PR #366 head and check snapshot above.

- Current branch: `feat/api-studio-request-readiness-20261201`.
- Current exact head at this checkpoint: `7d5a4450b8b6a21f227af634ac566ed2b372c66c`; previous `366ba127...`, `67fea220...` and `94822f1...` are historical parent snapshots, not the current candidate.
- Source review found ten assertions in the added API Studio Playwright test still expected the shortened text `2 need attention` / `1 need attention`. The component's accessible count deliberately renders grammatically complete labels. Commit `7d5a4450b8b6a21f227af634ac566ed2b372c66c` updates five plural and five singular assertions in `src/tools/api-debugger/api-studio.e2e.ts`. This is a test-only change; UI logic, request sending, Relay, storage, secrets and production settings are unchanged.
- Exact-current-head workflows: CI [#46467062155](https://github.com/yqh-core/dev-tools/actions/runs/46467062155), Verify/Build [#46467062181](https://github.com/yqh-core/dev-tools/actions/runs/46467062181), plus the `Cloudflare Pages: apistudio` check were all IN_PROGRESS at the poll immediately after the commit. Do not infer success; poll the 7d5a445 checks again. Checks attached to previous commit SHAs are stale.
- PR #366 and Issue #363 remain OPEN. No merge and no custom-host Production acceptance are claimed. Merge only after exact-head CI, Verify and API Studio Preview are terminal-success; then verify merge-SHA deployment and an independent `https://apistudio.digdevbox.com` Production smoke.

## Automation retrospective — exact run attribution

- Live automation inventory contains two enabled tasks only. **API Studio Product Execution** (`6b07931a698c8191a5a948c912d627ba`) last run `87c53430-1df0-8330-9bf2-bc2b93c7624c` is recorded FAILED with the generic scheduler message “There was a problem with your scheduled task.” It produced no implementation, tests or deliverable; do not count it as completed work.
- **Weekday Product UX QA** (`6b07931b2678819186ee54e818945c69`) last completed run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` tested Main ETA Calculator #250 only (historical Main SHA `747f4d1...`, draft PR #260 at that time). The exact run recorded 1,416 unit tests and 167 Chromium E2E passes, plus Verify 19/19; it found fixed-consent-panel overlap on mobile and desktop, tracked in Issue #257. It did not test API Studio or the ten-site portfolio, and its deployed Preview manual check remained UNKNOWN.
- Older API Studio run `3831f5e8-8a18-8323-8697-d84c8e89ed33` tested PR #215 on Preview with a mocked Relay. It is not proof of live Relay/Production acceptance. Its useful lesson was that credential masking is not encryption; current Guides 04/05 disclose browser localStorage is not encrypted at rest.
- Weekly SEO Growth Review is absent from the live automation inventory; its historical run `ade0917c-4d2c-832a-a089-299479899fc3` failed generically without an SEO deliverable. Do not recreate it. Low-sample GSC/GA4/AdSense remains monitor-only.
- Automation IDs, enabled state, recurrence and timezone were not changed.



## PR #366 latest-head refresh — 2026-12-01 00:57 Asia/Tokyo

- Latest branch head: `7d5a4450b8b6a21f227af634ac566ed2b372c66c`.
- The head includes a separate independent API Studio E2E test covering collapsed descendants, keyboard tree navigation, no storage writes during readiness/rendering, environment variable add/remove as the only allowed env writes, saved request variable preservation, 320/390/1440 widths and no relay calls.
- CI #46467062155 had completed lint, relay/DO lint+bundle and unit tests; Main build remained in progress. Verify #46467062181 had 8/18 build steps complete and was building the independent API Studio product. Cloudflare Pages `apistudio` Preview remained IN_PROGRESS. No latest-head failures were observed, but the PR was not ready to merge.
- Issue #363 remains OPEN. After all exact-head checks pass, merge #366 and run the exact-SHA custom-host Production smoke before closing the issue.


## Final production acceptance — 2026-12-01 02:10 Asia/Tokyo

- PR #366 is merged to Main at `d4d5a7c4742a6091e275affcee0f9d2a81f49`; Issue #363 is CLOSED / completed.
- Exact merged-SHA API Studio Production smoke [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419) completed SUCCESS. It waited for the exact `apistudio` Pages deployment, verified homepage title/release marker, privacy-page limits, workspace noindex marker, and ran the dedicated custom-host Chromium suite: **5 passed (7.9s)**. Artifact `15402991339` contains screenshots and traces.
- Main Verify #46468778729, coderkit/apistudio Pages deployment checks, and post-deploy smoke #46469661014 succeeded. Post-deploy visual passed at 390px and 1440px.
- Main CI #46468778695 remained in broad Chromium E2E at last poll; the nine-site technical crawl #46469660407 was still running, with DigImg/TTS Reader/StreamPlay/IP Locator passed, Main/ImageForge running, and Geek Typing/Forge Notes/Fangdai queued.
- This supersedes the initial top section's "Production pending" snapshot. Relay cost/capacity/account gate #221 remains separate and owner-gated.


## FINAL ACCEPTANCE UPDATE — 2026-12-01 02:22 Asia/Tokyo

This block supersedes earlier pending/in-progress snapshots for Main `d4d5a7c4742a6091e275affcee8ce0f9d2a81f49`.

### API Studio P2 shipped and Production-accepted

- [PR #366](https://github.com/yqh-core/dev-tools/pull/366) merged as `d4d5a7c4742a6091e275affcee8ce0f9d2a81f49`; [Issue #363](https://github.com/yqh-core/dev-tools/issues/363) CLOSED.
- Exact pre-merge head `7d5a4450b8b6a21f227af634ac566ed2b372c66c`: CI #46467062155 and Verify #46467062181 SUCCESS; both Cloudflare Pages Previews SUCCESS; independent-site Chromium E2E 37/37.
- Main merge-SHA Verify [#46468778729](https://github.com/yqh-core/dev-tools/actions/runs/46468778729) SUCCESS; Main CI [#46468778695](https://github.com/yqh-core/dev-tools/actions/runs/46468778695) SUCCESS; coderkit and apistudio Pages checks SUCCESS.
- Exact merge-SHA Production smoke [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419) SUCCESS on `https://apistudio.digdevbox.com`: exact Pages deployment wait, homepage/title marker, privacy limits, workspace noindex, and 5/5 Chromium Production tests. Coverage: seven public canonical routes + sitemap exclusion, privacy/history redaction limits, empty/no-auto-send/320px workspace, desktop/mobile product homepage, scripts/assertions guide. Screenshot/trace artifact `15402991339`.
- Shipped UI: local request-readiness diagnostics (blank URL, unresolved variables, incomplete/invalid auth, auth-field collision); request-row badge; unique affected-request counts on folders/root including collapsed descendants; selected request uses live draft/current environment while others use saved tree state; accessible, non-color-only labels.
- Safety: diagnostic return contains only reason codes + missing variable names. The resolved payload is a function-local temporary and is not returned, rendered, persisted, logged or transmitted. Rendering/focus/navigation do not send, execute scripts, write storage or call `/api/apiproxy`. Existing Send fail-closed behavior is unchanged.

### Main Production + nine-site release QA

- Main Post-deploy smoke [#46469661014](https://github.com/yqh-core/dev-tools/actions/runs/46469661014) SUCCESS: exact deployment identity, legacy noindex, homepage title/H1/canonical, host redirects, tools/guides/product links, robots/sitemap, browser/Googlebot metadata and six 1200×630 social cards.
- Live homepage visual job [142029736810](https://github.com/yqh-core/dev-tools/actions/runs/46469661014/job/142029736810) SUCCESS, 8/8 Chromium checks and real 390px + 1440px screenshots/geometry (locales, consent behavior, first fold, violet palette in light/dark).
- Nine-site technical matrix [#46469660407](https://github.com/yqh-core/dev-tools/actions/runs/46469660407) SUCCESS: Main, DigImg, Geek Typing, Forge Notes, Fangdai, TTS Reader, ImageForge, StreamPlay and IP Locator all SUCCESS; exact deployment wait and final production quality gate SUCCESS.
- This is technical release QA, not GSC indexing, organic traffic, revenue or AdSense evidence.
- [Issue #356](https://github.com/yqh-core/dev-tools/issues/356) remains CLOSED. [Issue #361](https://github.com/yqh-core/dev-tools/issues/361) remains CLOSED NOT PLANNED: only one same-SHA event actually ran the nine-site matrix; ten later events skipped matrix/gate. No dedupe code is justified.

### Automation retrospective / next scheduled runs

Live inventory at the last check still held exactly two enabled schedules. No manual reruns, schedule/timezone changes or automation-ID changes were made.
- Weekday Product UX QA (`6b07931b2678819186ee54e818945c69`) latest completed result `e7fcdae2-5814-8323-8697-d84c8e89ed33` only covered Main ETA Calculator #250 (historical 1,416 unit + 167 Chromium E2E; Verify 19/19). It found the consent overlap tracked in #257; it did not cover API Studio/all ten sites. Next scheduled slot snapshot: **2026-12-01 06:00 Asia/Tokyo**.
- API Studio Product Execution (`6b07931a698c8191a5a948c912d627ba`) latest actual run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically with no deliverable. Next scheduled slot snapshot: **2026-12-01 23:00 Asia/Tokyo**.
- Weekly SEO Growth Review is absent from live inventory; do not recreate. Low-sample GSC/GA4/AdSense remains monitor-only. Full run IDs/attribution caveats stay in `ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md`.

### Owner gates / portfolio rules

- API Studio Relay capacity, account usage/cost ceilings, same-real-IP continuity, bounded multi-IP test, lease expiry, cross-product quota and rollback/canary remain owner-gated under [Issue #221](https://github.com/yqh-core/dev-tools/issues/221). No load tests, IP spoofing, billing/account/Cloudflare/secrets changes.
- DigImg Windows Runner security audit A–D under PR #41 remains owner-gated; no rebase/push/dispatch.
- Design-system [PR #28](https://github.com/yqh-core/digdevbox-design-system/pull/28) remains fail-closed with one matched historic confirmed C18 and eight UNKNOWN candidates; no bypass/policy relaxation.
- API Studio naming/trademark/CNIPA #219 remains UNKNOWN; no legal-clearance claim.
- Preserve ten distinct brand/art directions, roadmap tiers and HOLD/FROZEN boundaries. Main five task groups, API Studio flagship, API Debugger quick path and full `/tools` catalogue remain. Do not claim all ten sites are redesigned.

### Next execution order

1. Finish [PR #365](https://github.com/yqh-core/dev-tools/pull/365), the final docs-only sync, after latest-head CI/Verify/Pages checks succeed.
2. Continue the next bounded Main task: source-map CSP/CORS and accessibility findings under #195/#259 before any header or policy change. The wildcard ACAO source remains unresolved; no Cloudflare/header mutation by assumption.
3. Keep one active product-code WIP at a time. Do not reopen accepted work without reproduced regression evidence.
