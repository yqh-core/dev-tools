# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-01 — after JSON Workspace PR #383 merge)

- **Current Main:** 00e52c5adc1ffe5884b2e5e2acce350257f1a0ad.
- **PR #383 shipped:** searchable, keyboard-accessible JSON Workspace Tree Inspector; exact-head CI #46650889038 and Verify #46650888995 passed, as did both Page Previews. Main merge-SHA CI #46652312013 and Verify #46652311844 passed through proven exact-tree check reuse.
- **Main release follow-up:** Main post-deploy smoke #46652354942 failed only because its strict JSON Workspace description baseline lagged behind the Tree Inspector copy; exact deployment SHA, homepage H1 and legacy noindex checks passed. Main technical crawl #46652354732 succeeded. PR #384 synchronizes the smoke expectation and locks it to locales/en.yml with a regression test. API Studio smoke #46652354816 correctly skipped its production job because no API Studio deployable files changed.
- **Current WIP — PR #384:** CI/Verify ownership redesign. The existing Main 22-spec/193-test Chromium suite and ten diagnostic artifact groups move to Verify immediately after the Main production build. CI keeps Lint, Relay/DO checks, unit and Vitest typecheck, plus a manual-only standalone Main build. Static policy test preserves every test path, artifact and required check identity.
- **Measured baseline:** CI build 111s + Main E2E 318s; Verify Main build 98s + API Studio build 7s + API Studio 37-test E2E 40s. Compare the post-change exact-head steps before claiming a speed improvement.
- **Next API Studio P1:** Body / Headers / Tests response-inspector hierarchy, searchable response headers, media-aware safe JSON/text formatting, accurate displayed-body size language and no extra Relay calls on tab/filter changes. Track in Issue #303.
- **API Studio Runner #382:** exact merge-SHA Production smoke #46628269753 passed. Manual retry only; no automatic replay.
- **Ten products:** nine core sites + independent API Studio; preserve distinct identities and current tier/owner gates. Main keeps the API/JSON/JWT/Conversion/Network task groups, API Studio flagship, API Debugger quick one-request path and complete /tools catalogue. Low-sample GSC/GA4/AdSense remains monitor-only.
- **Automation:** exactly two enabled schedules; Weekday UX QA last completed API Studio readiness QA; Product Execution last failed generically with no deliverable. Prompts refreshed in place, IDs/recurrence/timezone America/Chicago/enabled status preserved.

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.
## Read in this order

1. [Execution Control Board](strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md) — current priorities, releases and blockers.
2. [Ten-product improvement matrix](strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md) — tiers, product states and next actions.
3. [Engineering efficiency method](strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md) — batch development, final-head validation and measurable CI experiments (v1.2).
4. [Product UX and content method](strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md) — ten-site homepage, tool, guide and content standard (v1.13).
5. [API Studio competitor UX review](strategy/API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md) — Abacus.AI, JetBrains, GitHub Primer, Postman and Bruno decisions.
6. [API Studio product README](product-api-studio/README.md) — routes, local-first model, build and acceptance.
7. [Latest API Studio delivery record](ops/engineering-sessions/2026-12-01-postdeploy-identity-and-api-studio-p2.md) — Runner navigation, production state and next slice.
8. [Latest CI and delivery audit](ops/engineering-sessions/2026-12-01-github-actions-efficiency-audit.md) — run evidence, Main check reuse and E2E profiling.
9. [Execution results and automation reconciliation](ops/engineering-sessions/2026-12-01-execution-results-and-automation-reconciliation.md) — exact delivery, automations and portfolio backlog.
10. [API Studio production evidence](ops/engineering-sessions/2026-11-29-api-studio-production-evidence.md) — measured host behavior and limitations.
11. [Relay shared-rate-limit security notes](docs/security/API_RELAY_SHARED_RATE_LIMITER.md) — deployment state and owner-gated rollout.
12. [API Studio naming-risk record](ops/engineering-sessions/2026-11-29-api-studio-trademark-risk.md) — naming/prior-use/CNIPA questions.
## Source-of-truth rules

- Owner-confirmed product and hostname decisions are recorded at [Issue #212](https://github.com/yqh-core/dev-tools/issues/212). Its latest top-level decision supersedes contradictory historical text below it.
- Implementation/release status lives in the current comments and acceptance evidence on [#214](https://github.com/yqh-core/dev-tools/issues/214), [#221](https://github.com/yqh-core/dev-tools/issues/221) and [#219](https://github.com/yqh-core/dev-tools/issues/219).
- A green GitHub Actions run proves only the checks that actually ran. It does not prove a separate Cloudflare account configuration, trademark clearance, Google indexing, revenue, or load capacity.
- Do not change production DNS, Worker/Pages bindings, secrets, WAF, billing/spend limits, brand identity or redirects based only on a stale README or an old issue paragraph. Re-read the latest evidence and use the appropriate owner/operator approval path.
