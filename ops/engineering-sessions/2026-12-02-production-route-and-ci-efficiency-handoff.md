# Production route acceptance and CI efficiency handoff — 2026-12-02

## Repository state

- Repository: yqh-core/dev-tools
- Main HEAD: 597f6e129f95ff7fdd57e7874101ac8308b1d6b3 (PR #391 documentation-only).
- Latest product/workflow Main SHA: d53ad195cf53f3644a70968069004514e8e9ee74 (PR #390).
- Unit Converter PR #388 merged at df06658a214710633160153df09a42695bddf4ab.
- Unit Converter Production guard PR #390 merged from exact tested head 6eca50956162daeadc5a8fb9c96c1176d8085f71; PR CI #46776909423 and Verify #46776909313 passed.
- API Studio response-inspector PR #385 remains Production-accepted at 2853fadc4793f49cdac4f3ff2c3cdffceb45ddad; smoke #46672857734 passed 6/6.

## Unit Converter Production evidence

- PR #390 adds a no-cache HTTP 200 / final URL / self-canonical / current 14-category SI-IEC copy contract to the existing Main post-deploy smoke. It rejects the previous 11-category and KB = 1024 bytes wording.
- The same existing workflow now runs the live EN/ZH Unit Converter browser journey at 320, 360, 390 and 1440 viewports when the smoke-contract workflow itself changes.
- A fresh public page read on 2026-12-02 shows the corrected 14-category description, SI decimal kB/MB, IEC binary KiB/MiB and Mass/Force distinction.
- The exact Main-triggered no-cache contract and browser job terminal result were not independently fetched in this continuation. Public page content is encouraging but is not a replacement for the exact automated acceptance. Keep the automated gate status UNKNOWN / unverified until the Main event's named checks are seen terminal-success.
- Do not infer a CDN defect from an ordinary page-reader result. If the gate fails, compare the deployed build SHA, uncached HTML, final URL, canonical, rendered guide/locales and route cache behavior. No Cloudflare account/configuration changes are authorized by this task.

## CI diagnosis

- PR #388 exact-head baseline: CI 168s + Verify 679s = 847 product-job runner-seconds; all-green critical path about 725 seconds.
- The same observed pair had roughly zero queue wait. One sample is not a p50/p95 or proof that queue delay is never a problem.
- Prior run audit: CI and Verify each had 28 PR-triggered starts in the latest 100; Post-deploy SEO smoke had 32 workflow_run starts. History showed intermediate PR heads, stale cancellations and serial Verify product lanes. Better-supported waste is fragmented pushes / duplicate starts, not proven persistent runner saturation.
- Existing Post-deploy workflow's detector script rejects non-Main / unsuccessful workflow_run sources only after its detect-site-changes runner starts. The candidate moves that predicate to a job-level condition to avoid allocating runners for PR Verify and failed Main Verify completions. Manual dispatch remains enabled; downstream exact-SHA / ancestry / deployable-file checks remain.
- Keep PR-specific cancel-in-progress; do not add queue:max to cancellable PR validation. Keep Main checks uncancelled, stable required ci/build checks, exact-tree reuse, docs-only fail-closed classification and complete E2E/artifacts.

## Consolidated CI candidate

- Branch: ci/verify-parallel-product-lanes-dec-02.
- Base: Main 597f6e129f95ff7fdd57e7874101ac8308b1d6b3, 0 commits behind.
- Includes Main and API Studio independent parallel Verify lanes; a fail-closed build aggregator retaining the stable required build context; all 23 Main browser spec entries and 11 diagnostic artifact groups; API Studio independent build/E2E and product artifacts; Node-only aggregation unit tests; workflow-ownership regression coverage for the #390 Unit Converter smoke contract; job-level Production detector runner guard.
- No PR is open and no GitHub Actions run was started from this candidate. Source inspection is not hosted validation. Do not claim a speedup from YAML topology.
- Start condition: first establish the exact Main #390 Production route and browser acceptance. Then open one PR from the consolidated branch and inspect one exact-head CI / Verify / relevant Preview set. Compare queue wait, each lane's dependency/font/browser setup, build/E2E durations, all-green critical path, total runner-seconds, artifact transfer and reliability. Keep the split only if time saved justifies added compute/complexity; otherwise revert the topology while retaining the pre-run guard if its result is independently useful.

## API Studio competitor review and next slice

- Competitor material checked 2026-12-02: Bruno v4.4.0 (2026-11-24) improves value-preserving OpenAPI sync, collection-level auth, contextual spec/editor actions and Runner responsiveness; Hoppscotch 2026.11.1 (2026-11-30) is a self-hosted/desktop reliability patch; Postman remains a broader response/collection/environment/script benchmark; JetBrains HTTP Client separates transient scratch requests, durable request files and execution history.
- Product translation is task-flow comprehension, not a feature-count race. Keep API Studio local-first/no-account, explicit-send-only networking, safe text rendering, redaction and portable backups. Do not imply encrypted local secret storage, full Postman compatibility or malicious-code sandbox isolation. Read docs/api-studio/PM_SUPPORT_MATRIX.md before changing pm.* scripting.
- Next P2 task path: first explicit request → save/organize → environment reuse → ordered collection run → understand a failed assertion or NOT SENT result → manual recovery without silent resend. Reuse the existing Runner/history/import/export/OpenAPI safeguards first; add a narrow improvement only for reproduced friction with a task fixture and regression test.

## Ten-product and roadmap notes

- Ten experiences = nine core sites plus independent API Studio; share research/content/accessibility/release methods, not a universal visual skin.
- Main homepage remains task-first: API, JSON, JWT, Conversion, Network; API Studio full workspace; API Debugger one-request path; full /tools catalogue. Audit the five destinations / Featured choices without duplicating grids.
- Next after CI/API Studio: one Main tool-page vertical slice with professional terminology, concise guide/tutorial, helpful states, accessible controls and mobile/desktop coverage; continue portfolio by established investment tier.
- DigImg remains owner-gated by Windows Runner security checks A–D; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.
- GSC / GA4 / AdSense remain monitor-only while samples are sparse; use technical crawls as release regressions, not routine analytics.

## Automation history / restrictions

- Two existing schedules are documented as enabled and remain unchanged. Last known UX QA result covered Collection readiness only; latest known Product Execution result related to the former PR #385 checkpoint and is superseded by its successful release. No current scheduler result was independently fetched in this continuation.
- No new schedule, no changes to Pages/Worker bindings, secrets, DNS, WAF, billing, Relay capacity, trademark decisions or Windows runner security.

## Next exact actions

1. Establish the exact Main #390 post-deploy route content and live browser checks; record run IDs and exact deploy SHA when available.
2. Open one CI benchmark PR from the consolidated candidate; do not push micro-fixes or launch extra workflows during its final-head validation.
3. Keep/drop parallel lanes based on same-scope elapsed time AND runner-seconds; no coverage reduction.
4. Continue API Studio P2 task journey and then Main featured destination / vertical-slice work.
5. Keep START_HERE, execution board, roadmap, efficiency method and this handoff synchronized.
