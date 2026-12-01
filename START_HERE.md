# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-01)

- Main baseline after PR #371: `ab3ffcf04f5eeea34f0a17822e23481085354b92`.
- PR [#371](https://github.com/yqh-core/dev-tools/pull/371) merged; exact PR-head CI #46569506461 and Verify #46569506477 passed. Post-merge API Studio Production smoke #46575544883 then passed 6/6 on exact Main SHA `ab3ffcf...`; the real explicit GET returned HTTP 200 in 16 ms, single Relay call/no auto retry, with 390/1440 layout checks. Main post-deploy CSP guard #46575544792 passed on both Main aliases.
- The live automation inventory has exactly two enabled tasks. The latest completed UX QA run is #81ac3d01-4118-8328-a735-03bab4bd105d and tested API Studio request readiness (not all ten sites). API Studio Product Execution run #87c53430-1df0-8330-9bf2-bc2b93c7624c failed with no deliverable. Full attribution and history are recorded in the latest session log below.
- Low-sample GSC/GA4/AdSense remains monitor-only. Preserve all portfolio investment gates and distinct visual identities.

Read the [2026-12-01 execution results and automation reconciliation](ops/engineering-sessions/2026-12-01-execution-results-and-automation-reconciliation.md) first when resuming after this checkpoint.


This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Read in this order

1. [Execution Control Board](strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md) — current priorities, release decisions, known risks and exact evidence state.
2. [Ten-product improvement matrix](strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md) — site-by-site tiers, completed work, visual/content direction and next measurable actions.
3. [Product UX and content method](strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md) — current methodology v1.8 for homepage, tools, tutorials, settings, accessibility and release evidence.
4. [API Studio product README](product-api-studio/README.md) — routes, local-first data model, build and product-specific acceptance.
5. [Latest post-deploy / API Studio evidence](ops/engineering-sessions/2026-12-01-postdeploy-identity-and-api-studio-p2.md) — current CSP Preview isolation, visual review, release proof and first-request acceptance gap.
6. [API Studio production evidence](ops/engineering-sessions/2026-11-29-api-studio-production-evidence.md) — measured independent-host and Relay deployment facts, plus what is not yet proven.
7. [Relay shared-rate-limit security notes](docs/security/API_RELAY_SHARED_RATE_LIMITER.md) — current deployment state, Cloudflare Free-tier limits, spend controls and rollout gates.
8. [API Studio naming-risk record](ops/engineering-sessions/2026-11-29-api-studio-trademark-risk.md) — preliminary register screen and unresolved prior-use/CNIPA questions.
9. [Latest Product UX QA](ops/engineering-sessions/2026-11-30-ux-qa.md) — exact task fixture, Main/Production evidence, limitations and next action.

## Source-of-truth rules

- Owner-confirmed product and hostname decisions are recorded at [Issue #212](https://github.com/yqh-core/dev-tools/issues/212). Its latest top-level decision supersedes contradictory historical text below it.
- Implementation/release status lives in the current comments and acceptance evidence on [#214](https://github.com/yqh-core/dev-tools/issues/214), [#221](https://github.com/yqh-core/dev-tools/issues/221) and [#219](https://github.com/yqh-core/dev-tools/issues/219).
- A green GitHub Actions run proves only the checks that actually ran. It does not prove a separate Cloudflare account configuration, trademark clearance, Google indexing, revenue, or load capacity.
- Do not change production DNS, Worker/Pages bindings, secrets, WAF, billing/spend limits, brand identity or redirects based only on a stale README or an old issue paragraph. Re-read the latest evidence and use the appropriate owner/operator approval path.
