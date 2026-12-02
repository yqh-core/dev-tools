# CURRENT CONTINUATION — 2026-12-02 (API Studio history shipped; Actions migration in final correction)

**Repository:** `yqh-core/dev-tools` · **Main baseline:** `c5f98b149433c27820e3f8521e044a74a39ea86c` · **Active PR:** [#406 — Node 24 Actions migration](https://github.com/yqh-core/dev-tools/pull/406)

## Verified product state

- PR #403 (API Studio local Collection Run History) merged as PR #403; PR #405 added the missing live custom-host desktop/mobile acceptance for the history lifecycle and merged at Main `c5f98b1`.
- Main CI #46881607382 and Verify #46881606818 passed for `c5f98b1`; API Studio Production smoke #46881675429, Post-deploy SEO smoke #46881675326 and SEO production crawl #46881674994 completed successfully for that Main SHA.
- API Studio history acceptance is now shipped/production-checked; do not reopen it absent a reproduced defect.

## Active engineering maintenance

- PR #406 updates 59 Action references across the nine audited workflow files to Node 24-compatible action releases; application Node remains `.nvmrc` 22.16.0 and pnpm remains 9.11.0.
- Exact-head CI #46883089987 and Verify #46883090217 passed on original head `7b2b7ca`.
- CSP Preview #46883089976 failed after 36 × 10-second waits: fixed alias `csp-observe.coderkit.pages.dev` returned an older app build marker. Logs show the PR changed workflow orchestration, while the CSP workflow self-triggered on its own YAML path. This is a trigger-scope defect, not a product/CSP regression.
- Current correction removes the workflow's own YAML from the Preview path filter and adds a static Node contract test. Keep real CSP browser/security acceptance when its actual page/header/build inputs change. Revalidate one final frozen PR head; no busy polling or whole-workflow reruns.

## Efficiency policy

- One coherent implementation + tests + user copy + guide + durable method batch → one frozen PR head → one exact CI/Verify/required Preview set.
- Run fast local checks during development; reserve hosted browser/build/Preview work for the frozen candidate.
- Diagnose one failed job from its own log and one relevant trace. Rerun only a transient failed job on the same unchanged SHA; never reuse checks from an older head.
- Keep independent Main/API Studio lanes, stable required check identities, fail-closed aggregation, privacy/security/accessibility tests and Production acceptance.
- Measure queue wait, runner compute, artifact transfer and Cloudflare readiness separately. The 12/02 serial/parallel sample showed 847 vs 686 runner-seconds and ~725s vs ~396s critical path, with ~0s observed queue wait in both single samples; this supports batching/trigger-scope improvements, not a claim of systemic runner saturation.

## Next product slice

After PR #406 is terminal and merged, proceed with Issue #398 — Crontab Generator. Deliver one complete task-led vertical slice: standard five-field Unix grammar by default, explicit dialect boundary, correct examples, next-five execution preview with IANA timezone/DST handling, precise EN/ZH copy, presets, accessible responsive UI, deterministic unit tests, desktop/mobile E2E and a truthful Production route contract. Do not claim the browser preview executes or guarantees a server schedule.

## Safety boundaries

- Issue #400 remains phase-0 only: prove the actual Cloudflare App 85455 / `Cloudflare Pages: coderkit` `check_run.completed` event with payload `head_sha` using a no-side-effect probe. Retain the current safe poller until delivery is proven; do not change production orchestration from assumption.
- Do not change Cloudflare settings, DNS, secrets, Workers/Pages bindings, billing, WAF or production Relay configuration in this work.
- Ten-product visual systems remain distinct; share research, UX, copy, accessibility and release methods rather than imposing one common skin.

---

# CURRENT CONTINUATION — 2026-12-02 (API Studio Collection Run History UX correction)

**Main baseline:** `79715b7137d0db94542c02b79fc22424602ce4`  
**Active PR:** [#403 — Collection Run History](https://github.com/yqh-core/dev-tools/pull/403)  
**Branch:** `feat/api-studio-local-collection-run-history`  
**Current source of truth:** resolve the current PR head and checks from live PR metadata; do not reuse older candidate results.

## Latest execution state

- Previous head `ba4b4cbaf17bc49ffdebcabf0b3eada9123bb822`: CI #46837005474 **SUCCESS**; Verify #46837005387 **FAILURE**. Main validation and independent API Studio build succeeded; 40/46 API Studio E2E tests passed. Only the integrated desktop/mobile histories failed because the history disclosure sat below a long Runner report and remained outside the viewport.
- One relevant Playwright trace was inspected for each viewport from the same artifact. It showed environment setup, nested collection creation, PASS/FAIL/NOT SENT execution, manual recovery, explicit rerun and report redaction had all completed. The summary was appended after the report; native focus alone did not scroll it into view.
- **Product correction:** move Collection Run History to the top of the editor, above request and Runner output. Render it only after at least one run exists, so first-use stays uncluttered and saved history is immediately discoverable after execution and reload.
- **Test correction:** assert the actual first-screen history control is visible on desktop/mobile, perform a center hit-test, then use a real bounded click. Remove the speculative focus/scroll-chain helper; do not force-click, weaken privacy or remove E2E coverage.
- The next consolidated commit includes source, desktop/mobile E2E, handoff, execution board and methodology. Its exact-head CI / Verify / both applicable Pages Preview checks are pending; no merge or Production acceptance is claimed.

## Feature contract retained

Versioned browser-local Collection Run History: at most 25 runs / 30 days, 100 request summaries per run, 512 KiB serialized envelope. Persist allow-listed labels, timestamps, counts, method/status/outcome/timing and safe diagnostic origin only. Never persist URLs/query values, headers, request/response bodies or headers, scripts, data-row values, environment values or raw errors. History open/filter/export/delete is read-only with zero Relay calls; a new execution requires explicit Run. localStorage is not encryption, a secret vault or cloud sync.

## Next delivery order

1. Validate the latest PR #403 exact head once CI / Verify / both applicable Preview checks finish; merge only on terminal success.
2. Verify the exact merge SHA and API Studio Production task flow.
3. Execute Issue #404 as a single workflow-only Node 24 Actions migration across nine workflows; preserve project Node 22.16.0, pnpm 9.11.0, check identities, validation graph and production gates.
4. Continue Main Crontab Generator #398, followed by the portfolio queue, one complete user-facing slice at a time.

# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

# CURRENT CONTINUATION — 2026-12-02 (Main 79715b7; API Studio #397 final consolidated candidate)

**Current Main HEAD:** `79715b7137d0db94542c02b79fc22424602ce4`.

## Confirmed release state

- Main PR #395 shipped the bounded HTTP Status Checker redirect trace and Edge check time; Main CI / Verify, Pages deployment and Production smoke passed. Route-specific redirect-trace EN/ZH Production contract remains a follow-up.
- PR #396 merged at Main `79715b7`. Exact-head CI #46812355950 and Verify #46812355961 passed. It supplies the standalone API Studio environment → scoped variables → nested Collection → Runner → PASS / FAIL / NOT SENT → recovery integrated E2E; test-only, not a runtime release.
- API Studio PR #385 response inspector remains Production-accepted at `2853fadc`: Body / Headers / Tests, accessible navigation, MIME-aware JSON and safe text rendering.

## Active candidate — Collection Run History (#397 / PR #403)

- PR: https://github.com/yqh-core/dev-tools/pull/403
- Branch: `feat/api-studio-local-collection-run-history`; final consolidated candidate will be one commit ahead of Main, zero behind, with the same 13-file product/test/docs diff. Resolve the exact final SHA from the live PR metadata; earlier branch SHAs are historical only.
- Previous candidate `1ee9f1e9614e4351836e8d2a0b0b7c4c5c7a0584`: CI #46828293551 SUCCESS and both Cloudflare Previews SUCCESS; Verify #46828293533 API Studio lane FAILED at `toBeInViewport` (viewport ratio 0) for desktop/mobile. Main validation was still in progress at the last observation. Do not reuse those results for the consolidated SHA.
- Final helper removes the fixed `.api-editor` assumption. From the history summary it walks live ancestors, collects elements only when computed `overflow-y` is auto/scroll/overlay and measured vertical range is positive, scrolls all qualifying ancestors inner-to-outer, includes the document scroller where needed, and verifies measured offsets, viewport intersection and center hit-test before a real bounded click. It runs before initial open and after reload.
- No `force: true`, DOM-side click, blanket timeout increase, removed assertions, weakened lint or privacy change. History persistence/redaction/zero-Relay/delete-clear/quota checks remain.
- The consolidated SHA has not yet received its exact-head CI / Verify / applicable Preview set. Do not merge or claim Production acceptance until all required checks are terminal-success; then verify merge-SHA and the API Studio Production task flow.

## Product and privacy contract

- Versioned browser-local Collection Run History: 25 runs / 30 days, 100 summaries per run, 512 KiB serialized envelope.
- Allow-listed metadata and sanitized labels only; never persist URLs/query values, headers, request/response bodies, response headers, scripts, data-file values, environment values or raw errors. localStorage is not encrypted, synchronized or a secret vault.
- History inspection/filter/export/delete is read-only with zero Relay calls. Only explicit Run starts network requests. Storage quota failure must keep the current live result visible.

## CI / execution method

- Keep independent Main and API Studio validation lanes, fail-closed `build` aggregation, stable required check identities, and all privacy/security/accessibility/browser coverage.
- Diagnose failed browser cases from one job log and one relevant trace. Verify real scroll ancestors using computed overflow AND measured range; a CSS class or declaration alone is not proof. Scroll the nested chain, then verify offsets, viewport intersection and center hit-test before pointer interaction.
- Current evidence favors candidate fragmentation/redundant starts, not proven hosted-runner saturation: serial 847 vs parallel 686 runner-seconds, critical path ~725s vs ~396s, zero observed queue wait in both one-off samples. Measure queue, runner, artifact and Pages times separately.
- One complete code/tests/copy/docs batch → one frozen PR SHA → one CI / Verify / required Preview set. Do not close/reopen PRs merely to retrigger events, micro-commit during heavy workflows, or busy-poll.
- #400 remains phase-0 only: prove a real Cloudflare App 85455 `Cloudflare Pages: coderkit` `check_run.completed` for `main` with event payload `head_sha`; retain the existing safe poller until actual delivery is proven.
- #404 tracks Node 24-compatible Actions major versions across nine workflows, sequenced as one workflow-only batch after #403.

## Ordered product work

1. Finish PR #403 exact-head validation; merge only when CI / Verify / applicable Preview are terminal-success, then verify merge-SHA and API Studio Production task flow.
2. #400 no-side-effect Cloudflare event proof; event-driven production join only after real event delivery and ordering/idempotency are proven.
3. #404 Node 24 action migration as one workflow-only PR after #403; preserve `.nvmrc` Node 22.16, pnpm 9.11, validation graph, check identities, artifacts and release gates.
4. Main Crontab Generator #398: strict five-field Unix default; explicit dialect boundary; next-five schedule preview with IANA timezone and DST; concise professional EN/ZH instructions.
5. Forge Notes #36/#37 fresh-Main consolidated content batch; #31 remains draft/noindex.
6. Continue selective work across ten product experiences according to the matrix.

## Homepage and ten-product principles

- Main homepage's API / JSON / JWT / Conversion / Network task groups, API Studio flagship, API Debugger quick request path and full `/tools` catalogue are already implemented. Do not add a duplicate grid or fabricated counters.
- Ten products = nine core sites plus independent API Studio. Preserve each product's own visual identity, audience, palette, type and design system; share research, copy, accessibility, functional and release methods, not a universal skin.
- Assess each tool/site against commercial competitors on first-screen hierarchy, functional completeness, workflow clarity, professional terminology, instructions, mobile accessibility and overall visual coherence.
- DigImg owner-gated; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai/Mortgage Calc maintain-only; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN. Low-sample GSC / GA4 / AdSense is monitor-only; technical production and privacy acceptance remain gates.

## Scheduled-task reconciliation

- API Studio Product Execution ID 6b07931a698c8191a5a948c912d627ba, enabled daily, America/Chicago. Last completed run 34aa1ebb-ace0-8327-8207-1fa04e665fa2 (Dec 1) reviewed an earlier #385 candidate; it is not today's #397 result.
- Weekday Product UX QA ID 6b07931b2678819186ee54e818945c69, enabled weekdays, America/Chicago. Last completed run 60f06897-6cdc-832c-b16b-448ad7e1673f (Dec 1) was a Unit Converter-only review, not a ten-site audit.
- The last-run IDs match their latest-result IDs. Schedules, enabled states, task IDs and timezones remain unchanged. An attempted automation prompt update returned Action not found; saved prompts were not modified. Weekly SEO automation presence remains UNKNOWN.

## Read next

1. AGENTS.md
2. strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md
3. strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md
4. strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md
5. strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md
6. strategy/API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md
7. strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md
8. DEVELOPER_HANDOFF.md

---

## Previous continuation (2026-12-02 — PR #392 merged; CI topology measured; product queue refreshed)

- **Current Main HEAD:** `9e323f58036c6d139a433bee4097262533f15ef3`.
- **Unit Converter:** PR #388 / #390 shipped. Main Production run [#46780828643](https://github.com/yqh-core/dev-tools/actions/runs/46780828643) passed the no-cache route/content contract and EN/ZH browser journey at 320 / 360 / 390 / 1440.
- **API Studio:** PR #385 remains Production-accepted at `2853fadc`; response Body / Headers / Tests, accessible tabs, MIME-aware JSON display, safe text rendering and local response navigation are shipped.
- **CI benchmark:** [PR #392](https://github.com/yqh-core/dev-tools/pull/392) merged at `9e323f5`. Exact head `47ba849`: CI, both Verify lanes, aggregate and both Pages Previews passed. Main retained 23 E2E entries and 11 diagnostic artifact groups; API Studio build/E2E stayed independent. The Production detector now skips PR / failed Verify events before allocating a runner, while preserving successful Main push and manual dispatch.
- **Measured sample:** 686 runner-seconds / 396s CI-Verify path, versus historical PR #388 serial sample 847 runner-seconds / ~725s. Directional reduction ~19% runner time / ~45% critical path; queue wait was 0s in both samples. One sample per topology, not p50/p95. Do not busy-poll.
- **Merge-SHA state:** exact-tree Main CI/Verify reuse succeeded without repeating product lanes. The workflow-only merge's post-deploy wait/smoke and API Studio Pages merge check were in progress at the last checkpoint; PR #392 itself does not claim a new application release.
- **API Studio next:** Issue #303 joins environment/base URL setup → nested ordered requests → Runner → FAIL / NOT SENT explanation → manual repair and deliberate rerun. Existing subflows are shipped; the joined path is an acceptance gap, not a reproduced bug. Preserve local-first, explicit-run-only traffic, redaction and Relay owner gates.
- **Next Main tool:** Issue #393 adds a single-URL HTTP Status Checker redirect trace and honest edge-hop timing. Preserve three followed redirects, per-hop SSRF, HEAD-first / GET-only-on-transport-failure, no cookies, Set-Cookie omission and 60-header cap. No bulk scans/monitoring.
- **Homepage:** retain API / JSON / JWT / Conversion / Network, API Studio flagship, API Debugger quick path and /tools. No duplicate grids or invented counters.
- **Ten products:** nine core sites plus API Studio, each with its own art direction. DigImg owner-gated; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.
- **Automation:** Product Execution run `34aa1ebb-ace0-8327-8207-1fa04e665fa2` is an old PR #385 review; UX QA run `60f06897-6cdc-832c-b16b-448ad7e1673f` found the Unit Converter copy issue subsequently closed by #46780828643. Both schedules remain enabled and unchanged; neither narrow run was a ten-site audit.
- **Analytics:** low-sample GSC / GA4 / AdSense remains monitor-only. Technical crawl remains a release gate.

## Read in this order

1. [Execution Control Board](strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md) — current Main, active PR and blockers.
2. [Ten-product improvement matrix](strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md) — tiers, distinct visual systems and next actions.
3. [Engineering efficiency method](strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md) — batch delivery, layered validation and benchmark rules (v1.8).
4. [Product UX and content method](strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md) — ten-site homepage/tool/guide standard (v1.19).
5. [API Studio competitor UX review](strategy/API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md) — Abacus.AI, JetBrains, Primer, Postman and Bruno.
6. [Long-term execution roadmap](strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md) — current sequence after #390 and the measured CI experiment.
7. [CI architecture benchmark Issue #386](https://github.com/yqh-core/dev-tools/issues/386) — separate evidence-led workflow experiment.
8. [Unit Converter PR #388](https://github.com/yqh-core/dev-tools/pull/388) and [Production guard PR #390](https://github.com/yqh-core/dev-tools/pull/390) — shipped change and route-specific acceptance.
9. [API Studio roadmap Issue #303](https://github.com/yqh-core/dev-tools/issues/303) — follow-on product backlog.
10. [Current delivery and efficiency session](ops/engineering-sessions/2026-12-02-production-route-and-ci-efficiency-handoff.md) — exact merge, checks, production uncertainty and next sequence.
11. [Latest CI audit](ops/engineering-sessions/2026-12-01-github-actions-efficiency-audit.md) — trigger, cancellation, duration and cache evidence.
12. [API Studio product README](product-api-studio/README.md) — production routes, local-first model and release gates.
13. [Relay security gate](docs/security/API_RELAY_SHARED_RATE_LIMITER.md) and [Issue #221](https://github.com/yqh-core/dev-tools/issues/221) — owner-only production evidence.

## Source-of-truth rules

- Owner-confirmed product and hostname decisions are recorded at [Issue #212](https://github.com/yqh-core/dev-tools/issues/212). Its latest top-level decision supersedes contradictory historical text below it.
- Implementation/release status lives in the current comments and acceptance evidence on [#214](https://github.com/yqh-core/dev-tools/issues/214), [#221](https://github.com/yqh-core/dev-tools/issues/221) and [#219](https://github.com/yqh-core/dev-tools/issues/219).
- A green GitHub Actions run proves only the checks that actually ran. It does not prove a separate Cloudflare account configuration, trademark clearance, Google indexing, revenue, or load capacity.
- Do not change production DNS, Worker/Pages bindings, secrets, WAF, billing/spend limits, brand identity or redirects based only on a stale README or an old issue paragraph. Re-read the latest evidence and use the appropriate owner/operator approval path.
