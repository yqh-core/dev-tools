# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-01)

- Main remains at `ab3ffcf04f5eeea34f0a17822e23481085354b92`; API Studio PR #371 is accepted in Production (one real GET, HTTP 200 in 16 ms, one Relay call/no retry, 390/1440 checks).
- API Studio PR [#373](https://github.com/yqh-core/dev-tools/pull/373) is the only active product-code WIP; exact head `041763caded96f8cad9c2c609b40f0c0cbf64e89`. Independent API Studio Build #46579509565 passed, including 37/37 browser E2E tests; the formerly clipped readiness badge is now “Setup”, with detailed reasons retained accessibly. Exact-head CI #46579509569 and API Studio Pages Preview were still in progress at this checkpoint. PR #373 is unmerged and not Production-accepted.
- Documentation PR [#372](https://github.com/yqh-core/dev-tools/pull/372) merged at `28f537f19cacc1e9ca09c57af863ea59ca6fff88`. The later consolidated handoff / UX method v1.10 is a post-merge follow-up on `docs/dec01-execution-results-handoff`, commit `356fa6c15035b6aa6a5c4cd493bd6870f49230d6`; a separate docs PR is being prepared so it is not mistaken for content already merged.
- The live automation inventory has exactly two enabled tasks. UX QA run `81ac3d01-4118-8328-a735-03bab4bd105d` covered API Studio readiness, not all ten sites. API Studio Product Execution `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically with no deliverable. Weekly SEO Growth Review was absent from the latest live inventory. No schedule was changed or task manually rerun.
- Low-sample GSC/GA4/AdSense remains monitor-only. Preserve each product's distinct visual identity and all existing portfolio gates.

Read the [2026-12-01 execution results and automation reconciliation](ops/engineering-sessions/2026-12-01-execution-results-and-automation-reconciliation.md) first when resuming after this checkpoint.


This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Read in this order

1. [Execution Control Board](strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md) — current priorities, release decisions, known risks and exact evidence state.
2. [Ten-product improvement matrix](strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md) — site-by-site tiers, completed work, visual/content direction and next measurable actions.
3. [Product UX and content method](strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md) — current methodology v1.9 for homepage, tools, tutorials, settings, accessibility and release evidence.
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
