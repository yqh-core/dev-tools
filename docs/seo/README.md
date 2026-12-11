## Current execution checkpoint — 2026-12-11 (source corrections recorded; no additional validation)

**Current Main:** `8f35f01861355c65fac28dd29799627dba6d07b5`. Older dated entries below are historical. This checkpoint contains no new traffic, GSC, GA4, Bing, ranking, search-performance or analytics data. No workflow, browser test, build, live crawl or Production deployment was triggered by this documentation update.

### Repository README canonical-link normalization — 2026-12-11

- Source review found `scripts/sync-readme.mjs` emitted all generated tool links on the non-canonical apex host and used raw registry paths without canonical trailing-slash normalization.
- Updated the generator to load `canonicalUrl()` from `src/seo/site.ts`, so generated links now share the website's single canonical origin and path normalization instead of maintaining a second URL rule.
- Updated the 121 existing generated README links to `https://www.digdevbox.com/<route>/`; no tool entry, count, search keyword, URL registry, page copy, site runtime or sitemap was changed.
- This is a repository README/link-generation consistency correction, not an SEO crawl/indexing or ranking result. It was committed with `[skip ci]`; no build/check/test was run, so the new generator change is **NOT VALIDATED** by execution yet.

### JSON Workspace commercial position — 2026-12-12

- Added [JSON Workspace competitive position and commercialization boundary](market-research/json-workspace-commercial-position-2026-12-12.md).
- Current Main source was mapped for the actual nine pipeline operations, parser/transform targets, type output languages, JSONPath subset, sample-based schema inference, localStorage persistence, state-file export/import and URL-fragment sharing boundary.
- Official public competitor docs were compared: JSON Hero (free local editor + paid persistence/share pattern; Pro page currently says not on sale), JSONPath Playground (RFC 9535-oriented editor), JSONata Studio (expression debugging and paid remote/team continuity) and FormatJSON (format/diff/schema/export features).
- Decision: keep the existing workspace free and local-first; defend the linked multi-step pipeline; do not claim full JSONPath/schema validation or introduce paid/cloud features not implemented. Reconsider optional continuity only after a concrete repeat-workflow problem is evidenced.
- Existing route and S1′ copy remain unchanged. This is a dated source/competitor review, not a traffic or willingness-to-pay result. Documentation only; no tests/build executed.

### Integrated on Main

- PR #504: nine existing-route product/UX corrections; post-merge Main CI #48598314835 and Verify #48598314698 succeeded.
- PR #508: source-offset-aware safe legacy HTML metadata normalization plus SEO Growth Engineering Skill v1.0.3; post-merge Main CI #48598331303 and Verify #48598329333 succeeded.

### Coordinated CSP/CORS and legacy-source hardening — Issue #195

- New source inventory: [CSP/CORS source inventory — 2026-12-11](methodology/csp-cors-source-inventory-2026-12-11.md), grounded in Main `8f35f01861355c65fac28dd29799627dba6d07b5`.
- Legacy HTTP polyfill source removal across the five named legacy pages is complete; the existing archive `noindex, follow` boundary remains.
- Cloudflare Pages official docs explain wildcard ACAO on static assets as the platform default. The older crawl artifact covers static resources, not dynamic `/api/apiproxy`; no blanket ACAO removal is recommended.
- Dynamic Pages Function/effective Production headers remain UNKNOWN; the read-only request in this execution could not resolve the host from the execution environment (not a site-outage finding).
- CSP in `public/_headers` remains unchanged; the previous Report-Only evidence is Preview-only history, not Production enforcement authorization. Do not alter headers until the actual consumer matrix and a complete compatibility gate exist.
- Current disposition: close resolved source cleanup/static ACAO interpretation; keep Issue #195 open only for the unknown effective header boundary and a future CSP compatibility/release decision. No test, build, crawl, deployment or config change was made.

### Open candidates — live exact heads and evidence

| PR | Exact current head | Current source / validation state | Release state |
|---|---|---|---|
| [#510](https://github.com/yqh-core/dev-tools/pull/510) | `11fef8f0b10eee8833bb4cc117c56d5c935b9830` | Four semantically isolated existing tools no longer receive fabricated same-category links. Exact-head CI #48599691187 and Verify #48599690971 succeeded. | Open / unmerged; runtime output change; Production separately gated. |
| [#512](https://github.com/yqh-core/dev-tools/pull/512) | `7623f5fafbda332c37c77121d33bab3c6a3d7c38` | Exact-head CI #48759846551 succeeded. Independent Verify #48759846508 / Main validation job #149896713811 succeeded; 439 Chromium tests passed / 0 failed. Both exact-head Pages Preview checks succeeded. The wait helper re-reads Main during and after the deployment wait and requires a positive `target_is_current` output before crawl unlock. | Open / unmerged / validated candidate; crawler change is not on Main until integration; no live crawl dispatched from this review. |
| [#513](https://github.com/yqh-core/dev-tools/pull/513) | `f75f5506fa4c662032d916e7ee35c125e3473a15` | RMB Uppercase range/precision correction. Exact-head CI #48714140298 and Verify #48714140278 succeeded; 443 Chromium tests passed / 0 failed and Preview checks passed. | Open / unmerged; runtime change; Production separately gated. |
| [#514](https://github.com/yqh-core/dev-tools/pull/514) | `1ec87bbe75ef1a937e75b2ca20de322eaf3233da` | The parent head `fc8f51a` CI succeeded; Verify #48800529853 found one assertion defect: the responsive output field was 115.84375px, not the test's arbitrary 150px minimum. The assertion is now changed to measure the rendered value's actual text width against available content width. This latest head was committed with `[skip ci]`; it is **NOT YET REVALIDATED**. | Open / unmerged; no workflow was rerun. The production UI/source is not changed by this test correction. |
| [#515](https://github.com/yqh-core/dev-tools/pull/515) | `36c6aafe095eed4c035803973bb3779a543ab64a` | Parent head `d2e82fa` CI succeeded; Verify #48763362230 had 476 passes and one failure: the Date Converter test asked for test id `UTC`, while the existing rendered output id is `UTC format`. The spec selector now matches the existing DOM. The current tip commit uses `[skip ci]`; it is **NOT YET REVALIDATED**. Its existing route scope remains seven tools plus homepage initial-HTML discovery. | Open / unmerged; no workflow was rerun. Preview success on the parent head does not validate this latest test-only commit. |
| [#517](https://github.com/yqh-core/dev-tools/pull/517) | See live PR head (this README update advances the same branch) | Documentation-only source checkpoint, exact base Main `8f35f01861355c65fac28dd29799627dba6d07b5`; `[skip ci]`. No runtime changes or validation claims. | Open / Draft / mergeable; keep as a reviewable record, do not merge merely to refresh status. |

### Current sequence and execution boundaries

1. Do not repeat CI/Verify/browser checks or trigger another live crawl just to refresh status. The two latest source-only test corrections in PR #514 and #515 intentionally skip CI; they remain unvalidated.
2. Keep PR #512's exact-head success evidence distinct from its earlier stale-race implementation; the current exact tip is validated and ready for review, but remains unmerged.
3. Preserve the single shared Chromium validation cohort rule. No additional E2E cohort is opened in this continuation.
4. Continue source-backed fixes only on the already-open PR branches; no unrelated candidate branch, product-code scope or duplicate acceptance work.
5. Do not merge runtime PRs or deploy Production without the appropriate exact-head checks and separate release decision.


### Cross-repository Runner constraint — DigImg only

- The separate private repository `yqh-core/digimg` records a confirmed GitHub-hosted Actions billing-window hard stop in [Issue #79](https://github.com/yqh-core/digimg/issues/79) and [Report #48](https://github.com/yqh-core/digimg/blob/review/digimg-pro-clean-snapshot-20261210/owner-deliveries/pro-commercialization/48-runner-billing-hard-stop-and-no-repeat-policy-2026-12-11.md): included compute $12/$12 exhausted; five budgets are each $0/$0 with 100% Usage blocked; alerts On; `billing_soft_limit_user_budgets=false`; approximate reset 2027-01-01. Do not dispatch/rerun DigImg Actions, repeat zero-step probes, use `ubuntu-slim` as a bypass, change billing protections or touch quarantined Win11 Runner #65.
- This is a **DigImg private-repository allocation diagnosis**, not evidence that the public `yqh-core/dev-tools` repository has the same runner configuration or billing failure. Keep the scopes separate; do not infer one repository's runner status from the other.
- DigDevBox PRs #514 and #515 remain latest-head **NOT REVALIDATED** after their `[skip ci]` test-only corrections; there are no check-runs on those tips. Their parent-head results are not reused. This status is not being attributed to the DigImg runner diagnosis.
- The current SEO documentation change itself uses `[skip ci]`; no new workflow, test, build, browser run or live crawl is requested.

### Commercial and content safeguards

- AdSense Site / Policy Center approval evidence remains owner-side and unavailable in repo; historical “Low value content” evidence is not current state. No review was requested.
- No payment, paid SEO tool, promotion or budget change.
- S1′ page copy, existing route inventory, keyword map, canonical, robots, Sitemap, English-first single-URL indexation and consent boundaries remain frozen.
- No thin pages, arbitrary related links, unsupported search-volume claims or new directory entries.

---

## Latest execution checkpoint — 2026-12-10 (P2 nine-route verification and legacy-transform safety complete; release-held)

Current Main: `74cdc2f418e616db3783e18cdb57e247d3108cb3` (PR #507 documentation-only checkpoint; this checkpoint does not publish runtime changes).

### Verified candidate — PR #504: consolidated P2 existing-route acceptance

- [PR #504](https://github.com/yqh-core/dev-tools/pull/504), final exact head `da951850cec2175a1ec6bbde5f97095034738123`, based on Main `74cdc2f418e616db3783e18cdb57e247d3108cb3`; 26 commits ahead / 0 behind; GitHub reports mergeable.
- Scope is nine existing canonical routes only: Text Replacer, MIME Types, Phone Parser, Image Resize, Image Crop, Image Color Picker, IPv4 Address Converter, MAC Address Generator and SVG Placeholder Generator.
- Source-backed changes: Phone Parser distinguishes ISO country code from country name; image tools use measured responsive canvas/form geometry; IPv4 output/validation is corrected; SVG custom text is escaped for XML; SVG form labels are moved above full-width inputs at narrow widths.
- Exact-head CI [#48586140711](https://github.com/yqh-core/dev-tools/actions/runs/48586140711): SUCCESS.
- Independent exact-head Verify [#48586140895](https://github.com/yqh-core/dev-tools/actions/runs/48586140895): SUCCESS. Main Chromium suite: **439 passed / 0 failed** in 7.8 minutes. Example coverage, SEO crawl-gate self-check, typecheck/build, responsive screenshot uploads, artifact integrity and aggregate required build all passed. API Studio validation was skipped for the Main-only scope.
- Inspected current-head Image/SVG artifact [#16424267747](https://github.com/yqh-core/dev-tools/actions/runs/48586140895/artifacts/16424267747): four 320px PNGs (Resize, Crop, Color Picker, SVG Placeholder), ZIP SHA-256 `67be9a5cbcaff79955c9eec1ca8f255ff05d92ad9321718578e161d032ca4f98`. The SVG form labels and input controls are visibly separated and fill the available mobile width.
- Inspected current-head Text/MIME/Phone artifact [#16424901872](https://github.com/yqh-core/dev-tools/actions/runs/48586140895/artifacts/16424901872): three 320px PNGs, ZIP SHA-256 `4c1dcd2f0c2e1fc87a8d12f8c10bf53f15917d852f0127a2ed7ff68658bfb1b1`. The MIME server snippets retain their code-sample layout; the browser checks cover 320px and 390px without document-wide horizontal overflow.
- Earlier failed/superseded heads listed in the PR history are not used as evidence for this final exact head.

### Verified candidate — PR #508: source-safe legacy HTML transforms

- [PR #508](https://github.com/yqh-core/dev-tools/pull/508), exact head `9dfcc6d023cdded05925b0f55bc2f61cddd6721f`, based on the same current Main (2 commits ahead / 0 behind; GitHub reports mergeable).
- Exact-head CI [#48580663075](https://github.com/yqh-core/dev-tools/actions/runs/48580663075): SUCCESS. Independent exact-head Verify [#48580662959](https://github.com/yqh-core/dev-tools/actions/runs/48580662959): SUCCESS.
- Verify `dist` artifact #16423706552, SHA-256 `e77f91f0b6963cf647c22a8c91e244a174c99d42f62703a00c50d653d1f09bf6`, was inspected: all 164 legacy HTML files have exactly one `noindex, follow` meta; the archive root keeps its existing canonical exception; the other 163 have matching canonical/`og:url` and existing emitted destinations.
- The transform layer uses real HTML elements/source offsets, preserves comments/raw-text/inert templates and scripting-enabled `noscript`, matches exact attributes, is idempotent and fails closed on malformed/ambiguous head structure. The branch updates SEO Growth Engineering Skill to v1.0.3; Main remains on v1.0.2 until integration.

### Release disposition and unchanged boundaries

**Both PRs are VERIFIED / RELEASE-HELD.** Both include runtime/build-output changes. Merging to Main invokes Cloudflare Pages Git integration; therefore neither PR is merged or published in this checkpoint. A separate Production-release decision is still required.

S1′ editorial freeze, existing-route-only policy, English-first single-URL indexation, no-cost implementation and privacy/consent boundaries remain unchanged. No title/H1/description/body/FAQ/example, route, keyword-map promotion, canonical decision, robots, Sitemap, locale, analytics/consent, DNS/Cloudflare, AdSense or paid-spend setting changed. No traffic, GSC, GA4, Bing, ranking, search-performance or analytics data was queried.

---

## Previous execution checkpoint — 2026-12-10 (PR #502 integrated; P1 existing-tool acceptance complete)

Current Main: `974c97a94450c6238d4ca02843e262a1fefa8ac6` (documentation-only checkpoint commit; no application or Production change).

### Integrated — PR #502: Bcrypt / JSON Query / Git Memo

- [PR #502](https://github.com/yqh-core/dev-tools/pull/502) squash-merged to Main as `fecb3f491c1dd5e50481b731df0bd1822322c769`; final exact PR head was `e5157f2d6c84d0ad51a147b9173ff3857d2df8a7`, based on Main `9b8c9d4`.
- Exact-head CI [#48555591888](https://github.com/yqh-core/dev-tools/actions/runs/48555591888): SUCCESS. Independent Verify [#48555591884](https://github.com/yqh-core/dev-tools/actions/runs/48555591884): SUCCESS; **410 Chromium tests passed / 0 failed**. Main build/typecheck, SEO/example gates, all responsive uploads, artifact validation and aggregate build passed.
- Bcrypt rounds now match pinned bcryptjs 2.4.3 supported bounds (4–31). The browser test exercises actual lower-bound normalization (3 → 4) and verifies a 4-round hash; it does not benchmark the expensive maximum.
- JSON Query reverse parsing rejects `__proto__`, `prototype` and `constructor` path segments before assigning decoded values into objects. The E2E uses the rendered accessible direction button and verifies the prototype-pollution regression.
- Artifact [#16409039795](https://github.com/yqh-core/dev-tools/actions/runs/48555591884/artifacts/16409039795) contains exactly three inspected 320×844 screenshots (Bcrypt, Git Memo and JSON Query). ZIP SHA-256: `925fdafad763c9bca51dcc6897cc35554247c2a0b4c0f345093fff3c6ebfbc55`. No page-wide horizontal overflow was observed.
- Post-merge Main CI [#48557894767](https://github.com/yqh-core/dev-tools/actions/runs/48557894767) and Verify [#48557894652](https://github.com/yqh-core/dev-tools/actions/runs/48557894652): workflow SUCCESS. The exact-tree reuse detector confirmed successful exact-head CI/Verify and reused Main checks; the required aggregate build gate passed. API Studio validation was not required for this Main-only change.

### Active P2 execution — PR #504

- [PR #504](https://github.com/yqh-core/dev-tools/pull/504) is based on the current Main above and groups three existing routes: Text Replacer, MIME Types and Phone Parser.
- Source-backed corrections: Text Replacer behavior is covered without copy changes; MIME lookup/config examples are checked against the curated dataset (not claimed to be the full IANA registry); Phone Parser now labels the ISO country code and full country name separately.
- Exact-head CI [#48573239059](https://github.com/yqh-core/dev-tools/actions/runs/48573239059) and independent Verify [#48573239044](https://github.com/yqh-core/dev-tools/actions/runs/48573239044) were running at this checkpoint. Recheck those exact runs and responsive screenshot artifact before merge; do not reuse earlier superseded-head results.
- No new URL, Guide, title/H1/meta/body copy, keyword-map promotion, canonical, robots, Sitemap, tracking/consent or Production setting is included. No traffic, GSC, GA4, Bing, rankings, demand or analytics data was queried.

### Next selected P2 cohort — three existing routes

- `/text-replacer/`: add browser acceptance for escaped literal matching, regex mode, optional case-insensitive matching, literal replacement text, empty replacement (deletion), invalid-regex feedback/recovery and narrow-screen fit. Do not alter locked public copy.
- `/mime-types/`: extend the existing E2E for both lookup directions, curated-dataset search/no-results, accurate Nginx/Apache/static `_headers` snippets and responsive behavior. The data is curated, not a complete IANA registry.
- `/phone-parser-and-formatter/`: extend current single/batch/CSV and 200-line-limit coverage with detail assertions and 320px fit. Correct the duplicate `Country` row label/key so ISO country code and full country name are distinguishable, eliminating the duplicate Vue key.
- These are source-backed existing-route quality tasks, not traffic or demand claims. No new URL, Guide, keyword-map promotion or title/meta/body copy edit is part of this batch.

### Guardrails

S1′ editorial freeze, existing-route-only policy, English-first single canonical URL, no-cost implementation and one active shared-workflow cohort remain active. No traffic, GSC, GA4, Bing, rankings, search-performance or analytics data was queried. No manual Production deployment, DNS/Cloudflare/Pages/Worker setting, analytics/consent, AdSense or paid-spend action was performed.

---

## Previous checkpoint — 2026-12-10 (before PR #496 merge): OTP, Password Strength and IBAN

Current Main: `411aa720be786f3abc7250c31c969f2c3027a9d1`. PR #496 is being reconciled from the prior Main `60556407` with the subsequent docs-only PR #497 commit.

### Active — PR #496, three existing P1 routes
- [PR #496](https://github.com/yqh-core/dev-tools/pull/496), branch `test/seo-p1-otp-password-iban-acceptance-current-main-2026-12-10`. Existing-route browser regression only; no product capability or URL is added.
- **OTP Generator** `/otp-generator/`: existing Base32/hex and TOTP reference vectors, generated secret shape, six-digit current code, setup URI containing the selected secret, rendered QR data URL and 320px fit.
- **Password Strength Checker** `/password-strength-analyser/`: estimate updates, visible dictionary-attack limitation, no `/api/apiproxy` relay request during synthetic input, and 320px fit. The displayed estimate is neither a guarantee nor a dictionary-attack model.
- **IBAN Validator & Parser** `/iban-validator-and-parser/`: valid/invalid examples, lowercase/space/hyphen normalization, country/BBAN extraction, friendly format, empty-state cleanup and 320px fit. A valid checksum does not prove account ownership or payment availability.
- The three existing specs are wired into the existing Main Chromium Verify lane and workflow-ownership guard. One combined `otp-password-iban-responsive` artifact is uploaded. The audited `actions/upload-artifact@v7.0.0` count is 31 → 32.
- No new workflow, job, runner, Playwright project, URL, guide or keyword-map entry; no Vue/service source or protected public copy changes.
- Exact-head CI/Verify, responsive artifact validation and aggregate build remain pending on the reconciled head.

### Boundaries
S1′ editorial freeze, existing-route-only policy, English-first single-URL indexation and no-cost implementation remain active. No traffic, GSC, GA4, ranking, search-performance or analytics-landing data was accessed. No protected copy/title/H1/description, route, keyword map, canonical, robots, Sitemap, locale, consent/analytics, DNS/Cloudflare setting, AdSense action or paid spend changed. No Production release is included.

---

## Previous checkpoint — 2026-12-10 (P1 PDF tool family integrated; next existing-tool acceptance cohort)

Current Main: `60556407b23bf92cd81319fb3c81e4ab96f42221`.

### Integrated — PR #494 P1 PDF Merge / Split / Compress / Watermark acceptance

- PR [#494](https://github.com/yqh-core/dev-tools/pull/494) squash-merged as `6055640`. Final exact PR head: `821fee89df1be98ef89502bbbde0f00c2367179d`; the branch was reconciled to current Main before final validation (0 commits behind).
- Exact-head CI [#48497144038](https://github.com/yqh-core/dev-tools/actions/runs/48497144038): SUCCESS.
- Exact-head independent Verify [#48497143928](https://github.com/yqh-core/dev-tools/actions/runs/48497143928): SUCCESS; **368 Chromium tests passed / 0 failed**. The Main E2E step completed in 7.4 minutes; typecheck/build, all responsive screenshot uploads, artifact validation and the aggregate build gate passed.
- PDF screenshot artifact `pdf-tools-responsive` (artifact ID `16380430105`, 230,253 bytes) was downloaded and inspected: it contains exactly four real 320px browser screenshots for PDF Merge, Split, Compress and Watermark.
- The first candidate's helper filename `*.test.mjs` was correctly auto-collected by Vitest as a test file and failed because it contained no suite. The final helper uses `*.fixture.mjs` / `*.fixture.d.mts`; both exact paths are excluded by the shared production deployability classifier and covered by regression tests. No test was weakened.
- Post-merge Main CI [#48499132139](https://github.com/yqh-core/dev-tools/actions/runs/48499132139) and Verify [#48499132300](https://github.com/yqh-core/dev-tools/actions/runs/48499132300): workflows SUCCESS. The exact-path classifier skipped app validation for this test/docs/control-plane-only tree, and the required aggregate build gate succeeded.
- Post-merge Main post-deploy smoke [#48499202860](https://github.com/yqh-core/dev-tools/actions/runs/48499202860): SUCCESS. It ran the existing read-only Production smoke with `waitForDeploy=false`; no new site deployment was awaited. The SEO crawl workflow's deploy wait, crawl and quality gates were skipped for this non-deployable change; the API Studio production smoke was also skipped. The separate Cloudflare Pages `apistudio` check for Main SHA `6055640` was still IN PROGRESS at this checkpoint; do not treat it as a completed Production release.
- Detailed scope and proof: [PDF tool family acceptance](methodology/acceptance-2026-12-10-pdf-tool-family.md).

### Existing runtime PRs remain separate

- PR [#491](https://github.com/yqh-core/dev-tools/pull/491) (Image Resize / Crop / Color Picker) and PR [#492](https://github.com/yqh-core/dev-tools/pull/492) (IPv4 Address Converter / MAC Address Generator) retain green exact-head checks on their earlier base Main `41612f5`, but are now each **2 commits ahead / 2 commits behind** current Main and diverged. Their historical checks are not current-Main merge evidence. Both alter runtime UI and remain separate from Production publication; reconcile and revalidate only when their release decision is authorized.
- PR [#495](https://github.com/yqh-core/dev-tools/pull/495) was closed unmerged. The proposed Token Generator Web Crypto change conflicted with the protected existing English product description that explicitly promises non-cryptographic randomness and warns against security-token use. S1′ content remains frozen; the proposal was not shipped.

### Next P1 cohort — three existing routes

Prepare one cohesive, test-only browser acceptance batch for:
- `/otp-generator/`: existing TOTP reference-vector, secret refresh, QR/key-URI and 320px layout behaviour.
- `/password-strength-analyser/`: existing local estimate, stated dictionary-attack limitation, no remote relay, and narrow-screen usability using synthetic test input only.
- `/iban-validator-and-parser/`: valid/invalid IBAN result, whitespace/case normalization, country/BBAN extraction, QR-IBAN status and narrow-screen layout. A valid checksum must not be described as account ownership or payment availability.

Reuse the existing Main Chromium Verify lane, path-ownership guard and one grouped responsive artifact. No new workflow/job/runner/Playwright project; no new URL, guide, keyword-map promotion or public copy change.

### Boundaries

S1′ editorial freeze, existing-route-only policy, English-first single-URL indexation and no-cost implementation remain active. No traffic, GSC, GA4, ranking, search-performance or analytics-landing data was accessed. No page copy/title/H1/description, canonical, robots, Sitemap, locale, consent/analytics, DNS/Cloudflare setting, AdSense action or paid spend changed. CI/Preview and the read-only Production smoke are not claims of indexing, rankings, traffic or revenue.

---

## Previous checkpoint — 2026-12-10 (URL Parser integrated; image cohort verified; IPv4/MAC correction in revalidation)

Current Main: `41612f5b95a7bde797c317a689590aec9afc32d3`.

### Integrated — PR #489 URL Parser repeated-query preservation
- PR [#489](https://github.com/yqh-core/dev-tools/pull/489) squash-merged as `41612f5`; exact-head CI #48470744491 and Verify #48470744283 passed.
- Post-merge Main CI #48476307666 and Verify #48476307691 passed.
- Cloudflare Pages Git integration automatically deployed the Main commit. Post-deploy smoke #48476368770 and Main-only technical crawl/quality gate #48476368818 passed. This is deployment/crawler QA only; no traffic, Search Console, GA4, ranking or search-performance data was accessed.

### Verified — PR #491 Image Resize / Crop / Color Picker
- Branch `seo/image-tools-acceptance-main-2026-12-10c`, exact head `1d63aa3db70bb640aa3f83cb283db357dbf5ae66`, based on Main.
- Exact-head CI #48479490476 and independent Verify #48479490559: SUCCESS. Main Chromium validation, responsive screenshot uploads (including `image-tools-responsive`), artifact validation/upload and aggregate gate all completed successfully.
- Both Cloudflare Pages PR Preview checks (`coderkit`, `apistudio`) completed SUCCESS. These are Preview checks, not Production publication evidence.
- The prior 362/363 attempt failed only at a Color Picker touch-coordinate boundary. The corrected test taps pixel centre `(25.5, 5.5)` while preserving exact sampled-pixel and colour assertions; the corrected head passed.
- PR [#491](https://github.com/yqh-core/dev-tools/pull/491) is Ready for review and reports clean mergeability. It changes runtime UI/test files; keep Production publication as a separate release decision.

### Verified — PR #492 IPv4 Address Converter / MAC Address Generator
- Branch `seo/ipv4-mac-acceptance-current-main-2026-12-10`; final exact head `d64c91cfe8f531733e662fe489f762ebee2446fd`, based directly on Main `41612f5`.
- The first current-Main candidate `cd490611...` had CI SUCCESS and Verify 367/368. The sole failure exposed a real UI issue: invalid IPv4 output cleared, but the inline validation message was not rendered because the existing validation object was not passed to the input component.
- The final source passes the same validation object to `c-input-text`; validator and stale-output clearing are preserved. No test assertion or tolerance was weakened.
- Exact-head CI [#48481458574](https://github.com/yqh-core/dev-tools/actions/runs/48481458574): SUCCESS. Exact-head Verify [#48481458660](https://github.com/yqh-core/dev-tools/actions/runs/48481458660): SUCCESS; **368/368 Chromium tests passed**, 0 failed.
- All 38 Main-validation steps passed, including typecheck/build, responsive IPv4/MAC evidence, all selected screenshot uploads, artifact validation and aggregate gate. Both Cloudflare Pages PR Previews (`coderkit`, `apistudio`) passed.
- PR [#492](https://github.com/yqh-core/dev-tools/pull/492) is Ready for review and cleanly mergeable. It is not merged/published. The detailed acceptance record is [acceptance-2026-12-10-ipv4-mac-tools.md](methodology/acceptance-2026-12-10-ipv4-mac-tools.md).
- Earlier stacked PR #490 was closed as superseded; its historical checks are not reused.

### Release-gate engineering evidence — Issue #400
- Main SHA `41612f5` post-deploy smoke #48476368770 logged 36 unsuccessful exact-SHA Cloudflare check observations before the exact `Cloudflare Pages: coderkit` check (App ID 85455) completed successfully at 05:08:37Z; the live build marker and crawler-facing smoke passed shortly afterwards. One sample only; no polling-tuning claim.
- Direct GitHub Actions `check_run.completed` on an Actions-associated SHA remains NO-GO. Cloudflare's official docs confirm Pages Project updates notifications (project/environment filters; started/failed/success events) and a generic webhook destination using `cf-webhook-auth`. Pages deployment read APIs expose production/preview environment, branch, full commit hash and deployment stage for independent correlation.
- The generic webhook's documented `data` shape is alert-specific and does not provide a Pages example or guarantee a commit SHA. The older setup guide and newer 2026-10-02 changelog also differ on plan availability wording; confirm in the actual account dashboard. Do not infer identity from notification text or dispatch on receipt.
- Design and remaining prerequisites are documented in [the event-driven smoke gate note](methodology/cloudflare-pages-event-driven-smoke-gate-2026-12-10.md) and Issue #400. The current bounded fail-closed poller remains unchanged; account-side destination/policy creation, real success/failure payload capture, a shadow receiver, exact-SHA workflow input, duplicate-run control, and three comparable shadow correlations are still required before any cutover. No Cloudflare setting, secret, Worker, release workflow or DNS change was made.

### Sequence and boundaries
- Keep the existing Main Chromium Verify lane, path-ownership guard and grouped screenshot artifact approach; no new workflow/job/runner/Playwright project was added for the above cohorts.
- IPv4/MAC keyword-map records remain P2 sequencing metadata only (`landed: false`); no demand or ranking claim is made.
- Preserve current canonical routes, S1′ editorial freeze, no-new-URL policy, English-first single-URL indexation and no-cost implementation.
- No traffic, Search Console, GA4, ranking, search-performance or analytics-landing data was queried. No protected page copy/title/H1/meta, route/keyword map, canonical, robots, Sitemap, locale, consent/analytics, DNS/Cloudflare setting, AdSense action or paid spend changed.
- PR #491 and #492 contain runtime changes and remain distinct from Production publication. Do not describe Preview/CI as a Production release.

---

---

## Previous checkpoint — 2026-12-10 (PR #483 integrated; before current image acceptance follow-up)

Current Main: `6cb303fcfb94b446d03111fb94a075476a84c3f9`.

### Completed — PR #483 SEO execution checkpoint
PR [#483](https://github.com/yqh-core/dev-tools/pull/483) is integrated. Main now carries the Dec 10 execution checkpoint, PR #481 acceptance evidence, the Dec 8 GSC/source audit baseline, and the current protected-work boundaries. This is a repository documentation merge, not a Production deployment.

### Active — PR #484 Image Resize, Crop and Color Picker browser acceptance
PR [#484](https://github.com/yqh-core/dev-tools/pull/484) is open on branch `seo/image-tools-acceptance-current-main-2026-12-10`, based on Main `6cb303fcfb94b446d03111fb94a075476a84c3f9`.

Routes remain existing canonical URLs: `/image-resize/`, `/image-crop/` and `/image-color-picker/`. The PR uses the existing Main Chromium Verify lane, existing ownership guard and one combined responsive screenshot artifact; no workflow/job/runner/Playwright lane was added.

- The first exact-head run on `ee247fef243dc6bf6c0c3aae63aeb8ab79eeda15`: CI [#48347899794](https://github.com/yqh-core/dev-tools/actions/runs/48347899794) SUCCESS; Verify [#48347900065](https://github.com/yqh-core/dev-tools/actions/runs/48347900065) FAILURE, **361 passed / 2 failed** out of 363.
- The 1200×600 Image Crop case passed at 320px: the preview fit the card and the export retained 1200×600 source pixels. Its screenshot artifact was uploaded.
- The remaining failures were isolated: Color Picker produced no selected pixel after the mobile canvas interaction; Image Resize's dimension inputs were not visible/editable at 320px.
- Corrective changes on new head `c3c5fdccb534c0f5e2093f2aabd4826ca25fa530`: Color Picker now samples on `pointerdown`; Resize dimensions stack to one column at ≤420px, with full-width inputs; tests require visible input controls and use viewport-relative pointer coordinates.
- Fresh exact-head CI [#48352312280](https://github.com/yqh-core/dev-tools/actions/runs/48352312280) and Verify [#48352312128](https://github.com/yqh-core/dev-tools/actions/runs/48352312128) are running. **Do not merge** until the new head passes CI, all 363 Chromium tests, responsive artifact validation and the aggregate Verify gate, and GitHub reports clean mergeability.

The closed PR [#482](https://github.com/yqh-core/dev-tools/pull/482) remains an audit record of the superseded first attempt; do not merge or reuse its checks.

### GSC and index-coverage refresh — latest finalized data through 2026-12-06
Connected property: `sc-domain:digdevbox.com`. The finalized 90-day window `2026-09-06..2026-12-06` returned 74 page rows across the apex site and separate subdomains:
- Apex homepage: 4 clicks / 14 impressions / average position 18.3.
- PDF Signature Checker: 1 click / 2 impressions / position 5.
- Percentage Calculator slash/no-slash rows: 224 impressions / 0 clicks, average positions 8.3 and 9.2.
- Text Statistics apex URL: 4 impressions / position 5.
- ETA Calculator: 21 impressions / position 39.6; Regex Tester slash URL: 11 impressions / position 78.3.
- IP Locator subdomain: 1 click / 29 impressions. Do not attribute subdomain traffic to the main site.

These are small first-party samples, not a traffic-growth or revenue claim. Percentage Calculator's query/page rows are sparse and do not justify title/description changes under the active S1′ freeze.

### Google URL Inspection and live crawl reconciliation — 2026-12-10
- `https://www.digdevbox.com/`: Submitted and indexed; last crawl 2026-11-27; Google and declared canonical match www. Apex homepage: Page with redirect.
- `/percentage-calculator/` on www: Submitted and indexed; last crawl 2026-12-06; canonical match. Apex counterpart: Page with redirect.
- www `/tools/`, `/json-workspace/`, `/toml-to-yaml/` and `/yaml-to-toml/`: Discovered — currently not indexed. Apex equivalents: URL unknown to Google. Source inspection confirms the existing routes, generated-HTML/Sitemap registries and internal discovery paths; do not add duplicate URLs or arbitrary links.
- Text Statistics on both hosts still reflects 2026-09-28 Google crawl data: apex is indexed with an apex self-canonical; www is alternate to apex. The Dec 8 read-only crawl fetched the www page HTTP 200, indexable and Sitemap-listed, with 738 words and 13 internal links. Exact live canonical was not exposed by that crawl. This Inspection predates the November www source-origin change; wait for a post-migration Google crawl before changing canonical/redirect behavior. No indexing request was issued.

The Dec 8 general crawl fetched 50/50 sampled pages with HTTP 200, one H1 and indexable content, then stopped at the configured 50-page cap with 174 discovered URLs not crawled. Provider heuristics flagged 17 long titles, 16 long meta descriptions and 4 short descriptions; all were informational, not critical indexing/server defects. These are not automatic rewrite instructions.

Full URL-level evidence and decisions are recorded in [the Dec 10 index coverage follow-up](methodology/index-coverage-followup-2026-12-10.md), Issue [#59](https://github.com/yqh-core/dev-tools/issues/59) and OpenSEO's dated project research log.

### Product-accuracy checks — existing directional converters
The existing TOML→YAML and YAML→TOML tools already have input-specific validation feedback and browser acceptance for malformed input, TOML root-mapping/null limitations, nested conversion, bilingual guide content and 320/390/1440px overflow. The latest Chromium run's two failures were confined to image tools; the converter tests and localized screenshot upload passed. Preserve both directional URLs and current implementation. No new route, title change or copy expansion is justified by the current low-volume sample.

### Next execution order
1. Complete the fresh exact-head checks on PR #484; repair only demonstrated failures and hold merge until all gates are green.
2. Continue selective existing-route browser acceptance, with IPv4 Address Converter and MAC Address Generator recorded as the next candidate cohort after #484.
3. Recheck Text Statistics canonical/index state only after Google records a post-November crawl. Do not bulk-submit or alter canonical from the stale September inspection.
4. Keep S1′ editorial freeze active; do not batch-rewrite informational title/meta length warnings or add thin URLs.

### Protected boundaries
DigDevBox remains build-first. No invented metrics, thin/new URLs, paid SEO services/spend, bulk indexing requests, DNS/Cloudflare/Pages/Worker changes, analytics/consent changes, AdSense actions or Production deployment/publication are included. CI, Preview, source crawl and URL Inspection are distinct evidence types and must not be presented as one another.

---


## Historical checkpoint — 2026-12-09 (PR #474 integrated; PR #476 assertion correction underway)

Current Main: `713064c87a4f0958c7d9090754d74a3f132a1a96`.

### Completed — PR #474 Case Converter + User Agent Parser browser acceptance

PR [#474](https://github.com/yqh-core/dev-tools/pull/474) was squash-merged as `713064c87a4f0958c7d9090754d74a3f132a1a96`.
- Exact-head CI [#48314383046](https://github.com/yqh-core/dev-tools/actions/runs/48314383046): SUCCESS.
- Exact-head Verify [#48314383018](https://github.com/yqh-core/dev-tools/actions/runs/48314383018): SUCCESS, including SEO/example gates, Main build/typecheck, selected Chromium E2E, responsive artifact uploads, artifact checks and aggregate validation. API Studio validation was correctly skipped for Main-only scope.
- The initial Verify title mismatch was corrected to expect the parser's Mobile Safari label; no runtime change.
- Post-merge Main CI #48316638983 and Verify #48316639114: SUCCESS. Read-only crawl/smoke follow-ups #48316706300 / #48316706284 / #48316706237: SUCCESS. No production deployment was initiated.

### Active — PR #476 XML Formatter + YAML Prettify browser acceptance

PR [#476](https://github.com/yqh-core/dev-tools/pull/476), branch `test/seo-p1-yaml-xml-formatter-acceptance-2026-12-09-mainline`, is based on Main `713064c87a4f0958c7d9090754d74a3f132a1a96`.
- `/yaml-prettify/`: nested formatting, malformed-input feedback/recovery, key sorting, indentation, clipboard and 390px/320px responsive checks.
- `/xml-formatter/`: current rendered title including the shared ` - DigDevBox` suffix, formatted/repeated-child output, Minify behavior, malformed-input feedback/recovery and 320px responsive check.
- Initial exact-head CI #48317753678: SUCCESS. Initial Verify #48317753596: FAILURE, **330 passed / 2 failed**. Both failures were assertions only: the expected title omitted the global site suffix, and the test treated the shared `n-code` output wrapper as a literal empty node during invalid input.
- Corrective test-only changes now assert the full rendered title and verify invalid-input feedback followed by successful recovery, without changing product code, validator behavior or public copy. Fresh exact-head CI and Verify are required; the initial green CI and failed Verify do not validate the corrected head.
- One combined responsive screenshot artifact is used in the existing Main Chromium lane. The upload-artifact inventory moves 27 → 28; no new workflow/job/runner/lane. API Studio remains correctly skipped for Main-only scope.

### Protected boundaries

S1′ editorial freeze remains active. No new URL/guide, protected copy/title/H1/meta or keyword-map changes, canonical/robots/Sitemap/locale changes, analytics/consent changes, Production publish/deploy, DNS/Cloudflare/Pages/Worker setting changes, AdSense action, paid SEO tools or spend. Technical browser acceptance is not indexation, ranking, traffic or revenue evidence.

### Prior completed batch

PR #469 ULID acceptance merged at `4d3d34dadd6ab7482a1ce0a076765c80e39bfc98`. PR #470 SEO knowledge/backlog closeout merged at `2204d907b94e6216294b9ea072ebc26480f00c42`; their CI/Verify and post-merge checks succeeded.

### Protected boundaries

S1′ editorial freeze remains active. No new URL, guide expansion, production publishing/deployment, DNS/Cloudflare change, analytics/consent change, AdSense action, paid tools or spend. Technical checks are not indexing/ranking/traffic/revenue evidence.



### Current P1 batch — existing CSV-to-JSON and SQL Formatter

PR [#471](https://github.com/yqh-core/dev-tools/pull/471) adds six real-browser scenarios for each existing route, uses the current Main Chromium Verify lane, adds one combined screenshot artifact, and changes no product runtime or public content.

### Corrected-head validation notes

- The first corrected head passed the action-path ownership check, but CI Lint found four style errors in the SQL browser spec (sorted type import and three quote-style violations). No source/runtime issue was reported.
- Single-quote violations were corrected; the next Lint run narrowed the remaining issue to the `Page` type import position in both new specs. The final import fix places uppercase `Page` before lowercase `expect` and `test`, matching the repository's case-sensitive sort rule. Fresh exact-head CI/Verify remain required.

### First exact-head validation — workflow inventory correction

- Initial head `8291fa380bb5d67ced404e7494c8d166c2343736`: the path classifier reached the shared workflow ownership self-check, which failed one exact action-reference count.
- Root cause: `scripts/workflow-action-runtime.node-check.mjs` records approved GitHub Action references and exact counts. Adding one legitimate `actions/upload-artifact@v7.0.0` screenshot step changed the real count from 23 to 24; the inventory still expected 23.
- Corrective change: update only the approved reference count to 24, matching the actual workflow. No action version or CI lane is changed, and no validation is weakened.
- Fresh exact-head CI and Verify are required. Checks on the initial head do not validate the corrected commit.

### Protected boundaries

S1′ editorial content remains frozen. No new URL, runtime change, page copy/metadata, keyword map, canonical/robots/Sitemap, locale, analytics/consent, Production setting/deployment, DNS/Cloudflare, AdSense, paid service or spend is included. Technical validation is not evidence of indexing, rankings, traffic or revenue.



### Current batch — existing CSV-to-JSON and SQL Formatter routes

The active batch adds six browser scenarios per route without changing either application component or published page:
- CSV-to-JSON: header-to-object mapping with matching preview, headerless mode, duplicate-column and short/extra-row warnings, line-specific malformed-quote error, JSON download filename, and 320px layout.
- SQL Formatter: formatted/minified output, accessible keyword-case selection, dialect selection, preservation of whitespace/comment markers inside a string literal, line-comment conversion without losing the following SQL, and 320px layout.
- Both specs reuse the existing Main Chromium Verify lane; one combined responsive screenshot artifact step is added to the same lane.
- The E2E selections and screenshot artifact are also registered in the exact Main/API Studio validation ownership guard. API Studio remains independent and safely skipped for Main-only changes.
- No runtime, visible copy, title/H1/meta, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or production settings are changed.

The source/unit contracts were inspected before writing these tests. CSV tests assert the existing `__extra_N` preservation and `__2` duplicate-column naming. SQL tests avoid claiming syntax validation; they assert the actual formatter/minifier token-preservation behavior.

### Completed immediately before this batch

- PR #469 ULID browser acceptance merged as `4d3d34dadd6ab7482a1ce0a076765c80e39bfc98`; exact-head CI/Verify and post-merge Main CI/Verify passed.
- PR #470 documentation closeout merged as `2204d907b94e6216294b9ea072ebc26480f00c42`; docs-only CI/Verify and post-merge Main CI/Verify passed.

### Protected boundaries

S1′ editorial content remains frozen. No new URL, guide expansion, Production deployment/publication, DNS/Cloudflare setting, analytics/consent change, AdSense action, paid service or spend. Technical validation is not evidence of organic indexation, rankings, traffic or revenue.

Current Main: `4d3d34dadd6ab7482a1ce0a076765c80e39bfc98`.

### Completed — ULID Generator browser acceptance

PR [#469](https://github.com/yqh-core/dev-tools/pull/469) was squash-merged as `4d3d34dadd6ab7482a1ce0a076765c80e39bfc98`.
- Corrected-head CI [#48286801255](https://github.com/yqh-core/dev-tools/actions/runs/48286801255): SUCCESS on `c46ed5d034748273748513425c6574956bafb6c9`.
- Corrected-head Verify [#48286801253](https://github.com/yqh-core/dev-tools/actions/runs/48286801253): SUCCESS. Main build/typecheck, SEO self-checks, the full selected Chromium E2E suite, responsive screenshot uploads, build artifact validation/upload and aggregate gate all passed.
- Browser coverage now validates the current locked SEO title, single ID refresh, 26-character Crockford alphabet, Raw batch quantity, JSON array output, clipboard fidelity and 320px mobile overflow.
- The initial test head failed three cases only because of an obsolete expected title and a missing custom-selector test ID. Both assertions were corrected to match the real locked title and accessible JSON button; no tool runtime or production metadata changed.
- Post-merge Main CI [#48288383728](https://github.com/yqh-core/dev-tools/actions/runs/48288383728): workflow SUCCESS. The CI product job was safely skipped for the test/workflow/docs-only merge.
- Post-merge Main Verify [#48288383727](https://github.com/yqh-core/dev-tools/actions/runs/48288383727): workflow SUCCESS. Main and API Studio validation jobs were safely skipped under changed-path/tree-identical validation reuse; the required aggregate gate passed.
- No Production deployment/publication, page-copy change, metadata change or new URL was included.

### Next cohesive P1 batch — existing CSV-to-JSON and SQL Formatter routes

These are existing canonical pages with service/unit coverage but no dedicated browser E2E spec in the current inventory:
- `/csv-to-json/`: verify header and headerless modes, JSON object mapping, duplicate-column renaming, short/extra-row warnings, malformed CSV feedback, JSON download and 320px fit.
- `/sql-prettify/`: verify formatted and minified output, keyword-case and dialect selection, string/comment preservation, and 320px fit.

Implementation remains one test-only PR after PR #469. Reuse the existing Main Chromium Verify lane and Main/API Studio ownership guard, plus the same screenshot artifact mechanism. Add no new workflow lane. Do not alter app runtime, page copy, titles/H1/descriptions, keyword map, routes, canonical/robots/Sitemap or locale.

### Protected boundaries

S1′ editorial content remains frozen. No URL expansion, guide expansion, analytics/consent change, Production publishing/deployment, DNS/Cloudflare/production setting, AdSense action, paid SEO service or spend. Technical workflow checks do not establish Google indexation, ranking, traffic or revenue.



## Historical checkpoint — 2026-12-09 (PR #467 first validation; before corrected-head merge)

Current Main remains `bb2bed2d5fda2eee38bb67b6bb17d190d0a92c41`. PR [#467](https://github.com/yqh-core/dev-tools/pull/467) remains OPEN; production changes are not in scope.

- Exact-head CI [#48271802700](https://github.com/yqh-core/dev-tools/actions/runs/48271802700): SUCCESS.
- Exact-head Verify [#48271802649](https://github.com/yqh-core/dev-tools/actions/runs/48271802649): Main build/typecheck, SEO gates and setup passed; Chromium E2E completed with **271 passed / 2 failed**. The two failures are test assertions only: the E2E expected unquoted `image: nginx:alpine`, while the actual `composerize-ts@0.6.2` YAML correctly serializes the colon-containing tag as `image: 'nginx:alpine'`. No converter runtime defect was established.
- The browser spec now uses quote-tolerant assertions for the image value. This correction is isolated to E2E expectations; no application/runtime behavior is changed. Fresh exact-head CI and Verify are required before merge.
- Cloudflare Pages PR preview checks for `apistudio` and `coderkit` passed; these are preview checks, not Production deployment.
- The current Mainline verification state is still **NOT PASSED** until the corrected head's full Chromium suite and Verify aggregate gate succeed.

## Historical checkpoint — 2026-12-09 (PR #466 integrated; before initial PR #467 validation)

Current Main: `bb2bed2d5fda2eee38bb67b6bb17d190d0a92c41`.

[PR #465](https://github.com/yqh-core/dev-tools/pull/465) integrated HMAC Generator browser acceptance as `f9967a57ccd7183c012b0e030373c78d59f9c9f2`. Exact-head CI #48261079669 and Verify #48261079765 passed; post-merge Main CI #48268585776 and Verify #48268585911 also passed.

[PR #466](https://github.com/yqh-core/dev-tools/pull/466) integrated six Color Contrast Checker browser acceptance cases by squash at `bb2bed2d5fda2eee38bb67b6bb17d190d0a92c41`.
- Exact-head CI [#48269000828](https://github.com/yqh-core/dev-tools/actions/runs/48269000828): SUCCESS.
- Exact-head Verify [#48269000826](https://github.com/yqh-core/dev-tools/actions/runs/48269000826): SUCCESS; Main typecheck/build, SEO gates, full selected Chromium E2E, responsive screenshot captures and artifact validation/upload all completed. API Studio validation was correctly skipped by the Main-only ownership guard.
- Cloudflare Pages `apistudio` and `coderkit` PR preview checks passed; these were not Production deployments.
- Post-merge Main CI [#48271361996](https://github.com/yqh-core/dev-tools/actions/runs/48271361996) and Verify [#48271361844](https://github.com/yqh-core/dev-tools/actions/runs/48271361844): SUCCESS. The changed-path classifier correctly skipped app validation lanes for this test/documentation-only merge.

PR #466 changed one E2E spec, the existing Main Verify selection, the exact Main/API Studio ownership guard and SEO records only. It added no UI/runtime/page-copy/metadata/route changes.

### Next existing route — Docker Run to Compose

- Canonical route: `/docker-run-to-docker-compose-converter/`; `src/seo/keyword-map.ts` classifies it P1 / low competition / landed. This is a project sequencing label, not search-volume, ranking or traffic evidence.
- The application is pinned to `composerize-ts@0.6.2` in `pnpm-lock.yaml`. The converter exposes distinct messages for options that cannot be translated, options not yet implemented, and parse/conversion errors.
- Add test-only browser acceptance for the default Compose output, reactive command changes, `--rm` non-translatable notice, `--cidfile` not-yet-implemented notice, unknown-option error, clipboard/download behavior and 320px layout.
- Reuse the existing Main Chromium Verify lane and Main/API Studio ownership guard; do not add a workflow lane or alter the converter implementation without a separately verified defect.

### Protected work and boundaries

- PR #463 remains Draft / release-held for URL Parser runtime behavior changes.
- PR #451 remains held for private SEO build output changes; PR #452 remains held for rendered UI/localization changes.
- S1′ protected editorial content remains frozen. No new URL, page-copy rewrite, title/H1/description, canonical, robots, Sitemap, locale policy, analytics/consent, production setting, DNS/Cloudflare change, AdSense action or spend is included.
- No Production publication or deployment was performed by PR #465 or #466.

## Historical checkpoint — 2026-12-09 (PR #465 integrated; before PR #466)

Current Main: `f9967a57ccd7183c012b0e030373c78d59f9c9f2`.

[PR #465](https://github.com/yqh-core/dev-tools/pull/465) was squash-merged as `f9967a57ccd7183c012b0e030373c78d59f9c9f2`. Its exact-head CI [#48261079669](https://github.com/yqh-core/dev-tools/actions/runs/48261079669) and Verify [#48261079765](https://github.com/yqh-core/dev-tools/actions/runs/48261079765) completed SUCCESS on head `479d6dbff01ca3ed2b983d1edb98ed72c16f8289`. The Verify Main validation, full selected Chromium suite and aggregate gate passed; the Main-only ownership classifier correctly skipped API Studio validation. PR #465 added HMAC Generator browser acceptance, existing Verify/ownership registration and SEO documentation only; no HMAC runtime, page copy, metadata or route changed.

Post-merge Main CI [#48268585776](https://github.com/yqh-core/dev-tools/actions/runs/48268585776) and Verify [#48268585911](https://github.com/yqh-core/dev-tools/actions/runs/48268585911) were **IN_PROGRESS** at this documentation checkpoint. Do not treat them as passed until their exact results are checked.

### Next test-only batch — Color Contrast Checker

The existing `/color-contrast-checker/` route is marked P1 / high competition / landed in the source keyword map. This is qualitative sequencing metadata, not measured demand, ranking or traffic.

Source review confirms the component computes all four WCAG verdicts using the raw ratio while displaying a two-decimal rounded ratio. The existing service tests cover the `#777777` / white 4.48:1 and `#767676` / white 4.54:1 boundary. The prepared six-case browser spec checks default output, both boundary states, invalid-input recovery, swap symmetry, clipboard summary and 320px overflow.

The prepared follow-on is being carried onto a clean branch from this Main commit: `test/seo-color-contrast-checker-browser-acceptance-2026-12-09-mainline`. It changes only the Color Contrast E2E spec, existing Verify selection, exact Main/API Studio ownership guard and SEO documentation. The PR is not opened until the post-merge Main CI/Verify results are confirmed. No new workflow lane is added.

### Held work and unchanged boundaries

- PR #463 remains Draft / release-held for URL Parser runtime output changes; its green validation does not authorize publication.
- PR #451 and #452 remain separately release-held; do not merge stale/diverged heads or treat earlier checks as current evidence.
- S1′ protected editorial content remains frozen. No page-copy rewrite, title/H1/description, new URL, canonical, robots, Sitemap, locale, analytics/consent, production setting, DNS/Cloudflare, AdSense or spend change is part of this batch.
- No production deployment/publication has been performed or authorized by this test-only work.

## Historical checkpoint — 2026-12-09 (PR #464 integrated; before PR #465)

Current Main: `675450ca6d7d87ed9470cd180897c3e5052ed739`.

[PR #464](https://github.com/yqh-core/dev-tools/pull/464) merged by squash at `675450ca6d7d87ed9470cd180897c3e5052ed739` after exact-head CI #48253770263 and Verify #48253770356 SUCCESS. Post-merge Main CI #48255665213 and Verify #48255665309 also completed SUCCESS. Post-merge Post-deploy SEO smoke #48255723848, API Studio smoke #48255723829 and SEO production crawl audit #48255723885 completed SUCCESS. These are repository workflow checks, not search-indexation, ranking or traffic evidence.

PR #464 integrated test-only browser coverage for Nano ID Generator and Chmod Calculator, the existing Main Chromium Verify selection, ownership assertions and SEO documentation. It changed no product runtime components or protected editorial content.

### Current URL Query release hold

PR #463 is being reconciled and validated separately for the URL Parser repeated-query display correction and JSON ↔ GET Params browser acceptance. It remains Draft / release-held because the URL Parser change affects runtime output. The working branch has been reconciled with this Main; exact-head CI/Verify results for its current head are pending at this documentation checkpoint. This PR is not a production publication authorization.

### Next test-only batch — HMAC Generator

The existing `/hmac-generator/` route is already marked P1 / landed in `src/seo/keyword-map.ts`. That is a repository sequencing classification, not measured search demand, ranking or traffic.

Source inspection confirms eight HMAC algorithms (MD5, RIPEMD160, SHA1, SHA3, SHA224, SHA256, SHA384 and SHA512) and four output encodings (Binary, Hex, Base64 and Base64url). Add real-browser acceptance for:
- a standard SHA-256 HMAC vector;
- algorithm switching with a standard SHA-1 vector;
- URL-safe Base64 output;
- reactive recomputation after changing the secret and visible copy affordance;
- 320px viewport fit.

The test is added to the existing Main Chromium Verify lane and Main/API Studio ownership guard only. No component, guide, metadata, route, keyword map, copy, canonical, robots, Sitemap, locale, analytics/consent or production settings change. Do not add another CI/Verify lane.

## Previous Main checkpoint — 2026-12-09 (PR #462 integrated; before PR #464)

Current Main: `0c22afcbf91be3d37e2b482c88406010932b79cb`.

[PR #462](https://github.com/yqh-core/dev-tools/pull/462) merged at `0c22afcbf91be3d37e2b482c88406010932b79cb` after exact-head CI #48250084197 SUCCESS and Verify #48250084137 SUCCESS. Verify included the corrected Main/API Studio ownership guard, Main build/typecheck, SEO checks, the full selected Chromium suite, responsive screenshots and artifact uploads. Post-merge Main CI #48251428324 and Verify #48251428306 also completed SUCCESS.

PR #462 added only tests, existing Verify workflow selection, Main/API Studio ownership assertions and SEO documentation. Base64 String Converter coverage now includes Unicode round-trip, URL-safe Base64, invalid-input recovery and 320px fit. URL Encoder coverage includes reserved-character percent-encoding, malformed escape recovery and 320px fit. No Vue component, product behavior, protected copy, metadata, route, canonical, robots, Sitemap, locale, analytics/consent, Cloudflare production setting or Production deployment changed.

PR #458 is closed as superseded. PRs #448, #451 and #452 remain Draft and release-held: #448's visible Math input label is a rendered-markup change; #451 changes private SEO build output; #452 retains Numeronym Generator, ETA Calculator and Text Statistics UI/localization changes. The Percentage Calculator E2E-only test from #452 was extracted into #461.

### Next P1 existing-tool browser acceptance

Continue with the existing canonical routes `/nanoid-generator/` and `/chmod-calculator/`. Both are marked P1 / landed in the source keyword map; this is a project priority, not measured search volume, ranking, indexation or traffic.

- Nano ID Generator: validate default 21-character URL-safe IDs, requested length/quantity, custom-alphabet validation and duplicate-character normalization, and 320px fit.
- Chmod Calculator: validate the default no-permission state, owner/group/public permission mapping to octal and symbolic forms, generated command text, reversible checkbox interaction and 320px fit.
- Add both specs to the existing Main Chromium Verify job and its workflow-ownership test. Do not create a new workflow lane.

Only browser tests, the existing Verify selection, ownership checks and SEO documentation are in scope. If a real page markup defect is observed, document it separately and keep any rendered UI fix release-held until its own Production publication decision.


This directory is the version-controlled SEO knowledge base for the DigDevBox main-site repository. It combines the six-video research set, integrated methodology, DigDevBox-specific commercial SEO method, reusable SEO Growth Engineering Skill, project evidence and an evidence-led operating review.

### Next existing-tool browser acceptance — Color Contrast Checker

The next candidate after the HMAC Generator batch is the existing `/color-contrast-checker/` route, classified P1 / high competition / landed in the source keyword map. This is project priority metadata, not demand or ranking evidence.

Source review confirms input support for `#rgb`, `#rrggbb`, `rgb()` and `rgba()`; the existing UI computes four WCAG thresholds from the unrounded raw ratio and exposes invalid-pair handling, colour swapping, a summary-copy action and responsive layout. The service's unit tests already cover the 4.48 / 4.54 AA boundary.

Proposed test-only acceptance: default ratio and verdict matrix; `#777777` vs white (4.48:1) and `#767676` vs white (4.54:1) across normal/large AA/AAA rows; invalid-input recovery; swap symmetry; clipboard summary; 320px no-overflow. Keep the existing Main Chromium lane and Main/API Studio ownership guard. No page UI, copy, metadata, route, keyword-map or production setting change is proposed.

### Verify ownership guard

The Main Chromium E2E step retains its stable `E2E — JSON Workspace privacy` name prefix because `scripts/workflow-validation-ownership.check.mjs` asserts that ownership contract. The ownership test now explicitly includes the Math Evaluator, Base64 String Converter and URL Encoder specs, and verifies they run once in Main and never in the independent API Studio lane.

## Previous Main checkpoint — 2026-12-09 (after PR #460, before PR #461)

Main at that earlier checkpoint: `f65943cbb3a208af85556784ded53d6f9ad5242e`. PR #459 added the Math Evaluator post-freeze product/page brief; exact-head and post-merge CI/Verify workflows and aggregate build all passed, with application validation skipped by the documentation-only classifiers. No product, guide, keyword-map or cluster source changed.

The next existing-page quality work is prepared in three already-open PRs. Their recorded checks are successful on their respective exact historical heads, but none is currently mergeable against Main:

| PR | Scope | Exact PR head | CI | Verify | Branch relation to current Main | Release disposition |
|---|---|---|---|---|---|---|
| [#448](https://github.com/yqh-core/dev-tools/pull/448) | Math Evaluator accessible field label and real browser task acceptance | `c387eee2b7ce293052b0cbad8bda5a1900ccbc70` | #48229053598 SUCCESS | #48229053610 SUCCESS | 2 ahead / 9 behind; diverged | Draft; browser tests integrated in #461; native input label remains release-held |
| [#451](https://github.com/yqh-core/dev-tools/pull/451) | Explicit Sitemap-membership vs. search-engine-indexation state | `2551ebd7bec462c8124cbc0309096057c59d9468` | #48236475139 SUCCESS | #48236475099 SUCCESS | 2 ahead / 8 behind; diverged | Draft / release-held; changes the production SEO build input |
| [#452](https://github.com/yqh-core/dev-tools/pull/452) | 320px/390px, keyboard, input labels and table-overflow acceptance for existing tools | `232c76bb6a629384de230cf6aa9299c0b8dd1fbe` | #48240347329 SUCCESS | #48240347380 SUCCESS | 12 ahead / 8 behind; diverged | Draft / release-held; remaining rendered UI changes stay release-held; Percentage E2E is extracted |

The run results above prove only the exact PR heads named in the table. Rebase or any code update invalidates that exact-head evidence and requires a fresh CI + Verify cycle. Do not merge a stale/diverged branch, treat an old green run as current validation, or infer production publication from a passing preview/build.

The existing content freeze is unchanged: S1′ protected titles, H1s, descriptions, body copy, FAQs, examples and links remain locked absent an authoritative clearance record. No new URLs, paid tools, analytics/consent changes, AdSense action, DNS/Cloudflare change or Production publication is included in this checkpoint.

## Integrated browser acceptance — Math Evaluator and Percentage Calculator (PR #461)

Integrated to Main at `2f379118d3a89b615c1fbb44a6cd0309079d4870` after the Math Evaluator post-freeze brief and Main/release-hold documentation checkpoint.

This batch separates safe browser regression work from stale PR branches without importing rendered UI changes:

- **Math Evaluator:** use the existing input placeholder; test `sqrt` / `abs`, `sin` / `pi`, invalid-expression feedback and recovery, fractional output, empty reset, and 320px horizontal overflow.
- **Percentage Calculator:** test keyboard-only navigation across all seven calculation modes, 320px no-overflow behavior, and expanded batch/sequential workflow panels. The page component and selectors already exist in Main; only the E2E spec changes.
- **Verify:** add the Math Evaluator test to the existing Main Chromium selection. Percentage Calculator is already selected; no new workflow lane is added.

The old #458 head's CI #48246448560 and Verify #48246448553 also succeeded, but its base was superseded by #459/#460. PR #461 replayed the test coverage on current Main and added Percentage Calculator keyboard/mobile coverage before its own exact-head checks.

No Vue component, app behavior, visible copy, guide text, title/H1/meta description, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent, Cloudflare production setting, DNS, AdSense, paid service or Production deployment is changed. The visible Math Evaluator input label and other UI/accessibility changes from PRs #448/#452 remain release-held.

## Latest integrated technical SEO controls — 2026-12-09

Integrated source/test base: `a9e82580194b0aefcaddf3b68b1849a4940dec0c`; docs sync merge: `4a0477f0fefd6c9892b94950881c5fd1f3ce2be6`; follow-on docs baseline: `45cb8a71c3fe82e5eb227da2599c8d29441efcec`; current Main at this review: `2f379118d3a89b615c1fbb44a6cd0309079d4870`.

Two source-integrity batches have been integrated after exact-head validation:

- [PR #453](https://github.com/yqh-core/dev-tools/pull/453), merge commit `bbfc01a6da0ed262b7b7e9888f765fbb43ab9b0f`: adds no-script static-HTML reciprocal tool↔guide discovery checks for Numeronym Generator, Percentage Calculator, ETA Calculator and Text Statistics; the exact Main-only E2E path is exempted from the independent API Studio validation lane while unknown `src/pages/**` files remain fail-closed.
- [PR #454](https://github.com/yqh-core/dev-tools/pull/454), merge commit `a9e82580194b0aefcaddf3b68b1849a4940dec0c`: treats `noscript` content as raw text for the scripting-enabled `text/html` parser used by generated-HTML validators; adds regression tests for scripts, links, robots metadata and JSON-LD, and records the exact validation-only helper as non-deployable.
- [PR #459](https://github.com/yqh-core/dev-tools/pull/459), merge commit `93392f325ab0e3b293a6a61a193f88e3b111e50e`: adds a source-backed Math Evaluator post-freeze brief documenting P2/high-competition candidate-only mapping, live-expression behavior, a confirmed guide/UI wording mismatch and the release-held status of PR #448.
- [PR #455](https://github.com/yqh-core/dev-tools/pull/455), merge commit `4a0477f0fefd6c9892b94950881c5fd1f3ce2be6`: syncs #453/#454 Mainline evidence and closes B3 as a source-count audit with no production route-count constants to remove.
- [PR #456](https://github.com/yqh-core/dev-tools/pull/456), merge commit `778fc722db4968611a3d565f4d9b4cc14c65ce94`: prepares source-backed post-freeze briefs for Percentage Calculator, ETA Calculator and Text Statistics; no protected page copy or runtime source was changed.

Exact-head checks:
- PR #453: CI #48240849962 SUCCESS; Verify #48240850014 SUCCESS.
- PR #454: CI #48243246628 SUCCESS; Verify #48243246459 SUCCESS, including Main build, targeted Chromium E2E and responsive/diagnostic artifact checks.
- PR #459: CI #48247037307 workflow SUCCESS; Verify #48247037277 workflow SUCCESS with aggregate build SUCCESS.
- PR #455: CI #48244989027 workflow SUCCESS (CI lane skipped); Verify #48244988845 workflow SUCCESS with aggregate build SUCCESS.
- PR #456: CI #48245993657 workflow SUCCESS (CI lane skipped); Verify #48245993633 workflow SUCCESS with aggregate build SUCCESS.
- PR #461: exact-head CI #48247744288 SUCCESS; Verify #48247744295 SUCCESS including full selected Chromium E2E and artifact checks; post-merge Main CI #48249332227 and Verify #48249332157 SUCCESS.

Post-merge Main validation:
- PR #453: CI #48242874486 workflow SUCCESS; Verify #48242874339 workflow SUCCESS with aggregate build SUCCESS.
- PR #454: CI #48244688862 workflow SUCCESS; Verify #48244689400 workflow SUCCESS with aggregate build SUCCESS.
- PR #459: CI #48247123758 workflow SUCCESS; Verify #48247123695 workflow SUCCESS with aggregate build SUCCESS.
- PR #455: CI #48245061729 workflow SUCCESS; Verify #48245061406 workflow SUCCESS with aggregate build SUCCESS.
- PR #456: CI #48246093369 workflow SUCCESS; Verify #48246093693 workflow SUCCESS with aggregate build SUCCESS.
- The post-merge CI / Verify path classifiers correctly skipped application validation lanes for these documentation, tests and validation-helper-only commits. This is repository integration evidence, not a production deployment or live crawl.

B3 source-count hygiene audit is complete: route totals are derived from the route registries and generated Sitemap inventory, not fixed production constants. Small integer counts in unit tests are synthetic fixture expectations; the 116-guide novelty sample and comment-count measurements are historical evidence, not current page counts. See Issue #64 for the source-by-source audit.

PR #452 remains open and release-held because it changes rendered page markup and its branch is based on superseded Main. Do not merge it without its separate release decision and a fresh exact-head cycle.

No Production deployment/publication, DNS/Cloudflare environment change, analytics/consent change, AdSense action, paid service or spend occurred. S1′ editorial copy remains frozen.

## Build-first route/Sitemap inventory baseline — 2026-12-09

PR [#434](https://github.com/yqh-core/dev-tools/pull/434) merged to `main` at `a9d062b92bf265cbb23c1991585c8e089bd15b15`. The source-derived private route/Sitemap inventory guard is now part of the production build. Verified output: 249 prerendered pages (7 static + 121 tools + 121 guides), 1 separately generated `noindex,follow` app shell, and 206 Sitemap URLs (7 static + 121 tools + 78 qualifying guides; 43 generated guides remain outside the Sitemap). All 206 Sitemap URLs mapped to generated, self-canonical, indexable HTML; the internal-link graph reported zero orphaned Sitemap routes. These are generated-output and discovery checks, not Google indexation counts. Exact-head CI and Verify passed; Verify's targeted browser suite passed 216 tests. Post-merge Main CI and Verify both completed successfully using the repository's tree-identical validation reuse. No deployment, editorial freeze change, analytics/consent change, AdSense review or paid service was performed. Full evidence and limitations are recorded in [the 2026-12-09 acceptance record](methodology/acceptance-2026-12-09-route-inventory.md) and Issue #64.


## Representative tool↔guide discovery coverage — integrated 2026-12-09

The Main static-HTML browser regression now covers homepage discovery, the JSON Workspace tool/workflow/guide path, and reciprocal tool↔guide anchors for four existing canonical pages: Numeronym Generator, Percentage Calculator, ETA Calculator and Text Statistics. PR #453 integrated the cases into the existing Verify Chromium lane. Assertions inspect actual anchors in the server-returned initial HTML, not links added after hydration. The workflow classifier treats only the exact `src/pages/static-html-discovery.e2e.spec.ts` path as Main-only for the independent API Studio lane; unknown `src/pages/**` paths remain fail-closed. No page output, copy, route, metadata or production setting changed.

## Generated HTML parser edge-case hardening — integrated 2026-12-09

PR #454 integrated the `noscript` raw-text correction into the shared HTML start-tag scanner used by generated-HTML validation. Under the documented scripting-enabled `text/html` parsing mode, markup-looking content inside `noscript` is not treated as active metadata, links or JSON-LD. Regression coverage spans script extraction, href extraction, noindex detection and the structured-data output gate. The parser links to the HTML Standard and explicitly documents that it does not emulate the disabled-scripting parse mode.

The parser is a validation-only helper, not a site asset or page generator; the production deployability classifier records that exact helper path as non-deployable. Unknown script/build paths remain deployable by default. PR #454 exact-head CI/Verify and post-merge Main aggregate build all passed. No generated HTML, routes, page copy, canonical, robots, Sitemap, locale, analytics/consent or production environment was changed.

## Post-freeze page-quality preparation — 2026-12-09

Prepared source-backed briefs for the existing Percentage Calculator, ETA Calculator and Text Statistics routes:
- [Three-page post-freeze review](briefs/2026-12-09-percentage-eta-text-statistics-post-freeze-review.md).

The document records the verified calculation/analysis features, current keyword-map primary and candidate terms, locked titles, existing guide/task-cluster relationships, product limitations and post-clearance QA questions. It is explicitly PREPARED / NOT AUTHORIZED FOR PAGE-COPY EXECUTION. Candidate phrases are mapped terms, not measured demand. No new URL, keyword-map entry, task cluster, page-copy edit, title/metadata change, application code, Sitemap, canonical, robots, analytics/consent, production change or spend is included.

The current Main distinctions are preserved: PR #452's proposed Text Statistics native input label and ETA 320px pause-input layout correction are still unmerged/release-held and are not described as shipped.

## Math Evaluator post-freeze product/page review — 2026-12-09

Prepared [a source-backed Math Evaluator brief](briefs/2026-12-09-math-evaluator-post-freeze-review.md). Current keyword-map state is compute / P2 / high competition / candidate mapping only; do not treat `landed: false` as Google indexation status. The current product is a MathJS expression evaluator with live result/error/empty states, not symbolic algebra or graphing. The EN guide says “or after you click evaluate”, but the component has no Evaluate button and recalculates automatically; this is a confirmed guide/UI mismatch for a later, separately cleared content review.

PR #448 proposes a native “Math expression” label and browser acceptance, but its branch is stale/diverged and the markup change is release-held. It is not Mainline. This brief recommends product/intent validation first; no copy rewrite, new route, title, keyword map or app change is authorized.

## Start here
1. Site profile and source-of-truth map: PROFILE.md
2. Content, cost, privacy, release and merge boundaries: CONSTRAINTS.md
3. Global DigDevBox SEO review — 2026-12-08: methodology/digdevbox-global-review-2026-12-08.md
4. DigDevBox SEO operating model v1.1: methodology/digdevbox-seo-operating-model-v1.1.md
5. Six-video integrated methodology v1.0: methodology/six-video-integrated-methodology-v1.0.md
6. DigDevBox SEO methodology and commercialization v1.0: methodology/digdevbox-seo-methodology-commercialization-v1.0.md
7. SEO Growth Engineering Skill: skill/SKILL.md
8. Official Google Search updates checked 2026-12-08: references/google-search-updates-2026-12-08.md

## Archived research
- Video 01 — SERP and SEO foundations: source-research/video-01-serp-foundations.md
- Video 02 — Keyword research and search intent: source-research/video-02-keyword-research.md
- Video 03 — SEO foundations and Google Search: source-research/video-03-seo-basics-and-google-search.md
- Video 04 — On-Page and structured data: source-research/video-04-on-page-and-structured-data.md
- Video 05 — Technical SEO: source-research/video-05-technical-seo.md
- Video 06 — Content and AI-assisted production: source-research/video-06-content-and-ai-production.md

The six source files are full-text archival transcriptions of the original DOCX reports. Page boundaries are preserved. Tables and figures are searchable extracted text where available; consult the original DOCX for visual layout. Original video/media files are intentionally not copied into this public repository.

## Existing project evidence already maintained here
- Product-site SERP research: product-site-serp-research-2026-11-20.md
- Bing SERP and query research: bing-serp-research-2026-11-20.md
- GSC live snapshot: gsc-live-snapshot-2026-11-20.md
- US/EU keyword clusters: us-keyword-clusters-2026-11.md
- Percentage Calculator seven-mode release evidence: percentage-calculator-seven-modes-release-2026-11-24.md
- Numeronym Generator post-freeze page-quality brief: briefs/2026-12-09-numeronym-generator-post-freeze-review.md (preparation only; not S1′ clearance).
- Current GSC / GA4 / SERP baseline and measurement findings (2026-12-08): live-evidence/2026-12-08-gsc-ga4-serp-baseline.md

Related GitHub tracking:
- Issue #57 — recover/reconcile old commercial-overhaul work without overwriting newer mainline SEO architecture.
- Issue #58 — historical GSC exclusion reason summary and remaining URL-level evidence.
- Issue #59 — URL-level coverage triage and live redirect/sitemap reconciliation.
- Issue #64 — keyword coverage, high-exposure page priorities, measurement limitations and organic acquisition backlog.

## Evidence policy
- VERIFIED — current source/test/live observation with date and scope.
- BASELINE — historical measurement with its exact window.
- TO_VERIFY — not checked against current source or production.
- RECOMMENDATION — inference or proposed action.
- BLOCKED — missing evidence, access or authorization.

Never convert keyword-map priority, third-party volume/KD, average position, a successful CI build, a production HTTP response, or a GSC indexing category into a stronger claim than the evidence supports.

## Change control
- Keep site/runtime code and SEO knowledge documents separate.
- The six-video reports are source material; the operating model is the current synthesis.
- Update date-sensitive Google guidance only after checking current Google Search Central/Search Console documentation.
- Record evidence window, source URL, affected routes, decisions and reviewer.
- Do not create a competing backlog; update/reconcile existing Issues #57/#58/#59/#64 where appropriate.
- No production deployment, DNS, analytics-consent change, AdSense review or sitewide page expansion is authorized by this archive.

## Main-site commercialization decision — 2026-12-12

- Added [main-site commercialization execution and revenue gates](commercialization/main-site-commercialization-execution-2026-12-12.md).
- The current free/local-first JSON Workspace remains the product core. Optional workflow continuity (named saved pipelines, sync, version history and access-controlled sharing) is only a future candidate; no demand, price or willingness-to-pay is established.
- AdSense remains blocked on current owner-side Sites and Policy Center evidence in [Issue #196](https://github.com/yqh-core/dev-tools/issues/196). ads.txt presence and empty reporting rows do not establish approval or revenue.
- No checkout, payment provider, account system, remote storage, price, paid entitlement, extra ad placement, outreach campaign or Production change is authorized by this decision record.


## Execution checkpoint — 2026-12-12

See [the December 12 execution checkpoint](methodology/execution-checkpoint-2026-12-12.md) for the current exact PR heads, post-lint-fix validation state, open runtime release gates and commercialization decisions. This checkpoint records no traffic, Search Console, Analytics, ranking or search-performance data. It does not authorize Production deployment, payment setup, AdSense review or protected S1′ copy changes.


## Current Main-based execution and commercialization records — 2026-12-12

- [Execution checkpoint](methodology/execution-checkpoint-2026-12-12.md): exact GitHub revisions, release verification, open PR gates and next execution order.
- [Main-site commercialization decision](commercialization/main-site-commercialization-execution-2026-12-12.md): preserve the free local-first core; defer subscriptions, accounts and cloud persistence until recurring value is evidenced.
- [JSON Workspace competitor and product-position research](market-research/json-workspace-commercial-position-2026-12-12.md): official competitor capability and pricing statements, including conflicts/availability caveats.

These are source/evidence records, not claims of rankings, traffic, sales, revenue or paid demand. No traffic, Search Console, GA4, Bing performance, ranking or analytics data is included.
