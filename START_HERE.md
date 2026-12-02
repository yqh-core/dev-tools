# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-02 — PR #392 merged; CI topology measured; product queue refreshed)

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
