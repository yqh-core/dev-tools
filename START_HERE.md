# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

## Latest continuation (2026-12-02 — PR #390 merged; Unit Converter Production route acceptance pending)

- **Current Main:** `d53ad195cf53f3644a70968069004514e8e9ee74`.
- **API Studio:** independent flagship at https://apistudio.digdevbox.com; PR #385 remains Production-accepted. The response Body / Headers / Tests inspector, keyboard-accessible tabs, strict application JSON formatting, safe text-only rendering, searchable headers/body and local-only response navigation are shipped.
- **Latest product release:** Unit Converter PR #388 merged at `df06658a214710633160153df09a42695bddf4ab`, with exact-head CI / Verify and both Pages previews successful. Main CI #46774162622, Verify #46774162480, API Studio Production smoke #46775300176, Main post-deploy smoke #46775299977 and nine-site technical crawl #46775299902 all completed successfully. The former post-deploy smoke proved the homepage deployment identity, not the Unit Converter route.
- **Production acceptance gap:** PR #390 is merged at Main `d53ad195cf53f3644a70968069004514e8e9ee74` from exact tested head `6eca50956162daeadc5a8fb9c96c1176d8085f71`. It adds a no-cache HTTP 200/final URL/canonical/content contract for `/unit-converter/`, rejects the old 11-category and `KB = 1024 bytes` wording, and wires EN/ZH live browser acceptance at 320/360/390/1440 into the existing post-deploy smoke. Its PR-head CI #46776909423 and Verify #46776909313 passed. **Do not label the Unit Converter Production content accepted until the new Main-triggered route and browser checks pass.** A public page-reader retrieval still showed old copy in this session; that does not alone prove a CDN-cache defect, and the direct no-cache shell probe was unavailable.
- **CI architecture:** Issue #386 remains the separate experiment. Its staged branch is based on old Main `df06658` and its ownership test predates PR #390; rebase onto current Main and preserve the new smoke-contract assertions before opening a PR. The measured PR #388 CI/Verify run consumed 847 runner-seconds (168s + 679s) with about 725s end-to-end critical path; an observed queue wait near zero in that sample does not prove all queues are healthy. Repeated intermediate PR heads and cancelled stale runs are better-evidenced waste than sustained runner saturation.
- **Next order:** (1) let the exact Main #390 Production route gate reach terminal success; fix the actual serving/build/caching cause if it fails; (2) rebase and benchmark Issue #386 without weakening any required gate; (3) progress API Studio's first-request → save/organize → environment reuse → collection run → failure recovery journey from reproducible friction; (4) audit the five existing homepage task destinations and useful Featured-tool placement; (5) improve one high-value Main tool page end-to-end; (6) advance the ten-product matrix by investment tier.
- **Homepage / portfolio:** preserve API, JSON, JWT, Conversion and Network task groups, API Studio flagship, API Debugger as the one-request path and the complete `/tools` catalogue. Ten product experiences remain nine core sites plus independent API Studio; each keeps its own visual identity and mature competitor-level polish.
- **Analytics:** low-sample GSC / GA4 / AdSense remains monitor-only. The nine-site technical crawl is a release regression gate, not a recurring low-value analytics exercise.
- **Automation history:** keep the previously documented two enabled schedules and their recorded scopes unchanged; the last known Weekday UX QA run only covered Collection readiness, not the whole portfolio. No newer automation result was independently verified in this handoff; do not invent run outcomes or change schedules.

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
