# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-01 — API Studio shipped; Unit Converter exact-head checks green, Production acceptance pending)

- **Current Main:** `a1c25fb1c323da6ee11f15857c09be83c61ba854`.
- **API Studio:** PR #385 remains merged and Production-accepted at merge SHA `2853fadc4793f49cdac4f3ff2c3cdffceb45ddad`. Main merge-SHA CI / Verify, API Studio Production smoke 6/6, Main post-deploy smoke and nine-site technical crawl passed.
- **Current product WIP:** [Unit Converter PR #388](https://github.com/yqh-core/dev-tools/pull/388), exact observed head `536e706b64cee2e152ca49a0cbe386fc6b744537`, based on the earlier Main snapshot `2853fadc`. Main has since advanced to `a1c25fb` through a docs/handoff-only commit. PR is open, non-draft and GitHub reports mergeable.
- **Exact-head checks:** CI [#46701759139](https://github.com/yqh-core/dev-tools/actions/runs/46701759139) SUCCESS (1,598 unit tests / 141 files, lint 0 errors and 837 warnings, Relay/DO checks and typecheck); Verify [#46701759067](https://github.com/yqh-core/dev-tools/actions/runs/46701759067) SUCCESS (195 Main Chromium E2E, 40 API Studio E2E, 58 API Studio output-contract checks). CoderKit Preview [#142840255953](https://github.com/yqh-core/dev-tools/runs/142840255953) and API Studio Preview [#142840918955](https://github.com/yqh-core/dev-tools/runs/142840918955) succeeded. Preview is not Production.
- **Production QA finding:** the public Unit Converter page and guide still say 11 categories and describe `KB = 1024 B`, while the FAQ calls `kB = 1000 B` and `KiB = 1024 B`. PR #388 corrects the SI / IEC distinction and bilingual tool/guide copy. See [2026-12-01 UX QA log](`ops/engineering-sessions/2026-12-01-unit-converter-si-iec-production-qa.md`).
- **Next:** finish PR #388 merge and Production acceptance; then run the separate Issue #386 CI architecture review. Do not start a second product-code WIP.
- **API Studio status:** independent flagship at https://apistudio.digdevbox.com; response Body / Headers / Tests, accessible keyboard tabs, strict application JSON formatting, safe text-only rendering and local-only response navigation are shipped.
- **Main homepage:** preserve API, JSON, JWT, Conversion and Network task groups, API Studio flagship, API Debugger quick one-request path and full /tools catalogue. No duplicate Popular grid or broad redesign without a reproduced discovery defect.
- **Portfolio:** ten product experiences = nine core sites plus independent API Studio. DigImg remains owner-gated on Windows Runner security A–D; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN. Preserve each site's visual identity.
- **Analytics:** low-sample GSC / GA4 / AdSense remains monitor-only; technical crawl is a release regression gate.
- **Automations:** the last completed Weekday UX QA result `81ac3d01-4118-8328-a735-03bab4bd105d` is the prior Collection-readiness run, not this Unit Converter QA. This run's live run/result identity mismatch is recorded in the dated log; schedules and settings were not changed.

## Read in this order

1. [Execution Control Board](strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md) — current Main, active PR and blockers.
2. [Ten-product improvement matrix](strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md) — tiers, distinct visual systems and next actions.
3. [Engineering efficiency method](strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md) — batch delivery, layered validation and benchmark rules (v1.7).
4. [Product UX and content method](strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md) — ten-site homepage/tool/guide standard (v1.19).
5. [API Studio competitor UX review](strategy/API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md) — Abacus.AI, JetBrains, Primer, Postman and Bruno.
6. [Long-term execution roadmap](strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md) — ordered post-#388 program.
7. [CI architecture benchmark Issue #386](https://github.com/yqh-core/dev-tools/issues/386) — separate evidence-led workflow experiment.
8. [Unit Converter PR #388](https://github.com/yqh-core/dev-tools/pull/388) and [Issue #387](https://github.com/yqh-core/dev-tools/issues/387) — current product WIP.
9. [API Studio roadmap Issue #303](https://github.com/yqh-core/dev-tools/issues/303) — follow-on product backlog.
10. [Current delivery and efficiency session](ops/engineering-sessions/2026-12-01-batch-delivery-ci-api-studio-and-ten-site-handoff.md) — exact run IDs, methods and next sequence.
11. [Latest CI audit](ops/engineering-sessions/2026-12-01-github-actions-efficiency-audit.md) — trigger, cancellation, duration and cache evidence.
12. [API Studio product README](product-api-studio/README.md) — production routes, local-first model and release gates.
13. [Relay security gate](docs/security/API_RELAY_SHARED_RATE_LIMITER.md) and [Issue #221](https://github.com/yqh-core/dev-tools/issues/221) — owner-only production evidence.

## Source-of-truth rules

- Owner-confirmed product and hostname decisions are recorded at [Issue #212](https://github.com/yqh-core/dev-tools/issues/212). Its latest top-level decision supersedes contradictory historical text below it.
- Implementation/release status lives in the current comments and acceptance evidence on [#214](https://github.com/yqh-core/dev-tools/issues/214), [#221](https://github.com/yqh-core/dev-tools/issues/221) and [#219](https://github.com/yqh-core/dev-tools/issues/219).
- A green GitHub Actions run proves only the checks that actually ran. It does not prove a separate Cloudflare account configuration, trademark clearance, Google indexing, revenue, or load capacity.
- Do not change production DNS, Worker/Pages bindings, secrets, WAF, billing/spend limits, brand identity or redirects based only on a stale README or an old issue paragraph. Re-read the latest evidence and use the appropriate owner/operator approval path.
