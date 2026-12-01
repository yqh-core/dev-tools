# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-01 — API Studio shipped; Unit Converter next)

- **Current Main:** 2853fadc4793f49cdac4f3ff2c3cdffceb45ddad.
- **API Studio PR #385 is merged and Production-accepted.** Final tested head: 13cbc5674f0379e1a15115c6dbccf0bd5dfe35ac. Main merge-SHA CI #46672789988 and Verify #46672790093 reused exact-head checks and skipped duplicate heavy jobs. API Studio Production smoke #46672857734 passed 6/6; Main post-deploy smoke #46672857707 and nine-site technical crawl / quality gate #46672857754 passed.
- **Current product WIP:** Unit Converter PR #388, head 6637416924af2f61c8fdd20f87cd6605a88e0022, based on Main above. CI #46681835241 passed. Verify #46681835943 was still running Main browser regression at the last inspection; CoderKit Preview had succeeded. Do not infer terminal Verify, merge or Production acceptance.
- **Unit Converter scope:** all 14 categories and unit names localized in EN/ZH; Mass distinct from Force; SI decimal and IEC binary storage units correctly labeled; Chinese customary units preserved; temperature remains affine; inputs/results localized; concise bilingual worked guide and responsive browser acceptance. See PR #388 and Issue #387.
- **Current Actions ownership:** CI supplies Lint, Relay/DO checks, unit tests and typecheck. Verify remains the Cloudflare-compatible Main build and browser-regression owner, then builds/tests independent API Studio. Docs-only classification and exact-tree reuse avoid duplicate heavy work when proven. Main and API Studio browser suites currently run sequentially inside Verify.
- **CI diagnosis:** PR #383 measured 465s CI + 177s Verify = 642 runner-seconds; PR #384 first layout 119s + 608s = 727; PR #385 terminal release 114s + 578s = 692. These are single-run observations, not a statistical benchmark. Historical sampling did not show strong queue-delay evidence; intermediate PR heads and serial product E2E are clearer inefficiencies. Issue #386 is the separate post-#388 benchmark.
- **API Studio status:** independent flagship at https://apistudio.digdevbox.com. Response Body / Headers / Tests, accessible keyboard tabs, conservative application JSON formatting, searchable headers/body and no-extra-Relay local navigation have shipped. Postman, Bruno, JetBrains, GitHub Primer and Abacus.AI remain reference points, not a feature-parity checklist.
- **Main homepage:** preserve API, JSON, JWT, Conversion and Network groups plus the full /tools directory. API Studio is the full API workspace flagship; Main API Debugger is the quick one-request path. Audit existing category destinations before adding one curated Featured tools surface; no duplicate Popular grids or fabricated metrics.
- **Portfolio:** ten product experiences = nine core sites plus independent API Studio. Keep each site's own visual identity. DigImg remains owner-gated on Windows Runner security audit A–D; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.
- **Analytics:** low-sample GSC/GA4/AdSense is monitor-only. Technical crawl remains a release regression gate.
- **Automations:** Product Execution run 34aa1ebb-ace0-8327-8207-1fa04e665fa2 completed with matching result ID. Weekday UX QA run 81ac3d01-4118-8328-a735-03bab4bd105d completed with matching result ID and covered Collection-readiness QA only, not all ten sites. Two schedules remain enabled and unchanged; no Weekly SEO Growth Review exists.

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
