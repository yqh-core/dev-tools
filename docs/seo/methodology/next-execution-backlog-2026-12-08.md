## Current execution overlay — 2026-12-18 (PR #623 merged)

**Current Main:** `8dc48a414775af9d033cbe4f6205743c05ba465`. Keep this as the single DigDevBox Main-site execution path.

### P0 — close route-level Production release acceptance
- PR #623 merged after exact-head CI and independent Verify both reached SUCCESS.
- The new Main workflow captures status, final URL, body bytes, build marker and response/cache headers; on mismatch it performs four sequential 10-second-bounded probes. The marker check remains fail-closed.
- **Do not mark the issue fixed from the merge alone.** The previous `/json-diff/` normal-browser / Googlebot marker mismatch has not yet been attributed. Keep Issue #622 open until post-merge Production evidence exists.
- Once the new Production Smoke passes: confirm its Production browser lane runs, including Phone Parser spreadsheet-safe/raw CSV; then require a fresh Main-only crawl and downstream quality gate before closing the release-acceptance gate.
- Do not trigger another run merely to poll or repeat old evidence. Do not purge cache or change Cloudflare/Pages settings without evidence identifying the serving layer.

### P1 — preserve Google-aligned indexability and canonical integrity
- December 15, 2026 Google guidance clarifies that source-level `noindex` can cause rendering to be skipped; intended indexable pages must be indexable in original HTML.
- December 17, 2026 guidance clarifies that original and rendered canonical URLs should match.
- Existing route/canonical registries, pre-render and hydration parity checks remain authoritative. See [Google Search guidance check](google-search-guidance-check-2026-12-18.md). No new locale family, directory, thin pages or protected-copy changes.

### P1 — improve existing product utility, not page count
Continue evidence-based improvements to correctness, reliability, keyboard/mobile accessibility, error recovery and privacy/data-flow clarity on existing routes. Use user-task regression coverage. No parallel SEO architecture or unsupported performance/ranking claims.

### P2 — commercialization readiness
- Keep the free/local-first product model. Do not introduce subscriptions, paywalls, paid API quotas, checkout, cloud storage upsell or affiliate fallback.
- AdSense Issue #196 remains **BLOCKED / UNKNOWN** until the publisher owner supplies the site approval + ads.txt crawler state, Policy Center (including Regulatory/TCF) and Privacy & Messaging / certified CMP evidence.
- Public About/FAQ/Privacy copy remains under S1′ freeze until the data-flow inventory and formal clearance are complete. Do not conflate GA4 analytics consent with advertising consent.

### Explicit exclusions
No GSC/GA4/Bing traffic or ranking checks, no ad impressions/earnings/revenue checks, no AdSense review request, no CMP/consent/ad placement, no DNS/Cloudflare/Pages/Worker/billing mutation, no repeat crawl of the previous accepted artifact.

---

# DigDevBox SEO execution backlog — current Main overlay (2026-12-17)

## Current execution overlay — PR #620 merged; Production acceptance blocked on route HTML identity

**Current Main:** `f90d9182ceab103b1d87ef25d4678f3400219694` (PR #620 merged).  
**Latest observed Pages deployment:** exact `f90d9182ceab103b1d87ef25d4678f3400219694` accepted by the deployment check; the Production homepage served its exact marker. This does not yet establish whole-site Production acceptance.  
**Last fully accepted Production application:** `9afef01cb8bcc0803a428f81919ef2ff628c07ed`; post-deploy Smoke #50085908665 and Main-only crawl #50085909772 + quality gate completed **SUCCESS** under PR #619.  
**New Smoke:** [#50092137772](https://github.com/yqh-core/dev-tools/actions/runs/50092137772) **FAILURE** on `/json-diff/` Googlebot/browser marker divergence.  
**New crawl:** [#50092136955](https://github.com/yqh-core/dev-tools/actions/runs/50092136955) SiteOne crawl and downstream quality gate **SUCCESS**; inspected artifact #17132764980: 260 HTTP 200, 0 404, 0 redirects, 0 crawler transport errors, 0 accepted false positives, 29 out-of-scope hosts skipped. The five previously observed guide timeouts did not recur. Nonblocking SiteOne warnings remain documented in [the Main Production crawl closeout](acceptance-2026-12-17-main-production-crawl.md).

### Production HTML user-agent mismatch — Issue #622 / PR #623

- Exact deployed target: `f90d9182ceab103b1d87ef25d4678f3400219694`; homepage marker: `f90d9182ceab103b1d87ef25d4678f3400219694`.
- `/json-diff/` smoke observation: Googlebot marker `f90d9182ceab103b1d87ef25d4678f3400219694`; normal browser marker `7c1a3a69b5b1d745d2f22cff33f371d7d4d12d94`.
- The smoke sends both variants with `Cache-Control: no-cache`; no response headers or raw body hashes were saved, so the serving-layer cause is **UNKNOWN**.
- Keep the fail-closed marker comparison. Next diagnostic acceptance must capture status, final URL, body SHA-256, marker and safe response headers for each UA, then repeat to establish reproducibility.
- Do not purge cache, change Cloudflare / Pages configuration, whitelist assets, redirect, alter robots, change canonical metadata or manually dispatch duplicate Actions as a workaround.
- Detailed evidence and acceptance criteria: [Issue #622](https://github.com/yqh-core/dev-tools/issues/622), [diagnostic PR #623](https://github.com/yqh-core/dev-tools/pull/623), and [the route-marker diagnostic record](acceptance-2026-12-17-production-route-build-marker-mismatch.md).

### PR #620 — Phone Parser CSV export merged; release not yet accepted

- Existing route `/phone-parser-and-formatter/` now offers separate spreadsheet-safe and raw CSV downloads; safe mode documents its leading-tab value change and raw mode preserves original cells.
- Exact PR-head CI #50088266194 / Verify #50088266115 and post-merge Main CI #50092054087 / Verify #50092054282: **SUCCESS**. This does not clear the Production Smoke failure.
- Pages deployment exact SHA `f90d9182ceab103b1d87ef25d4678f3400219694` and homepage marker are verified, but the route identity smoke failed and follow-on browser/visual jobs were skipped. Do not describe the new CSV UI as fully Production-accepted until the whole release gate succeeds.

### Next execution order

1. Resolve the `/json-diff/` user-agent build-marker divergence with response headers and saved body evidence; keep the guard strict and do not speculate about root cause.
2. Crawl #50092136955 and its downstream quality gate are now terminal **SUCCESS**. Artifact #17132764980 was inspected: all 260 requests returned HTTP 200, with zero 404 / redirects / crawler transport errors / accepted false positives; 29 links to out-of-scope hosts were skipped; the five prior guide timeouts did not recur. Retain the separate SiteOne warning list (notably generic Brotli/security/accessibility checks) as TO_VERIFY / nonblocking rather than changing global settings from this scan.
3. Only after production smoke + browser + crawl + quality gate pass, select the next bounded existing-route product-quality task from current source, not a stale backlog candidate.
4. Continue the no-copy-change technical/product construction path: route/rendering consistency, internal discovery, keyboard/mobile/accessibility, input/output integrity, privacy/data flow, first-party asset reliability and real user task completion.
5. Reconcile the existing Issue #64 and the mainline checkpoint after each cohesive batch. Keep one authoritative backlog and avoid repeated full-site audits or unnecessary Actions runs.

### Commercialization

- **Product model:** all features stay free and local-first where verified. No paywall, subscription, account tier, paid API quota, paid download, checkout, cloud-storage upsell or affiliate fallback.
- **Primary model:** Google organic Search is the acquisition/discovery path; AdSense is the intended publisher-revenue mechanism only after the property independently satisfies approval, policy and consent requirements. SEO/technical checks do not imply earnings or approval.
- **AdSense:** Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) remains **BLOCKED / UNKNOWN** pending owner-side Sites approval and ads.txt status, Site Details, Policy Center including Regulatory/TCF, and Privacy & Messaging / Google-certified CMP evidence. Repository ads.txt, loader presence and analytics consent do not prove approval or advertising consent. No review request, Auto ads, ad placement, account, CMP or consent change.
- **Data disclosure:** the source-level About/FAQ/Privacy audits are prepared, but public copy remains frozen under S1′ pending formal clearance and a complete active data-flow inventory. Do not edit those pages in this batch.
- No traffic, Search Console, GA4, Bing performance, rankings, ad-performance, earnings or revenue data accessed.

No DNS, Cloudflare, Pages, Worker, Production, billing, publisher-account, analytics or consent configuration changed.

------

## Historical candidate overlay — 2026-12-17 (List Converter trim normalization; superseded by merged closeout above)

**Main at PR start:** `87902724106123683d8b50464bf70ebf59e9a4b0`. **Current app / Production baseline:** `091167d688352aea7a1b7d8b5af9dcee62ab8708`.

- Existing-route source review found that `src/tools/list-converter/list-converter.models.ts` trimmed list items only after optional duplicate removal and sorting. When Trim was on, whitespace-only variants could remain duplicated and invisible leading spaces could change alphabetical order.
- Selected one bounded P1 correctness fix for `/list-converter/`; no new page, guide, keyword mapping, title, H1, metadata or URL is required.
- Implementation moves trim before empty-line removal, duplicate removal, reverse and sort. With Trim off, values remain byte-for-byte whitespace-distinct as before.
- Unit cases cover normalized duplicate handling, trim-aware sorting and trim-disabled compatibility. Existing Main Chromium E2E is already wired for List Converter; strengthen its mixed-whitespace duplicate case and add one browser sort regression. Reuse the same Verify lane and 320px artifact; no CI workflow ownership changes.
- Preserve S1–S12 / S1′, 121 tool routes, 30% guide novelty floor and the 206-URL last-verified Sitemap baseline. All products remain free/local-first; AdSense stays BLOCKED / UNKNOWN under Issue #196 pending current owner-side account/CMP evidence.
- No traffic/GSC/GA4/Bing performance, rankings, ad-performance or revenue data accessed. No production, DNS, Cloudflare, Pages, Worker, consent or publisher-account changes.

## Current execution overlay — 2026-12-14 (API relay abuse-control metadata)

**Main baseline:** 47fe4e30d74305b4270c109f0ff1ecf204ecf55f.

- Source review confirms the API Debugger relay consumes cf-connecting-ip for abuse control. Default mode uses raw IP as an in-memory isolate Map key and timestamp buckets; optional shared mode uses HMAC-derived Durable Object identity and timestamp/lease state. Production mode and Cloudflare Pages binding/secret are UNKNOWN.
- Update the production evidence checklist to include API_RELAY_RATE_LIMIT_MODE, shared limiter binding/secret (if applicable), and Pages/Worker edge logging-retention settings, in addition to VITE_TRACKER_ENABLED and platform/provider retention.
- The 134 Vue component pass + 105 selected runtime TypeScript helper pass found no additional browser-route request family. The API Studio CLI remains a separate local/direct-network product boundary, outside the 121 browser routes.
- See [tool data-flow inventory](../commercialization/tool-data-flow-inventory-2026-12-14.md), sections 5.4, 7A and 8. Keep S1′ copy held and AdSense blocked under #196 until all release/evidence gates are satisfied.
- No traffic, GSC, GA4 event data, Bing performance, ranking, ad metrics or earnings data accessed.

---

## Current execution overlay — 2026-12-14 (API Studio CLI boundary)

**Main baseline:** 3afdb769999a885c57a05f36ff7cc4f8cee2fb9e.

- Targeted review of 105 likely data-boundary runtime TypeScript helper files found no additional browser-route network sink beyond the four mapped request families.
- Separately documented the API Studio CLI: local collection/env/data-file input and local reports; direct Node fetch to user-selected targets (not the browser's DigDevBox relay); same-account filesystem/direct-network sandbox residual. It is not one of the 121 browser routes and must not be conflated with browser-local processing or relay behavior.
- See the [tool data-flow inventory](../commercialization/tool-data-flow-inventory-2026-12-14.md), section 7A. Npm publication status is UNKNOWN; repository bin/build declarations do not prove public distribution.
- Next: finish remaining transitive import / dependency boundaries and Production platform-retention evidence, then prepare coordinated EN/ZH disclosure only after S1′ clearance. Keep AdSense blocked pending owner-side #196 evidence; no ad, CMP or consent change.
- No traffic, GSC, GA4 event data, Bing performance, ranking, ad metrics or earnings data accessed.

---

## Current execution overlay — 2026-12-14 (main-site data-flow inventory)

**Main baseline:** 3f0d9f8b93426020c15bb35f73e2e851f32490b0.

- First-pass source review mapped all 134 Vue component files under src/tools against the 121 tool-route baseline. Thirty tool routes persist some user inputs, workflow data, history or preferences in browser localStorage. Site-level locale, favourites, recently-used paths and navigation / guide preferences are also stored locally.
- Four request families are identified and source-attributed: WHOIS/RDAP; HTTP Status with Cloudflare + Google DNS-over-HTTPS and destination request; automatic Today-in-History dataset; API Debugger explicit relay to user-selected targets.
- File APIs, Blob object URLs, clipboard, local Workers and explicit camera/microphone recording are documented separately from server upload / outbound request paths.
- See [tool data-flow inventory](../commercialization/tool-data-flow-inventory-2026-12-14.md). This client-component pass is not an exhaustive transitive dependency or platform-retention audit. Public EN/ZH copy remains frozen.
- Next order: (1) finish the transitive helper / dependency review and capture production tracker-config evidence; (2) keep AdSense blocked pending owner-side evidence in #196; (3) continue #195 only with route-specific CSP/CORS source evidence; (4) close #259 only for correctly attributed, actionable current-page findings. Do not make blanket shared-layout, CSP/CORS, Cloudflare or public-copy changes from aggregate crawl warnings.
- No traffic, GSC, GA4, Bing, ranking, AdSense performance or revenue reports were accessed. No Production or account setting changed.

---

## Current execution overlay — 2026-12-14 (post PR #551; artifact attribution complete)

**Main:** `956765ccc0fe04edf1b2d73804ffce534202202c`.

- PR #551 merged; exact PR-head CI/Verify/Preview and post-merge CI/docs-only Verify/Aggregate Build passed. No application runtime or Production configuration changed.
- Crawl artifact [#16731527526](https://github.com/yqh-core/dev-tools/actions/runs/49246300874/artifacts/16731527526) was inspected. Form-label and heading notices map to intentionally noindex legacy pages; phone example values map to the existing phone tool and its guide; the main-landmark summary has no reliable route attribution. See [execution checkpoint](./execution-checkpoint-2026-12-14-follow-up.md).
- The historical P2 Hash Text / JSON Minify / JSON to XML working branch is diverged (8 ahead / 17 behind) and superseded by source/specs already integrated in Main. No PR or revalidation is needed from that branch.
- Current next tasks: keep the Brotli mismatch documented (five direct edge probes are successful; SiteOne still flags 251 HTML URLs) and do not change Cloudflare compression; continue Issue #259 with source attribution; continue Issue #195 with route-specific security evidence. Keep protected copy, sitemap/indexation and production settings unchanged.
- Commercial model unchanged: all features free; AdSense BLOCKED / UNKNOWN pending owner-side account/CMP evidence. No traffic, GSC, GA4, Bing, ranking or revenue data accessed.

---
## Current execution overlay — 2026-12-14 (Main production crawl reconciled)

**Main:** `fa350894abb5fcb7ed9bb4d3eebd529e5a39612f`  
**Application baseline:** `603dc60f62bbbf345c85b2abb4daebd583386237`.

### Completed Mainline application work
1. PR #545 MAC Vendor Lookup loading/no-match/import-error/retry states — merged `bb6be52`.
2. PR #546 Camera Recorder explicit media permission — merged `b62abd14`.
3. PR #547 SiteOne Main Brotli negotiation — merged `5875e67`.
4. PR #548 Morse unsupported-text/unknown-code data-loss protection — merged `0396fc3`.
5. PR #549 Token Generator full alphabet + shared unbiased Web Crypto sampler, reused in Password Generator — merged `603dc60`.
6. PR #550 execution/acceptance/commercialization documentation reconciliation — merged `fa35089`.

### Production technical crawl — exact evidence
- [Production crawl #49246300874](https://github.com/yqh-core/dev-tools/actions/runs/49246300874) and crawl-quality gate: **SUCCESS** on app revision `603dc60`.
- [Post-deploy SEO smoke #49246300764](https://github.com/yqh-core/dev-tools/actions/runs/49246300764) and [API Studio smoke #49246300893](https://github.com/yqh-core/dev-tools/actions/runs/49246300893): **SUCCESS**.
- 260/260 URLs HTTP 200; zero 404; zero redirects; robots.txt 200. Average response 0.163s, slowest non-media response 0.596s.
- Overall SiteOne technical score 9.0/10 (Performance 10.0, SEO 9.7, Security 8.5, Accessibility 8.4, Best Practices 8.5). This is not a Google ranking or user-acquisition signal.
- Noindex and external-host skips are interpreted in the dedicated report; no sibling-site crawl is in scope.

### Production-crawl follow-up integrated in this batch
- This PR adds five-route live Brotli probes for the root, tools catalog, API Debugger, JSON Workspace and Token Generator guide instead of treating one homepage response as universal proof. A post-merge production crawl is still required to collect those results.
- This PR extends the noindex verification to sample the specific `/legacy/formatcpp/` route associated with the heading warning, plus the legacy root and existing legacy sample set.
- These changes are diagnostic/test-only: no response header, edge compression, CSP/CORS, DNS, Cloudflare, consent/CMP or Production configuration changed.
- Full analysis: `docs/seo/methodology/production-technical-crawl-2026-12-14.md`.

### Current next execution order
1. Use the next Main technical crawl artifact to reconcile SiteOne's 252-page Brotli heuristic against per-route `Content-Encoding` probes; don't change Cloudflare compression until the discrepancy is proven.
2. Continue Issue #195 CSP/CORS work using the existing source inventory and dedicated Report-Only Preview evidence; no global header relaxation or broad removal of wildcard ACAO from static Pages resources.
3. Continue Issue #259 accessibility follow-up with route-specific source attribution for missing form labels/main landmarks/phone links. The current crawl only reports aggregate counts; do not patch shared UI blindly.
4. Keep noindex legacy/app-shell routes outside sitemap and S1′ copy changes. No new page/keyword-map expansion.
5. AdSense remains **BLOCKED / UNKNOWN** until owner-side Sites/ads.txt, Policy Center including Regulatory/TCF, and Privacy & Messaging / certified CMP evidence exists.

**Commercial model:** all features remain free; organic Search is acquisition, AdSense is intended revenue only after independent approval and policy/consent compliance. No paywall, subscription, paid API, paid download, account upsell or checkout.

No GSC, GA4, Bing performance, ranking, traffic, ad-performance, earnings or revenue data accessed. No paid spend.

---

## Current execution overlay — 2026-12-14 (post PR #549 Main verification)

**Current Main:** `603dc60f62bbbf345c85b2abb4daebd583386237`. This overlay supersedes earlier 2026-12-14 candidate snapshots below; retain older snapshots as historical evidence.

### Completed Mainline slices

1. **MAC Vendor Lookup — PR #545 / `bb6be52`:** explicit loading, known vendor, true no-match, import failure/retry; lazy OUI loading retained; unit + 320px browser acceptance.
2. **Camera Recorder permission — PR #546 / `b62abd14`:** media permission requested only after explicit user action; existing route preserved.
3. **Production crawl Brotli negotiation — PR #547 / `5875e67`:** SiteOne explicitly requests Brotli for each Main crawl URL; no Cloudflare edge configuration changed.
4. **Morse Code Converter — PR #548 / `0396fc3`:** unsupported Unicode and unknown Morse sequences fail explicitly without partial output; accessible error announcement; unit + Main Chromium + 320px acceptance.
5. **Token Generator + shared secure random — PR #549 / `603dc60`:** complete A–Z/a–z alphabets restored; token generation now samples with Web Crypto and unbiased rejection sampling; Password Generator reuses the helper; invalid/over-limit query lengths fail closed.

### Exact merge and validation evidence

- PR #548 CI #49215632750 + Verify #49215632749: **SUCCESS** on exact PR head `d62e4852`; Main CI #49242298071 + Verify #49242298126: **SUCCESS** on exact Main `0396fc3`.
- PR #549 CI #49243803772 + Verify #49243803878: **SUCCESS** on exact PR head `925cde1`; Verify passed Main Chromium E2E, Token Generator's existing-route 320px and over-limit URL coverage, CJK font setup, artifact integrity, API Studio independent build/browser validation and aggregate Build.
- Current Main CI #49245935104 + Verify #49245935083: **SUCCESS** on exact Main `603dc60`; post-merge API Studio validation and aggregate Build succeeded. Main build reuse was allowed only after safe tree-identical PR check matching.

No manual Production deployment or external setting mutation is implied by these technical gates.

### Current next execution order

1. Continue source-led, evidence-backed review of existing routes: task correctness, crypto/data integrity, error/retry paths, privacy, permissions, accessibility and mobile behavior.
2. Avoid test-count growth for its own sake; add a focused spec only when it closes a real acceptance gap or protects a concrete defect.
3. Preserve protected copy and technical SEO architecture: S1′, title locks, keyword map, route inventory, guide novelty rules, canonical, robots, Sitemap, locale and internal-link graph.
4. Keep public About/FAQ/Privacy wording held pending complete source/runtime data-flow evidence and coordinated EN/ZH clearance.
5. Keep AdSense **BLOCKED / UNKNOWN** until owner-side Sites/ads.txt, Policy Center (including Regulatory/TCF) and Privacy & Messaging / certified CMP evidence is available. No review request or account/consent action.

**Commercial model:** all products/features free; organic Search is acquisition; AdSense is the target revenue path only after independent approval and policy/consent compliance. No paywall, subscription, paid API, paid download, account upsell or checkout.

No traffic, GSC, GA4, Bing performance, ranking, ad report, earnings or revenue data accessed. No paid spend, DNS/Cloudflare/Production change.


---

## Current execution overlay — 2026-12-14

**Main:** `5875e67cfb371fcc990e3d4be1083c74538ae629`. **Application-source baseline:** `b62abd14bf49c4e0cc3466837a30442e9007a853`. This overlay supersedes the 2026-12-13 overlay below; retain older snapshots as historical evidence.

### Completed Mainline slices

1. **MAC Vendor Lookup — PR #545 / `bb6be52`:** explicit loading, known vendor, true no-match, import failure/retry; lazy OUI loading retained; model unit tests + 320px browser acceptance.
2. **Camera Recorder permission — PR #546 / `b62abd14`:** no eager camera/microphone permission request; acquisition begins only after explicit user action; existing route preserved.
3. **Production crawl Brotli negotiation — PR #547 / `5875e67`:** SiteOne explicitly requests Brotli for each Main crawl URL; crawler request arguments are covered by the normal CI/Verify self-test. No Cloudflare edge setting changed.
4. **Exact Main gates on `5875e67`:** CI #49136483412, Verify #49136483429, post-deploy SEO smoke #49136518022 and Production SEO technical crawl #49136518052 all **SUCCESS**. The crawl is technical release evidence, not search-performance or traffic evidence.

### Current cohesive candidate — Morse Code data-loss prevention

- PR [#548](https://github.com/yqh-core/dev-tools/pull/548), branch `seo/morse-code-data-loss-20261214`, base Main `5875e67cfb371fcc990e3d4be1083c74538ae629`. The initial code-only candidate's CI #49214227005 and Verify #49214226979 were cancelled after follow-up docs commits changed the branch head. Treat only the final current PR head's exact-head checks as authoritative; no merge until both finish successfully.
- Existing defect: encoding silently omitted unsupported characters; decoding converted unrecognized dot/dash groups to `?`; the invalid-character message contradicted the accepted character set.
- Proposed fix: a pure model retains the established A–Z / digits / punctuation mapping, returns no partial output for unsupported input, surfaces the exact offending characters or unknown sequences, correctly reports decoder syntax, and keeps existing slash / pipe word boundaries.
- Acceptance: unit cases for mapping, punctuation, digits, unsupported Unicode, unknown codes and empty input; browser cases for normal conversion, error/recovery and 320px no-overflow; one responsive screenshot artifact.
- Validation wiring: reuses the existing Main Chromium lane, ownership guard and screenshot upload pattern. No new runner, project, workflow lane or standalone URL.
- Candidate CI/Verify / exact-head results: **PENDING** until terminal GitHub checks are observed. No Production release is implied.

### Current next execution order

1. Finish the Morse candidate's exact-head CI and Verify. Merge only after both are terminal SUCCESS, PR head remains unchanged and GitHub reports mergeable. Keep Production separate.
2. Reconcile the remaining existing-route source-review inventory; a missing local E2E file is not itself a confirmed defect. Prioritize concrete task correctness, security, data handling, accessibility or failure/retry behavior; do not increase spec counts for their own sake.
3. Keep the five P0 guide fact-lock briefs internal until formal S1′ EN/ZH copy clearance. Preserve the guide novelty safeguard; no new page, URL or keyword-map expansion.
4. Keep public privacy / advertising copy held until complete source and runtime data-flow facts and coordinated EN/ZH clearance exist.
5. Keep AdSense **BLOCKED / UNKNOWN** until the exact owner-side evidence in Issue #196 is supplied. Do not request review or change CMP, consent, ads or account settings.

**Commercial model:** all products and user-facing features remain free. Organic Search is acquisition; AdSense is the target revenue path only for an independently approved property. No subscription, Pro/Team/B2B package, paid API quota, paywall, paid download, affiliate or sponsorship offer. No traffic/GSC/GA4/Bing/rank/ad-performance/earnings/revenue data accessed.

---

## Current execution overlay — 2026-12-13 (after PR #543)

**Main:** f143503948d199fdcb5800a949b9b0e759c25c67 (PR #543, six SEO documentation files only). **Application source baseline:** 3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4 (PR #542). The newer docs commit does not change application code.

### Production evidence — do not conflate deployment with acceptance

- Exact Cloudflare Pages: coderkit check for 3b2ee40: **SUCCESS** at 2026-12-13 12:33:06 UTC; the result reports Latest commit: 3b2ee40. Treat this as the Pages deployment marker only.
- Post-deploy smoke #49108939542 failed closed because Main advanced to docs-only f143503 after its release classification. The explicit guard failure happened before crawler-facing page / homepage / Unit Converter / Crontab / CSP assertions. No page defect was reproduced.
- SEO production crawl #49108939554: deployment wait job succeeded but marked its event superseded; actual crawl matrix and quality enforcement were skipped. Do not call this a crawl pass.
- Latest completed production technical crawl is still #49090050754 on the older application SHA 1becd75...; its 260/260 HTTP 200 evidence does not certify the newer Password Generator application change.
- **Disposition:** Pages deployment marker confirmed for 3b2ee40; Production smoke and a current-SHA production crawl remain **NOT ACCEPTED / INCOMPLETE**. No manual deploy, DNS, Cloudflare setting, CSP, consent, advertising or account mutation.

### Current Mainline and evidence

- PR #543 merged at f143503948d199fdcb5800a949b9b0e759c25c67; docs only. It brought the guide uniqueness audit and five P0 source fact-lock briefs onto Main, refreshed README/profile/checkpoint/backlog and corrected the guide route path typo.
- PR #542 is the latest application source change: Password Generator now uses the complete lowercase alphabet (including t) while retaining Web Crypto and rejection sampling. Exact CI passed 158 files / 1,783 unit tests; Verify passed Main build/typecheck and 526/526 Chromium.
- Build/source SEO baseline from the exact PR #542 Verify: 121 tool routes; 121 tool pages with usage guidance and FAQs; 115/121 with cluster workflow blocks; 121 guides in each locale registry; 547 guide links resolve; 0 orphan guides; 78/121 guides pass the existing 30% novelty threshold for Sitemap; total Sitemap build count 206. These are source/build counts, not indexation or traffic.

### Next implementation order

1. **P1 MAC Vendor Lookup state handling:** preserve the approximately 1 MB OUI dataset's lazy import and /mac-address-lookup/ route. Replace the ambiguous pre-load/unknown presentation with explicit loading, ready (including genuine no-match) and error states; provide an accessible retry action on import failure and keep Copy disabled unless a vendor record is available. Add unit and browser acceptance for known vendor, true no-match, import failure/retry and 320/390px layout. This is a source-confirmed task-quality defect, not an analytics finding.
2. Keep the five P0 guide briefs internal and do not edit guide EN/ZH copy until formal S1′ clearance. Preserve the 30% novelty threshold; no new pages or keyword-only content.
3. Continue source-first review only for verified task/correctness/accessibility/data-flow defects. Do not chase an E2E-spec count.
4. Keep AdSense BLOCKED / UNKNOWN until owner-side Sites/ads.txt, Policy Center (including Regulatory/TCF), and Privacy & Messaging / certified CMP evidence is available. All products remain free; no subscriptions, paywalls, B2B tiers or paid quotas.
5. For the next application-source PR, do not introduce a docs-only Main advance during its active production smoke/crawl wait. Record exact deployment marker, custom-domain smoke and actual crawl result separately.

No GSC, GA4, Bing performance, traffic, rankings, ad-performance, earnings or revenue data accessed; no paid spend.

---

## Historical execution overlay — 2026-12-13 after PR #538 (superseded by live Main checkpoint above)

**Current Main:** `82ec98eb918d77936c7c79b681425b66e87bab24` (PR #538 all-free strategy/docs-only merge). Application-code baseline: `1becd75c34bcbbc935b31dc924233bbc4f1894e2`. This overlay supersedes older candidate snapshots below; retain those as historical evidence only.

**Owner decision:** all DigDevBox products and user-facing functionality are free. Google organic Search is the acquisition channel; AdSense is the intended publisher revenue mechanism on individually approved properties. SEO itself is not paid revenue. Paid Pro/B2B/team/subscription/API quota/download/checkout proposals are superseded. See [all-free model](../commercialization/free-first-google-search-adsense-model-2026-12-13.md).

**Owner decision — 2026-12-13:** all DigDevBox products and user-facing functionality are free. Google organic Search is the acquisition channel; AdSense is the intended publisher revenue mechanism on individually approved properties. SEO itself is not paid revenue. All paid-feature, Pro, B2B/team, subscription, paid API quota, paid download and checkout proposals are superseded. See [all-free model](../commercialization/free-first-google-search-adsense-model-2026-12-13.md).

- PR #534 merged at `ffe88ccc54aeda6ba86d1077028b63f9a7242a85`.
- PR #535 merged at `1becd75c34bcbbc935b31dc924233bbc4f1894e2`, completing the shared JSON-to-Code reliability candidate across standalone and JSON Workspace entry points.
- PR #538 merged at `82ec98eb918d77936c7c79b681425b66e87bab24`, establishing the all-free portfolio/Search/AdSense model. Exact PR CI #49100359549 and Verify #49100359553 passed; post-merge CI #49100565606 and Verify #49100565568 passed docs-only classification/Build. No product or production behavior changed. Exact candidate CI #49074506971 SUCCESS (158/158 files; 1,781/1,781 unit tests). Verify #49074506978 SUCCESS (Main build, 522/522 Chromium, responsive artifacts, artifact integrity and aggregate Build). Exact CoderKit Preview deployed successfully at `https://a501b821.coderkit.pages.dev`.
- Post-merge Main CI/Verify classifiers and aggregate Build passed through tree-identical validation reuse. Cloudflare CoderKit Main deployment and Production smoke #49090051245 **SUCCESS**; Production homepage visual job #151005520809 **SUCCESS** with 320/360/390/1440 screenshots and EN/ZH interaction checks. Main technical SEO crawl #49090050754 and quality gate #151006802687 **SUCCESS**; see main-site-technical-crawl-2026-12-13.md for scope, evidence, indexation/accessibility interpretation and non-blocking measurement discrepancies. No manual deployment was initiated.
- One current next queue: finish post-merge deployment checks, then source-review the 23 remaining existing tool directories without their own local E2E spec. Check shared coverage first; three PDF siblings are already covered by the PDF suite. Do not add pages, blanket tests, workflows or runners simply to increase counts.
- S1′ copy, current URLs, title/H1/meta, keyword map, canonical, robots, Sitemap, locale and consent remain unchanged. JSON Workspace stays free/local-first/no-account; API Studio B2B monetization is retired; all API Studio features remain free; AdSense BLOCKED/UNKNOWN; PR #530 security-held. Public privacy/ad disclosure audits stay held pending formal copy clearance.
- No traffic, GSC, GA4, Bing performance, ranking, search-performance, ad-performance or revenue data accessed. No paid spend, production settings, DNS, CSP, consent or account mutation.

---

## Latest PR #530 validation update — 2026-12-13 (12:23 Asia/Taipei)

**Main:** `44fba1895b0e6733d677ddafac74fdbf82b0c171`. Latest CSP candidate head: `af59c02636ecf6b13526f420a7b3ca2cd76c2ea6`.

- CI [#49065949317](https://github.com/yqh-core/dev-tools/actions/runs/49065949317): **SUCCESS**.
- Dedicated CSP Preview [#49065949285](https://github.com/yqh-core/dev-tools/actions/runs/49065949285): **SUCCESS**, both browser tests and all job steps passed.
- Artifact [16655966430](https://github.com/yqh-core/dev-tools/actions/runs/49065949285/artifacts/16655966430) was downloaded and inspected. At 390px and 1440px the Worker JS returned HTTP 200 with the path-scoped policy `default-src 'none'; script-src 'unsafe-eval'; connect-src 'none'; worker-src 'none'; object-src 'none'; base-uri 'none'`. The strict inherited Report-Only policy remained present without `unsafe-eval`; the document enforcing CSP and 29 ordinary same-origin scripts per viewport also had no `unsafe-eval`. Both `pm.test` assertions passed, the mocked host relay was called once per viewport, runner result was PASS / HTTP 200, script-error count was 0, no CSP console error appeared, and direct Worker `fetch()` was rejected by the sandbox.
- **Deployment identity qualification:** the Preview wait observed build marker `9de0172fbb3f01f72529b5cc61f68c1dab871a7f`, the last commit changing Pages CSP build inputs. Between that build-input SHA and `af59c02`, only a Worker-source comment, Preview workflow path filter and SEO documentation changed; executable Worker code did not change. This validates the deployed CSP build-input revision, but is not evidence of a separate Pages deployment/check for comment-only SHA `af59c02`.
- Verify [#49065949276](https://github.com/yqh-core/dev-tools/actions/runs/49065949276): **IN PROGRESS** at the latest read. Typecheck/build and API Studio validation passed; Main Chromium E2E remained in progress. Do not merge PR #530 until full Verify is terminal success.
- No Production deployment or production CSP change. `public/_headers` remains unchanged. No manual dispatch/rerun.

---

## Current execution overlay — 2026-12-13 (post-Verify, exact Main base)

**Current Main:** `44fba1895b0e6733d677ddafac74fdbf82b0c171` (application-code baseline `18d33b95a851f132f9f243170ff2de72704fa21c`). Use [Issue #64](https://github.com/yqh-core/dev-tools/issues/64) as the execution register.

### Current WIP — one clean Mainline branch
- Branch `test/p2-hash-json-converters-mainline-20261213` is based directly on the current Main and carries the previously prepared 16-path P2 batch.
- Scope is existing routes only: Hash Text, JSON Minify and JSON to XML; 22 proposed browser cases (4/4/14), existing Verify/ownership wiring and one grouped responsive artifact. No new routes, guide expansion, public copy, title/H1/meta, keyword-map, canonical, robots, Sitemap or locale-indexation change.
- JSON to XML has optional root-element and array-item controls matching the frozen English description. The XML-name subset uses Unicode letters plus Unicode decimal digits and explicitly rejects superscript-number symbols such as `²`; regression evidence is in the acceptance batch record.
- The branch also carries three source audits: AdSense public disclosure, browser-local storage/request-path disclosure, and shared JSON-to-Code generator reliability. These are source findings, not legal review, paid-demand evidence or permission to alter public copy.
- **Validation:** source-only review; no tests, lint, typecheck, build or Playwright run has been performed for this branch. It is not a PR. Do not dispatch validation solely to check billing; wait for owner confirmation that one consolidated exact-head cohort can run.

### PR #530
- Exact CI #49064583227 and Verify #49064583229: **SUCCESS**, including Main Chromium E2E and aggregate Build.
- Dedicated CSP Preview #49064583249: **FAILURE BEFORE BROWSER TESTS** because the exact CoderKit Pages Preview/check was absent and only a stale deployment marker was served. The Worker-specific CSP and direct-network assertions remain unverified. PR stays open/unmerged; Production CSP is untouched.

### Commercialization boundary
- AdSense remains BLOCKED / UNKNOWN pending current owner-side Sites, ads.txt, Policy Center Policy + Regulatory/TCF and Privacy & Messaging / certified TCF CMP evidence (Issue #196).
- JSON Workspace stays fully free/local-first/no-account. API Studio team/B2B remains deferred; no price, paywall, account, hosted secrets, remote storage, checkout or revenue is established.
- S1′ copy freeze remains active; privacy and advertising disclosure edits remain prepared only. No traffic/performance analytics, Production, DNS/Cloudflare, consent, account, ad or payment mutation occurred.

---

## Current execution overlay — 2026-12-13 (supersedes 2026-12-12 overlay)

**Current Main:** `3a052e4112a25a618e6054203cc86f748bdcb3f6` (PR #532 documentation-only merge after product-code baseline `18d33b95a851f132f9f243170ff2de72704fa21c`). Use [Issue #64](https://github.com/yqh-core/dev-tools/issues/64) as the execution register.

### Current WIP — 2026-12-13 continuation

- Working branch: `test/p2-hash-json-converters-mainline-20261213`, based on Main `3a052e4112a25a618e6054203cc86f748bdcb3f6`; no PR, merge or Production release.
- The batch now contains 22 proposed browser cases: Hash Text 4, JSON Minify 4 and JSON to XML 14. Existing Verify/ownership/artifact wiring is reused; no new workflow or runner.
- JSON to XML has been completed on the WIP source side with optional root-element and array-item naming controls, Unicode-aware XML-name validation, top-level array/root wrapping, combined root + array naming, reserved-key rejection and focused recovery E2E cases. The frozen locale description is unchanged. Empty controls preserve legacy output. This is not yet validated or available in Production.
- No tests/lint/typecheck/build/Playwright run was performed. The container could not resolve GitHub for a local checkout, and owner-reported Actions billing remains unconfirmed as unblocked. Keep this as the single active main-site source WIP; do not open a PR that would trigger blocked CI.
- Commercialization decision remains unchanged: no unsupported pricing/paywall/account/cloud-storage implementation; JSON Workspace remains free/local-first/no-account; API Studio team monetization is deferred; AdSense remains BLOCKED/UNKNOWN pending owner-side evidence in Issue #196.


### Commercialization / trust disclosure audit extension — 2026-12-13

Two source audits are complete and documented:
- [AdSense public-disclosure audit](../commercialization/adsense-public-disclosure-audit-2026-12-13.md): stale Privacy Policy GA4 / localStorage statements and incomplete account-side CMP distinction.
- [Privacy, storage and request-path audit](../commercialization/privacy-data-handling-disclosure-audit-2026-12-13.md): About / FAQ "never stored" claims conflict with browser-local persistence in JSON Workspace, HTTP Status, WHOIS and API Debugger; About also misstates WHOIS, HTTP Status and Today-in-History request paths.

Both remain **SOURCE AUDIT COMPLETE / PUBLIC COPY RELEASE HELD** under S1′. Do not edit About, FAQ or Privacy Policy until a formal copy-clearance record authorizes one coordinated EN/ZH batch. Keep analytics consent separate from AdSense advertising CMP. Issue #196 remains BLOCKED / UNKNOWN until current owner-side Sites, ads.txt, Policy Center including Regulatory/TCF and Privacy & Messaging/CMP evidence is supplied. No account, ad, consent, production or page-copy mutation was performed. No traffic/performance data or test/build/CI run was used.

### Integrated state


- **PR #527:** merged as `f11f7fa1c98e738797ece80626696c16b51d154a`; exact candidate `55a4e0abb12cf08f0c501557b83ce6dd2916f118` passed Verify #48989992975 including Main Chromium E2E, and CI #48989992984 passed.
- **PR #529:** merged as `18d33b95a851f132f9f243170ff2de72704fa21c`; canonical README/tool link generation and 121 unique canonical links are integrated.
- **PR #531:** merged as `f426e0796ec62eec104bea11f0bebc962ec5248d`; documentation-only.
- **PR #532:** merged as `3a052e4112a25a618e6054203cc86f748bdcb3f6`; documentation-only. No application/runtime source or workflow change.
- Post-merge docs-only Main CI/Verify completed classifier/aggregate checks; Verify skipped the Main product lane by design. PR #527's exact candidate Verify remains the browser-suite evidence.
- Production crawl #48993261781: 260/260 HTTP 200, no 404/redirect/transport errors. Technical crawl only; not indexing, traffic or revenue evidence.

### Next source-backed candidate — JSON to Code (queued, not active)

Source-level P1 review is now documented in [JSON to Code generation reliability audit](../commercialization/json-to-code-generation-reliability-audit-2026-12-13.md): unescaped C# attribute / Go struct-tag string interpolation, normalized/reserved-identifier and nested-model collisions, plus heterogeneous arrays inferred from only the first item. The same generator is imported by JSON Workspace's existing `types` pipeline operation, so this affects the connected workbench as well as `/json-to-code/`. The route has eight component-level tests; no same-folder E2E spec was found. This is a source-backed candidate, not a confirmed Production defect, security exploit or paid-demand signal. After the current Hash Text / JSON Minify / JSON to XML batch closes, implement one shared fix with target-specific escaping, deterministic collision handling, explicit mixed-array behavior, unit + browser acceptance, and compiler validation only where a real compiler is actually run. No code was changed by this audit.


### Acceptance coverage — old six-route queue CLOSED

- Recursive Main inventory: 121 tool `index.ts` directories; 92 local E2E spec files; zero of those 92 missing from Verify's Chromium command or workflow ownership checker.
- The prior six-route queue (Color Converter, JSON to CSV, JSON to YAML, List Converter, Text to Binary, Text to Unicode) was already present and passed in exact Verify #48989992975. Do not open a duplicate PR or add another workflow lane.
- 29 tool folders have no same-folder E2E spec. Three PDF sibling folders are covered by the combined PDF suite; the other 26 are candidates for source/route review, not proven gaps. See [coverage reconciliation](acceptance-coverage-reconciliation-2026-12-13.md).

### Current P2 WIP — Hash Text, JSON Minify and JSON to XML

- Branch `test/p2-hash-json-converters-mainline-20261213`, code/test wiring commit `fcf63d8221c53f3fdd5a4a20374a0674e9ad2a53` (later commits on this branch add only the SEO continuity records), based on Main `3a052e4112a25a618e6054203cc86f748bdcb3f6`. This is a committed working branch, **not an open PR and not merged**.
- Thirteen browser test cases are drafted: Hash Text (4), JSON Minify (4), JSON to XML (5). They cover source-backed behavior, known digest vectors, parser error recovery, XML escaping and arrays, downloads and 320px layouts.
- All three specs appear once in Verify's Main Chromium command and once in `mainSpecs` in the ownership contract. The grouped responsive artifact and screenshot paths are registered.
- No unit, lint, typecheck, build or browser test has been executed. Static source wiring checks passed; they are not validation evidence.
- Do not open the PR or trigger CI/Verify until owner confirmation that the documented billing/account block is resolved; then use one exact-head integrated validation cohort.

### PR #530 — latest candidate not merge-ready

- Current recorded candidate head `11b236a044ae5383da4f79a9af876e0d23498b63`.
- CI #48999851465 failed six lint quote-style errors in the Preview E2E spec. Verify #48999851470 cancelled Main and API Studio validation. Dedicated Preview #48999852035 failed because the test expected `Tests 2/2`, while the runner returned `Tests 0/0 · pm.test 2/2` and `1/1 sent · 0 failed`. The script's two `pm.test` callbacks appear to pass, but final Worker CSP/network assertions were not reached.
- Do not merge or alter Production CSP; no global `'unsafe-eval'`, no page-wide weakening.

### Commercialization boundary

- **AdSense:** BLOCKED/UNKNOWN pending the owner-side Sites/ads.txt, Policy Center and Privacy & Messaging / certified TCF CMP evidence recorded in Issue #196. No review request, account change, Auto ads, new placements or consent mutation.
- **JSON Workspace:** keep the full nine-operation workflow free, local-first and no-account. Paid continuity remains a hypothesis only; no price, paywall, account, remote storage, checkout or WTP evidence.
- **API Studio:** team/B2B packaging deferred until repeated costly-workflow evidence and a real server-side security/privacy/retention/deletion/support/cost design exist.
- Affiliate/sponsorship and paid template/download packs remain deferred without a specific partner or repeatable paid job.

### Actions billing / validation control

Last owner-reported Billing Overview snapshot (not independently refreshed): included compute $12.00/$12.00 used; five $0 budgets (Actions AI Credit SKUs, Codespaces, Packages, Actions and Git LFS) showed “Usage blocked”; earlier job-start error mentioned recent payment failure or a spending-limit increase; reset estimate was near 2027-01-01 at the time. Do not dispatch/re-run/poll blocked CI/Verify jobs or open a PR just to check the account. Resume one consolidated exact-head validation only after the owner confirms billing is unblocked.

### Scope restrictions

No traffic, GSC, GA4, Bing, rank tracking, search-performance or analytics. No new routes/guides, thin pages, S1′ copy changes, locale/indexation change, canonical/robots/Sitemap edit, Production publish, ad/consent/account/payment/storage mutation, paid spend or DNS/Cloudflare/Pages change.

---

## Historical checkpoint — 2026-12-11 (superseded by the 2026-12-13 overlay)

Current Main: `8f35f01861355c65fac28dd29799627dba6d07b5`.

### Completed on Main

- PR #504 integrated nine existing-tool quality/acceptance fixes. Main CI #48598314835 and independent Verify #48598314698 passed.
- PR #508 integrated source-offset-aware HTML metadata transforms and SEO Growth Engineering Skill v1.0.3. Main CI #48598331303 and Verify #48598329333 passed.
- No S1′ protected page copy, URL set, canonical, robots, Sitemap or locale-indexation policy was changed.

### PR #512 — exact-head checkpoint and remaining integration gate

- Prior head `3d3ed2f0de787b55b9e7c0074548b454962cfa84` passed exact-head CI #48753950349, independent Verify #48753950346 and both Cloudflare Pages Preview checks.
- The staged follow-up extracts deployment waiting/current-Main checks into `scripts/wait-for-seo-production-deploy.mjs`. Regression tests explicitly simulate Main advancing before the poll, during the wait and immediately after deployment success; test exact Pages success, fail-closed error/timeout, no-deploy workflow_run checks and unchanged schedule/manual behavior.
- Both the crawl and crawl-quality-gate jobs must require the helper's positive `target_is_current` output. Existing Main Pages deployment evidence is restricted to `Cloudflare Pages: coderkit`.
- This follow-up is added to PR #512 on top of its current head as one logical commit. Its updated-head CI and independent Verify must run; do not treat the former head's green checks as proof for the new tree. No Production crawl is launched by a PR preview.

### Next — source-backed acceptance of six existing routes

A six-route source review is recorded in Issue #64 comment #7616206778. After PR #512's updated exact-head checks pass, group these existing E2E specs into one Main Chromium Verify cohort:

1. Color Converter — refresh stale title assertion from the protected keyword-map title; add reverse-format propagation, invalid-input/recovery and narrow-screen assertions.
2. JSON to CSV — malformed JSON, invalid root/item shape, RFC 4180 quoting/newline fixtures and download behavior.
3. JSON to YAML — nested structures, supported JSON5 input, invalid feedback/recovery and empty-state behavior.
4. List Converter — actual ascending/descending control behavior, order-preserving mode, trim/dedupe/wrapping and reverse/sort interaction.
5. Text to Binary — explicit ASCII/byte-width contract, rejected invalid input and incomplete groups; never allow arbitrary non-binary text to be silently stripped.
6. Text to Unicode — CJK/emoji scalar-code-point round trips, custom and mixed separators, out-of-range handling and HTML numeric-reference compatibility.

The existing E2E tests contain stale page-title expectations for Color, List, Text to Binary and Text to Unicode. Update tests to the already protected titles; never change S1′ editorial copy to make a stale assertion pass. Source review does not establish that the live pages fail, nor does it establish keyword demand.

### Operating controls

One shared Chromium cohort at a time. Reuse the existing Verify lane, test ownership rules and grouped responsive screenshot upload. No new workflow/job/runner/Playwright project. No URL or guide growth, no keyword-map promotion, and no traffic, GSC, GA4, Bing, ranking, search-performance or analytics queries. CI and Pages Preview are not Production deployment or search-indexing evidence. Keep runtime-release, merge, Production deployment, DNS/Cloudflare, AdSense, consent and paid-spend decisions separate.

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

## Current Main execution checkpoint — 2026-12-10 (P1 PDF tool family integrated; next existing-tool acceptance cohort)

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

## Previous checkpoint — 2026-12-10 (image acceptance passed; IPv4/MAC feedback correction in revalidation)

Current Main: `41612f5b95a7bde797c317a689590aec9afc32d3`.

### Completed verification — PR #491 Image Resize / Crop / Color Picker
- Exact head `1d63aa3db70bb640aa3f83cb283db357dbf5ae66`; CI #48479490476 SUCCESS and Verify #48479490559 SUCCESS.
- Main Chromium validation, all selected responsive screenshot uploads, artifact integrity validation/upload and aggregate Verify gate passed. Both Cloudflare Pages PR Previews passed; no Production publication is implied.
- The earlier 362/363 failure was an integer-boundary touch coordinate in the test. The corrected test targets the center of the intended source pixel while retaining exact pixel/colour assertions.
- PR #491 is Ready for review and cleanly mergeable. Production release remains separately gated because its scope includes runtime UI changes.

### Completed verification — PR #492 IPv4 Address Converter / MAC Address Generator
- Final exact head `d64c91cfe8f531733e662fe489f762ebee2446fd`, based on Main `41612f5`; exact CI #48481458574 and Verify #48481458660 both SUCCESS.
- The final independent Main Chromium suite completed **368 passed / 0 failed**. All 38 Main-validation steps succeeded, including typecheck/build, all screenshot groups, IPv4/MAC responsive evidence, artifact validation and the required aggregate gate.
- The prior candidate `cd490611...` had 367/368. The one failure exposed a real validation-feedback wiring gap; the final head passes the existing `useValidation()` object into `c-input-text`, preserving the validator and invalid-output clearing behavior.
- Both Cloudflare Pages PR Previews (`coderkit`, `apistudio`) succeeded. PR [#492](https://github.com/yqh-core/dev-tools/pull/492) is Ready and cleanly mergeable, but remains unmerged/unpublished.
- Coverage includes eight-digit uppercase hex, invalid-input recovery, mobile fit, MAC batch/format/prefix handling and clipboard behavior. Detailed record: [acceptance-2026-12-10-ipv4-mac-tools.md](acceptance-2026-12-10-ipv4-mac-tools.md).

### Integrated baseline — PR #489
- URL Parser repeated query values are preserved at Main `41612f5`; exact-head and post-merge CI/Verify passed. Automatic Cloudflare Main deployment and technical post-deploy smoke/crawl gates succeeded. These are technical checks, not traffic/indexation/ranking claims.

### Issue #400 — Cloudflare Pages event-driven smoke gate design
- A current Main post-deploy smoke recorded 36 unsuccessful exact-SHA Cloudflare-check observations before the provider check completed successfully; one sample only, no poll-interval tuning.
- Cloudflare documents Pages Project updates notifications (project, environment, started/failed/success filters), generic webhook callbacks with `cf-webhook-auth`, and Pages read APIs exposing environment, branch, commit hash and deployment stage. The generic webhook docs do not guarantee Pages-specific SHA fields; actual Pages success/failure payloads must be captured before implementation. The older setup guide's plan notice conflicts with the 2026-10-02 all-plan webhook changelog; validate dashboard eligibility.
- The documented design, exact-SHA correlation rules, manual-dispatch caveat, idempotency requirements and staged rollout are in [cloudflare-pages-event-driven-smoke-gate-2026-12-10.md](cloudflare-pages-event-driven-smoke-gate-2026-12-10.md). Direct GitHub Actions `check_run.completed` remains NO-GO for an Actions-associated SHA.
- Keep the current fail-closed poller unchanged. Cloudflare destination/policy, real payload capture, read-only correlation, exact-SHA dispatch input, duplicate suppression and at least three comparable shadow deployment correlations are prerequisites to a cutover. No Worker, secret, Cloudflare setting or Production workflow was changed.

### Protected boundaries
S1′ editorial freeze, existing-route-only policy, English-first single-URL indexation and no-cost implementation remain active. No traffic/analytics data, Search Console, GA4, rankings or search-performance data was consulted. No page copy/metadata, route/keyword map, canonical, robots, Sitemap, locale, privacy/consent, DNS/Cloudflare, AdSense or Production deployment action is included in these PRs.

---

---

## Historical checkpoint — 2026-12-09 (PR #480 integrated; Temperature + PX/REM re-based)

Current Main: `d3f7a5d4e81a79178dccf457309d8e2b760e450b`.

### Completed — PR #480 IPv4 Range to CIDR browser acceptance

PR [#480](https://github.com/yqh-core/dev-tools/pull/480) was squash-merged as `d3f7a5d4e81a79178dccf457309d8e2b760e450b`.
- Exact-head CI [#48331294060](https://github.com/yqh-core/dev-tools/actions/runs/48331294060): SUCCESS.
- Exact-head Verify [#48331294159](https://github.com/yqh-core/dev-tools/actions/runs/48331294159): SUCCESS; **351 Chromium tests passed / 0 failed**, including IPv4 range valid/invalid/reversed-range recovery, endpoint switching, responsive checks and screenshot artifact handling.
- Cloudflare Pages `coderkit` and `apistudio` PR Preview checks: SUCCESS. These are Preview checks, not production-release evidence.
- Post-merge Main CI [#48335695654](https://github.com/yqh-core/dev-tools/actions/runs/48335695654) and Main Verify [#48335695868](https://github.com/yqh-core/dev-tools/actions/runs/48335695868): workflow SUCCESS. The merge tree matched the already-validated PR tree exactly; the repository reuse detector verified the exact PR-head CI/Verify were successful and safely reused Main validation. The required aggregate gate passed. Main product lanes were not rerun unnecessarily.
- No runtime, public page copy, title/H1/meta, keyword map, route, canonical, robots, Sitemap, locale or analytics/consent changes were made.

### Active — Temperature Converter + PX to REM browser acceptance, current-Main branch

Branch: [`test/seo-p1-temperature-px-rem-browser-acceptance-2026-12-09-current-main`](https://github.com/yqh-core/dev-tools/tree/test/seo-p1-temperature-px-rem-browser-acceptance-2026-12-09-current-main), based directly on current Main `d3f7a5d4e81a79178dccf457309d8e2b760e450b`.
- Reapplies the two existing-tool E2E specs from superseded PR #477; that old branch was based on pre-#478 Main and is not suitable for direct merge.
- Temperature: all eight scales, 100°C reference including exact 212°F display, reverse-source 32°F calculation, 320px/390px fit and no API relay calls.
- PX/REM: batch conversion, configurable root size and precision, reverse conversion through the actual accessible `rem → px` button, invalid-token fallback, clipboard and 320px fit.
- The prior PX/REM Verify failure was a selector timeout caused by assuming an unsupported `rem2px` test-id. The new branch uses the visible accessible button name; no conversion runtime defect was established.
- Existing Main Chromium Verify lane and ownership guard only; one grouped responsive screenshot artifact. Audited `actions/upload-artifact@v7.0.0` inventory increases 29 → 30. No new workflow/job/runner/Playwright lane.
- Current branch adds only two E2E specs, existing workflow/ownership wiring and SEO records. Exact-head CI and independent Verify are PENDING. Do not merge until both pass and GitHub reports clean mergeability.
- No tool runtime, protected public copy, title/H1/meta, keyword-map, route, canonical, robots, Sitemap, locale, analytics/consent or Production setting change.

### Protected boundaries

S1′ editorial freeze remains active. DigDevBox remains build-first: no repeated low-volume traffic analysis, no invented metrics, no thin/new URLs and no paid SEO services/spend. Do not treat CI, Preview or technical acceptance as search indexation, rankings, organic traffic, revenue or Production release evidence. Production deployment/publication, DNS/Cloudflare/Pages/Worker settings, analytics/consent changes and AdSense actions remain separately gated.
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

## Historical checkpoint — 2026-12-09 (PR #467 first validation; before corrected-head merge)

- PR [#467](https://github.com/yqh-core/dev-tools/pull/467) remains OPEN on the test-only Docker Run to Compose acceptance branch.
- Exact-head CI #48271802700 completed SUCCESS.
- Exact-head Verify #48271802649 completed the Main build/typecheck and SEO gates, then Chromium E2E reported 271 passed / 2 failed. Both failures were serializer-sensitive test expectations for `nginx:alpine`: the real YAML includes single quotes around the image value. This is not evidence of a converter runtime defect.
- The E2E assertions now accept either quoted or unquoted YAML scalar representation. Only the browser spec and SEO documentation changed; no runtime code or public page behavior is modified.
- Fresh exact-head CI/Verify must pass before merge. No Production deployment/publication.

## Historical checkpoint — 2026-12-09 (PR #466 integrated; before initial PR #467 validation)

Current Main: `bb2bed2d5fda2eee38bb67b6bb17d190d0a92c41`.

### Integrated — Color Contrast Checker browser acceptance

PR [#466](https://github.com/yqh-core/dev-tools/pull/466) was squash-merged as `bb2bed2d5fda2eee38bb67b6bb17d190d0a92c41`.
- Exact-head CI #48269000828: SUCCESS.
- Exact-head Verify #48269000826: SUCCESS. Main validation passed example/SEO gates, typecheck/build, the full selected Chromium E2E suite (including all six Color Contrast cases), responsive screenshot capture, artifact checks and upload. Main/API Studio ownership correctly skipped the API Studio validation lane.
- PR preview checks for Cloudflare Pages `apistudio` and `coderkit`: SUCCESS (not Production deployment).
- Post-merge Main CI #48271361996 and Verify #48271361844: SUCCESS; the classifier skipped app-validation lanes for this test/documentation-only change.

The six browser checks cover default output/verdict matrix; the raw-ratio 4.48:1 / 4.54:1 WCAG boundary; invalid-input recovery; swap symmetry; clipboard summary; and 320px no-overflow. The PR changed only E2E, existing Verify selection, exact Main/API Studio ownership guard and SEO records. No product runtime or editorial page content changed.

### Next batch — Docker Run to Compose converter

- Existing route: `/docker-run-to-docker-compose-converter/`; keyword map classifies it P1 / low competition / landed. This is sequencing metadata, not measured search demand or traffic.
- Runtime is pinned to `composerize-ts@0.6.2`. Source separates `notTranslatable`, `notImplemented` and `errorDuringConversion` messages.
- Browser acceptance plan: default Compose output; update output after editing the Docker command; `--rm` non-translatable warning; `--cidfile` not-yet-implemented warning; unknown option error; clipboard and `docker-compose.yml` download; 320px no overflow.
- Reuse the existing Main Chromium Verify lane and the ownership guard. No new workflow lane and no converter runtime changes planned.

### Previous integrated batch — HMAC Generator

PR [#465](https://github.com/yqh-core/dev-tools/pull/465) merged at `f9967a57ccd7183c012b0e030373c78d59f9c9f2`.
- Exact-head CI #48261079669 and Verify #48261079765: SUCCESS.
- Post-merge Main CI #48268585776 and Verify #48268585911: SUCCESS.
- Test-only browser coverage: HMAC-SHA256/SHA1 vectors, Base64url encoding, reactive secret change/copy affordance and 320px layout.

### Held and protected work

- PR #463 remains Draft / release-held because its URL Parser fix changes runtime output.
- PR #451 changes private SEO build output and remains release-held.
- PR #452 contains rendered UI/locale changes and remains release-held.
- S1′ protected editorial content stays frozen. No new URL, metadata rewrite, canonical/robots/Sitemap/locale change, analytics/consent weakening, DNS/Cloudflare setting, Production publication, AdSense action or spend is included.

## Historical checkpoint — 2026-12-09 (PR #465 integrated; before PR #466)

Current Main: `f9967a57ccd7183c012b0e030373c78d59f9c9f2`.

### Integrated — HMAC Generator browser acceptance

PR [#465](https://github.com/yqh-core/dev-tools/pull/465) was squash-merged as `f9967a57ccd7183c012b0e030373c78d59f9c9f2`.
- Exact-head CI #48261079669: SUCCESS.
- Exact-head Verify #48261079765: SUCCESS; Main Chromium validation and aggregate gate completed; API Studio validation was correctly skipped by the Main-only ownership guard.
- Scope: HMAC-SHA256/SHA1 reference vectors, Base64url encoding, secret-change recomputation/copy affordance, 320px layout, existing Verify selection, ownership guard and SEO evidence. No product runtime component or page copy changed.

Post-merge Main CI #48268585776 and Verify #48268585911 were IN_PROGRESS at this checkpoint. Recheck their exact commit results before reporting Mainline closeout.

### Next batch — Color Contrast Checker

- Canonical route: `/color-contrast-checker/`; existing keyword-map state P1 / high competition / landed is sequencing metadata only.
- Source facts: #rgb/#rrggbb/rgb()/rgba() input; alpha is ignored by current implementation; four AA/AAA verdicts compare the unrounded raw ratio; display is rounded to two decimals.
- Existing unit tests cover the important 4.48:1 / 4.54:1 boundary.
- Six browser cases are prepared: default result/verdict matrix; #777777 and #767676 boundary pairs; invalid-input recovery; foreground/background swap symmetry; summary clipboard; 320px no-overflow.
- Clean Mainline branch: `test/seo-color-contrast-checker-browser-acceptance-2026-12-09-mainline`, derived from current Main `f9967a57ccd7183c012b0e030373c78d59f9c9f2`. It reuses the existing Main Chromium Verify lane and ownership guard only. No PR/Actions run is claimed yet; open the PR after the post-merge Main CI/Verify close and run fresh exact-head CI/Verify.

### Held and protected work

- PR #463 remains Draft / release-held because its URL Parser fix changes runtime output.
- PR #451 changes private SEO build output and remains release-held.
- PR #452 contains rendered UI/locale changes and remains release-held.
- S1′ protected page/guide copy stays frozen. No new URL, metadata rewrite, canonical/robots/Sitemap/locale policy change, analytics/consent weakening, DNS/Cloudflare setting, Production publication, AdSense action or spend is included.

## Historical checkpoint — 2026-12-09 (PR #464 integrated; before PR #465)

Current Main: `675450ca6d7d87ed9470cd180897c3e5052ed739`.

PR #464 was merged at `675450ca6d7d87ed9470cd180897c3e5052ed739` after exact-head CI #48253770263 SUCCESS and Verify #48253770356 SUCCESS. The post-merge Main CI #48255665213 and Verify #48255665309 also passed. Post-merge Post-deploy SEO smoke #48255723848, API Studio smoke #48255723829 and SEO production crawl audit #48255723885 completed SUCCESS.

### Integrated Nano ID / Chmod browser coverage

- Nano ID: default five 21-character URL-safe IDs, requested length/quantity, one-character custom alphabet rejection, duplicate-character normalization and 320px fit.
- Chmod: default `000` / `---------`, owner/group/public permission-to-octal/symbolic mapping, reversible checkbox interaction and 320px fit.
- Only E2E specs, existing Verify selection, ownership guard and SEO documentation changed; no Vue component or protected page content changed.

### Next P1 existing route — HMAC Generator

The source keyword map classifies `/hmac-generator/` as P1 / landed. This is project priority metadata only, not search-volume, ranking, indexation or traffic evidence.

Current source implements MD5, RIPEMD160, SHA1, SHA3, SHA224, SHA256, SHA384 and SHA512, with Binary, Hexadecimal, Base64 and Base64url output encodings. Add test-only browser acceptance for SHA256/SHA1 reference vectors, algorithm and encoding switching, recalculation when the secret changes, copy affordance and 320px fit. Reuse the existing Main Chromium Verify lane and ownership guard. Do not create a new workflow lane or change product code.

PR #465 is open at exact head `d7696afb4a77e053c3fdd5b00c89dd2e7b1d2429`. Its first Verify run showed two hidden-dropdown click timeouts; the tests now use the custom select's source-backed keyboard interaction. Fresh CI #48258870442 is SUCCESS; fresh Verify #48258870563 is still in the Main Chromium suite. Do not reuse earlier check results for the current head.

Current HMAC PR #465 head: `479d6dbff01ca3ed2b983d1edb98ed72c16f8289`. Earlier Verify attempts exposed two categories of selector-test defects: first hidden dropdown clicks, then page-global select indexes resolving to the wrong control. The current test helper scopes each control through its rendered label row, confirms its own dropdown is visible, checks the highlighted option after keyboard navigation and verifies the selected label before the digest. Fresh exact-head CI/Verify are running; no result is claimed yet.

### Prepared follow-on — Color Contrast Checker

The next existing-tool candidate is `/color-contrast-checker/`, mapped P1 / high competition / landed. Source and unit tests confirm raw-ratio WCAG decisions, including the 4.48 / 4.54 boundary, plus an existing four-row AA/AAA result matrix. A separate branch is prepared with six real-browser cases for the default calculation, threshold matrix, invalid-input recovery, swap symmetry, copy summary and 320px fit.

Branch `test/seo-color-contrast-checker-browser-acceptance-2026-12-09` currently points at `bbc5cf83263b5cd837a3dc74218281dcc4405384`. It includes the latest HMAC keyboard-selector correction and the Color Contrast tests/docs, but has no PR and no Actions runs. It must be reconciled with the final merged Main after #465 is integrated before PR creation. No runtime product changes are in this branch.

### Release and publication boundary

PR #463's URL Parser runtime correction remains Draft / release-held and separately validated. No Production publication is authorized by this test batch. Keep S1′ copy frozen and do not change routes, canonical, robots, Sitemap, locale policy, analytics/consent, DNS/Cloudflare settings, AdSense or spend.

## Previous Main checkpoint — 2026-12-09 (PR #462 integrated; before PR #464)

Current Main: `0c22afcbf91be3d37e2b482c88406010932b79cb`.

PR #462 was squash-merged as `0c22afcbf91be3d37e2b482c88406010932b79cb`.

Exact-head checks on `fcde0234b8a96b846ab0843b41b5d49284a8dd93`: CI #48250084197 SUCCESS; Verify #48250084137 SUCCESS. The first CI/Verify attempt failed the repository's stable Main E2E job-name ownership contract; the corrected head restored the `E2E — JSON Workspace privacy` prefix and extended `scripts/workflow-validation-ownership.check.mjs` to assert Math Evaluator, Base64 String Converter and URL Encoder are Main-only specs.

Post-merge Main checks on `0c22afcbf91be3d37e2b482c88406010932b79cb`: CI #48251428324 SUCCESS; Verify #48251428306 SUCCESS. The docs/test classifier correctly skipped app validation lanes while the Verify aggregate build remained successful.

### Integrated test-only coverage

- Math Evaluator: current MathJS expression behavior, invalid input recovery, fractional result, empty state and 320px fit (PR #461).
- Percentage Calculator: seven-mode keyboard navigation, 320px fit and expanded batch/sequential panel checks (PR #461).
- Base64 String Converter: Unicode round-trip, URL-safe Base64 encode/decode, invalid input recovery and 320px fit (PR #462).
- URL Encoder: reserved-character percent-encoding round-trip, malformed escape recovery and 320px fit (PR #462).

These batches modified E2E specs, the existing Main Chromium Verify selection, workflow ownership tests and SEO docs only. No Vue components, product behavior, protected page/guide copy, titles, metadata, keyword map, URLs, canonicals, robots, Sitemap, locales, analytics/consent or production environment changed.

### Release-held work remains separate

- PR #448 is Draft; Math Evaluator browser tests are superseded by #461, while its visible/native input label remains a separate rendered-markup change.
- PR #451 is Draft and release-held; it changes `scripts/build-seo.mjs` and the private generated SEO build artifact. Do not merge/publish absent the separate Production publication decision.
- PR #452 is Draft and release-held for remaining Numeronym Generator, ETA Calculator and Text Statistics UI/localization changes. Its Percentage Calculator E2E-only case was extracted into #461.
- PR #458 is closed as superseded.

### Next batch — two existing P1 utilities

Source records in `src/seo/keyword-map.ts` mark `/nanoid-generator/` and `/chmod-calculator/` as P1 / landed. Priority is a sequencing input only; it is not search volume, ranking, indexation or revenue evidence.

Add browser acceptance against actual current functionality:
- Nanoid: default five 21-character URL-safe IDs; length/quantity controls; one-character custom-alphabet validation; duplicate-character normalization; output within 320px.
- Chmod: default `000` / `---------`; owner/group/public checkbox mapping to octal and symbolic modes; command text; reversibility; 320px matrix and result fit.
- Add both specs to the existing Chromium Verify step and Main/API Studio ownership test. No new workflow lane.

No new URLs, guides, protected content edits, paid research, analytics/consent changes, AdSense action, DNS/Cloudflare setting or Production publication is included.

Baseline: 2026-12-08  
Parent review: methodology/digdevbox-global-review-2026-12-08.md  
Status: active evidence-led execution ledger; runtime changes and production actions retain their separate approval gates.

This backlog reuses the existing repository issues. It is not intended to replace Issues #57, #58, #59 or #64.

## Current Main execution checkpoint — 2026-12-09 (Math + Percentage test-only browser coverage)

Current Main before this batch: `f65943cbb3a208af85556784ded53d6f9ad5242e`. PR #459 (Math Evaluator post-freeze product brief) and PR #460 (Main / release-held branch status refresh) are integrated. PR #460 exact-head CI #48247411735 and Verify #48247411861 passed; post-merge Main CI #48247491619 and Verify #48247491694 also passed.

### Browser acceptance split from stale mixed-scope PRs

- **Math Evaluator:** add real-browser coverage using the current placeholder for common MathJS functions/constants, invalid-expression feedback and recovery, fractional output, empty state, and 320px overflow. Do not add the proposed visible/native input label; it changes rendered HTML and remains release-held.
- **Percentage Calculator:** add 320px keyboard switching across all seven modes, no-overflow assertions and expanded batch/sequential panel checks. The page component already has the selectors and no UI code change is needed.
- **Existing Verify lane:** Math Evaluator is added to the current Main Chromium test selection; Percentage Calculator is already part of that same selection. No new workflow lane.

The previous #458 exact head `1db8f436b2419122eeae2c668c262e6ab26d398b` completed CI #48246448560 SUCCESS and Verify #48246448553 SUCCESS, including the selected Chromium suite and artifact/output checks. The base was superseded by PR #459/#460 docs merges, so the tests are being replayed on the current Main and must pass fresh exact-head CI/Verify.

### Remaining release-held work

- **PR #448:** old Math Evaluator branch remains stale/diverged. Its browser acceptance is superseded by this test-only batch; the proposed native `Math expression` label remains separate and release-held.
- **PR #451:** retain release hold; it changes `scripts/build-seo.mjs` and the private generated build artifact. Preserve explicit Sitemap-membership vs. provider-indexation distinction, with indexation status `not_measured` absent a search-engine data source.
- **PR #452:** retain release hold for Numeronym Generator, ETA Calculator and Text Statistics rendered-markup/localization changes. Only its Percentage Calculator E2E test is extracted here; no Percentage Vue change is included.

S1′ protected copy remains frozen. No new URL, paid tool, analytics/consent change, AdSense action, DNS/Cloudflare production setting or Production publication is authorized by this test-only work.

## Execution checkpoint — 2026-12-09 (exact-head and branch-integrity refresh)

Current Main: `f65943cbb3a208af85556784ded53d6f9ad5242e`. Main push CI #48247491619 and Verify #48247491694 both completed SUCCESS; aggregate Verify build SUCCESS. This docs-only checkpoint records current release-held branch relationships.

### Existing quality batches, refreshed against current Main

| PR | Exact head checked | CI | Verify | Compare with current Main | Current action |
|---|---|---|---|---|---|
| #448 Math Evaluator accessible label + browser acceptance | `c387eee2b7ce293052b0cbad8bda5a1900ccbc70` | #48229053598 SUCCESS | #48229053610 SUCCESS | 2 ahead / 8 behind; diverged | Browser tests extracted to a test-only follow-up; native label remains release-held |
| #451 Guide Sitemap state semantics | `2551ebd7bec462c8124cbc0309096057c59d9468` | #48236475139 SUCCESS | #48236475099 SUCCESS | 2 ahead / 7 behind; diverged | Keep release-held; it changes `scripts/build-seo.mjs`, so do not merge/publish without the separate production-publication decision |
| #452 Existing-page mobile/accessibility acceptance | `232c76bb6a629384de230cf6aa9299c0b8dd1fbe` | #48240347329 SUCCESS | #48240347380 SUCCESS | 12 ahead / 7 behind; diverged | Keep release-held for UI changes; Percentage E2E test extracted into a test-only batch |

All three PRs are open and GitHub currently reports them non-mergeable. The listed green runs apply only to those exact commits; a rebase or changed head requires new exact-head CI and Verify. Do not merge by bypassing branch-integrity or release gates.

### Work already represented in this queue

- #448's Math Evaluator browser coverage is superseded by the current test-only batch; its visible input label remains pending separate release authorization.
- #452's Numeronym Generator, Text Statistics and ETA Calculator UI/browser work remains release-held; only its Percentage Calculator E2E test is extracted here, without corresponding UI changes.
- #451 separates generated guide routes, Sitemap inclusion/exclusion and search-engine indexation status in the private build artifact; the last state must remain explicitly `not_measured` unless a search-engine source is actually queried.
- Four missing P0 canonical-tool browser tests were already integrated via PR #444; reciprocal static HTML tool↔guide discovery coverage was integrated via #453; the `noscript` parser regression was integrated via #454.

### Next controlled sequence

1. Keep S1′ editorial changes frozen; do not use these technical PRs as implicit clearance to rewrite page copy.
2. Reconcile each open PR against current Main without force-push or stale stacked merges. Prefer one controlled branch-integrity pass, preserving each PR's separate acceptance scope.
3. For any rebased head, rerun CI and independent Verify on that exact head and inspect the actual browser evidence for #448/#452. For #451, inspect generated private build JSON and confirm there is no provider-indexation claim.
4. Keep production-output and rendered-markup changes release-held until the separate Production publication action is explicitly authorized. No DNS/Cloudflare environment, deployment, AdSense, analytics/consent or spend action is implied by this queue.
5. Continue with safe source/test/documentation SEO work that does not alter protected editorial content or public production behavior; avoid repeated low-volume analytics exports and sitewide audits.


## Execution update — 2026-12-09 (build-first technical continuity)

### Integrated on the current mainline
The latest verified Main commit is `0a435203d6ae0929d1b0d1d5d92751d156afd63a` (PR #432). The following SEO-related batches are already merged and have completed their exact-head CI/Verify gates and post-merge Main checks:

- PR #429: removed the stale “100+ free online developer tools” wording from the standalone noindex 404 fallback while preserving noindex/no-canonical/no-schema behavior.
- PR #430: documented the real locale/indexation boundary. English remains the default prerendered document; runtime Chinese switching does not create a separately crawlable Chinese URL set.
- PR #431: corrected internal-link graph parsing to count real anchors and exclude explicit `nofollow` links.
- PR #432: shared exact HTML start-tag/attribute parsing between internal-link and canonical/redirect gates, avoiding `data-href` / `xlink:href` false positives and embedded inert markup.

No sitemap expansion, protected editorial rewrite, production deployment, analytics-consent change, paid service or AdSense action was performed in these batches.

### Current implementation batch
Add a source-derived, private build inventory report and a hard membership check that makes the distinction between:
- prerendered static, tool and guide HTML;
- separately generated noindex app shells;
- guides included in or excluded from the sitemap by the existing quality gates; and
- actual sitemap URL count.

The check must prove that the sitemap exactly matches all static routes, tool routes and content-qualified guide routes, while excluding app shells and guides that did not meet the current inclusion rules. The generated report remains in `.build/`, outside `dist/`; its numbers are build-output counts, never Google-indexed page counts. Existing route, canonical, sitemap, structured-data and orphan gates remain strict.

Next after this control: continue safe, shared technical quality and accessibility work; prepare canonical tool/guide quality batches without modifying S1′-protected copy until authoritative clearance is present. Preserve the English-first single-URL indexation model; locale expansion and any production action remain separately gated.

## Execution update — 2026-12-09 (integrated technical controls and B3 count hygiene)

Main is now `a9e82580194b0aefcaddf3b68b1849a4940dec0c`.

### Integrated work

- PR #453, merge commit `bbfc01a6da0ed262b7b7e9888f765fbb43ab9b0f`: reciprocal initial-HTML tool↔guide discovery browser checks for four existing task pages (Numeronym Generator, Percentage Calculator, ETA Calculator and Text Statistics), plus exact Main-only API Studio lane classification for the discovery E2E file.
- PR #454, merge commit `a9e82580194b0aefcaddf3b68b1849a4940dec0c`: `noscript` raw-text handling in the shared generated-HTML scanner and regressions for active script extraction, href links, robots noindex and structured-data parsing; exact validation-only helper marked non-deployable.

### Exact-head and post-merge validation

| Change | Exact-head CI | Exact-head Verify | Post-merge CI | Post-merge Verify |
|---|---|---|---|---|
| PR #453 | #48240849962 SUCCESS | #48240850014 SUCCESS | #48242874486 workflow SUCCESS (CI lane skipped by classifier) | #48242874339 workflow SUCCESS; aggregate build SUCCESS |
| PR #454 | #48243246628 SUCCESS | #48243246459 SUCCESS (Main build, Chromium E2E and artifacts passed) | #48244688862 workflow SUCCESS (CI lane skipped by classifier) | #48244689400 workflow SUCCESS; aggregate build SUCCESS |

Post-merge Main validation lanes were skipped because these batches contain browser tests, validation helpers and Markdown documentation only. This is GitHub integration/build evidence; it is not a production deployment or live production crawl.

### B3 — source-count hygiene audit complete

Reviewed:
- `src/seo/route-inventory.ts`: route total is derived by iterating all registered route groups.
- `scripts/build-seo.mjs`: static, tool and guide counts are derived from `STATIC_ROUTES`, `TOOL_SEO_PAGES`, `GUIDE_ARTICLE_PAGES` and generated result arrays.
- `scripts/seo-build-inventory.mjs`: the private build report derives route/Sitemap partitions from supplied route groups and actual Sitemap paths.
- `scripts/seo-build-inventory.test.mjs`: small fixed counts are synthetic fixtures proving the formulas and exclusions, not production totals.
- `src/seo/guide-articles.test.ts`: fixed 3/4/5 counts assert specific article-only section structure, not the total number of routes/pages.
- `src/seo/route-inventory.test.ts`: five invalid path fixtures test rejection cases; they do not encode a current route count.

No stale fixed production totals such as 121 tools, 249 generated pages or 206 Sitemap URLs were found in these source/build controls. Keep the 116-guide novelty measurement dated 2026-10-17 and the earlier 9 / 1012 comment-count observation as historical baselines, not current inventory. No source count constant needed removal; B3 is complete as a verified no-change audit.

PR #452 remains release-held because it changes rendered existing-page markup and its branch is based on superseded Main. It requires a separate release decision and a fresh exact-head cycle before any merge decision.

No Production deployment/publication, DNS/Cloudflare environment change, analytics/consent change, AdSense action, paid service or spend occurred. S1′ editorial copy remains frozen.

## Owner direction — build-first SEO (effective 2026-12-08)

This section supersedes the earlier measurement-first ordering below. The owner clarified that DigDevBox is still being built and the current task is comprehensive SEO construction, not repeated analysis of a very small traffic sample.

- Do not request Bing Search Performance or Bing AI Performance exports, GSC exports, or other owner-prepared reports as a prerequisite to work.
- Do not make a low-volume query sample, an AI visibility report, an analytics event funnel or a fresh full-site audit a gate for implementation.
- Work from existing source architecture, actual product capability, archived six-video research, the SEO Growth Engineering Skill, existing SERP work and build/crawl checks.
- Prioritize technical SEO and source integrity, then page usefulness and intent alignment, internal discovery, information architecture, structured data, mobile usability, performance and accessibility.
- Respect the S1′ freeze: do not change protected page copy until authoritative clearance. Continue only safe shared-architecture and non-frozen tasks; prepare a cohesive page-quality batch for after clearance.
- Use existing free resources. No paid SEO tool, paid tracker, paid link, ad, promotion or other spend without separate explicit cost approval.
- Traffic and search reports are supporting diagnostics only. Reuse the current baseline and refresh it only when a concrete release/regression question makes it useful.

### Current build baseline

The exact-head Verify evidence recorded in Issue #64 comment #7516067324 reports 249 generated HTML pages (7 static + 121 tools + 121 guides) and 206 sitemap URLs. The sitemap includes 78 guides that pass the current shape and measured-novelty rules. This is build evidence, not a Google indexation count.

### Build-first execution order

1. Preserve and strengthen shared technical SEO controls without changing frozen page content.
2. Reconcile source/build inventory and remove stale count documentation.
3. Prepare and, after freeze clearance, execute a systematic quality pass across existing tool pages: real task promise, supported inputs/outputs, first-screen usability, precise metadata, worked examples, limitations, privacy/data flow and relevant tool/guide links.
4. Improve existing guide pages for independent explanatory value, examples, troubleshooting, content freshness and contextual links. Do not add pages or link volume by quota.
5. Refine homepage and directory discovery, category/task navigation and paths from discovery to successful tool completion when those surfaces are authorized for editing.
6. Maintain structured data, canonical/robots/sitemap parity, mobile performance, accessibility and post-build verification.
7. Review search data periodically after meaningful site changes; do not let low current traffic displace the build backlog.

## Execution update — 2026-12-08 (first-party data linked and read)

This update supersedes the earlier assumption that current GSC/GA4 data are unavailable. Full evidence and caveats are in `../live-evidence/2026-12-08-gsc-ga4-serp-baseline.md`.

| Track | Current state | Next gate |
|---|---|---|
| A1 GSC 28/90-day data | **DONE — initial snapshot read** for `sc-domain:digdevbox.com`; small query sample, 73 page rows over 90 days | Report www-main pages separately from subdomains |
| A2 Bing Webmaster | **DEFERRED — not a prerequisite**; November data remains historical | Do not request owner exports for current SEO work; use only as optional future diagnostics |
| A3 Search Console AI reporting | **OPTIONAL / DEFERRED**; report availability does not gate implementation | Revisit only when it informs a concrete decision; absence is not zero exposure |
| A4 indexing / URL examples | **PARTIAL** — 19 URLs inspected; seven primary www targets confirmed indexed, Text Statistics canonical record is stale (last crawl 2026-09-28), JSON Workspace is unknown to Google | Recheck only verified canonical targets and finish URL-level exports through #58/#59 |
| A5 analytics / event delivery | **DEFERRED** for the current SEO build phase; GA4 remains consent-limited and page_view-only | Do not add events or alter consent as a prerequisite; design instrumentation later if separately authorized |
| B1 route inventory | **DONE** — exact-head build reports 7 static + 121 tools + 121 guides = 249 generated HTML pages | Re-derive from registries on material route/inclusion changes |
| B2 homepage / sitemap comparison | **DONE** — 206 sitemap URLs = 7 static + 121 tools + 78 qualifying guides; 43 generated guides are not submitted in sitemap | Keep homepage/tool count tied to the source registry; never call 249 generated pages or 206 sitemap URLs “indexed pages” |
| C existing landing pages | **RERANKED** — Percentage Calculator remains the leading GSC impression candidate (224 impressions, 0 clicks over 90 days across URL variants); its current title/description already match the actual seven-mode capability | Hold copy until canonical-normalized post-recrawl data and current snippet evidence are available |

Important corrections:
- The Search Opportunity join matched 0 of 44 GSC pages to 3 GA4 organic landing-page rows. Its scores are not usable yet because the source host coverage, URL normalization and timezones differ.
- The current GA4 property includes nine web streams. Main-site reports must filter `hostName = www.digdevbox.com`; GSC main-site reports must filter the domain property to www URLs. Exclude Pages Preview hosts.
- The main-site consent script explicitly sends page views only after acceptance. Do not enable GA4 Enhanced Measurement, site search, or new key events without a separately reviewed event/consent design.
- The Percentage Calculator title `Percentage Calculator — 7 Modes` and current description already describe implemented calculation modes. Do not rewrite it solely because aggregate CTR is zero; visible query data are sparse and its canonical target is indexed.



## Execution update — 2026-12-08 (host-normalized page data and task/SERP fit)

The latest main-host-normalized report is in `../live-evidence/2026-12-08-gsc-ga4-serp-baseline.md`.

| Track | Refined state | Decision |
|---|---|---|
| A1 GSC | **DONE — host/path normalized**; current 28d 3 clicks / 30 impressions across 21 main-site URL families; prior 28d 1 / 15 across 11; 90d 5 / 357 across 41 | Keep both apex + www rows, exclude subdomains, normalize to www canonical path; small samples only |
| A2 Bing | **BLOCKED / not refreshed** | Retain dated November evidence; no unsupported current Bing claims |
| A3 AI Search reporting | **TO_VERIFY** | Check actual property/report availability; no zero-exposure inference |
| A4 indexing | **PARTIAL, clarified**; JSON Workspace = discovered-not-indexed; Text Statistics alternate canonical to non-www with last Google crawl 2026-09-28, before 2026-11-19 source-host change | Monitor post-migration Google recrawl; no page rebuild or bulk indexing |
| A5 measurement | **PARTIAL**; GA4 4 organic sessions / 2 users / 0 key events for 2026-11-08..12-05; 181 page views in 10 main-host all-channel rows; consent code page_view only | Main-host/path normalization; define event contract separately without weakening consent |
| B1/B2 technical counts | **PARTIAL**; 121 tools and seven static routes are source-confirmed; homepage and directory both render 121; one noindex app route excluded. Exact current guide count and deployed sitemap total are not freshly verified | Read exact generated artifact from a full current build before correcting count comments |
| C existing pages | **RERANKED** by current GSC + task SERP fit | Numeronym first candidate for bounded content review; Percentage Calculator hold; ETA keep software/build task positioning; Regex defer broad SEO rewrite |

### Page-specific decisions
- **Numeronym Generator:** 12 main-site impressions/0 clicks over 90d across URL variants; visible `numeronym` query around positions 6–8.5. SERP has definition plus dedicated-generator intent; existing single page already supports both generation and lookups. Keep current canonical; no new definition page. Next authorized editorial review: make the definition and generator action immediately clear in first-screen copy.
- **Percentage Calculator:** 224 impressions/0 clicks; current seven-mode title/description match product features. Hold snippet while query sample remains tiny.
- **ETA Calculator:** broad ETA SERP is travel/maritime; product is software-build/CI/migration/batch completion-time estimation. Retain `ETA Calculator — Software Build & Task Completion`; do not chase travel queries.
- **Regex Tester:** 12 impressions and page rank around 78 in 90d; crowded SERP. Keep explicit JavaScript flavor; no broad copy-only rewrite without a product/long-tail opportunity.
- **JSON Workspace:** Google now reports Discovered — currently not indexed, rather than unknown. Homepage featured task, JSON cluster and generated sitemap source all include the route; current targeted crawl is 200 / one H1 / 1,126 words. Monitor a later Google fetch; do not recreate or bulk-submit.

### Technical / analytics corrections
- The GSC connector's strict www-only filter omitted main-host non-www rows. Correct main-site reporting is both `digdevbox.com` and `www.digdevbox.com`, excluding subdomains, then canonical path normalization.
- The automated Search Opportunity join still matched zero rows. It is not a usable priority score; only homepage has an obvious path overlap in the manual view. Timezones also differ.
- Text Statistics' Google-selected non-www canonical was last crawled 2026-09-28. Repository source aligned the canonical host to www on 2026-11-19 (commit `abbbecc6516c77c4b9c783c431fadb8756ed2be5`). Wait for a fresh post-change Google crawl before remediation.
- Do not use the 210-URL November sitemap as a current count. The source derives tool/static entries and applies a guide novelty gate; exact fresh generated total is still unknown.

## Track A — Optional supporting measurement (deferred during construction)

| Order | Work | Evidence/input | Completion condition |
|---|---|---|---|
| A1 | Reuse the dated GSC/GA4 baseline already in this repository | Exact property scope, host normalization and reporting windows | Keep figures labelled BASELINE; no refresh required before implementation |
| A2 | Bing Webmaster Web/AI reports | Owner-side CSV/XLSX only if later useful and volunteered | Optional diagnostics only; do not request exports or block construction |
| A3 | Search Console AI reporting views | Property UI when naturally available | Optional context only; absence is not interpreted as zero exposure |
| A4 | Targeted index/URL inspection | Only when a release or concrete crawl/index anomaly needs resolution | Resolve the exact URL and intended state; no bulk export exercise |
| A5 | Analytics/event delivery | Existing consent-limited configuration | Deferred; no consent weakening or measurement infrastructure change without separate approval |

Low traffic is expected at this stage and is not a reason to pause SEO construction. Reuse existing verified evidence; do not repeat full reports merely to restate small samples.

## Track B — Technical SEO and source integrity

| Order | Work | Completion condition |
|---|---|---|
| B1 | Route inventory and sitemap counts | **DONE** — exact-head build evidence is 249 generated HTML pages / 206 sitemap URLs |
| B2 | Route/canonical/sitemap/app-shell parity | Existing build gates validate uniqueness, slash normalization, noindex app-shell exclusion and sitemap inclusion rules; retain these as hard checks |
| B3 | Remove stale hardcoded page-count comments in source/tests | **DONE — source audit found no stale production route-count constants to remove; retain explicitly historical measured samples and synthetic test fixtures.** |
| B4 | Reuse and selectively improve crawl/build gates | No repeated full audit; add a regression test only for a concrete unguarded failure mode |
| B5 | Reconcile Issue #58/#59 URL-level findings | Only evidenced URL changes; preserve intentional redirects/noindex/canonical states |

## Track C — Improve existing landing pages

Do not gate these tasks on low-volume traffic exports. While the S1′ freeze remains in force, do not edit protected page content. Prepare implementation briefs from actual tool capability, existing keyword/SERP research and the Skill; after authoritative freeze clearance, execute cohesive batches across the current canonical pages rather than waiting for a large traffic sample. Candidate set from existing evidence, not a ranking forecast:
- Percentage Calculator: verify current snippet/query performance after the seven-mode production release.
- Basic Auth Generator and Safe Links Decoder: refresh Bing queries and current snippets before any edit.
- Numeronym Generator, ETA Calculator, Text Statistics and IP Locator: rerank from current query/page data.
- Regex Tester, JSON Formatter/Workspace, JWT/Auth and API testing: match the real query family to the actual product workflow.

For every page, require product-fact lock, SERP evidence, one canonical target, tested examples, limitations/privacy, contextual internal links, event definition and release gate.

## Track D — Editorial assets and authority

- Forge Notes: retain guides only where the guide answers an independent task, has examples/troubleshooting or original tests, and connects to a relevant tool.
- DigImg: strengthen reproducible compression comparisons with explicit image corpus, settings, byte counts, SSIM method and scope.
- Main tools: consider public documentation, API examples and workflow references only when a useful working asset exists.
- Community: contribute genuinely useful answers; no mass posting or paid/automated links.

## Track E — International readiness

Geek Typing remains technical-health-only for the US/EU growth plan until English content, page metadata, locale routing, canonical/hreflang and the product UX are complete. Do not roll out additional languages based only on translated keyword lists.

## Stop conditions

- No real task or SERP support → NO_BUILD.
- Product does not support the promise → improve product before SEO copy.
- Existing URL already serves the intent → update/merge before creating another.
- GSC totals without URL detail → do not perform bulk indexation changes.
- Events are not consent-compliant or verifiable → do not use them as a growth KPI.
- No fresh measurement → do not present historical rankings or clicks as current.

## Cadence

Run build-first work from Track B and the existing source architecture. Keep Track A deferred and optional. Prepare Track C page-quality batches while S1′ is frozen, then execute after clearance. Work in coherent batches with focused tests and one required CI/Verify cycle; do not run repeated audits or trigger workflows for tiny edits. Track D and E remain selective, no-cost and product-readiness-gated.


## Execution update — 2026-12-09 (source-count hygiene and page-quality preparation)

### Mainline baseline refreshed

The current mainline includes the following verified technical SEO work:
- PR #433: shared actual-element scanning for canonical links, robots metadata, JSON-LD scripts and tool markers; adversarial comment/raw-text/template fixtures.
- PR #434: source-derived build inventory and exact Sitemap membership validation; acceptance evidence is in `methodology/acceptance-2026-12-09-route-inventory.md`.
- PR #436: SEO Growth Engineering Skill v1.0.2, including the generated-HTML assertion-integrity rule.
- PR #437: SEO README and durable route-inventory acceptance record.
- PR #439: exact-one-real-robots-meta validation for the retained legacy archive, preserving `noindex,follow` fail-closed behavior.

PR #441 merged to Main as `7a9a44e1279e4a61fe79c15666951b7094665afc`. It rejects percent-encoded dot segments, encoded separators, literal backslashes and malformed percent escapes in both route-inventory validators. Exact-head CI #48206639191 and Verify #48206639154 succeeded. Post-merge Main CI #48207899192 and Verify #48207899210 both completed successfully on Main SHA `7a9a44e1279e4a61fe79c15666951b7094665afc`. This closes the route-safety integration validation; it does not constitute a production deployment.

### Numeronym Generator — prepared, not authorized for copy changes

The post-freeze review brief is stored at `docs/seo/briefs/2026-12-09-numeronym-generator-post-freeze-review.md`. It records tested capability boundaries, the existing canonical URL, the relationship between explanatory and generator intent, the title lock, source references and a bounded first-screen review checklist. The decision is to improve the existing canonical page only after authoritative S1′ clearance; no new URL is proposed.

Do not edit the page title, H1, description, body text, FAQs, examples, links or indexability from this brief while the S1′ freeze remains active. This document is preparation, not clearance.

### Unchanged release boundaries

No sitemap expansion, locale URL activation, production deployment, Cloudflare/DNS configuration, analytics/consent change, AdSense review, paid SEO service or spend occurred in this batch. Keep all such actions separately gated.

## Execution update — 2026-12-09 (P0 core-tool browser acceptance)

The route-aware P0 source inventory recorded in Issue #64 identified four existing canonical tool routes that did not yet have a feature-level Playwright browser spec: /json-prettify (implemented under src/tools/json-viewer/), /password-generator, /uuid-generator and /regex-memo.

This batch adds one focused Playwright spec for each existing route and wires all four into the Main Chromium acceptance step in .github/workflows/verify.yml:
- JSON Prettify: valid formatting, invalid-input feedback and recovery, sort-key and indentation options, copy action, responsive width.
- Password Generator: 8/128 length boundaries, enabled character-class behavior, empty-character-set behavior, refresh/copy and mobile width. The existing service unit tests remain the deterministic source-level checks.
- UUID Generator: v4 batch format/quantity, refresh/copy, NIL output, standard DNS namespace v3/v5 test vectors, invalid namespace feedback and mobile width. No stochastic uniqueness assertion is added.
- Regex Memo: semantic section headings, reference tables, MDN/RegExplained links and 390px/320px layout. It remains a static reference page; no calculator interaction is implied.

The Verify workflow also uploads the responsive screenshots generated by this P0 suite for review. These tests check the real rendered tool behavior and browser layout; their presence does not establish indexing, rankings, traffic or conversion.

S1′ remains frozen: this batch changes no title, H1, description, guide copy, route, canonical, internal-link destination, Sitemap membership or indexability directive. No production deployment, Cloudflare/DNS change, consent/analytics change, AdSense action, paid SEO service or spend is included. Required merge gates are exact-PR-head CI and Verify, followed by post-merge Main validation.


## Execution update — 2026-12-09 (production deployability false-positive correction)

### PR #444 integrated

PR #444 merged to Main as `d2660b665c7ec37c8cb0cefd1ff3604e27a7c42b`.
- Exact-head CI and Verify succeeded.
- Verify's Main browser suite completed **229/229 Chromium tests passed**; the P0 responsive screenshot artifact and production build artifact were uploaded.
- Four first-party browser specs now cover JSON Prettify, Password Generator, UUID Generator and Regex Memo.
- S1′ remains frozen; this batch added tests and workflow wiring only, not page-copy, route, canonical, Sitemap or indexability changes.

### Release-classifier false positive found in the subsequent Main hooks

The automatic post-deploy smoke / production crawl triggered by the merge classified the following non-runtime changes as deployable:
- `docs/seo/methodology/next-execution-backlog-2026-12-08.md`
- four new `src/tools/*/*.e2e.spec.ts` files
- `scripts/workflow-action-runtime.node-check.mjs`

The exact Verify commit `d2660b6` therefore entered a Cloudflare deployment wait even though no website page or build input changed. Earlier `212a383` production checks also exposed the missing `docs/seo/**` exclusion. This is a deployment-boundary classifier defect, not evidence that the live site content is broken. The current automatically-triggered wait jobs are tied to the already-classified old commit and cannot be corrected retroactively by a later classifier change.

### Corrective batch opened from current Main

The follow-up adds:
- explicit `docs/seo/**` non-deployable scope, without excluding all `docs/**`;
- a narrow source-tree suffix rule for `.test.*`, `.spec.*`, `.e2e.*` and repository `.node-check.*` files under `src/` and `scripts/`;
- positive controls proving real Vue pages, route registries, SEO build scripts, locales, headers and unknown future source paths remain deployable.

The classifier remains fail-closed for unknown non-test paths. This is repository release-classification logic only; it does not configure Cloudflare Pages Build Watch Paths, invoke a deployment or alter production settings.

Pending: exact-head CI and Verify on the corrective PR, then merge only after both succeed and the PR remains mergeable. Post-merge checks must confirm docs/test-only paths skip deployment waiting while real page/build paths still require it.


## Execution update — 2026-12-09 (non-runtime deploy-classifier correction integrated)

### PR #446 merged and exact-head validation completed

PR #446, **fix(ci): skip SEO docs and source-only tests in production deploy gates**, was squash-merged to Main as `48077c2fc9137643803811423b018ad0269cef77`.

- Exact PR head: `e15d190cb3e148386113df76b2b5d2962d29b283`.
- PR-head CI #48215241012: SUCCESS.
- PR-head Verify #48215241036: SUCCESS.
- Main push CI #48224025202: SUCCESS.
- Main push Verify #48224025152: SUCCESS.
- Main Verify's documentation/test-only classification completed successfully; full Main production-build validation and API Studio validation were correctly skipped for this non-runtime file set.

### What changed

- `docs/seo/**` is explicitly non-deployable without excluding unrelated `docs/**`.
- Source-tree test-only suffixes (`.test.*`, `.spec.*`, `.e2e.*`, `.node-check.*`) are excluded from production deployment classification.
- Real Vue tool pages, SEO route registries, SEO build scripts, locale files, public headers and unknown source paths remain deployable; unknown future paths still fail closed into deployment validation.
- The merge touched only this backlog document, `scripts/lib/site-file-classifier.mjs` and its test. It did not change rendered page HTML, public routes, title/H1/description, canonical, robots, Sitemap, locale delivery, Cloudflare configuration or production settings.
- No production deployment/publishing was initiated by this batch.

### Remaining boundary and next action

- PR #443's legacy HTML metadata transform remains OPEN. Its prior exact-head CI/Verify passed, but it is based on the earlier Main SHA `212a383`; it must be rebased onto current Main and revalidated before any integration decision. It changes the legacy build output and remains separately gated by production-release authorization.
- The S1′ editorial freeze remains in force. Numeronym and other page-quality briefs are preparation only, not clearance to edit protected copy.
- Continue with safe shared technical quality, test coverage and documentation. Keep source/build changes that alter production output in a release-held PR until the separate production action is authorized.



## Execution update — 2026-12-09 (production crawl scope aligned to DigDevBox)

### Confirmed issue and correction

The scheduled/manual SEO crawl previously defaulted to all nine portfolio properties, while the current owner instruction and this Issue #64 workstream cover only `yqh-core/dev-tools` / `www.digdevbox.com`.

This batch changes the operating default:
- Scheduled crawls select **Main DigDevBox only**.
- Manual dispatch defaults to **Main DigDevBox only**.
- A manual `site_scope=all` choice explicitly opts into the existing nine-site, read-only portfolio crawl.
- Unsupported scope values fail closed rather than widening or silently returning no sites.
- Changes to the crawl workflow orchestration trigger a Main-only read-only verification; changes to the shared crawler quality-gate implementation retain the full nine-site verification because the same gate applies to every selected property.
- Main application deployable changes still wait for the exact Main Cloudflare deployment and then crawl Main only.

This is an automation-scope correction in `yqh-core/dev-tools` only. It does not modify sibling-site content, code, DNS, Cloudflare configuration, deployment behavior, analytics consent, S1′ page copy, URLs or Sitemap entries. No scheduled/manual crawl is being launched by this PR.


## Execution update — 2026-12-09 (static HTML internal-link discovery regression)

### Scope

A new browser-request regression checks the HTML response before client JavaScript executes:
- Homepage `/`: server-rendered anchors to `/tools/` and `/json-workspace/`.
- JSON Workspace `/json-workspace/`: JSON workflow link to `/json-prettify/` and related-tool link to `/json-diff/`.
- JSON Workspace guide `/guides/json-workspace/`: breadcrumb link back to `/json-workspace/`.

The test fetches the built route using Playwright's API request fixture and parses the response with jsdom without enabling scripts or loading external resources. It inspects actual `a[href]` elements, not hydrated browser DOM, template source, or string matches that could be satisfied by scripts/comments.

### Technical and editorial boundary

This batch changes only the Chromium Verify test list, the new E2E spec, and this backlog entry. It does not change page templates, page copy, title/H1/meta description, route registry, canonical, robots, Sitemap, locale, analytics/consent, or production deployment settings. S1′ editorial copy remains frozen. A successful test proves only the specified initial-HTML links are present; it does not claim Google indexing, rankings, or traffic.


## Production validation — 2026-12-09 (Main-only crawl after PR #449)

Workflow: [SEO production crawl audit #48228686489](https://github.com/yqh-core/dev-tools/actions/runs/48228686489), exact Main Verify commit `42f50f87698a7b4694f05a56aad3a5aea7650533`; report artifact: [seo-crawl-main](https://github.com/yqh-core/dev-tools/actions/runs/48228686489/artifacts/16249452635).

- Detection selected `site_scope=main` (one site); the deployment-wait job received `WAIT_FOR_DEPLOY=false`. This was a read-only inspection of the already-running production site, not a deployment or release.
- SiteOne visited 260 URLs: 260 HTTP 200, zero 404, zero redirect hops, zero crawler transport errors, zero accepted false positives. 26 cross-host URLs were intentionally skipped by the Main-only host scope; these are not counted as broken links.
- The Main production crawl and its quality-gate job both passed. The gate confirmed title, meta description and canonical on indexable pages, with no missing titles/descriptions/canonicals and no duplicate-title threshold breach. SiteOne's report scored SEO 10.0/10, Performance 10.0/10, Accessibility 9.2/10, Security 8.5/10, Best Practices 8.5/10 and overall 9.2/10. These are crawler diagnostics, not Google indexing, ranking or traffic metrics.
- The crawler also lists 40 titles outside its recommended 10–60 character band and 35 descriptions outside 50–160 characters; it finds one duplicated description string across two pages. Those are review candidates only. S1′ title/H1/meta/editorial copy remains frozen; do not rewrite copy from crawler heuristics without a separate content-release decision.

### Findings to investigate without automatic production changes

1. SiteOne reports two broad header warnings across 251 HTML pages: `Access-Control-Allow-Origin: *` and a CSP containing `'unsafe-inline'` (502 warning hits total). The report does not establish an exploitable vulnerability. Review the actual public-resource/CORS needs and CSP inline-script dependencies before proposing any header change; this requires a separate deployment review.
2. SiteOne marks Brotli unavailable on 251 pages, but the independent edge probe in the same workflow recorded `HTTP 200`, `Accept-Encoding: br`, `Content-Encoding: br` for the homepage. Treat the crawler result as a measurement discrepancy until representative HTML routes and hashed JS/CSS assets are checked; do not alter Cloudflare compression settings based on this warning alone.
3. Accessibility findings include one unlabeled form input on `/legacy/` (the route is served with `X-Robots-Tag: noindex, follow`), two non-clickable phone-number occurrences on the phone-parser guide, and a missing-main-landmark warning. Triage the real user-facing impact and distinguish legacy/noindex surfaces from indexable product pages before editing.
4. WebP/AVIF warnings indicate that this crawl found no such image resources. They are not a reason to invent decorative images for a utility-first product; revisit only when meaningful image assets are introduced.

The crawl is a technical baseline and bounded issue-finder. Its successful gate does not convert the diagnostic warnings into a publishing authorization, and it does not justify repeating analytics/traffic audits while site usage is still low.

## Execution update — 2026-12-09 (representative canonical tool↔guide static links)

The existing Chromium static-HTML discovery spec already proves:
- Homepage → Tools directory / JSON Workspace.
- JSON Workspace → JSON Prettify workflow / JSON Diff related-tool route.
- JSON Workspace guide → its canonical tool route.

This batch extends the same initial-response, no-script jsdom check to four representative existing canonical task pages:
- Numeronym Generator ↔ its generated guide.
- Percentage Calculator ↔ its generated guide.
- ETA Calculator ↔ its generated guide.
- Text Statistics ↔ its generated guide.

For each pair, the test checks the real rendered `.dd-tool-guide-article a[href]` entry from the tool page and the real `article > nav a[href]` breadcrumb from the guide. These four guide records are source-backed in `src/tools/guides.en.ts`; each has at least two steps and an example or notes, satisfying the existing generated-guide shape rule. No page is added.

The new cases are added to `src/pages/static-html-discovery.e2e.spec.ts`, which is already selected by the existing Main Chromium Verify lane. No workflow lane or runtime template change is needed. This is browser regression coverage for those eight URLs only; it does not claim crawler discovery beyond the tested anchors, Google indexing, ranking or traffic. S1′ copy, page metadata, route registry, canonical, robots, Sitemap, locale, analytics/consent, production configuration and deployment remain unchanged.

### Verify scope efficiency

The classifier also recognizes `src/pages/static-html-discovery.e2e.spec.ts` as one exact Main-only browser test. It skips the independent API Studio validation lane for this file while preserving fail-closed behavior for all other unknown `src/pages/**` paths. The exact-path regression is included in `scripts/classify-docs-only.check.mjs`; this avoids spending a second product's full build/E2E lane on a Main-only static-link test without broadening the allowlist.

## Execution update — 2026-12-09 (noscript raw-text handling in generated-HTML validators)

### Verified source gap

The shared `scripts/html-href-attributes.mjs` scanner already ignores comments, script/style and other raw-text elements, and nested inert template content. It did not include `noscript` in its raw-text element set. In normal `text/html` parsing with scripting enabled, the HTML Standard treats `noscript` contents as text; markup-looking strings within it must not be counted as active metadata, canonical links, navigation anchors or JSON-LD scripts. The parser's prior behavior could therefore produce false positives for a malformed or adversarial generated HTML fixture.

Reference: [WHATWG HTML Standard — parsing in the body with scripting enabled](https://html.spec.whatwg.org/multipage/parsing.html#parsing-main-inbody).

### Change and regression coverage

- Add `noscript` to the scanner's raw-text element set and document the parser's scripting-enabled `text/html` assumption beside the implementation.
- Extend helper tests so a script, meta noindex directive, link and anchor inside `noscript` do not become active elements; ordinary active elements outside it remain discoverable.
- Extend `inspectStructuredDataOutput` integration coverage with fake canonical, robots, tool marker and invalid JSON-LD inside `noscript`; the valid generated tool document must still pass.
- Add the exact scanner helper path to the production deployability classifier's non-deployable allowlist. It is imported by SEO build/crawl validation and does not generate site assets. Unknown non-test scripts/build paths remain deployable by default; add an exact regression for this helper.

### Boundaries

This is parser/validator/test and engineering-documentation work only. It does not modify generated page markup, title/H1/description, page copy, URL registry, canonical, robots, Sitemap, locale, analytics/consent, Cloudflare/DNS/production settings or any paid service. S1′ editorial freeze remains unchanged. The existing CI and Verify workflows remain the required exact-head gates; no new workflow lane is added.

## Execution update — 2026-12-09 (Percentage / ETA / Text Statistics post-freeze briefs)

Prepared `docs/seo/briefs/2026-12-09-percentage-eta-text-statistics-post-freeze-review.md` against the current source-of-truth set for three existing canonical routes:

- Percentage Calculator: seven compute modes, batch rows, CSV/TSV, browser-local history and the sequential adjustment workflow; denominator/reverse-rate/percentage-point constraints are recorded.
- ETA Calculator: known-rate or manually observed throughput, remaining-work estimate, buffer, planned pauses, continuous or weekday windows, device-timezone behavior and deadline pace; live telemetry, travel routing and holiday calendars are explicitly out of scope.
- Text Statistics: Unicode/encoding metrics, locale segmentation, custom character budget, top-term denominator, English-only stop-word filter and estimated reading/speaking times; search-volume/SEO-score claims and perfect legacy-browser CJK segmentation are explicitly excluded.

The existing keyword-map ownership and title locks are retained. No keyword, URL or task-cluster change is proposed. No fresh SERP claim is made; a dated SERP/task-format review is required after S1′ clearance before any query ownership, title or page-format change.

Status: **PREPARED / NOT AUTHORIZED FOR PAGE-COPY EXECUTION**. No protected content, metadata, route, canonical, robots, Sitemap, app code or production setting changed. No new URL, spend, AdSense action or analytics/consent action occurred. The held PR #452 label/layout corrections are not treated as Mainline features.

## Execution update — 2026-12-09 (Math Evaluator post-freeze product/page review)

Prepared `docs/seo/briefs/2026-12-09-math-evaluator-post-freeze-review.md` for the existing `/math-evaluator/` route.

- Main UI uses MathJS `evaluate` and returns empty, successful-result or invalid-expression states. It recalculates on expression changes and has no separate Evaluate button, result trace or graph.
- The current EN guide says “or after you click evaluate”; this conflicts with the live-computation component and is recorded as a post-clearance copy reconciliation item.
- Keyword map entry is `math expression evaluator`, compute, P2, high competition and `landed: false`. This is candidate mapping state only, not indexation or demand evidence.
- The current math task cluster contains Math Evaluator and Percentage Calculator.
- PR #448 adds a visible/programmatic expression label and E2E acceptance. Exact CI #48229053598 and Verify #48229053610 succeeded on that historical head, but the branch is 2 ahead / 6 behind current Main, diverged and non-mergeable. Rendered-markup change remains release-held.

Decision: keep the existing canonical route; do not expand SEO copy or create scientific-calculator, graphing, symbolic-algebra or equation-solving pages. Product/intent validation and a fresh dated SERP review are prerequisites after S1′ clearance. No copy, title, keyword-map, cluster, route, canonical, robots, Sitemap, app code, production setting or spend changed.

## Execution update — 2026-12-09 (documentation integration closeout and Math Evaluator brief)

- PR #455 synchronized the #453/#454 integration evidence and B3 source-count audit. Exact CI #48244989027 and Verify #48244988845 succeeded; post-merge CI #48245061729 and Verify #48245061406 succeeded.
- PR #456 added the existing Percentage Calculator / ETA Calculator / Text Statistics post-freeze brief. The final head `177a6f8110c17552c8d15a2ebe7dbae43ccd8cba` was reconciled to Main `45cb8a71c3fe82e5eb227da2599c8d29441efcec`, then exact CI #48245993657 and Verify #48245993633 succeeded. Merge `778fc722db4968611a3d565f4d9b4cc14c65ce94`; post-merge CI #48246093369 and Verify #48246093693 succeeded.
- A source-backed Math Evaluator post-freeze brief is prepared in `docs/seo/briefs/2026-12-09-math-evaluator-post-freeze-review.md`. It records the P2/high-competition candidate-only map, live-computation vs. non-existent Evaluate button guide mismatch, and PR #448's stale/release-held accessible-label proposal. It recommends product/intent validation before any content landing; no new route, keyword map entry or copy edit.
- PR #448 remains 2 ahead / 6 behind Main, diverged; PR #451 2 ahead / 5 behind; PR #452 12 ahead / 5 behind. Their historical green runs are not current-head evidence and their release gates remain separate.

All three post-freeze briefs are preparation only. S1′ protected copy remains frozen; production publishing and page-output changes remain separately gated.

## Execution update — 2026-12-09 (Math Evaluator brief integrated and branch counts refreshed)

- PR #459, exact head `9f6ada92fecdd225df278edb9185b04d340775b8`, base `778fc722db4968611a3d565f4d9b4cc14c65ce94`, merged as `93392f325ab0e3b293a6a61a193f88e3b111e50e`.
- Exact-head CI #48247037307: workflow SUCCESS (CI lane skipped by Markdown-only path classification). Verify #48247037277: workflow SUCCESS; aggregate build SUCCESS; application lanes SKIPPED.
- Post-merge CI #48247123758: workflow SUCCESS; post-merge Verify #48247123695: workflow SUCCESS; aggregate build SUCCESS; app validation lanes SKIPPED for docs-only scope.
- The Math Evaluator brief records current live-expression behavior, the outdated guide wording “or after you click evaluate”, P2/high-competition candidate-only map state, current math-cluster membership and PR #448's stale/release-held accessibility proposal. It recommends product/intent validation first, not immediate copy expansion.

Refreshed current Main branch comparisons using `main...PR-head`:
- #448: 2 commits ahead / 7 behind Main; diverged.
- #451: 2 commits ahead / 6 behind Main; diverged.
- #452: 12 commits ahead / 6 behind Main; diverged.

These branches remain open and non-mergeable. Historical green checks apply only to their listed exact heads. Any future reuse requires rebase/reconciliation, fresh exact-head CI/Verify and the separate release decision. S1′ content freeze and Production publication boundaries are unchanged.


## Execution update — 2026-12-10 (re-based guide Sitemap policy semantics)

Current Main inspection reconfirmed that `.build/guides-index-policy.json` still used `indexed` for locally selected Sitemap members. That is a misleading provider-indexation label: the build does not query Google or Bing. The correction is replayed on current Main `b79f9b9aff784602e1fbc549b8d65f213e3c7d6c` as a bounded private build-artifact schema change.

- Rename the ignored sidecar to `.build/guides-sitemap-policy.json`.
- Record `guides.generatedUrls`, `guides.includedInSitemap`, and `guides.excludedFromSitemap` separately.
- Record `searchEngineIndexation.status = not_measured`; no Google/Bing state is inferred from the Sitemap.
- Keep the policy constructor pure and test full route partitioning, duplicate/unknown URLs, invalid thresholds and the not-measured state.
- Keep the artifact outside `dist`; rendered HTML, sitemap.xml, route registry, canonical, robots and page content are unchanged.

This is a build-output evidence correction, not a live indexation fix. Fresh exact-head CI/Verify and generated-output checks are required. No production deploy or Google indexing request is part of this change.
