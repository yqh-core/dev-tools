# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-01 — PR #385 response inspector hardening)

- **Current Main:** `eb673909814e08dda0014459082ce3190189b334`.
- **PR #384 merged and production gates green:** merge-SHA CI #46658546527, Verify #46658546492, API Studio Production smoke #46658592971, Main post-deploy smoke #46658592716 and nine-site technical crawl #46658592713 all SUCCESS.
- **API Studio PR #385 remains OPEN and is not Production:** previous head `f366a4cd64845a74a5f94f01b003d82b60f35087`. Independent-site Verify #46663644465 passed 42 browser tests; both Page Previews passed. Main CI #46663643889 failed 1 of 193 selected tests: the existing Main-hosted API Studio assertion test still searched in Body instead of opening Tests; 192 passed and diagnostic artifacts uploaded.
- **Latest Product Execution automation:** run `34aa1ebb-ace0-8327-8207-1fa04e665fa2`, completed 2026-12-01 14:20:14Z with matching `latest_result.run_id`. It identified incomplete keyboard ARIA tab navigation, overly broad +json detection and the outdated Main-hosted assertion journey.
- **PR #385 scope:** product-only. Restore CI/Verify workflow files and workflow contract tests to exact PR #384 Main content. Keep PR #384 as current workflow architecture; evaluate alternatives after this product release.
- **API Studio final batch:** Body / Headers / Tests use WAI-ARIA tabs, active-only tab stop, Left/Right wrap and Home/End automatic activation; only application/json and application/*+json are formatted; raw text for text media suffixes, malformed or missing MIME; mixed single-request PASS/FAIL test; Main and independent-site E2E both navigate to Tests. Response remains text-only, redacted and makes no additional Relay requests when switching sections.
- **Next Main tool batch:** Unit Converter 14-vs-11 category copy, hardcoded English in Chinese controls, SI vs IEC data-size notation, worked guide and Playwright. See Issue #325.
- **Homepage:** five task groups and full /tools directory already exist. Audit current destination quality; do not add duplicate Featured/Popular blocks.
- **Automations:** Weekday UX QA last matching run `81ac3d01-4118-8328-a735-03bab4bd105d` completed focused Collection readiness QA; Production explicit-Send journey remains UNKNOWN. Product Execution `34aa...` completed with the findings above. IDs, schedules, timezones and enabled states unchanged. No Weekly SEO Growth Review exists.
- **Analytics:** low-sample GSC/GA4/AdSense remains monitor-only. Technical crawl is a release regression gate.

## Read in this order

1. [Execution Control Board](strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md) — current priorities, releases and blockers.
2. [Ten-product improvement matrix](strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md) — tiers, product states and next actions.
3. [Engineering efficiency method](strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md) — batch development, final-head validation and measurable CI experiments (v1.5).
4. [Product UX and content method](strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md) — ten-site homepage, tool, guide and content standard (v1.18).
5. [API Studio competitor UX review](strategy/API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md) — Abacus.AI, JetBrains, GitHub Primer, Postman and Bruno decisions.
6. [API Studio product README](product-api-studio/README.md) — routes, local-first model, build and acceptance.
7. [Current API Studio / CI batch](ops/engineering-sessions/2026-12-01-api-studio-response-inspector-and-ci-batch.md) — PR #384 timing correction, response inspector scope and scheduled-task reconciliation.
8. [Latest API Studio delivery record](ops/engineering-sessions/2026-12-01-postdeploy-identity-and-api-studio-p2.md) — Runner navigation, production state and prior slice.
9. [Latest CI and delivery audit](ops/engineering-sessions/2026-12-01-github-actions-efficiency-audit.md) — run evidence, Main check reuse and E2E profiling.
10. [Execution results and automation reconciliation](ops/engineering-sessions/2026-12-01-execution-results-and-automation-reconciliation.md) — exact delivery, automations and portfolio backlog.
11. [API Studio production evidence](ops/engineering-sessions/2026-11-29-api-studio-production-evidence.md) — measured host behavior and limitations.
12. [Relay shared-rate-limit security notes](docs/security/API_RELAY_SHARED_RATE_LIMITER.md) — deployment state and owner-gated rollout.
13. [API Studio naming-risk record](ops/engineering-sessions/2026-11-29-api-studio-trademark-risk.md) — naming/prior-use/CNIPA questions.
## Source-of-truth rules

- Owner-confirmed product and hostname decisions are recorded at [Issue #212](https://github.com/yqh-core/dev-tools/issues/212). Its latest top-level decision supersedes contradictory historical text below it.
- Implementation/release status lives in the current comments and acceptance evidence on [#214](https://github.com/yqh-core/dev-tools/issues/214), [#221](https://github.com/yqh-core/dev-tools/issues/221) and [#219](https://github.com/yqh-core/dev-tools/issues/219).
- A green GitHub Actions run proves only the checks that actually ran. It does not prove a separate Cloudflare account configuration, trademark clearance, Google indexing, revenue, or load capacity.
- Do not change production DNS, Worker/Pages bindings, secrets, WAF, billing/spend limits, brand identity or redirects based only on a stale README or an old issue paragraph. Re-read the latest evidence and use the appropriate owner/operator approval path.
