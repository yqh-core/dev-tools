# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-01 — after API Studio PR #380 Production acceptance)

- Main is e89d5613f6d6c522f947f0c177d6ce223225b366. PR #379's exact-tree CI/Verify reuse has been demonstrated on two Main merges.
- API Studio Runner PR #380 is merged; exact-head CI #46611721283, Verify #46611721230 and both Pages Previews passed. Result-to-request navigation, ancestor expansion, keyboard focus, deleted-request history, rename consistency, tests and guides shipped.
- API Studio merge-SHA Production smoke #46613720311 and Main post-deploy smoke #46613720271 passed. Main CoderKit Pages production check passed. Main technical crawl #46613720436 passed deployment wait and was still crawling Main at last check; this is not a nine-site crawl.
- API Studio next: redacted Runner error-origin metadata, explicit manual retry only and result filters. Main next: JSON Workspace tree search/navigation, JSONPath/value copy, expand/collapse and accessible keyboard behavior.
- CI evidence: 7 changing PR heads generated 14 CI/Verify runs, 6 stale cancellations and 5 intermediate-head failures; no queue delay was evidenced. Batch work and push one final head; don't increase concurrency by guesswork.
- Main Chromium E2E includes 22 spec files with workers=1/retries=2. Capture step timing and memory before a controlled two-worker trial.
- Ten experiences keep their own visual identities. GSC / GA4 / AdSense remain monitor-only at low sample size. Preserve all HOLD / MAINTAIN ONLY / FROZEN and owner-gated boundaries.
- Two enabled automations remain unchanged. UX QA was a local/read-only API Studio readiness run, not ten-site QA; Product Execution failed generically without a deliverable.

Read the execution board, ten-product matrix, engineering efficiency method v1.2, product UX/content method v1.13, API Studio competitor review and latest execution/automation reconciliation before resuming.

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
