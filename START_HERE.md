# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-02 — Main 597f6e1; API Studio shipped; CI batch candidate prepared)

- **Current Main HEAD:** 597f6e129f95ff7fdd57e7874101ac8308b1d6b3 (PR #391 is documentation-only). The latest product/workflow Main commit remains d53ad195cf53f3644a70968069004514e8e9ee74 (PR #390).
- **API Studio:** independent flagship at https://apistudio.digdevbox.com. PR #385 remains Production-accepted. The Body / Headers / Tests response inspector, keyboard-accessible tabs, strict application JSON formatting, safe text-only rendering, searchable headers/body and local-only response navigation are shipped.
- **Unit Converter:** PR #388 is merged at df06658a214710633160153df09a42695bddf4ab; PR #390 merged at d53ad195cf53f3644a70968069004514e8e9ee74. The route-specific no-cache HTTP/final-URL/canonical/SI-IEC content contract and EN/ZH browser journey at 320/360/390/1440 are wired into the existing Production smoke. A fresh public page read on 2026-12-02 shows corrected 14-category, SI decimal / IEC binary and Mass / Force copy. The Main-triggered automated route/browser result has not been independently verified in this continuation; do not confuse the public read with terminal workflow acceptance.
- **CI efficiency:** PR #388 same-head baseline was 847 product-job runner-seconds (CI 168s + Verify 679s) and about 725s all-green critical path; observed queue wait was about zero in that single sample. Available evidence better supports fragmented intermediate PR heads / stale-run churn and serial Verify suites than sustained queue saturation. Do not infer queue health from one run.
- **Current CI candidate:** ci/verify-parallel-product-lanes-dec-02, based on latest Main 597f6e1. It separates Main (23 browser spec entries / 11 diagnostic artifact groups) and independent API Studio build/E2E into Verify runners, preserving the required build aggregate and fail-closed lane checks. It also adds a job-level pre-run guard so the Production detector does not allocate a runner for PR or failed Verify completions; manual Production dispatch remains. Static ownership assertions cover the Unit Converter #390 contract. Candidate only: no PR is open and no GitHub Actions validation has run on it. Open one benchmark PR only after exact Main route/browser acceptance is established; compare all-green time and total runner cost before adopting parallel lanes.
- **Batch method:** one user outcome → complete code/tests/copy/method → focused local validation → one final PR head → one CI/Verify/Preview set → affected Production smoke. No speculative pushes during validation; inspect milestones, not tight polling. Keep PR cancellation; Main checks remain uncancelled; no queue:max on cancellable PR checks.
- **API Studio next P2:** validate first explicit request → save/organize → environment reuse → ordered collection run → explain failed assertion / NOT SENT → manual recovery without silent resend. Reuse existing Runner, history, import/export and OpenAPI behavior first; add only reproducible, fixture-backed improvements. Preserve local-first/no-account, explicit-send-only networking, redaction, backup compatibility and Relay owner gates.
- **Homepage / ten products:** keep API, JSON, JWT, Conversion and Network task groups; API Studio full-workspace flagship; API Debugger quick one-request path; full /tools catalogue. Audit the five existing destinations and Featured-tool value without duplicate grids. Ten experiences remain nine core sites plus API Studio; each keeps its own brand, art direction and typography.
- **Portfolio controls:** DigImg remains owner-gated; StreamPlay / IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge / Draw and DigTTSReader HOLD; Geek Typing FROZEN. No owner-only gates changed.
- **Analytics / automation:** low-sample GSC / GA4 / AdSense remains monitor-only. The existing two schedules remain unchanged; historical UX QA was scoped to Collection readiness, not all ten products. No newer scheduled result was independently verified in this continuation.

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
