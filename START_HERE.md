# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-01 — after CI PR #384 merge; API Studio response inspector batch active)

- **Current Main:** `eb673909814e08dda0014459082ce3190189b334`.
- **CI PR #384 merged:** [PR #384](https://github.com/yqh-core/dev-tools/pull/384). Exact PR-head CI #46655041002 and Verify #46655040928 passed, including the Main 22-spec / 193-test Chromium suite and API Studio independent-site browser acceptance; CoderKit and API Studio Previews passed. The stale-head `always()` issue is fixed by `!cancelled()` while classifier failures still fail open to full validation.
- **Main merge-SHA checks:** CI #46658546527 and Verify #46658546492 succeeded. Both heavy jobs were safely skipped by exact-tree reuse after the same tree passed on the PR head. API Studio Production smoke #46658592971 passed. Main post-deploy SEO smoke #46658592716 passed. Nine-site technical crawl #46658592713 had completed the Main crawl and production homepage visual successfully; final quality-gate aggregation was still running at the last check.
- **Important measured correction:** PR #384's first ownership mapping moved the Main browser suite into Verify. Exact job time went from CI 465s + Verify 177s (PR #383) to CI 119s + Verify 608s (PR #384). It shortened the CI lane but serialized the two products and increased combined runner time from 642s to 727s. Do not call this a speedup.
- **Corrective ownership in the next single PR:** CI now owns the one Main build, its existing 22-spec / 193-test Chromium suite and all ten Main screenshot/trace groups. Verify owns only the independent API Studio build and its product-site E2E. The two product lanes run in parallel, with no duplicate Main build and no removed tests. Workflow ownership assertions were rewritten to lock this split.
- **Current WIP branch:** `feat/api-studio-response-inspector-v2`, created from the merged Main SHA above. One coherent PR is being prepared with the API Studio response-inspector improvement plus the measured CI-lane correction; no checks have run on this final branch yet.
- **API Studio product slice:** Body / Headers / Tests sections, MIME-aware JSON formatting, searchable header key/value rows, displayed UTF-8 byte labeling, text-only HTML/SVG/script handling, keyboard/touch targets and 320/390/1440 responsive tests. Guide, competitor review and UX method v1.18 are updated. Do not claim release until exact-head CI/Verify, both Previews, merge-SHA and Production smoke pass.
- **Main homepage plan remains active:** keep five task groups (API, JSON, JWT, Conversion, Network), API Studio as the full API flagship and API Debugger as the quick single-request path. After the API Studio batch, select one stable high-utility recommendation per task group for a curated homepage discovery surface; do not add a duplicate Popular grid or fake counters. Keep the full `/tools` catalogue.
- **Ten products:** nine core sites plus independent API Studio. Preserve each product's own palette, typography and art direction. DigImg security/Runner audit A–D remains owner-gated; StreamPlay/IP Locator selective; Forge Notes editorial support; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.
- **Analytics:** low-sample GSC/GA4/AdSense remains monitor-only. Use technical crawl only as a release regression gate.
- **Automation:** Weekday UX QA last completed focused API Studio Collection readiness checks, but the live Production explicit-send journey remains UNKNOWN. API Studio Product Execution's latest result is a generic scheduler failure with no deliverable. There is no live Weekly SEO Growth Review; do not recreate it.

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
