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
**Current observed head:** `366ba12732ec542bb79eb8198c3f7ba08c7dc821`  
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
