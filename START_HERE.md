# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

# CURRENT CONTINUATION — 2026-12-02 (Main 79715b7; PR #396 merged; API Studio #397 implementation)

**Current Main HEAD:** 79715b7137d0db94542c02b79fc22424602ce4ec.

## Confirmed release and acceptance state

- PR #395 shipped the single-URL HTTP Status Checker redirect trace and honestly named Edge check time. Main merge-SHA CI, Verify, Cloudflare Pages deployment and Production smoke passed; the route-specific redirect-trace EN/ZH production contract remains a follow-up.
- PR #396 merged at 79715b7137d0db94542c02b79fc22424602ce4ec. It adds a test-only integrated journey on the real independent API Studio /app/ surface: environment → scoped variables → nested ordered Collection → explicit Runner → PASS / upstream assertion FAIL / local NOT SENT → manual repair → deliberate rerun. Exact-head CI #46812355950 and Verify #46812355961 succeeded, including Main baseline and independent API Studio validation. It changes no product runtime or production configuration; it is an acceptance test delivery, not a new product release.
- API Studio's response inspector remains Production-accepted from PR #385 at 2853fadc: Body / Headers / Tests, accessible tabs, MIME-aware formatting, safe text rendering and local response navigation are shipped.

## Current active product WIP — API Studio #397

- Implementation branch: feat/api-studio-local-collection-run-history, based on Main 79715b7.
- Current candidate changes four files: src/tools/api-debugger/collection-run-history.ts, its unit tests, src/pages/ApiStudio.page.vue and the standalone API Studio integrated E2E journey.
- Scope: versioned browser-local history, up to 25 runs / 30 days, up to 100 request-result summaries per run and a 512 KiB serialized storage ceiling. Persist only run metadata, collection/environment labels, method, outcome, upstream status, elapsed time and allow-listed diagnostic category. Do not retain URLs, query values, headers, request/response bodies, response headers, scripts, data-row values, environment values or raw error text.
- Historical reports are read-only. Opening/filtering/downloading/deleting history never resends a request; new network activity still requires the explicit workspace Run action. Clear-one and clear-all are available. Storage quota/unavailable handling must keep the current live run result readable and show concise recovery feedback.
- PR #401 and the subsequent validation-trigger recovery PR #402 were both closed unmerged; neither is a product release. The source/test/docs tree is preserved on the same feature branch and is being submitted as one final PR #403 for its opened-event CI / Verify set.
- The first CI attempt on the original PR #401 candidate (#46818819126) failed only at Lint with 38 style errors across the four product/test files. Its job log was inspected once and the reported `prefer-template`, import-order, blank-line and `prefer-includes` findings were corrected without relaxing rules or excluding files. The old Verify #46818819129 was on a superseded head and is not current-head evidence. PR #402's provisional runs were not accepted and were closed as part of finalizing the documentation/source tree.
- PR #403 is the sole current validation candidate. Read its live PR head for the exact SHA; use only its terminal CI / Verify / applicable Preview set. No local test execution is claimed: this session has GitHub repository/Actions access, not a checked-out build runtime. The eight focused unit cases and desktop/mobile task tests are source-level coverage until the new PR completes.

## CI and engineering execution method

- Current .github/workflows/ci.yml and verify.yml use push only on main, plus pull_request and manual dispatch. Feature-branch commits therefore do not start the Main push workflows; the PR is opened only after one coherent implementation/test/docs candidate is frozen. This is intentional batching, not a disabled release gate.
- Keep independent Main and API Studio Verify lanes and the existing CI checks. Open one PR for this complete #397 batch, allow one exact-head CI / Verify / required Preview set, and inspect its terminal result once. Fix a demonstrated failure in one consolidated next candidate; do not micro-commit during a running validation and do not busy-poll.
- The controlled serial/parallel sample was 847 vs 686 runner-seconds and ~725s vs 396s critical path, with zero observed queue wait in both one-off samples. The 100-run snapshot showed candidate fragmentation, not proof of general runner queue saturation. Do not increase concurrency, workers or caches without comparable measurements.
- Old Issue #386 is closed and superseded. The active CI architecture item is #400. First prove a real Cloudflare Pages check_run.completed event reaches a no-side-effect probe (App ID 85455, exact check Cloudflare Pages: coderkit, main, payload head_sha). Do not replace the safe poller unless that real event is observed. No production smoke, deploy, account or Cloudflare changes in phase 0.

## Ordered product roadmap

1. Finish #397 implementation, unit and desktop/mobile task acceptance in one PR; merge only on exact-head green gates and then verify the merge-SHA / applicable Production journey.
2. Run #400's phase-0 event proof, then implement event-driven release orchestration only if the actual provider signal is delivered and duplicate/idempotency fixtures pass.
3. Main Crontab Generator #398: correct four-field helper examples, clearly separate five-field Unix cron from any explicit seconds dialect, and implement deterministic next-five schedule preview with IANA timezone / DST handling and concise EN/ZH guidance.
4. Reconcile Forge Notes #36/#37 on a fresh Main-based branch as one content batch; #31 remains draft/noindex.
5. Continue selective portfolio maintenance within the established site tiers and owner/privacy gates.

## Homepage, tools and ten-product portfolio

- Main homepage keeps API / JSON / JWT / Conversion / Network; API Studio is the full workspace flagship, API Debugger remains quick single-request, and /tools stays complete. No duplicate Popular/Featured grid or invented counters.
- Ten experiences = nine core sites plus independent API Studio. Each keeps its own palette, typography, composition and audience; share quality standards and methodology, not a universal skin.
- DigImg stays owner-gated by Windows Runner security A–D; StreamPlay and IP Locator are selective; Forge Notes is editorial support; Fangdai is MAINTAIN ONLY; ImageForge/Draw and DigTTSReader remain HOLD; Geek Typing remains FROZEN.
- Low-sample GSC / GA4 / AdSense is monitor-only. Technical route, privacy, browser and production smoke coverage remain release gates.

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
