# CURRENT CONTINUATION — 2026-12-02 (PR #406 merged; Crontab Generator PR #407 active)

**Repository:** `yqh-core/dev-tools` · **Main baseline:** `abd8a098c0f7dba67c96359a81ca33f129a68477` · **Product issue:** [#398 — Crontab Generator](https://github.com/yqh-core/dev-tools/issues/398) · **Implementation PR:** [#407](https://github.com/yqh-core/dev-tools/pull/407)

## Verified Main state

- PR #406 — Node 24 GitHub Actions migration — is merged. Final PR head `ce0a99a3b19d8144422b28bb31651476919d7113`: CI #46886523324 and Verify #46886523296 both succeeded.
- Merge SHA `abd8a098c0f7dba67c96359a81ca33f129a68477`: Main CI #46888309680 and Verify #46888309626 succeeded. API Studio Production smoke #46888394740 succeeded; Post-deploy SEO smoke #46888394554 and SEO production crawl #46888394747 were still running at the last recorded snapshot.
- API Studio Collection Run History (PRs #403/#405) is delivered; do not reopen without a reproduced defect.

## Workflow operating model

- PR #406 removed the CSP Preview and GSC redirect audit self-trigger paths while preserving real input-triggered checks.
- A 12-hour Actions snapshot showed frequent candidate churn and cancelled stale heads, but no evidence of systemic runner queue saturation. The larger avoidable costs were fragmented commits and trigger fan-out.
- Verify keeps Main validation mandatory for Main product changes; the independent API Studio build/E2E lane runs only when changed paths touch its product or shared runtime/build surfaces. Main-only tool/locale/guide changes skip that lane; unknown shared source paths fail closed.
- Work rule: complete one coherent feature batch (implementation, tests, copy, guide, method notes), freeze it, open one PR, then inspect one exact-head CI/Verify/Preview set. Do not poll running jobs repeatedly or rerun superseded SHAs.
- Production smoke scripts are control-plane inputs for the post-deploy gate: their edits run the route smoke against current Production without waiting for a new deployment. Product source/locale/guide changes remain deployable and wait for the exact production deployment. Test-only sources run CI/Verify but are excluded from this release classifier. Cloudflare Pages' own Git preview/build triggers are separate and are not changed here.

## Active product — Crontab Generator #398 / PR #407

- PR #407 is open from `feat/crontab-generator-workbench`, based on the Main SHA above. The candidate contains the complete product, test, production-smoke and method-documentation slice.
- First CI attempt on the initial head found lint-style violations and one stale expected `actions/upload-artifact` inventory count. Both causes were corrected in follow-up commits; the latest exact-head CI/Verify results are pending. Do not describe the candidate as passing or released until the latest head completes all required gates.
- Product contract: standard five-field Unix cron; numeric values plus English month/day names; lists, ranges, steps; Sunday 0/7; common @ macros; @reboot is event-based with no wall-clock preview. Six-field seconds syntax is deliberately not mixed into the default editor.
- Workbench: direct expression input, common presets, structured five-field editor that round-trips to the expression, live validity and natural-language explanation, advanced display options, next-five preview, searchable IANA time zone, UTC comparison and DST caveats.
- Privacy: parsing and preview stay in-browser; no expression is uploaded, no scheduler is configured, and no job is executed.
- EN/ZH guide and UI copy distinguish Unix cron from Quartz/Spring, AWS EventBridge and GitHub Actions (five fields but UTC/platform-specific).
- Automated gates: parser/macro/alias/OR-semantics/DST/leap-day unit tests; desktop/mobile Playwright for field editing, keyboard focus, presets, time-zone change, EN/ZH summary, privacy and 320/360/390/1440 px overflow; Production route smoke for HTTP 200, canonical, H1/title, indexability, five-field scope and next-five copy.

## Ordered continuation

1. Validate PR #407's latest exact-head CI, Verify and applicable Pages Preview once they reach terminal state; fix only demonstrated failures in one consolidated follow-up.
2. Merge only after required checks pass; confirm the merge SHA and Production route smoke.
3. Then resume Issue #400 phase-0 Cloudflare event-delivery proof. Keep the safe poller until the real exact-App/exact-SHA event is proven.
4. Continue the ten-product improvement matrix by measured user-task value; preserve each site's own art direction.

## Safety boundaries

- Do not change Cloudflare settings, DNS, secrets, Workers/Pages bindings, billing, WAF or Production Relay configuration in this slice.
- No invented traffic, revenue, conversion or user-testing claims. Low-sample analytics remain monitor-only.
- Do not replace real browser/privacy/security coverage with manual assurances or weaker gates.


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
