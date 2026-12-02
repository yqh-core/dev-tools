# DigDevBox engineering — start here

This repository contains the DigDevBox main developer-tools site (CoderKit) and the independent API Studio product build. The two production surfaces share source code but have separate Pages projects and release configurations.

# CURRENT CONTINUATION — 2026-12-02 (Main 3c174535; PR #395 shipped; API Studio integrated acceptance active)

**Current Main HEAD:** `3c174535da82f781e5f3f0f8858bdf6d92f2d581`.

## Confirmed release state

- PR [#395](https://github.com/yqh-core/dev-tools/pull/395) is merged at `3c174535`. HTTP Status Checker now has a single-URL redirect trace with per-hop response status, request method, elapsed time, final URL/headers and honestly named Edge check time. Per-hop SSRF revalidation, three-followed-redirect cap, HEAD-first / GET-only-on-transport-failure, no browser cookies, Set-Cookie omission and the 60-header cap remain intact.
- Exact PR-head CI / Verify and Main Pages Preview passed. After merge, Main Push CI #46802652313, Verify #46802652304, Cloudflare Pages deployment and Production smoke #46802694877 succeeded on the merge SHA. Production crawl run #46802694833 was not used as a user-facing analytics input.
- The existing post-deploy smoke proves the correct Main SHA was deployed and selected route contracts passed. It still lacks a route-specific production contract for HTTP Status Checker redirect-trace text and EN/ZH interaction; track this as a follow-up to #393 rather than claiming the route-specific production contract already exists.
- API Studio remains Production-accepted at `2853fadc` from PR #385. Body / Headers / Tests inspector, accessible tabs, MIME-aware JSON display, safe response rendering and local result-to-request navigation are shipped.

## Active candidate — API Studio task-level E2E only

- PR [#396](https://github.com/yqh-core/dev-tools/pull/396), branch `test/api-studio-integrated-task-journey`, current exact head `63d7907b33855e0736efeec022760a484651e7b6`.
- It adds one integrated Playwright journey and wires it into the explicit Main Verify path. It changes **no API Studio product runtime/UI code**.
- Journey: UI-create/select environment and scoped variables → build nested ordered collection → explicit Runner execution → PASS / upstream assertion FAIL / local NOT SENT → filter and reopen without Relay traffic → repair expected status and missing variable → deliberate second Run → redacted report + desktop/mobile overflow checks.
- CI #46805736198: **SUCCESS**. Verify #46805736139: **IN_PROGRESS at last recorded check**. The independent API Studio validation job completed SUCCESS; the Main validation job was still in CJK-font provisioning before Chromium install and the Main E2E batch. Do not call the PR green or merge until the exact current head's Verify aggregate succeeds.
- Previous candidate failures were test-fixture issues, not product runtime defects: lint import sorting and one combined desktop+mobile test exceeding the default 30s test timeout. The final candidate corrects the import and gives independent 90s desktop/mobile task tests.

## CI / execution method — second-pass evidence

- The controlled serial-vs-parallel sample remains 847 vs 686 runner-seconds, critical path ~725 vs 396 seconds, with zero observed queue wait in both samples. One-off sample only.
- A separate latest-100 Actions snapshot spanning about 12 hours contained 38 CI + 38 Verify runs and 30 distinct PR candidate heads. Twelve of those heads had at least one cancelled run; eleven had at least one failed run; seven had a complete successful CI/Verify pair at snapshot time. A CI experiment branch created seven candidate SHAs in about 40 seconds, all superseded/cancelled. This is evidence of candidate fragmentation and trigger fan-out, not evidence that hosted runner queueing is the dominant bottleneck.
- Working rule: one coherent code/test/copy/docs batch → one frozen PR head → one CI/Verify/Preview set. Do not push micro-commits while a heavy lane is running. Read one exact-head result after meaningful work; no repeated polling.
- Next CI architecture batch is issue [#386](https://github.com/yqh-core/dev-tools/issues/386): event-driven join of Cloudflare Pages check completion and successful Main Verify, exact App/name/branch/SHA/ancestry, deterministic event ordering, duplicate-run idempotency, no-cache build marker, and manual recovery. This frees Actions runner occupancy during Cloudflare's actual build; it does **not** shorten Cloudflare's build time.
- Main Verify currently installs Noto CJK fonts and Chromium in both Main and API Studio lanes before browser E2E. Preserve Chinese screenshot legibility. The Playwright lockfile resolves to 1.32.3, a large gap from the current official stable 1.65.x line; schedule a separate controlled version/image upgrade. Playwright's official CI guide says browser binary caching is generally not recommended because restore time can equal download time and Linux system dependencies are not cacheable. Compare a version-matched official container with pinned Noto fonts before deciding.

## Product roadmap — updated order

1. Finish exact-head PR #396 validation and merge only when CI + Verify aggregate succeed.
2. Implement issue #386 event-driven, idempotent post-deploy gate; retain every production identity/ancestry check.
3. API Studio issue [#397](https://github.com/yqh-core/dev-tools/issues/397): bounded local Collection Run History with metadata allow-list only, read-only reopen and explicit rerun.
4. Main issue [#398](https://github.com/yqh-core/dev-tools/issues/398): Crontab Generator correctness/UX vertical slice — correct four-field examples, clearly distinguish five-field Unix cron from optional seconds dialect, and add timezone/DST-aware next-five preview that the guides currently promise but the component does not render.
5. Forge Notes: keep #31 draft/noindex; reconcile #36/#37 from a fresh Main-based branch into one content batch and one validation set.
6. Continue the rest of the portfolio according to the tier and owner/privacy gates below.

## Homepage, tools and portfolio

- Homepage discovery is already task-led: five groups remain API / JSON / JWT / Conversion / Network; API Studio is the full workspace and API Debugger is the quick single-request path; the complete `/tools` catalogue stays. Do not add a duplicate Popular/Featured grid or fabricated counters.
- Current Main source inventory: 121 public tool directories; 42 have a colocated E2E file; 64 have any colocated unit/E2E test; 57 have no colocated test file. Absence of a colocated test is not proof of zero central coverage. Build a registry-based coverage matrix; do not add 121 indiscriminate browser suites.
- The Main next tool candidate is Cron Generator #398, selected due to concrete EN/ZH guide/component mismatch and four-field helper examples. Regex Tester is a strong later curated candidate; do not crowd the first fold without evidence.
- Portfolio remains nine core sites plus independent API Studio = ten product experiences. Each keeps its own visual identity; share methodology and quality standards, not a universal skin.

| Product | Current verified boundary / next action |
|---|---|
| Main CoderKit / DigDevBox | Active core; Main SHA `3c174535`; #395 shipped; #396 acceptance active. |
| API Studio | Independent Production product; #385 accepted; #396 integrated task E2E; #397 local run history next. |
| DigImg | Tier A, but Windows Runner security audit A–D remains an owner gate. #38 open; #40/#41/#42 drafts. Do not rebase/dispatch/merge work that assumes the persistent Windows host is trusted before the gate closes. |
| StreamPlay | Selective; HLS/DASH PR #1 open. Fix reproduced manifest/player/CORS/recovery/mobile-consent friction only. |
| IP Locator | Selective; keep lookup/privacy boundaries; address the reproduced mobile consent target issue without changing data flow. |
| Forge Notes | Editorial support; #31 stays draft/noindex; #36/#37 are stale relative to current Main and must be reconciled together. |
| Fangdai / Mortgage Calc | Repo confirmed: `yqh-core/mortgage-calc`; **MAINTAIN ONLY**. Issue #2 is CSP/CORS + semantic accessibility. Resolve the domain discrepancy (repo CNAME `fangdai.fktool.com` vs README / older issue reference `fangdai.digdevbox.com`) before any production-header change. Preserve financial assumptions and formulas. |
| ImageForge / Draw | HOLD; ImageForge #16 diagnostics and #17 service-worker header / #10 production `/index.js` reliability only. Draw's separate repo identity remains unconfirmed; do not guess. |
| DigTTSReader | HOLD; reconcile #23 / #1 against Main, token and privacy boundaries before work. |
| Geek Typing | FROZEN; no feature or cosmetic expansion. |

## Scheduled-task reconciliation

- API Studio Product Execution task ID `6b07931a698c8191a5a948c912d627ba`, daily 08:00 America/Chicago. Last run `34aa1ebb-ace0-8327-8207-1fa04e665fa2`, completed 2026-12-01 14:20:14Z; it reviewed PR #385's earlier head and is historical, not today's #396 result.
- Weekday Product UX QA task ID `6b07931b2678819186ee54e818945c69`, Mon–Fri 15:00 America/Chicago. Last run `60f06897-6cdc-832c-b16b-448ad7e1673f`, completed 2026-12-01 21:18:31Z; it audited Unit Converter production content, not all ten sites.
- Both tasks were enabled and unchanged at lookup. Keep automation task IDs distinct from run IDs; older handoff notes confused them.

## Read next

1. `AGENTS.md`
2. `strategy/DIGDEVBOX_EXECUTION_CONTROL_BOARD.md`
3. `strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md`
4. `strategy/DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md`
5. `strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md`
6. `strategy/DIGDEVBOX_LONG_TERM_EXECUTION_ROADMAP_2026-11-30.md`
7. `DEVELOPER_HANDOFF.md` (latest block at top; older blocks are historical)


## Previous continuation (2026-12-02 — PR #392 merged; CI topology measured; product queue refreshed)

- **Current Main HEAD:** `9e323f58036c6d139a433bee4097262533f15ef3`.
- **Unit Converter:** PR #388 / #390 shipped. Main Production run [#46780828643](https://github.com/yqh-core/dev-tools/actions/runs/46780828643) passed the no-cache route/content contract and EN/ZH browser journey at 320 / 360 / 390 / 1440.
- **API Studio:** PR #385 remains Production-accepted at `2853fadc`; response Body / Headers / Tests, accessible tabs, MIME-aware JSON display, safe text rendering and local response navigation are shipped.
- **CI benchmark:** [PR #392](https://github.com/yqh-core/dev-tools/pull/392) merged at `9e323f5`. Exact head `47ba849`: CI, both Verify lanes, aggregate and both Pages Previews passed. Main retained 23 E2E entries and 11 diagnostic artifact groups; API Studio build/E2E stayed independent. The Production detector now skips PR / failed Verify events before allocating a runner, while preserving successful Main push and manual dispatch.
- **Measured sample:** 686 runner-seconds / 396s CI-Verify path, versus historical PR #388 serial sample 847 runner-seconds / ~725s. Directional reduction ~19% runner time / ~45% critical path; queue wait was 0s in both samples. One sample per topology, not p50/p95. Do not busy-poll.
- **Merge-SHA state:** exact-tree Main CI/Verify reuse succeeded without repeating product lanes. The workflow-only merge's post-deploy wait/smoke and API Studio Pages merge check were in progress at the last checkpoint; PR #392 itself does not claim a new application release.
- **API Studio next:** Issue #303 joins environment/base URL setup → nested ordered requests → Runner → FAIL / NOT SENT explanation → manual repair and deliberate rerun. Existing subflows are shipped; the joined path is an acceptance gap, not a reproduced bug. Preserve local-first, explicit-run-only traffic, redaction and Relay owner gates.
- **Next Main tool:** Issue #393 adds a single-URL HTTP Status Checker redirect trace and honest edge-hop timing. Preserve three followed redirects, per-hop SSRF, HEAD-first / GET-only-on-transport-failure, no cookies, Set-Cookie omission and 60-header cap. No bulk scans/monitoring.
- **Homepage:** retain API / JSON / JWT / Conversion / Network, API Studio flagship, API Debugger quick path and /tools. No duplicate grids or invented counters.
- **Ten products:** nine core sites plus API Studio, each with its own art direction. DigImg owner-gated; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.
- **Automation:** Product Execution run `34aa1ebb-ace0-8327-8207-1fa04e665fa2` is an old PR #385 review; UX QA run `60f06897-6cdc-832c-b16b-448ad7e1673f` found the Unit Converter copy issue subsequently closed by #46780828643. Both schedules remain enabled and unchanged; neither narrow run was a ten-site audit.
- **Analytics:** low-sample GSC / GA4 / AdSense remains monitor-only. Technical crawl remains a release gate.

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
