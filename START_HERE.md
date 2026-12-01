# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-01)

- Main is 49c81532e585d786539a0a5c37c9cff13566f471. API Studio readiness/build identity PR #373 and test-only follow-up #376 are merged. PR #376 CI #46583617667 and Verify #46583617533 passed; both Cloudflare Preview checks passed. The corrected post-merge Production smoke remains to be confirmed.
- PR #375 is being rebuilt on current Main with Main-only production-crawl triggering, per-PR stale-run cancellation, a conservative docs-only job-level fast path, and refreshed engineering / product methods. Do not claim merge until exact-head checks pass.
- API Studio is the independent tenth product and the API flagship. The next P1 is a clearer task-led homepage first fold and Settings chrome polish; competitor findings are in strategy/API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md.
- DigDevBox has ten distinct product experiences. Keep each site's visual identity. Low-sample GSC / GA4 / AdSense remains monitor-only. Preserve investment tiers and owner-gated infrastructure boundaries.

Read the engineering efficiency method, API Studio competitor review, execution board and latest reconciliation before resuming.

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
