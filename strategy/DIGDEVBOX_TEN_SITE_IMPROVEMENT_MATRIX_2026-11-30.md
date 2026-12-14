## 2026-12-14 live reconciliation — API Studio security disposition and next gate

**Main inspected:** `3a8f101938bbfcdcd6570ca25837d0add644bc42` (Main push CI #49296948465 SUCCESS; Main Verify #49296948400 SUCCESS). These checks validate the documentation-only Main checkpoint, not a new application deployment.

- Re-read the required project entry, agent rules, developer handoff, execution board, roadmap, ten-product matrix, UX method, engineering-efficiency method and `docs/api-studio/PM_SUPPORT_MATRIX.md` against the live Main checkpoint.
- API Studio remains free, no-account and browser-local, with explicit Send/Run network behavior. Shipped response inspector, Postman Environment import/export, auth inheritance, assertion re-evaluation and run history are not candidates for duplication.
- PR #530 (`af59c02636ecf6b13526f420a7b3ca2cd76c2ea6`) was closed without merge. Its successful CI/Verify/Preview evidence proves only the Preview experiment; it does not resolve prototype-chain constructor escape or configurable guard deletion/redefinition. The Preview-only Worker `unsafe-eval` policy is not a Production security fix. Keep Production CSP, CORS, DNS and Cloudflare settings unchanged.
- Collection portability remains the next correctness candidate: current collection variables are workspace-wide maps and the persisted collection tree is a single root; merging another imported tree cannot preserve same-name/different-value variables across collections. Do not silently copy collection variables into the shared map.
- Future acceptance: stable collection identity; isolated same-name/different-value variables across two collections; nested folder execution; consistent Request/Runner resolution; disabled and secret metadata preservation; Postman v2.1 import/export preview with explicit merge/replace/conflict decisions; backup migration and safe redacted export; no Relay/network calls during preview; legacy backup compatibility; desktop/mobile browser coverage.
- Script runtime changes must re-read the pm.* matrix and keep unsupported APIs fail-closed. A future security fix requires a capability-limited interpreter/AST design and negative tests for prototype/constructor escape, guard mutation, fetch/XHR/WebSocket/Worker/importScripts/beacon and module loading.
- Main source/API review only. No checkout/runtime was available; no local tests, new Preview, Production browser journey, deployment, or product implementation was run. No Production acceptance is claimed.
- Automation reconciliation: current `last_run.id=954b84bd-c704-8326-8a4c-253bf46b065f` was `in_progress`, while `latest_result.run_id=5211f167-bf04-8320-a6ad-903c0e455a92`; the prior result was not attributed to this run. Automation configuration was not changed.
- Issue #221 owner gates remain untouched. No Cloudflare/Worker/DO/WAF/DNS/billing/secrets/account, load-test or cross-product Relay mutation.

**Next action:** re-read live Main and all open repository code PRs before starting the single collection-identity/variable-scope code WIP; do not begin until a runnable checkout and full test batch are available.

## 2026-12-03 POST-MERGE CONTINUATION — VERIFIED CURRENT STATE

**Main HEAD:** `d9cd888112f4bf551db7ca42918b5d4bbdc7eda1` (PR #413 merged). This section supersedes earlier "current" snapshots below; older entries remain historical evidence, not the live branch state.

### Main homepage release — Production accepted
- PR #413 compacted the live JSON/JWT/Regex demo on 320–600px behind a native keyboard/touch disclosure; desktop remains expanded. The 44px touch target, real demo paths, labels and warning were retained.
- Candidate exact-head CI #47090546613 and Verify #47090546563 succeeded; CoderKit Preview succeeded. Verify Main browser lane passed; API Studio lane safely skipped because only Main homepage files and exact classifier tests changed.
- Main push CI #47102351719 / Verify #47102351798 reused the exact tested PR tree after the merge-tree equality guard passed. This is safe check reuse, not a skipped untested change.
- Post-deploy Production smoke #47102430047 passed, including Unit Converter SI/IEC copy and Crontab five-field contract. Production homepage visual job passed 8/8; HTTP Status Checker mocked journeys passed 5/5; Unit Converter EN/ZH interactions were exercised at 320–1440px. Homepage captured at 320/360/390/1440px. Artifact: `production-homepage-visual-47102430047` (ID `15716551642`).
- SEO production crawl #47102430152 passed: 260/260 HTTP 200, zero 404, zero redirect hops, zero crawler transport errors. Do not reopen low-value crawl/SEO work without a new user-facing defect.
- API Studio production smoke workflow detected no API Studio changes and **skipped the actual product smoke**. It was not a product test pass; API Studio was unaffected by #413.

### API Studio — delivered capabilities and next gap
- Independent product: `https://apistudio.digdevbox.com`; Main `/api-studio/` is discovery, API Debugger remains the one-request quick path.
- PR #409 shipped Collection → nearest Folder → Request auth inheritance, explicit override/No Auth, Postman v2.1 tree auth import/export for No Auth/Bearer/Basic/API Key Header/Query, blocked unsupported auth, shared resolver across readiness/Send/Runner, backup v4 and v1–v3 restore.
- PR #412 shipped assertion All/Passed/Failed filters and local re-evaluation against the last explicit response; no extra HTTP/Relay call and no arbitrary script replay.
- PR #403/#405 shipped bounded local Collection Run History; PR #385 response inspector is already shipped. Do not duplicate these.
- Source audit found a contradictory top section in `docs/api-studio/IMPORT_FIELD_MATRIX.md`: the legacy flat rows say Collection/Request auth unsupported while the canonical tree path below supports layered auth. Correct the matrix by explicitly naming flat-vs-tree contracts.
- Next API Studio vertical slice: Postman Environment JSON import/export (and then separately Global scope only if semantics are clear), with validation/preview, create/merge/replace decisions, explicit duplicate handling, disabled/secret/type semantics, safe export redaction by default and explicit consent for literal secret export. Keep the existing custom resolved-variable export distinct. Do not silently map Postman Collection `variable[]`: current internal Collection variable scope is shared rather than collection-ID-isolated. No Vault/encryption claim; browser localStorage is plaintext at rest.
- The detailed implementation brief is `docs/api-studio/POSTMAN_ENVIRONMENT_INTEROP_PLAN_2026-12-03.md`; the source finding is recorded in issue #303.

### Forge Notes — recovered abandoned homepage work
- Old #36/#37 branches were four commits behind and diverged from current Main; their Pages previews were from old heads and their GitHub Actions runs failed before any step. Neither old preview nor zero-step run was treated as current validation.
- Both changes were ported in one new current-Main PR: [Forge Notes #40](https://github.com/yqh-core/forge-notes/pull/40), branch `feat/homepage-editorial-discovery-batch-20261203`, exact head `29143b20025d669de980f145e62853326bfdf848`, based directly on `69a4b7f25b5257209d3010c8d004f5edf96a8133`.
- #40 combines bilingual publication dates + calculated reading time, concrete EN/ZH homepage proposition, a shared reading-time helper and a new CI regression step. Cloudflare Preview for exact head succeeded: `https://7dc7190b.forge-notes.pages.dev`.
- GitHub Actions run #47103773820 is executing the full content/metadata/build gates. At the last checkpoint: content, metadata test, content falsification, build, sitemap, URL gates passed; in-text link gate was in progress, breadcrumb/architecture gates pending. **Do not merge until the exact-head run is terminal-success and EN/ZH preview review is recorded.** PR #31 remains Draft/noindex and out of scope.

### Portfolio order and investment boundaries
1. API Studio: complete the Postman Environment portability slice after the current documentation/PR release evidence.
2. Main: audit the five existing task destinations (API, JSON, JWT, Conversion, Network) without duplicating the flagship CTA or Popular/Featured grids; then choose one tool from a reproduced task gap.
3. Forge Notes: close #40 first; retire #36/#37 as superseded only after #40 is accepted.
4. StreamPlay and IP Locator: issue-led improvements only.
5. DigImg: keep Windows Runner security gates A–D; no runner dispatch or trust-boundary changes without owner proof.
6. Fangdai MAINTAIN-ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.

Ten experiences means nine core product/site experiences plus independent API Studio. This matrix is a plan and evidence ledger, **not a claim all ten have already been redesigned or commercially accepted**.

### Working method / CI policy
- One coherent product WIP at a time; batch related function, UI/copy, docs, tests and privacy boundaries; freeze one exact tree SHA; run one CI/Verify/affected Preview set; merge after all required checks terminate successfully; then verify Production on merge SHA.
- Reuse checks only when merge tree exactly equals the tested PR tree and the CI/Verify checks on that tested tree succeeded. No stale-SHA reuse.
- Exact path classification may skip an independent product lane only for enumerated product-exclusive files; unknown, renamed, shared runtime and cross-product paths fail closed.
- Don't raise concurrency or Playwright worker counts on guesswork. Stale PR-head runs may cancel; Production release path remains bounded/serial. Use one exact SHA and inspect actual job logs before concluding queue saturation.
- Cloudflare monorepo Build Watch Paths are distinct from GitHub path classification. Issue #400 tracks the redundant AP Studio Pages preview problem; account settings have not been changed. Keep the proven exact-deployment poller until a signed/verified provider event path proves exact app/branch/SHA and recursion/deduplication behavior.
- Automation runs checked: API Studio Product Execution `b3cf82b1-fd64-832d-a0ef-cc0588e98cc3` was competitor/source audit, not code delivery; Weekday Product UX QA `093bb19b-b5d8-8332-b2f7-e6c5401c8459` tested the then-failing #409 candidate, not all ten products. Both schedules stay unchanged.

## 2026-12-03 latest continuation — PR #413 E2E root-cause correction and CI scope optimization

**Main remains:** `1ad9ee464139874d3350e3611f90fb62795857b6`.  
**Active candidate:** [PR #413](https://github.com/yqh-core/dev-tools/pull/413), branch `feat/homepage-mobile-first-fold-disclosure`. Prior head `ee7550a444907c85bc4448abcdb7308201700cf8` is NOT accepted: CI passed, but Verify Main browser lane failed with 199 passed / 2 failed.

### Exact failure analysis
1. `home-task-discovery.e2e.spec.ts`: 390×844 compact preview summary ended at y=856.09, 12.1px below the viewport. The preview collapsed correctly; the preceding mobile hero spacing still pushed the teaser just below the fold.
2. `homepage-visual-baseline.e2e.spec.ts`: the light/dark palette test asserted `.hero-preview-link` was visible at every viewport. On compact screens it is correctly inside a closed native disclosure; the visual test must open the actual disclosure before testing the contained CTA colors.
3. 199 other E2E tests passed; Main typecheck/build passed; independent API Studio validation and both Pages previews passed on the prior SHA.

### Current candidate corrections
- Reuse `.hero-preview-topline` on the mobile `summary` so typography, alignment, status dot and spacing match the brand component.
- Reduce only narrow-screen vertical hero padding and the gap before the preview by a measured 14px. Keep the 44px summary hit area and desktop spacing unchanged.
- Update the palette test to open the collapsed preview before asserting internal CTA and theme colors; the first-fold baseline separately asserts the preview starts collapsed.
- Add exact, fail-closed Main-only path classification for `Home.page.vue` and the two Main homepage E2E specs. Unknown `src/pages/**`, `ApiStudio.page.vue`, shared components/runtime, renames and truncated changed-file lists still require API Studio validation. Do not allowlist the whole pages directory.

### CI efficiency learning
The previous PR #413 ran the API Studio lane because Main homepage files were unknown to the classifier. That lane passed but was unrelated. The exact-path classifier and regression tests are included in this remediation batch, so the new Verify should keep Main validation while safely skipping only this unrelated independent build. No test gate is removed; shared and unknown paths remain fail-closed.

### Release rule
Prior green CI, API Studio validation and Pages previews belong to `ee7550a`; they cannot be used to claim the corrected SHA is green. Require new exact-head CI, Verify Main E2E and both Pages checks. Merge only after terminal success, then verify Main Production visual/task discovery and deployed commit identity.

### Portfolio follow-through
1. After PR #413 is Production accepted, audit the five existing Main task destinations (API, JSON, JWT, Conversion, Network); preserve API Studio as the full workspace flagship and API Debugger as the one-request quick path.
2. Select the next Main tool by a reproduced user-task gap and deliver function, professional terminology, concise guide, examples and recovery together.
3. Reconcile Forge Notes #36 (reading-time/date metadata) and #37 (EN/ZH hero proposition) onto current Main in one content/editorial batch. Preserve its independent publication identity and PR #31 Draft/noindex.
4. Continue API Studio canonical-flow reliability audit; do not duplicate History, auth inheritance or local assertion re-evaluation already delivered.
5. Keep StreamPlay/IP Locator issue-led, DigImg owner-gated by Windows Runner A–D, Fangdai MAINTAIN-ONLY, ImageForge/Draw and DigTTSReader HOLD, Geek Typing FROZEN.

# CURRENT TEN-PRODUCT PRIORITY — 2026-12-03 (Main 1ad9ee4; homepage mobile discovery active)

| Priority | Product | Current evidence / next work | Acceptance boundary |
|---|---|---|---|
| P0 | API Studio | Auth inheritance (#409), Collection Run History (#403/#405), response workspace and assertion feedback (#412) delivered and Production accepted. Next feature only after a reproduced task gap in roadmap #303. | Local-first constraints stay explicit: localStorage is not encrypted at rest; no hosted vault/team sync/OAuth parity claims; only explicit Send/Run contacts Relay. |
| P1 | DigDevBox Main | Task-first hero and five task groups exist; candidate `feat/homepage-mobile-first-fold-disclosure` compactly discloses the mobile demo while keeping desktop preview. Next review: five destinations and flagship tools. | 320/360/390/1440, EN/ZH, themes, genuine demo output; no duplicate grids or fabricated usage claims. |
| P1 | Main flagship tools | Select by task completeness, correctness, trust, tutorial quality and recovery—not sparse analytics. Recent work: Unit Converter SI/IEC (#388/#390), Crontab (#407), HTTP Status Checker (#395/#410). | Professional purpose/input/output/limits, worked examples, concise steps, useful errors, keyboard/touch and EN/ZH. |
| P2 | Forge Notes | Reconcile PR #36 (article dates/reading time) and #37 (EN/ZH hero clarity) with current Main; recover old empty-step Actions only on a refreshed branch. Keep #31 Draft/noindex. | Original, technically reviewed content; VitePress build, metadata contract, sitemap/noindex, desktop/mobile and Preview. |
| Selective | StreamPlay / IP Locator | Playback, playlist parsing, network/data-quality and mobile issues only when reproduced. | No feature breadth without a real user task and regression path. |
| Owner-gated | DigImg | Windows Runner security gates A–D remain required. | No runner dispatch, trust change or sensitive ZIP work before owner proof. |
| Maintain / hold / freeze | Fangdai; ImageForge/Draw; DigTTSReader; Geek Typing | Fangdai MAINTAIN-ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN. | Preserve the prior investment boundaries. |

**Portfolio count:** ten product experiences = nine core products plus independent API Studio. Each keeps its own brand, visual direction and competitor set. Shared methodology does not imply a shared skin. This is scope, not proof that all ten redesigns are complete.

## Repeatable improvement method
1. Inspect the real Production user task and correctness; use repro evidence over low-sample traffic data.
2. Compare mature competitors on the same workflow; record task-completion, feedback and recovery improvements, not only colors or screenshots.
3. Deliver a vertical slice: working function, clear hierarchy, precise professional terminology, concise purpose/input/output/limits, practical steps, examples, error recovery and privacy/network notes.
4. Test deterministic unit/contracts plus targeted Playwright flows at 320/360/390/1440, locale/theme, keyboard/touch, realistic outputs and error states.
5. Release by exact SHA with CI/Verify/Preview, safe merge and affected Production smoke/crawl.
6. Record before/after evidence, competitor sources, defects and the next task friction in the product plan and latest dated session note.

## CI / Actions operating model
One cohesive candidate and one final validation set. PR validation cancels stale heads; Main Production release gates remain serialized and fail closed. Reuse only identical-tree results. Do not change concurrency/queueing without measured queue delay. Issue #400 event-triggered Pages replacement stays behind real provider-event proof.

---

# HISTORICAL TEN-PRODUCT MATRIX UPDATE — 2026-12-02 (Main 991d666; Crontab #407 shipped; superseded)

**Portfolio count:** ten product experiences = nine core websites plus independent API Studio. This is the delivery scope, not a claim that all ten redesigns are complete.

| Investment priority | Product | Current evidence | Next action |
|---|---|---|---|
| P0 product | API Studio | Independent production host live; Collection Run History passed 8/8 desktop/mobile. The 2026-12-02 Product Execution run completed source/competitor audit only. | After CI correction #408 is accepted, implement #303 Collection / Folder / Request auth inheritance as one full product slice. |
| Active core | DigDevBox Main | Main `991d666`; Crontab Generator #407 merged and route accepted in production; Main crawl returned 260/260 HTTP 200. | Continue homepage discovery and task-led tools after the API Studio batch; feature only genuinely proven flagship tools in the main homepage. |
| Guarded | DigImg, StreamPlay, IP Locator, Forge Notes, Fangdai, ImageForge/Draw, DigTTSReader, Geek Typing | Existing investment tiers and owner gates remain authoritative. | Resume each by current matrix: respect runner security gates, selective scope, editorial review, MAINTAIN ONLY, HOLD and FROZEN states. No reactivation by convenience. |

## Portfolio-wide acceptance
Each product needs its own competitor set, visual language, first-fold task promise, core tool task audit, precise terminology, concise tutorial, 390px mobile and desktop verification and production evidence. Share the methodology, not a universal design system. A promoted tool should show proven user value and a complete core workflow, not be selected from low-sample analytics.

---

---

# HISTORICAL TEN-PRODUCT EXECUTION MATRIX — 2026-12-02 (Main abd8a098c0; Crontab #398 next)

**Portfolio:** nine core sites plus independent API Studio = ten product experiences. This is portfolio scope, not a claim that all ten have been redesigned or are release-ready.

| Product | Confirmed state | Investment / next action |
|---|---|---|
| Main CoderKit / DigDevBox | Main abd8a098c0; PR #406 merged; Crontab Generator #398 is the next product candidate. | Active core. Complete the five-field cron workbench, bilingual guidance, responsive UI and exact automated acceptance. Then return to homepage discovery and the wider tool backlog. |
| API Studio | Collection Run History delivered through PRs #403/#405; Node 24 workflow migration now merged. | Shipped/production-checked. No new API Studio feature WIP until a reproduced usability or reliability issue appears. |
| DigImg | Main 2cb0721d; #38 open; #40/#41/#42 drafts. | Tier A but owner-gated by Windows Runner security A–D. Do not dispatch/rebase work assuming persistent runner trust before owner evidence closes. |
| StreamPlay | Main 012676b4; HLS/DASH PR #1 open. | Selective. Reproduce manifest, playback, CORS, recovery or mobile-consent friction first. |
| IP Locator | Main a6b9974e; no open PR observed in previous scan. | Selective. Improve query clarity, error recovery and mobile consent without changing privacy/network semantics. |
| Forge Notes | Main 69a4b7f2; #31 draft/noindex; #36/#37 stale. | Editorial support. Reconcile #36/#37 from current Main together; do not publish #31 without content review and an explicit decision. |
| Fangdai / Mortgage Calc | Repo yqh-core/mortgage-calc; MAINTAIN ONLY. | Critical maintenance only. Resolve fangdai.fktool.com vs fangdai.digdevbox.com discrepancy before production header changes; preserve financial assumptions/formulas. |
| ImageForge / Draw | ImageForge Main a3b9cc18; Draw repo identity still unconfirmed. | HOLD; reliability fixes only; do not guess Draw repo identity. |
| DigTTSReader | Main 27dfabd6; #23 / #1 open. | HOLD until branch, token, privacy and architecture gates are reconciled. |
| Geek Typing | Main a307018a. | FROZEN; no cosmetic or feature expansion. |

## Portfolio-wide method

- Preserve each product's own audience, art direction, palette, typography, density and interaction model. Share research and quality standards, not a universal skin.
- First fold: task promise, credible product value, primary action and product proof; no fabricated metrics or redundant grids.
- Tool page: precise accepted input, output and options; useful validation / empty / loading / success / failure states; realistic example; concise and technically correct EN/ZH guidance.
- Editorial: original, technically reviewed, dated and reproducible; no generic SEO filler.
- Low-sample GSC / GA4 / AdSense remains monitor-only. Technical route / privacy / browser / Production crawl is a release gate.
- Main homepage remains API / JSON / JWT / Conversion / Network. API Studio is the full workspace; API Debugger is the quick single-request path; keep full /tools.
- Test inventory counts are inventory signals, not proof of coverage gaps. Build registry-based coverage mapping before indiscriminate browser-test expansion.

## Active order

1. Validate and merge Crontab Generator #398 / PR #407 after exact-head CI, Verify, Preview and Production route-smoke gates pass.
2. Run #400 phase-0 Cloudflare event-delivery proof only after #398 acceptance; retain safe polling until proven.
3. Continue Forge Notes reconciliation and selective portfolio improvements according to investment gates.

# PREVIOUS TEN-PRODUCT MATRIX SNAPSHOT — 2026-12-02 (Main 9e323f5; PR #392 merged)

**Portfolio:** nine core sites plus independent API Studio = ten product experiences. This does not mean all ten have been redesigned.

| Product | Verified Main / active work | Tier / next action |
|---|---|---|
| Main CoderKit / DigDevBox | Main `9e323f5`; five tested homepage groups and /tools. Unit Converter Production route/browser acceptance passed. | Active core. Next #393 HTTP Status Checker redirect trace / edge timing after #303. No duplicate Popular grid. |
| API Studio | Independent Production site; PR #385 accepted; Body / Headers / Tests shipped. | Flagship. Finish integrated environment → Collection Runner → FAIL / NOT SENT → manual recovery journey (#303). |
| DigImg | Main `2cb0721d`; #38 open; #40/#41/#42 drafts. | Tier A but owner-gated by Windows Runner security A–D. No runner dispatch/rebase or assumed-trusted ZIP work. |
| StreamPlay | Main `012676b4`; HLS/DASH PR #1 open. | Selective; fix reproduced playback, manifest, CORS, recovery or mobile-consent friction only. |
| IP Locator | Main `a6b9974e`; no open PR observed. | Selective; lookup source clarity, error recovery, IPv4/IPv6 and responsive controls. |
| Forge Notes | Main `69a4b7f2`; #36/#37 four commits behind; #31 open. | Editorial support; reconcile homepage promise/dates/reading time on one updated branch, verify standalone + embed. |
| Fangdai / Mortgage Calc | Repo id not verified. | MAINTAIN ONLY; preserve financial assumptions/date/rate conventions. |
| ImageForge / Draw | ImageForge Main `a3b9cc18`; #16 diagnostics; Draw repo id not verified. | HOLD; cache / service-worker / `/index.js` reliability diagnosis only. |
| DigTTSReader | Main `27dfabd6`; #23/#1 open. | HOLD until branch, token, privacy and architecture reconciliation. |
| Geek Typing | Main `a307018a`; no open PR observed. | FROZEN; no cosmetic/feature expansion. |

## Portfolio improvement method

- Keep each product's own palette, typography, audience and information density. Share research and quality standards, not a common visual skin.
- Prioritize first-fold homepage clarity, then tool input/action/output hierarchy, empty/error/success states, precise terminology, realistic examples and concise tutorials.
- Benchmark two or three task-specific competitors per important tool; translate workflow patterns, never copy the brand/UI skin.
- Changes must map to user task, reproduced friction, competitor pattern or technical risk. Screenshots alone do not prove behavior.
- Preserve every investment/owner boundary. Low-sample GSC/GA4/AdSense is monitor-only; technical crawl is a release gate.


---

# CURRENT TEN-PRODUCT EXECUTION MATRIX — 2026-12-01

- Current Main `eb673909814e08dda0014459082ce3190189b334`; ten experiences = nine core sites plus independent API Studio.
- API Studio PR #385 remains open/not Production. The previous head passed independent-site Verify (42 tests) and both Previews; Main CI failed one outdated assertion journey (192/193 passed). Finish keyboard tabs, strict application JSON media policy, mixed assertion E2E and both Main/independent user flows before release.
- Keep PR #385 product-only; restore PR #384 workflow ownership. A separate CI architecture review follows the product release.
- Main homepage five task groups and full catalogue are already live. Audit current primary/secondary tool destinations and improve weak pages; do not add a duplicate Featured/Popular grid.
- Next Main tool batch: Unit Converter (14 categories vs 11 in copy, hardcoded English in Chinese UI, SI decimal vs IEC binary storage, guide and E2E). Preserve Chinese customary units.
- Tiers unchanged: DigImg owner-gated on Windows Runner audit A–D; StreamPlay/IP Locator selective; Forge Notes editorial; Fangdai MAINTAIN ONLY; ImageForge/Draw and DigTTSReader HOLD; Geek Typing FROZEN.
- Low-sample SEO analytics monitor-only; preserve distinct visual identity for each site.

---
# CURRENT TEN-PRODUCT IMPROVEMENT MATRIX — 2026-12-01 (after CI PR #384 merge)

**Current Main:** `eb673909814e08dda0014459082ce3190189b334`. Nine core sites plus independent API Studio = ten product experiences. This dated block supersedes older status snapshots below.

| Product | Investment / boundary | Confirmed state and next action |
|---|---|---|
| Main CoderKit / DigDevBox | Active core | Homepage task-led first-fold and five task groups are shipped. JSON Workspace tree search/navigation, JSONPath/value copy and keyboard/ARIA improvements are now in Main. Next: audit the five groups and promote a curated set of stable, high-utility tools into the homepage discovery surface; then improve one selected tool page's layout, copy and tutorial. |
| API Studio | Independent flagship | Separate `apistudio.digdevbox.com` product. Collections, environments, auth, Runner, scripts/assertions, OpenAPI, history/backup and five guides already exist. Next single batch: response Body / Headers / Tests inspector plus parallel CI lane correction; branch `feat/api-studio-response-inspector-v2`, not yet PR-validated or Production-shipped. |
| DigImg | Tier A, owner-gated | The persistent Windows Runner security audit A–D remains the gate. No bypass, rebase, dispatch or ZIP/batch change that assumes a trusted runner before owner evidence closes it. |
| StreamPlay | Selective | Reconcile the older HLS/DASH workbench against current Main; fix only evidenced manifest parsing, player recovery or mobile-consent issues. |
| IP Locator | Selective | Continue lookup usability and 44px mobile consent-target improvements without changing privacy/network boundaries. |
| Forge Notes | Editorial support | Resolve content/build issues before new article volume; every article must be original, task-led, technically reviewed, dated and reproducible. |
| Fangdai / Mortgage Calc | MAINTAIN ONLY | Narrow accessibility and correctness maintenance; preserve mortgage assumptions, rate/date conventions and calculation validation. |
| ImageForge / Draw | HOLD | Limit to reproducible `/index.js` and service-worker cache integrity diagnosis until reliability gates close. |
| DigTTSReader | HOLD | Reconcile drag/drop and overhaul branches against current Main; preserve token/privacy gates before new feature work. |
| Geek Typing | FROZEN | No cosmetic or feature expansion. |

## Main homepage flagship recommendation — preserved next objective

The previous decision is still binding, not abandoned:
- Five task groups stay API, JSON, JWT, Conversion and Network.
- API Studio is the flagship full API workspace; Main API Debugger stays the quick one-request path.
- The complete `/tools` catalogue remains available.
- Add one curated **Featured tools** / recommended-workflows surface only after auditing each category's actual tools and page quality. Select on task frequency/usefulness, output trustworthiness, feature completeness, performance/privacy, mobile usability and documentation quality—not low-sample traffic/revenue numbers.
- The block should show what a user can accomplish and the next action; do not create a second Popular grid, duplicate identical cards, fabricated usage counters or unsupported social proof.
- A tool is not ready for homepage promotion until its page has clear input/output hierarchy, useful empty/error states, accurate options/limitations, a realistic example and concise expert instructions.

## Shared quality bar across the ten products

- Preserve each site's distinct art direction, audience, typography, color language and information density; share process and quality standards, not a universal skin.
- Homepage: strong first fold, explicit task promise, clear primary action, credible product proof, polished composition and mobile-safe discovery.
- Tool: clear accepted input, output, options, errors/empty/loading/success, privacy/limits and realistic example.
- Guides/blog: accurate domain terminology, concise human copy, short task workflow, examples with visible output, edge cases and troubleshooting.
- Responsive + keyboard accessibility are acceptance requirements. New features must fit that product's visual system.
- Low-sample GSC/GA4/AdSense is monitor-only; technical crawl is a release regression, not a recurring growth report.

## Current release and CI evidence

- PR #384 merged at `eb673909814e08dda0014459082ce3190189b334`; exact PR CI/Verify and both Pages Previews passed. Main merge CI #46658546527 and Verify #46658546492 passed via exact-tree reuse; API Studio Production smoke #46658592971 passed.
- Main post-deploy smoke #46658592716 and nine-site technical crawl #46658592713 completed SUCCESS; CoderKit and API Studio Pages checks also passed.
- The initial PR #384 lane placement increased measured total runner time (642s → 727s) by serializing both products' E2E suites. The correction in the active branch moves Main build + 22-spec/193-test regression + ten artifacts to CI and keeps Verify dedicated to API Studio build + E2E. The next PR must measure this final split before calling it faster.

## Immediate product order

1. Complete the API Studio response-inspector + corrected parallel CI batch on one PR head; verify exact checks and production.
2. Audit the Main five groups and create a small, evidence-backed Featured tools block; test desktop/mobile and keep full catalogue navigation.
3. Select one Main tool page for a full competitor-level layout/copy/tutorial improvement.
4. Continue StreamPlay/IP Locator selective fixes and Forge Notes content recovery.
5. Resume DigImg only after owner-side Windows Runner security audit A–D; keep all other investment limits unchanged.

# CURRENT TEN-PRODUCT IMPROVEMENT MATRIX — 2026-12-01 (after API Studio Runner PR #380)

**Current Main:** e89d5613f6d6c522f947f0c177d6ce223225b366. Nine core sites plus independent API Studio = ten product experiences. This block supersedes earlier snapshots below.

| Product | Tier / boundary | Current state and next action |
|---|---|---|
| Main CoderKit / DigDevBox | Active core | Homepage task-first structure and five task groups are shipped. Next: JSON Workspace tree search/navigation, copy JSONPath/value, expand/collapse and keyboard/ARIA. Keep JSON local. |
| API Studio | Independent flagship | PR #380 merged; Runner result-to-request navigation, nested expansion, historical unavailable state, rename consistency, guides and tests shipped. Merge-SHA production smoke passed. Next: redacted error-origin diagnostics, explicit retry only and result filters. |
| DigImg | Tier A, owner-gated | Continue user-facing quality improvements after persistent Windows Runner security audit A-D. ZIP/export failure-safe work must not bypass the owner gate. |
| StreamPlay | Selective | Reconcile large HLS/DASH workbench PR #1 with current Main; then address concrete manifest parsing and mobile consent issues. |
| IP Locator | Selective | Improve lookup usability and 44px mobile consent targets without changing lookup privacy/network boundaries. |
| Forge Notes | Editorial support | Review content/build failures on #36/#37 before merge. Keep homepage promise concrete and articles useful, dated and readable. |
| Fangdai / Mortgage Calc | MAINTAIN ONLY | Narrow accessible main/form and CSP maintenance; preserve mortgage assumptions and calculator correctness. |
| ImageForge / Draw | HOLD | Diagnose /index.js and service-worker cache integrity only; avoid broad feature/redesign work until reliability evidence is closed. |
| DigTTSReader | HOLD | Reconcile drag/drop and overhaul PRs against current Main and token/privacy gates before further feature work. |
| Geek Typing | FROZEN | No new cosmetic or feature work. |

## Shared content and visual standard

- Ten sites must not share one generic visual skin. Preserve their distinct audience, color language, typography, density and page composition.
- Homepage: distinct first fold, clear promise, strong primary action and useful product proof.
- Tool: clear task, accepted input, output, options, limitations, error recovery and worked example.
- Guides: concise instructions, exact terminology, reproducible commands/output, no keyword filler.
- New functionality must fit the site's own visual system and mobile information architecture.
- GSC / GA4 / AdSense remain monitor-only until samples support decisions.

Sequence: API Studio Runner follow-up → Main JSON Workspace → Forge Notes content gate → selective StreamPlay/IP Locator → DigImg after owner audit. Preserve HOLD / MAINTAIN ONLY / FROZEN boundaries.

Full backlog: [Issue #325](https://github.com/yqh-core/dev-tools/issues/325).

---
# CURRENT TEN-PRODUCT IMPROVEMENT PRIORITIES — 2026-12-01

Nine core sites plus independent API Studio = ten product experiences. Share research, content, accessibility and release methods, but preserve each site's own audience, palette, typography, density and art direction.

## Current execution order

1. **API Studio — independent flagship:** homepage task discovery / Settings visual polish; response diagnosis; Collection and Environment contextual actions. Avoid rebuilding already covered OpenAPI refresh.
2. **Main CoderKit / DigDevBox:** maintain the completed task-led homepage and five task groups; promote stable, high-value tools into homepage discovery; improve each selected tool's layout, concise technical copy, instructions and example.
3. **Other active sites:** continue by existing portfolio tier and current issue evidence; do not reopen already accepted work.

## Shared quality bar

- Homepage: distinctive first fold, clear task promise, one primary CTA, polished product proof, coordinated typography / palette and mobile-safe composition.
- Tool page: task, accepted input, output, options, limitations, error recovery and a worked example should be easy to find.
- Guides and blogs: professional terminology, concise paragraphs, accurate steps, reproducible commands and actual output. Avoid keyword stuffing and generic filler.
- Settings / consent: grouped preferences, deliberate hierarchy, readable states, keyboard support, mobile reflow and no overlap with the core task.
- New features: fit the product's existing art direction and information architecture; don't copy a competitor skin.
- Release: local fast checks, one coherent PR head, relevant Preview and exact Production evidence.

## Investment gates to preserve

- DigImg: Tier A opportunity, but Windows Runner security audit A-D remains owner-gated.
- StreamPlay / IP Locator: selective improvements.
- Forge Notes: editorial support.
- Fangdai: MAINTAIN ONLY.
- ImageForge / Draw / DigTTSReader: HOLD.
- Geek Typing: FROZEN.

API Studio competitor review: API_STUDIO_COMPETITOR_UX_REVIEW_2026-12-01.md. Efficiency method: DIGDEVBOX_ENGINEERING_EXECUTION_EFFICIENCY_METHOD.md. Low-sample GSC / GA4 / AdSense remains monitor-only.

# CURRENT TEN-PRODUCT IMPROVEMENT PRIORITIES — 2026-12-01 (Asia/Tokyo)

This is the authoritative handoff for the current Main checkout. Older status blocks below remain historical evidence and must not override this snapshot.

- **Current Main:** `a4894055aba5b280f04239c08dfb9b477742864b`.
- **Long-term UX/content handoff:** PR [#368](https://github.com/yqh-core/dev-tools/pull/368) merged as `adfac2c170658ff9c15fcd2f17f4fb2731842112`. It carries the eight-file portfolio method/matrix/execution handoff. Methodology is now v1.8 in this follow-up.
- **CSP Preview isolation:** PR [#369](https://github.com/yqh-core/dev-tools/pull/369) merged as `a4894055aba5b280f04239c08dfb9b477742864b`. The earlier draft #367 was closed as superseded because its direct `public/_headers` Report-Only directive would also have been served by Production after merge.
- **Production safety design:** candidate Report-Only is injected only into generated `dist/_headers` when `CF_PAGES=1` and `CF_PAGES_BRANCH=csp-observe`. Main's `public/_headers` contains only a comment-only Preview trigger; the actual response directives are unchanged. The helper is a strict no-op for `main`, other Preview branches, local builds and API Studio's separate build.
- **Exact PR #369 feature checks:** CI [#46560424577](https://github.com/yqh-core/dev-tools/actions/runs/46560424577) SUCCESS; Verify [#46560424723](https://github.com/yqh-core/dev-tools/actions/runs/46560424723) SUCCESS; CoderKit Preview for PR head `8cd3fd9` SUCCESS; API Studio Preview SUCCESS; dedicated Report-Only browser workflow [#46560424685](https://github.com/yqh-core/dev-tools/actions/runs/46560424685) SUCCESS. The specialized workflow independently matched the latest CoderKit build-input SHA `8b6746736d272cf1536a2ad6e4141917f5640836`, not a stale branch alias.
- **Browser observation artifact:** [#15444329193](https://github.com/yqh-core/dev-tools/actions/runs/46560424685/artifacts/15444329193), four routes (homepage, JSON Workspace, JWT Parser, real TOML → JSON) at 390×844 and 1440×900; 1/1 test passed. Sanitized event counts: 32 total, 12 existing `enforce`, 20 candidate `report`, including 8 probe events, 8 AdSense/SODAR and 4 TOML ESM eval reports. The actual TOML conversion returned the expected JSON at both sizes; no `unsafe-eval` was added.
- **Post-merge Main checks:** at the time of this snapshot, merge-SHA CI run [#46561706843](https://github.com/yqh-core/dev-tools/actions/runs/46561706843), Verify [#46561706911](https://github.com/yqh-core/dev-tools/actions/runs/46561706911), and the independent API Studio Pages check are still IN_PROGRESS. Recheck exact terminal states before claiming the Main release is fully accepted.
- **Permanent Production guard:** this follow-up adds a post-deploy smoke assertion for both `https://digdevbox.com` and `https://www.digdevbox.com`: final HTTP response must retain the existing enforcing CSP and must not carry `Content-Security-Policy-Report-Only`. This is a runtime production check, not only a unit-test inference.
- **API Studio first real request is still outstanding:** the current production smoke proves the empty workspace does not auto-send; the full first-request Playwright journey in `site.e2e.spec.ts` uses a mocked Relay. Issue #303 now records the distinct live acceptance: one explicit unauthenticated idempotent GET to `https://example.com/`, exactly one `/api/apiproxy` call, inspect status/timing/body, and preserve the current SSRF policy if rejected. This is not a load test. Do not touch the owner-gated Relay/account/cost controls in #221.
- **Portfolio rule:** nine core sites plus independent API Studio = ten product experiences. Share research, copy, accessibility and release method, not a universal visual skin. Keep Main task-first and violet; API Studio keeps its own workbench identity; preserve all HOLD / MAINTAIN ONLY / FROZEN and owner-gated tiers. Low-sample GSC/GA4/AdSense remains monitor-only.
- **Automation truth:** exactly two enabled tasks remain. API Studio Product Execution's latest result is generic scheduler failure/no deliverable; Weekday UX QA's last successful result only covered Main ETA Calculator #250. Weekly SEO Growth Review is absent from the live inventory; do not recreate or claim it ran.

## Immediate continuation order

1. Finish this bounded documentation + post-deploy CSP Production guard update; merge only after exact-head CI/Verify and the Main Pages Preview checks are terminal-success.
2. Confirm the Main Production response on both host aliases has enforcing CSP and no Report-Only header.
3. Run the one-shot API Studio live first-request acceptance from Issue #303. Do not weaken SSRF or run a load/capacity test.
4. Continue the ten-product improvement matrix by tier, closing real UX/content gaps rather than reopening already accepted homepage or consent work.

---

## MAIN MERGE UPDATE — 2026-12-01 (Asia/Tokyo)

- **Current Main:** `d4d5a7c4742a6091e275affcee0f9d2a81f49`. API Studio readiness PR [#366](https://github.com/yqh-core/dev-tools/pull/366) merged; Issue [#363](https://github.com/yqh-core/dev-tools/issues/363) CLOSED after exact merge-SHA Production smoke [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419): custom host `https://apistudio.digdevbox.com`, homepage/release marker, privacy boundary, workspace noindex and 5/5 Production Chromium tests (artifact `15402991339`). This does not certify owner-gated live Relay capacity/cost under #221.
- **Main production release:** merge-SHA CI [#46468778695](https://github.com/yqh-core/dev-tools/actions/runs/46468778695) SUCCESS; Verify [#46468778729](https://github.com/yqh-core/dev-tools/actions/runs/46468778729) SUCCESS; `coderkit` and `apistudio` Pages deployment checks SUCCESS. Main post-deploy smoke [#46469661014](https://github.com/yqh-core/dev-tools/actions/runs/46469661014) SUCCESS, including homepage visual acceptance at 390px and 1440px.
- **Main Consent/Settings UX shipped:** PR #257 merged as `00408c45cd476d9e4df3f8401911aa349a561d00`. Exact feature CI [#46114646316](https://github.com/yqh-core/dev-tools/actions/runs/46114646316) and Verify [#46114646197](https://github.com/yqh-core/dev-tools/actions/runs/46114646197) SUCCESS; merge-SHA CI [#46115256520](https://github.com/yqh-core/dev-tools/actions/runs/46115256520), Verify [#46115256493](https://github.com/yqh-core/dev-tools/actions/runs/46115256493), post-deploy smoke/homepage visual [#46115494339](https://github.com/yqh-core/dev-tools/actions/runs/46115494339), and nine-site crawl [#46115494350](https://github.com/yqh-core/dev-tools/actions/runs/46115494350) all SUCCESS. Main first-use consent is in normal flow, no fixed tool overlay; persistent Privacy settings, default-denied GA4, equal Accept/Reject, 44px targets, EN/ZH/live locale, keyboard/Escape/focus restore/revoke behavior. It is Main-only; satellite products and API Studio retain their own consent/brand treatment. Issue #257 is CLOSED; do not place it back in the WIP queue.
- **Main homepage demo + accent refinements shipped:** homepage task-demo PR #258 merged as `cb89b6bf3dd2c27e78f4c643921332d68f20aafb`; stateful JSON/JWT/Regex Run + Copy and mobile first-fold CTA were feature-E2E/screenshot accepted. Main violet/lavender accent PR #264 merged as `f03611f5d9d77d5dd186920fe5c65f9b72c3293c`; later Main `d4d5a7c` is a descendant of both. The current Main release CI/Verify, Pages Production and homepage visual smoke (390px/1440px) plus 9-site crawl all passed. Both issues #258/#263 are CLOSED; don't reopen those tasks. Keep the palette Main-only and preserve API Studio's independent navy/mint identity.
- **Nine-site production technical crawl:** [#46469660407](https://github.com/yqh-core/dev-tools/actions/runs/46469660407) completed SUCCESS across all nine targets and final quality gate. Total 557 URLs, zero redirect hops and zero crawler transport errors. Main 260/260 HTTP 200; DigImg 16/16; IP Locator 23/23; StreamPlay 29/29; TTS Reader 15/15; Forge Notes 128/128; Fangdai 23/23 and Geek Typing 18/18 (technical-health-only). ImageForge 44/45 HTTP 200 with one verified SiteOne Browserify/webworkify parser false positive (not a network request); only that one explicitly documented false positive was accepted. This is technical QA, not GSC traffic, revenue or AdSense evidence.
- **Accessibility classification — Main:** the latest report has 31 pages without a `<main>` landmark, 29 missing-H1/skipped-heading findings, 74 unlabeled form controls and one missing image alt. Those findings resolve to the `/legacy/*` noindex archive only; the missing alt is `/legacy/checkkeyword/`. Main's current indexable tool pages have titles, descriptions, canonicals, accessible link/button names and no report-wide missing-label defect. Preserve `X-Robots-Tag: noindex, follow`; do not reindex or bulk-retrofit the legacy archive just to improve the aggregate score.
- **Accessibility classification — StreamPlay:** all eight missing-`<main>` pages are Chinese `/zh/*` help/legal pages and all are `robotsIndex=0` / noindex in the same artifact. The ten English/indexable routes each have exactly one `<main>`; their labels, accessible link/button names and image alt passed. Do not reopen a broad StreamPlay accessibility PR for noindex pages; any future Chinese indexation decision must first review localization/content quality.
- **CORS source attribution corrected:** Cloudflare Pages officially lists `Access-Control-Allow-Origin: *` among default static-asset response headers; `_headers` can override/detach it for static assets, but does not apply to Pages Functions. Docs: https://developers.cloudflare.com/pages/configuration/serving-pages/ and https://developers.cloudflare.com/pages/configuration/headers/. The nine-site static finding is therefore an explained platform default, not a missing repo directive or confirmed vulnerability. Main Pages Functions/API/Worker source review found no app-owned wildcard emitter in `apiproxy.js`, `_ssrf.js`, `_middleware.ts` or the relay-limiter Worker. Remaining check is route-specific response behavior, not a global static-header change. Do not remove the public static default or change Cloudflare by assumption.
- **CSP source and safe next method:** Main's enforcing CSP comes from `public/_headers` blob `aac62695d8aac007773ce828f335f11992a715ab`, which currently allows `unsafe-inline` separately in script/style and `wasm-unsafe-eval`. Root `index.html` has external executable scripts plus non-executable JSON-LD; external `analytics-consent.js` dynamically loads GTM but does not use eval/innerHTML/inline handlers. Keep style-src separate (Vue/Naive UI may need dynamic style injection). Next safe task is a report-only script policy exercised on a real Cloudflare Preview with violation-event capture and consent/AdSense/tool-flow tests; do not enforce a stricter CSP until evidence is green. No CSP/CORS production settings were changed. Fangdai's 11 crawled HTML documents have no CSP; it remains a narrow MAINTAIN ONLY security item.
- **Current long-term memory PR:** [#368](https://github.com/yqh-core/dev-tools/pull/368) is the clean eight-file, docs-only handoff/method/matrix refresh based directly on current Main `d4d5a7c`. The diverged predecessor #365 is CLOSED as superseded and must not be merged. PR #368 contains no application-code or Production configuration changes; merge only after its own exact-head CI, Verify and required Preview checks are terminal-success.
- **Portfolio next sequence:** after #368 is merged, finish the non-enforcing CSP Report-Only Preview experiment in [#367](https://github.com/yqh-core/dev-tools/pull/367), retain its browser event artifacts and review existing enforcing-policy observations before considering any policy change. Then continue route-specific Pages Functions/Worker response review under #195/#259. Preserve all ten distinct art directions and priority tiers. DigImg owner-side Windows Runner audit A–D, Relay/account cost #221, naming/CNIPA #219 and design-system PR #28 remain hard gates; no bypass. Low-sample GSC/GA4/AdSense remains monitor-only.

---
---
---
---

## HISTORICAL PRODUCT-WIP SNAPSHOT — 2026-12-01 00:57 Asia/Tokyo (superseded by MAIN MERGE UPDATE above)

- Current Main remains `7b9483141a65d47392f76a27a578f18ba4b0e70b`; its production post-deploy smoke #46462441616 passed all three jobs, and Issue #356 is CLOSED.
- The next API Studio P2 is in [PR #366](https://github.com/yqh-core/dev-tools/pull/366), Issue #363 remains OPEN. **Latest exact head:** `7d5a4450b8b6a21f227af634ac566ed2b372c66c`.
- PR #366 CI #46467062155: lint, relay/DO lint+bundle and unit tests passed; Main build was in progress. Verify #46467062181: independent API Studio product build was in progress (8/18 steps completed at last poll). Cloudflare Pages `apistudio` Preview also in progress. No failures reported on this exact head at that poll. Do not call this green or merge until all three are terminal-success.
- The latest head adds independent-site browser proof for collapsed-folder counts, keyboard tree navigation, no storage writes during readiness/rendering, explicit environment-variable changes, preservation of stored request variables, 320/390/1440 responsive geometry and zero relay calls.
- Code behavior: local-only readiness reason codes and missing variable names; selected request uses current editor draft; other requests use saved request; selected environment drives resolution; folder/root counts are unique affected requests including collapsed descendants. Credential-bearing proxy payload is only a local temporary inside the helper and never returned/persisted/logged/rendered.
- Next: finish #366 exact-head CI/Verify/Preview; merge only after terminal pass; run exact merged-SHA independent API Studio Production smoke; close #363 only after Production acceptance.

---

## HISTORICAL HANDOFF SNAPSHOT — 2026-12-01 (Asia/Tokyo; superseded by MAIN MERGE UPDATE above)

Historical snapshot only: Main was **7b9483141a65d47392f76a27a578f18ba4b0e70b** at that checkpoint. The current Main SHA and later acceptance evidence are recorded in the MAIN MERGE UPDATE at the top of this file.

### Production acceptance completed

- PR #364 merged as 7b94831; exact PR-head CI #46458859503 SUCCESS (includes Chromium E2E), Verify #46458859169 SUCCESS (19/19), Cloudflare coderkit Preview SUCCESS.
- Main merge-SHA CI [#46461677999](https://github.com/yqh-core/dev-tools/actions/runs/46461677999) SUCCESS; Verify [#46461678056](https://github.com/yqh-core/dev-tools/actions/runs/46461678056) SUCCESS.
- New Main Production release workflow [#46462441616](https://github.com/yqh-core/dev-tools/actions/runs/46462441616) COMPLETED SUCCESS. All 3 jobs passed: detect-site-changes 7/7, production-smoke 7/7, production-homepage-visual 12/12 (live 390px and 1440px screenshots/geometry).
- Exact identity evidence: current Main 7b948, deployable target 13536d0, live Production marker de91921. GitHub proved target → live → current Main ancestry; both file ranges contain no deployable Main changes; exact Cloudflare Pages coderkit check for live SHA succeeded; live marker/H1/final URL/HTTP status matched.
- Crawler assertions passed: legacy archive + three legacy pages noindex,follow, homepage H1, canonical host and redirect variants, robots.txt, sitemap.xml, priority tool/guide/product routes, Googlebot/browser metadata parity, Forge Notes cross-link, six route-specific 1200×630 social cards. Production homepage visual acceptance succeeded at 390/1440.
- [Issue #356](https://github.com/yqh-core/dev-tools/issues/356) is CLOSED (completed). Historical #831 failure #46457517906 remains accurately recorded as a failure fixed by #364; it was not re-labelled as success.
- API Studio source remained unchanged by #364. Its last exact product-code custom-host Production smoke [#46446667611](https://github.com/yqh-core/dev-tools/actions/runs/46446667611) passed 5/5 on 13536d0; workflow #46462440397 was overall SUCCESS but its product smoke job was SKIPPED. Skipped is not a fresh API Studio Production pass.
- Last full 9-site crawl with actual SiteOne matrix and final quality gate: [#46446667609](https://github.com/yqh-core/dev-tools/actions/runs/46446667609), 9/9 + gate SUCCESS. The 7b948 no-change crawl runs were skipped, not a fresh crawl.
- [Issue #361](https://github.com/yqh-core/dev-tools/issues/361) is CLOSED as NOT PLANNED after auditing 11 same-SHA workflow events: only the first ran the nine-site matrix; ten later events explicitly skipped wait/matrix/gate. Do not add persistent dedupe state without evidence of an actual duplicate matrix execution.

### Active API Studio P2 — PR #366 / Issue #363

- [PR #366](https://github.com/yqh-core/dev-tools/pull/366) is the active single product-code WIP, head currently 7d5a4450b8b6a21f227af634ac566ed2b372c66c, based on Main 7b948. [Issue #363](https://github.com/yqh-core/dev-tools/issues/363) remains OPEN until independent API Studio Production smoke passes.
- Scope: local-only request readiness badges (blank URL, missing variables, incomplete/invalid auth, auth collision) and unique affected-request counts on folders/root, including collapsed descendants. Selected request uses live editor draft; other requests use saved tree state; uses the selected API Studio environment.
- Safety: helper returns only safe reason codes + missing variable names. The resolved builder payload is a function-local temporary and is not returned, stored, logged or rendered. No relay, send, scripts, storage mutation, schema migration, analytics or billing side effects. Existing selected Send errors remain unchanged.
- Tests cover blank URL, missing variables in URL/header/body/auth, incomplete/invalid auth, manual header/query collision, payload/secret absence, nested counts, variable add/remove, collapsed descendants, unsaved draft updates, keyboard tree labels, 320/390/1440 width and zero relay requests.
- Official competitor basis (checked 2026-12-01): Bruno v4.3.0 request unresolved-variable info card and v4.4.0 folder/collection invalid-request counts; Hoppscotch v2026.11 personal free/shared paid distinction and export/migration. See https://www.usebruno.com/changelog, https://github.com/usebruno/bruno/releases/tag/v4.4.0 and https://hoppscotch.com/releases/release-notes-v2026-11-0.
- PR #366 first lint run identified no-use-before-define, blank-line and formatting violations. The code was reorganized and formatted. A final review then caught 10 E2E expectation strings that still used the shortened count copy (`2 need attention` / `1 need attention`) while the UI correctly renders `2 requests need attention` / `1 request needs attention`. Test-only follow-up commit `7d5a4450b8b6a21f227af634ac566ed2b372c66c` corrected all five plural and five singular assertions in `src/tools/api-debugger/api-studio.e2e.ts`; no production behavior changed. This is the current branch HEAD, superseding the prior `366ba127...` / `94822f1...` snapshots. Exact-head CI #46467062155, Verify/Build #46467062181 and Cloudflare Pages `apistudio` Preview were IN_PROGRESS at the 2026-12-01 checkpoint; poll these exact current-head checks and do not count parent-SHA checks as current. Do not claim green, merge or Production acceptance until all required exact-head checks are terminal-success and the independent custom-host Production smoke passes.
- Merge only after exact-head CI/Verify and Cloudflare Preview succeed. After merge, require a fresh exact-SHA independent Production smoke on apistudio.digdevbox.com.

### Durable product/portfolio direction

- Ten product experiences share research, content, accessibility and release methodology, not one forced visual skin. Adapt the user's bot.abacus.ai color/font coordination reference to each existing brand using restrained violet/blue/teal accents, calm surfaces and strong contrast.
- Main remains task-first: API, JSON, JWT, Conversion, Network; API Studio flagship; API Debugger one-request path; complete /tools catalogue. No broad homepage redesign or duplicate Popular section without evidence.
- Each tool page states task/outcome, accepted input, primary action, result/units, material limits, recovery path and concise tested tutorial.
- Portfolio tiers: DigImg Tier A owner-gated on Windows Runner security audit A–D; StreamPlay/IP Locator selective; Forge Notes editorial support; ImageForge/Draw/DigTTSReader HOLD; Fangdai MAINTAIN ONLY; Geek Typing FROZEN.
- Issue #221 Relay/account/capacity/real-IP gates remain owner-gated. Main coderkit stays local Relay mode; independent API Studio apistudio uses shared DO. No Cloudflare account/DO/WAF/billing/secret/DNS changes.
- Issue #219 naming/CNIPA remains UNKNOWN. Design-system PR #28 remains fail-closed for C18 + eight UNKNOWN candidates; no governance bypass.
- Live automation inventory has two enabled schedules only. UX QA latest actual successful run e7fcdae2-5814-8329-9901-01c6c9be6b2f covered only Main ETA Calculator #250; API Studio Product Execution latest actual 87c53430-1df0-8330-9bf2-bc2b93c7624c failed generically with no deliverable. Weekly SEO Growth Review is absent; do not recreate it. Full run IDs/history are in ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md.
- Low-sample GSC/GA4/AdSense stays monitor-only. Technical tests are release evidence, not traffic/indexing/revenue proof.

### Single ordered queue

1. Finish PR #366 exact latest-head CI/Verify/Cloudflare Preview; diagnose and fix real failures without skipping gates.
2. Merge #366 only after terminal green checks; verify merge-SHA checks and independent API Studio Production smoke.
3. Continue remaining portfolio work strictly by tier and evidence; no owner-side/account gate bypass.

---

## ABSOLUTE LATEST CONTINUATION — 2026-11-30 (post-merge reconciliation)

This snapshot supersedes all earlier status rows below. Main currently contains the post-deploy smoke fix and the API Studio Guide 03 tutorial.

### Exact merged work
- **Current Main `main` HEAD:** `27b50082e47798fa0aa613b9c51ba35d5f5e6a78` (API Studio Guide 03 documentation/tutorial PR #355 merge).
- **PR #357** merged at `2fecd81307b30b69e23c3eef5403ee8e0d7f74d1`. It fixes the Main post-deploy smoke's stale Verify-trigger problem without relaxing release identity: GitHub compare must prove the trigger SHA is an ancestor of current Main; only `ahead` / `identical` are accepted; the latest deployable Main SHA is selected; production must serve that exact build marker, expected H1 and final URL; Main movement is rechecked during polling and immediately before crawler assertions. Unrelated, diverged, unknown or not-ready deployments fail closed.
- **PR #357 exact-head evidence:** CI run #46422950898 SUCCESS (28/28); Verify #46422950891 SUCCESS (19/19); the API Studio workspace/home browser suite was 36/36. Cloudflare coderkit branch Preview for exact head `33437db252f39f1182106dc5bbdf3454cf1cf90c` succeeded. This is Preview + code verification, not post-merge Production acceptance.
- **Issue #356 remains OPEN deliberately.** GitHub auto-closed it when #357 merged; it was reopened because production acceptance is a separate gate. The previous incident #46416073469 timed out waiting for the superseded SHA and never reached crawler assertions. No claim is made that the post-merge Main smoke has passed. The remaining acceptance is to identify the actual post-merge Main smoke run, prove current production build identity, and inspect the unchanged robots/sitemap/canonical/route assertions.
- **PR #355** Guide 03 Scripts & assertions tutorial merged at `27b50082e47798fa0aa613b9c51ba35d5f5e6a78`. Exact feature-head CI #46418079567 and Verify #46418079510 succeeded; dedicated API Studio browser/tutorial checks were 36/36 and guide/meta checks 121/121. Its observed Cloudflare preview was on coderkit; do not infer the independent `apistudio.digdevbox.com` Production guide has been re-read after merge.
- **PR #354** remains the long-term handoff/method/matrix update on branch `docs/api-studio-settings-production-handoff-20261130`. Its pre-update CI #46419243102 and Verify #46419243160 succeeded and coderkit Preview succeeded; these are stale-head evidence after #357/#355. Refresh its exact-head CI/Verify/Preview before merge.

### Current next sequence
1. Re-poll the post-merge Main deployment/Production smoke. Keep #356 open until its real run ID and terminal crawler result are recorded; if the connector cannot surface a push-triggered run, record UNKNOWN instead of inferring PASS.
2. Finish this durable memory PR #354 on its updated branch and rerun exact-head checks.
3. Continue API Studio P2 under #303: improve collection-run result comprehension/reuse, recoverable error states and first-use friction. Do not duplicate existing collections, environments, history, OpenAPI safe refresh, backup/restore or sample-only homepage walkthrough. Re-read `docs/api-studio/PM_SUPPORT_MATRIX.md` before scripting work; do not claim full Postman compatibility or malicious-code sandbox isolation.
4. Continue the narrow IP Locator #29 mobile consent target follow-up (>=44px at 320/360/390/640) after the one active code WIP clears; preserve site-local opt-in, path-only GA4, and no lookup IP/results/query in analytics.
5. StreamPlay #40 is merged and its branch Preview passed; live Production verification remains UNKNOWN. Do not count a Preview as Production.
6. Keep DigImg Tier A blocked by owner-side Windows Runner security audit A–D. Preserve Issue #221 Relay/capacity/account gates, Issue #219 naming/CNIPA UNKNOWN, Strategy PR #27 C01/UNKNOWN gate, and all HOLD / MAINTAIN ONLY / FROZEN tiers.

### Portfolio, visuals, analytics and automation truth
- Ten experiences share research, copy, accessibility and release methods, **not a universal visual skin**. The user prefers bot.abacus.ai-like modern color/font coordination; adapt restrained violet/blue/teal accents, calm surfaces and strong contrast to each product's own identity. Main remains task-first with five groups (API, JSON, JWT, Conversion, Network), API Studio as flagship, API Debugger as one-request path, and complete `/tools` catalogue. Do not reopen a broad redesign or add a duplicate Popular grid without evidence.
- Every tool page should clarify task/outcome, accepted inputs, primary action, result/units, important limits and recovery path. Tutorials must use current UI labels and precise professional terms.
- GSC/GA4/AdSense low-sample data remains monitor-only. Technical CI/crawl/route tests are release QA, not traffic or revenue evidence.
- The live automation inventory has two enabled tasks only. API Studio Product Execution's latest run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed with a generic scheduler message and no deliverable. Weekday Product UX QA's latest successful run `e7fcdae2-5814-8329-9901-01c6c9be6b2f` covered Main ETA Calculator #250 on a historical checkpoint, not API Studio or all ten products. Weekly SEO Growth Review was not present in the live inventory; historical failure is recorded in `ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md`. The two current automation prompts were updated without changing IDs, schedules, timezone or enabled state.
- Detailed exact run/result IDs and older automation history are recorded in `ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md`; use it rather than reconstructing from task titles alone.

---

## Latest ten-product state — 2026-11-30 20:30 Asia/Taipei

| Product | Current state | Next scoped action |
|---|---|---|
| DigDevBox Main | HEAD `ea207eb`; CI and Verify pass; CoderKit Pages deploy succeeded; post-deploy crawl wait still pending | Preserve task-first homepage, five categories and curated lead tools; next focus useful tool journeys and clear tutorials |
| API Studio (tenth product) | #351 Environment Manage and #353 Workspace Settings both merged; exact production smoke #46416073732 4/4 passed on `apistudio.digdevbox.com` | Continue #355 Guide 03, then API Studio P2 #303 |
| Forge Notes | Editorial support | Original, reproducible task-completing guides |
| DigImg | Tier A, owner-gated | Windows Runner security audit A–D; don't bypass |
| StreamPlay | Selective maintenance; #40 44px mobile consent PR Verify pass; Pages Preview still building | Finish preview/screenshot, merge and verify live site |
| IP Locator | Selective maintenance; #29 opened for 44px consent targets | Separate small implementation after StreamPlay |
| ImageForge / Draw | HOLD; real editor settings surfaces identified | Critical problems only unless priority reset |
| DigTTSReader | HOLD; reader Settings drawer and Preferences form identified | Critical reliability/accessibility issues only unless priority reset |
| Fangdai | MAINTAIN ONLY | Preserve local assumptions and professional terminology |
| Geek Typing | FROZEN; theme/practice settings identified | Critical security/availability/compatibility only |

### Shared portfolio rules
- Main keeps API Studio as flagship, API Debugger one-request path, full `/tools` catalogue and category leads: JSON Workspace, JWT Parser, Percentage Calculator, HTTP Status Checker. Do not add duplicate Popular grids.
- Ten products share research/content/accessibility/release methods, **not** a universal brand skin.
- API Studio keeps its own neutral/violet marketing surface and dense dark-capable workbench; its new Settings panel is viewport bounded, keyboard accessible and points to its exact privacy boundary.
- StreamPlay and IP Locator keep their own consent state/storage and page-only analytics boundaries; mobile consent actions should be 44px.
- Low-sample GSC/GA4/AdSense remains monitor-only; technical crawl/build/browser/production checks are QA, not growth outcomes.

---
## Latest ten-product state — 2026-11-30 20:22 Asia/Tokyo

| Product | Current state | Next scoped action |
|---|---|---|
| DigDevBox Main | Main `ea207eb`; merge CI 28/28 and Verify 19/19 pass | Preserve task-led home; improve only reproduced issues |
| API Studio (tenth product) | Independent host; #351 Environment production-verified; #353 Settings/Privacy merged and Production verified 4/4; #340 closed | Current P2 code WIP #355 Guide 03 tested tutorial; then return to #303 |
| Forge Notes | Editorial support | Original, tested task guides |
| DigImg | Tier A, owner-gated | Windows Runner security audit A–D; no bypass |
| StreamPlay | Selective maintenance | Reproduced playback/device/reliability fixes |
| IP Locator | Selective maintenance | Reproduced issues; preserve precision/provenance |
| ImageForge / Draw | HOLD | Critical security/availability only |
| DigTTSReader | HOLD | Critical reliability only |
| Fangdai | MAINTAIN ONLY | Preserve local assumptions and professional terminology |
| Geek Typing | FROZEN | Critical security/availability/compatibility only |

### Shared quality and visual rules
- Ten products share research, UX writing, accessibility and release acceptance, not one forced brand skin.
- bot.abacus.ai is the preferred modern color/font coordination reference: restrained violet/blue/teal accents, calm surfaces and readable contrast. Adapt per product.
- Main keeps its task-first hero, five groups, API Studio flagship, API Debugger one-request path, search and full `/tools`.
- API Studio retains its independent marketing/workbench identity; Settings groups Appearance and Data & privacy without request side effects.
- Tool copy covers task, accepted input, action, output, material limits and recovery. Tutorials use current UI labels and accurate protocol terms.
- Low-sample analytics is monitor-only; technical tests are release QA.

---
---
---
---
---

---

## Latest ten-product state — 2026-11-30

| Product | Evidence-backed state | Next scoped action |
|---|---|---|
| DigDevBox Main | `2793762` exact Production smoke success #46389184783; homepage/SEO technical gates and screenshots pass; #338 closed | PR #350 completes 4-width privacy settings acceptance |
| API Studio | #347 Copy body/headers merged; 35/35 CI/Verify pass; Production pending exact product deploy | PR #351 44px Environment Manage + panel ARIA and mobile tree layout, then custom-host smoke |
| Forge Notes | Editorial support | Original, tested task-completing guides |
| StreamPlay / IP Locator | Selective | Reproduced user problem only |
| DigImg | Tier A, owner-side gate | Windows Runner security A–D; do not bypass |
| ImageForge / Draw / DigTTSReader | HOLD | Critical fixes only unless reset |
| Fangdai | MAINTAIN ONLY | Local-market assumptions and terminology |
| Geek Typing | FROZEN | Critical security/availability/compatibility only |

### Current cross-cutting release items
- PR #342 `7c2c55b` merged: API Studio app shell remains `noindex,follow`, no sitemap/canonical/hreflang; archive URL redirect audit scoped to current indexed pages.
- PR #349 `2793762` merged: post-deploy smoke checks out the classifier-selected deployable SHA.
- PR #350 open: Main privacy dialog 320/360/390/1440 acceptance, exact Verify green, CI active.
- PR #351 open: API Studio environment Manage 44px, visible keyboard focus and stable ARIA panel link. Current mobile envbar uses 3px vertical padding to preserve tree/sidebar bounds.
- API Studio #347 exact Production proof still awaited; the #279 API Studio smoke was skipped because no API product source changed in that particular Main commit. #351 source merge must produce fresh exact host smoke.
- Issue #340 stays open until #350 + #351 + exact API Studio Production smoke all pass.

## Delivery reconciliation — 2026-11-30

| Product | Current state | Next action |
|---|---|---|
| DigDevBox Main | H1 / homepage verified in Production at `ebba379`; Issue #338 closed. Main app shell/index boundary update `7c2c55b` is in post-deploy smoke #46388535376. | Finish exact smoke; PR #350 extends privacy settings test coverage across 320/360/390/1440. |
| API Studio | PR #347 response Copy body/headers merged `117eb`; exact Verify 35/35 and CI passed. Production smoke #46387500136 still pending exact deployment. | PR #351 makes Environment Manage entry 44px and improves accessible state/focus; test 4 viewports. |
| Forge Notes | Editorial support | Continue original, tested task-completing guides. |
| StreamPlay / IP Locator | Selective maintenance | Only scoped changes from reproduced user problems. |
| DigImg | Tier A but gated | Keep owner-side Windows Runner security A–D gate; no bypass. |
| ImageForge / Draw / DigTTSReader | HOLD | Critical fixes only unless priorities reset. |
| Fangdai | MAINTAIN ONLY | Preserve localized financial assumptions and terminology. |
| Geek Typing | FROZEN | Critical security/availability/compatibility only. |

## Main release / privacy work
- PR #346 `ebba379`: locale persistence, deploy input classifier and real polling delay; exact Main Production smoke passed and #338 closed.
- PR #342 `7c2c55b`: client app shell `noindex,follow`, sitemap exclusion and archive redirect check scope; Main post-deploy smoke active.
- PR #349 `2793762`: production smoke checks out the latest deployable ancestor selected by classifier, not a docs-only trigger commit.
- PR #350 open, Main privacy prompt/dialog tests 320/360/390/1440; Verify passed, CI pending E2E.

## API Studio work
- PR #347 merged `117eb`, Copy body / Copy headers, full-source copy despite search filter, clipboard failure feedback, no additional Relay requests, responsive keyboard/touch tests. Exact standalone host Production smoke was still in progress at handoff.
- PR #351 open, Manage action from 28px to 44px, focus ring and ARIA linkage, four-width environment-manager E2E; current exact CI/Verify in progress.

## Live delivery reconciliation — 2026-11-30

| Product | Current verified state | Active next step |
|---|---|---|
| DigDevBox Main | Main source HEAD `97fa9bb`; task-first H1 is in source; Issue #332 closed, but exact Production proof remains open in #338 | Finish PR #346 polling/locale/classifier, verify exact Main release, then #340 consent/settings polish |
| API Studio | Independent product at `apistudio.digdevbox.com`; Issue #331 mobile empty-state fix closed; last recorded custom-host smoke #46350825292 passed 4/4 | PR #347 Copy body/Copy headers is open at `d6ae834`; CI/Verify pending at handoff; Production proof must follow merge |
| Forge Notes | Editorial support | Publish original, tested task-completing guides; avoid thin-content production |
| StreamPlay / IP Locator | Selective maintenance/growth | Only scoped changes from reproduced user problems |
| DigImg | Tier A but gated | No PR #41 rebase/push until owner-side Windows Runner security A–D is proven |
| ImageForge / Draw / DigTTSReader | HOLD | Critical fixes only unless priorities are explicitly reset |
| Fangdai | MAINTAIN ONLY | Preserve Chinese-market financial assumptions and terminology |
| Geek Typing | FROZEN | Critical security/availability/compatibility only |

## API Studio response workflow — new WIP

- Issue/PR #347 adds contextual Copy body and Copy headers, including complete source semantics independent of search filtering, clipboard failure feedback, 44px controls, keyboard activation and responsive tests.
- Exact branch head: `d6ae834912f125fe0128812429a9b4af63852bcc`; Verify run #46384972933 and CI run #46384972936 were in progress at the time of this matrix update.
- The change must not add Relay calls, auto-send/retry, response persistence, collection/history mutation or changes to auth redaction. Do not mark delivered until exact-head checks and post-merge custom-host Production smoke pass.

# DigDevBox ten-product UX improvement matrix

**Updated:** 2026-11-30  
**Source of truth:** this matrix and the [product UX/content method](DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md).  
**Purpose:** make the portfolio sequence explicit so future sessions continue the right work without reopening completed redesigns or reactivating HOLD/FROZEN products.

There are nine core portfolio sites plus API Studio as an independent tenth product. The portfolio shares a quality method, not a shared brand template.

## 1. Portfolio investment order and UX focus

| Product / experience | Investment posture | Visual and interaction direction | Highest-value UX/content focus | Current boundary |
|---|---|---|---|---|
| **DigImg** | Tier A · first reliability WIP | Image-first, preview-led, precision-focused; show original/result, format, quality and size clearly | Optimization quality, target-size behavior, batch flow, format/metadata transparency, progress and export clarity | PR #41 remains blocked until owner-side Windows Runner security A–D is verified. No rebase/push/dispatch against the persistent runner before that. |
| **DigDevBox Main** | Tier A · second portfolio priority | Light-first neutral/violet; task-first discovery; restrained technical visual language | Homepage first fold, featured-task clarity, search/category discovery, tool-card hierarchy, input/output layouts, consent/settings fit, concise tool help | Broad homepage redesign is closed. Preserve five groups and complete `/tools` catalogue; implement only evidence-backed improvements. |
| **API Studio — by DigDevBox** | Independent tenth product · flagship | Own marketing direction with light neutral/violet and a dark-capable professional workbench; docked/collapsible collection tree and contextual task panes | First-use workflow, request/response readability, collection tree, environment/auth clarity, settings, docs, error recovery and honest privacy boundaries | Live at `https://apistudio.digdevbox.com`. Separate Pages/Relay gates. #221 account/cost/operating-envelope evidence remains owner-gated; Main `coderkit` remains local Relay mode. |
| **StreamPlay** | Selective maintenance / growth | Media-first player, clear transport controls and focused diagnostics | Playback first-use, supported-source messaging, error recovery, playlist and media metadata | Only scoped improvements grounded in an actual playback or reliability task. |
| **IP Locator** | Selective maintenance / growth | Data/report surface; source attribution and precision hierarchy | Explain IP/network provenance, IPv4/IPv6/CIDR results, DNS/WHOIS boundaries and approximation | Never imply location precision or source authority beyond what is measured. |
| **Forge Notes** | Supporting editorial asset | Reading-first editorial layout; calm typography, strong code blocks, useful diagrams and article navigation | Original technical tutorials tied to real tools; tested commands, edge cases, source links, updated dates and task-completing internal links | No thin-content volume or keyword stuffing. Preserve its own editorial identity. |
| **ImageForge / Draw** | HOLD | Canvas/image-first; preserve editor focus and creative space | Critical security, availability, compatibility or data-integrity fixes only | No cosmetic redesign or feature expansion until posture changes. |
| **DigTTSReader** | HOLD | Long-form reading desk; typography, speech controls and reading progress | Critical reliability, accessibility, compatibility and reading-session continuity | No redesign or feature expansion without a critical issue or explicit reprioritization. |
| **Fangdai** | MAINTAIN ONLY | Chinese-market calculator; trust, precise units and legible financial assumptions | Calculation correctness, clear assumptions, Chinese financial terminology and result explanations | Preserve its Chinese mortgage model; do not relabel as a US mortgage calculator. |
| **Geek Typing** | FROZEN | Focused practice/game loop; fast feedback and readable performance metrics | Critical security, availability or compatibility only | No redesign or feature expansion. |

The nine-site investment matrix remains DigImg → DigDevBox Main → Forge Notes support → selective StreamPlay/IP Locator → Fangdai maintenance → HOLD/FROZEN boundaries. API Studio has its own independent product track and does not silently reorder that matrix.

## 2. DigDevBox Main homepage and featured-tool decision

The current `src/pages/Home.page.vue` has five first-level groups:

1. **API:** API Studio is the primary route; API Debugger remains the quick one-request route.
2. **JSON:** JSON Workspace leads; formatter, diff, YAML/CSV and CSV-to-JSON remain nearby.
3. **JWT:** JWT Parser leads; Base64 support is nearby.
4. **Conversion:** Percentage Calculator leads; ETA, URL, Base64, date and unit tools remain accessible.
5. **Network:** HTTP Status Checker leads; headers, IPv4 subnet and WHOIS tasks remain nearby.

The homepage also contains three actual browser-local demo tasks: JSON, JWT and Regex. The JWT example must continue to say **signature not verified**. The complete `/tools` catalogue and search/category discovery must remain available.

Do not:
- add a duplicate Popular/Trending grid without trustworthy evidence;
- claim “most used”, conversion uplift, user counts or rankings without measurements;
- place a long generic feature paragraph above the primary task;
- show sample output as if a live request or production operation occurred;
- apply API Studio's separate workbench theme to Main.

Next Main review should walk the live 1440px and mobile first fold, then follow one featured task to completion. Any new code change must cite a reproduced issue or a measured usability gap.

## 3. API Studio: competitor-informed product priorities

**Product promise:** a useful no-account browser workflow to create/import a request, send it deliberately, inspect the response, assert behavior, save/reuse collections and move data safely.

Current capabilities already include request editing/sending, response inspection/search, collections/folders, environments, auth, assertions/scripts, collection runs, history, Postman/OpenAPI import, conflict-aware local OpenAPI refresh, backup/restore and five guides. The homepage walkthrough is sample-only and non-sending.

Prioritize:
1. first-request comprehension and clean empty/ready states;
2. request editor / response viewer scanability and pane sizing;
3. collection-tree context actions, keyboard behavior and mobile navigation;
4. environment/auth/secret labels and collision explanations;
5. readable settings, preferences and privacy/consent surfaces;
6. concise guides with accurate protocol terminology, examples and limits;
7. task-based usability evidence before broader protocols or team features.

Benchmark:
- Postman: clear request/response structure and broad lifecycle reference, not parity target.
- Hoppscotch: preserve personal no-account value; understand its current distinction between personal and shared workspace.
- Bruno: value-preserving OpenAPI sync, sensitive-field marking, context menus and collection tree details.
- Apidog: understand the actual breadth required for team lifecycle before claiming team-platform parity.

Re-read `docs/api-studio/PM_SUPPORT_MATRIX.md` before script/API work. Defer unsupported protocol and collaboration breadth until demand, relay semantics, security boundaries and operating cost are known.

## 4. Site-by-site execution queue

| Sequence | Work | Entry condition | Acceptance evidence |
|---|---|---|---|
| 0 | Main legacy mixed-content remediation PR #324 | Active WIP | Archive-wide no-HTTP-polyfill test, CI/Verify, route/noindex confirmation |
| 1 | Main homepage and featured-task UX review | #324 closed or no shared-code overlap | Current screenshots, one real task walkthrough, named issue and exact acceptance |
| 2 | Main tool-page copy/layout slice | Reproduced high-friction task in a featured tool | Before/after desktop/mobile, copy audit, keyboard/form states, unit/E2E |
| 3 | API Studio workbench/settings/guides review | Main WIP clear; current product SHA checked | One task journey, 320/360/390/1440 as appropriate, real workspace behavior, browser acceptance |
| 4 | Forge Notes editorial improvement | One useful product task has a technical explanation gap | Tested article, source references, meaningful tool link, readability/editing review |
| 5 | DigImg Tier A | Owner confirms Windows Runner security A–D closed | Safe runner/branch baseline and existing PR #41 revalidated before code |
| 6 | StreamPlay and IP Locator | Concrete user-task/reliability evidence | Separate product-specific screenshots and regression tests |
| 7 | HOLD / MAINTAIN ONLY / FROZEN products | Critical issue or explicit portfolio reprioritization | Narrow critical fix; no general redesign |

## 5. Shared page-level copy template

Every core tool page should make these items clear without a long preamble:

- **Title:** name the task precisely.
- **Outcome:** one sentence describing what the user receives.
- **Input:** visible label, accepted format, unit or constraint.
- **Action:** one clear primary verb.
- **Result:** show output, status, units and next action.
- **Options:** explain only material parameters; disclose advanced settings progressively.
- **Example:** use realistic input and truthful output.
- **Limits:** describe unsupported formats, approximations, privacy or security boundaries.
- **Help:** provide a concise task-led guide where the workflow warrants it.

Every sentence should answer one user question. Preserve professional terms such as HTTP status, CIDR prefix, JWT signature, OpenAPI schema, response body, bitrate, sample rate and mortgage principal where relevant; explain unfamiliar terms in context rather than replacing them with imprecise wording.

## 6. Governance and evidence

- Keep low-sample GSC/GA4/AdSense monitor-only; use meaningful data accumulation windows or material incidents as triggers.
- Treat the production technical crawl as release QA, not an organic-growth result.
- Keep each site visually distinct. Share checklists, research method, quality gates and proven components only where they fit.
- Keep one active product-code WIP at a time.
- Maintain exact source SHA, CI/Verify result, Preview-vs-Production distinction, screenshots, tested viewport, unresolved limitation and next owner action.
- Do not re-open accepted changes unless new evidence demonstrates a regression or real user need.

See [DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md](DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md) for the full design, content, interaction and release method.


## FINAL ACCEPTANCE UPDATE — 2026-12-01 02:22 Asia/Tokyo

This block supersedes earlier pending/in-progress snapshots for Main `d4d5a7c4742a6091e275affcee8ce0f9d2a81f49`.

### API Studio P2 shipped and Production-accepted

- [PR #366](https://github.com/yqh-core/dev-tools/pull/366) merged as `d4d5a7c4742a6091e275affcee8ce0f9d2a81f49`; [Issue #363](https://github.com/yqh-core/dev-tools/issues/363) CLOSED.
- Exact pre-merge head `7d5a4450b8b6a21f227af634ac566ed2b372c66c`: CI #46467062155 and Verify #46467062181 SUCCESS; both Cloudflare Pages Previews SUCCESS; independent-site Chromium E2E 37/37.
- Main merge-SHA Verify [#46468778729](https://github.com/yqh-core/dev-tools/actions/runs/46468778729) SUCCESS; Main CI [#46468778695](https://github.com/yqh-core/dev-tools/actions/runs/46468778695) SUCCESS; coderkit and apistudio Pages checks SUCCESS.
- Exact merge-SHA Production smoke [#46469660419](https://github.com/yqh-core/dev-tools/actions/runs/46469660419) SUCCESS on `https://apistudio.digdevbox.com`: exact Pages deployment wait, homepage/title marker, privacy limits, workspace noindex, and 5/5 Chromium Production tests. Coverage: seven public canonical routes + sitemap exclusion, privacy/history redaction limits, empty/no-auto-send/320px workspace, desktop/mobile product homepage, scripts/assertions guide. Screenshot/trace artifact `15402991339`.
- Shipped UI: local request-readiness diagnostics (blank URL, unresolved variables, incomplete/invalid auth, auth-field collision); request-row badge; unique affected-request counts on folders/root including collapsed descendants; selected request uses live draft/current environment while others use saved tree state; accessible, non-color-only labels.
- Safety: diagnostic return contains only reason codes + missing variable names. The resolved payload is a function-local temporary and is not returned, rendered, persisted, logged or transmitted. Rendering/focus/navigation do not send, execute scripts, write storage or call `/api/apiproxy`. Existing Send fail-closed behavior is unchanged.

### Main Production + nine-site release QA

- Main Post-deploy smoke [#46469661014](https://github.com/yqh-core/dev-tools/actions/runs/46469661014) SUCCESS: exact deployment identity, legacy noindex, homepage title/H1/canonical, host redirects, tools/guides/product links, robots/sitemap, browser/Googlebot metadata and six 1200×630 social cards.
- Live homepage visual job [142029736810](https://github.com/yqh-core/dev-tools/actions/runs/46469661014/job/142029736810) SUCCESS, 8/8 Chromium checks and real 390px + 1440px screenshots/geometry (locales, consent behavior, first fold, violet palette in light/dark).
- Nine-site technical matrix [#46469660407](https://github.com/yqh-core/dev-tools/actions/runs/46469660407) SUCCESS: Main, DigImg, Geek Typing, Forge Notes, Fangdai, TTS Reader, ImageForge, StreamPlay and IP Locator all SUCCESS; exact deployment wait and final production quality gate SUCCESS.
- This is technical release QA, not GSC indexing, organic traffic, revenue or AdSense evidence.
- [Issue #356](https://github.com/yqh-core/dev-tools/issues/356) remains CLOSED. [Issue #361](https://github.com/yqh-core/dev-tools/issues/361) remains CLOSED NOT PLANNED: only one same-SHA event actually ran the nine-site matrix; ten later events skipped matrix/gate. No dedupe code is justified.

### Automation retrospective / next scheduled runs

Live inventory at the last check still held exactly two enabled schedules. No manual reruns, schedule/timezone changes or automation-ID changes were made.
- Weekday Product UX QA (`6b07931b2678819186ee54e818945c69`) latest completed result `e7fcdae2-5814-8323-8697-d84c8e89ed33` only covered Main ETA Calculator #250 (historical 1,416 unit + 167 Chromium E2E; Verify 19/19). It found the consent overlap tracked in #257; it did not cover API Studio/all ten sites. Next scheduled slot snapshot: **2026-12-01 06:00 Asia/Tokyo**.
- API Studio Product Execution (`6b07931a698c8191a5a948c912d627ba`) latest actual run `87c53430-1df0-8330-9bf2-bc2b93c7624c` failed generically with no deliverable. Next scheduled slot snapshot: **2026-12-01 23:00 Asia/Tokyo**.
- Weekly SEO Growth Review is absent from live inventory; do not recreate. Low-sample GSC/GA4/AdSense remains monitor-only. Full run IDs/attribution caveats stay in `ops/engineering-sessions/2026-11-30-long-term-roadmap-and-automation-audit.md`.

### Owner gates / portfolio rules

- API Studio Relay capacity, account usage/cost ceilings, same-real-IP continuity, bounded multi-IP test, lease expiry, cross-product quota and rollback/canary remain owner-gated under [Issue #221](https://github.com/yqh-core/dev-tools/issues/221). No load tests, IP spoofing, billing/account/Cloudflare/secrets changes.
- DigImg Windows Runner security audit A–D under PR #41 remains owner-gated; no rebase/push/dispatch.
- Design-system [PR #28](https://github.com/yqh-core/digdevbox-design-system/pull/28) remains fail-closed with one matched historic confirmed C18 and eight UNKNOWN candidates; no bypass/policy relaxation.
- API Studio naming/trademark/CNIPA #219 remains UNKNOWN; no legal-clearance claim.
- Preserve ten distinct brand/art directions, roadmap tiers and HOLD/FROZEN boundaries. Main five task groups, API Studio flagship, API Debugger quick path and full `/tools` catalogue remain. Do not claim all ten sites are redesigned.

### Next execution order

1. Finish [PR #368](https://github.com/yqh-core/dev-tools/pull/368), the current docs-only sync, only after its own exact-head CI/Verify and required Preview checks are terminal-success. PR #365 is closed as superseded and is not a merge target.
2. Continue the next bounded Main task: source-map CSP/CORS and accessibility findings under #195/#259 before any header or policy change. The wildcard ACAO source remains unresolved; no Cloudflare/header mutation by assumption.
3. Keep one active product-code WIP at a time. Do not reopen accepted work without reproduced regression evidence.


## Main technical-hardening outcome — 2026-12-01

The nine-site production crawl's accessibility warnings were traced to intentionally noindex legacy routes/controls; do not spend product redesign effort or reindex them just to raise the aggregate score. The broad wildcard ACAO on static HTML likely reflects Cloudflare Pages' default static-asset response header; verify HTML, JS/CSS/fonts/images and Pages Function responses independently before changing anything. Main's public homepage currently presents five task groups and 121 tools; do not reopen broad homepage redesign absent a reproduced discovery defect.



## 2026-12-02 flagship execution correction

Do not classify #403 as shipped until the newest exact-head CI, Verify, both applicable Pages Previews, merge-SHA checks and independent API Studio Production task flow pass. The history control belongs at the editor top after the first saved run; the product test protects real visibility, not a scroll workaround.

## 2026-12-03 second exact-head refinement

The exact-head run for dd67779cad44e3c9eda60f721e585cfc4dbda03d completed CI SUCCESS, both Pages previews SUCCESS, and API Studio validation safely SKIPPED. Verify Main E2E completed with **200 passed / 1 failed**. The only failure remained the 390×844 preview summary first-fold assertion: bottom edge 848.09375px versus viewport 844px (4.09px overflow); the 320/360 disclosure checks, real demo interactions and palette tests passed.

The next compact-mobile refinement is intentionally limited to vertical rhythm above the preview:
- .home-hero padding changes from 14px 16px 10px to 10px 16px 10px (4px).
- .hero-search top margin changes from 10px to 8px (2px).
- .hero-quick-search top margin changes from 6px to 4px (2px).
Total expected reduction is 8px, preserving the 44px summary/control targets, 10px card bottom breathing room, brand typography and all desktop values. These are layout corrections, not relaxed test thresholds.

The prior SHA's green checks are stale. Re-run a full exact-head CI/Verify/Pages set for the corrected commit and merge only after Verify/Main E2E is terminal-success.

## 2026-12-03 third exact-head diagnostic — DOM viewport geometry

Exact head be51944957809ecf65be519d43ac4a8f381d84b4: CI SUCCESS, both Cloudflare Pages previews SUCCESS, API Studio validation SKIPPED by exact classifier; Verify Main E2E failed one task-discovery assertion. The test reported teaser bottom 856.28125px, while the first-fold artifact from the same run measured the same DOM summary using getBoundingClientRect() at:
- 390×844: y=513–557 (44px high)
- 360×800: y=521–565 (44px high)
- 320×740: y=570–614 (44px high)

The visual baseline itself passed the strict viewport bottom assertion and emitted screenshots. This is inconsistent with the task test's Locator.boundingBox measurement. Do not make further CSS changes on this evidence alone.

The next candidate changes only the E2E measurement: await document.fonts.ready, use the browser DOM getBoundingClientRect() viewport geometry, assert initial scrollY=0 and actual innerHeight, and attach the metrics JSON. Apply the same coordinate model to 320/360 and the expanded CTA. The viewport threshold and 44px hit-target assertions remain strict. The implementation CSS remains as-is pending this diagnostic run.
