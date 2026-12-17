# DigDevBox SEO continuation — 2026-12-17

Repository: `yqh-core/dev-tools`  
Base Main: `2fdaf98b7463cd5a777c62063b71c633db633b32`  
Scope: main site only.

## Work

- Re-read the in-repository SEO Growth Engineering Skill v1.0.3, DigDevBox profile/constraints, v1.1 operating model and the current Mainline checkpoint.
- Confirmed the current application Main is `9543792c4444ab3e7972369012db07ebea3dd672`; verified Production marker `48c6a6780732d19478db77d46b1fb8301f4abf1e` is a proven non-deployable descendant. The current Production crawl and Random Port Generator browser acceptance are already recorded in Issue #64 and the Dec 16 checkpoint; they were not rerun.
- Preserved the known production crawl status: 260 URLs, 257 HTTP 200, zero 404/redirects, three crawler transport timeouts. The three timed-out guide URLs remain TO_VERIFY as transport observations, not page failures.
- Inspected the existing .htpasswd route and found a source-confirmed preset credential (`admin / myPassword`) which could be emitted by the default Generate action. It also confirmed both password inputs used the reusable input component's default visible-text type instead of its existing password mode. The acceptance record scopes the remediation to this existing route.
- Identified an existing shared rejection-sampling helper (`src/utils/secureRandom.ts`) and reused it for APR1 salt character selection instead of keeping direct modulo selection.
- Switched both password-entry controls to the existing masked `type=password` component mode; no new password-input component or dependency was introduced.
- Added browser regressions for empty initial credentials, fail-closed generation and masked generated/verification password fields.

## SEO and product impact

This is an existing-route trust/correctness fix that protects the usefulness of a security-related developer utility. It creates no new URL or search target and does not attempt to manipulate rankings with copy changes.

No titles, H1s, descriptions, guide text, protected S1-S12/S1′ copy, keyword records, route registry, canonical, robots, Sitemap, locale or internal-link graph changed.

## Commercialization

All tools and capabilities remain free/local-first. Organic Search remains the acquisition path; AdSense remains BLOCKED / UNKNOWN pending owner-side Sites/Policy Center/CMP evidence under Issue #196. No paid tier, paywall, ad placement, Auto ads, AdSense review request, CMP/consent change, analytics setting or publisher-account action occurred.

## Validation and release

- Source and test changes are recorded on the candidate branch. The first candidate CI exposed one import-order lint error; this was corrected and the latest candidate then also added masked password fields. The earlier failure is not evidence about the current head.
- The first exact-head Verify built the application successfully but exposed an outdated 390px E2E setup that relied on the removed preset account (it only filled a second row, leaving row one invalid). The regression now fills the initial row as a real user does; no production product logic change was required.
- Re-run exact-head CI / independent Verify after this E2E correction; merge remains blocked until both are terminal SUCCESS.
- Production deployment and live task acceptance: NOT CLAIMED.
- No manual workflow dispatch, GSC, GA4, Bing performance, traffic, ranking, ad-performance or revenue query.
- No DNS, Cloudflare, Pages, Worker, secret, billing or Production setting changed.

## Next

Complete exact-head PR CI/Verify on the final PR head, merge only if both pass and mergeability is confirmed, then verify post-merge CI/Verify. Keep Production release as a separate automated gate; no manual deployment.


## Follow-on continuation after PR #609 — 2026-12-17

### Mainline and Production

- Reconciled application Main to fed3a71df3fdce8c1ea011e0fe8797ae19075d33 after PR #609 (Unit Converter linear-conversion overflow correction).
- Post-merge Main CI #50045361097 and Verify #50045361055 succeeded. Production Smoke #50045420446 succeeded for the exact deployed revision.
- Production crawl #50045420387 is **not accepted as a successful quality-gate run**: the first attempt uploaded an incomplete 278-byte artifact after an intermittent asset 404; the successful retry produced a full 167,653-byte report, but the downstream gate downloaded the stale first artifact and failed because reports/main.json was absent.
- PR #611 isolates the workflow defect with overwrite: true on the existing slug-specific artifact. Exact-head CI #50048453002 passed; independent Verify #50048453104 was still in progress. The intended post-merge acceptance is a fresh Main-only Production crawl whose gate consumes the final per-slug artifact and reaches terminal success.

### Percentage Calculator follow-up

- Inspected PR #610's exact-head CI log. The only CI failure was ESLint's unused-imports/no-unused-imports error for an unused calculatePartToWhole import in src/tools/percentage-calculator/percentage-calculator.batch.ts; the rest of the lint output consisted of warnings.
- Removed only that unused import in commit dbe032d2200b3655897e42d5d26a7e8c4c68e22d on the existing PR branch. New CI #50050606448 was in progress and Verify #50050606454 was pending. The previous head's failure is not evidence about this corrected candidate.
- The numerical acceptance scope remains the existing Percentage Calculator only; no SEO page metadata or protected copy changed.

### SEO and monetization boundaries

- Reconfirmed the Google people-first, crawlable-link and spam-policy guidance against the current official Search Central pages. No new page, guide, keyword, locale URL, schema, internal-link filler, Sitemap or lastmod timestamp was added.
- Reconciled the 2026-12-07 Sitemap lastmod change: only a significant and verifiably accurate page update is eligible; timestamps with a time component need the W3C Datetime timezone offset. Do not invent build-time dates.
- All features remain free/local-first. AdSense is still BLOCKED / UNKNOWN under Issue #196 pending current owner-side Sites, Policy Center/TCF and certified CMP evidence. No ad, account, Auto ads, CMP, consent, DNS, Cloudflare, Pages, Worker or Production configuration changed.
- No GSC, GA4, Bing performance, ranking, traffic, ad-performance or revenue data was inspected; no CI/Verify was manually rerun and no billing/runner change was attempted.


## Post-merge follow-through for PR #611 — 2026-12-17

- PR #611 merged at Main commit `ffb47f3c213882c72f37a914d84140f238a735ea` after converting the validated Draft to Ready for Review and rechecking exact-head CI/Verify SUCCESS plus mergeability.
- Post-merge Main CI #50051252884 and independent Verify #50051252767 both completed SUCCESS.
- Post-deploy SEO smoke #50051342644 and API Studio production smoke #50051342612 completed SUCCESS.
- Automatic Production crawl #50051342636 passed exact deployment identity/wait, direct Brotli, hashed asset/cache and legacy noindex preflights. The full SiteOne crawl was in progress; no final crawl/quality-gate pass is claimed yet.
- The #610 Percentage Calculator branch and #612 documentation branch were each synchronized with current Main by merge commits, preserving prior branch commits and using fast-forward ref updates (no force-push). Both branches are now 0 commits behind Main and have new exact-head CI/Verify workflows.
- Current #610 synchronized head: `19d913d63c83f999ab42eabba1cb50ee1f8cf01d`; CI #50051484016 in progress, Verify #50051484067 pending.
- Current #612 synchronized head: `c3dd9466e09a2929f873f0b2bff7166add306203`; CI #50051509169 and Verify #50051509062 queued.


## AdSense public eligibility and CMP review — 2026-12-17

- Re-checked current official Google AdSense Help Center pages: eligibility requires the publisher's own original, high-quality content that complies with program policies; page-readiness guidance emphasizes unique content relevant to visitors and clear, easy navigation.
- For personalized ads served to users in the EEA, UK or Switzerland, Google requires a Google-certified CMP integrated with IAB TCF; the certified-CMP list is maintained/updated by Google.
- This reinforces the current direction: keep the all-free tool product useful and original, preserve clear navigation, do not multiply low-value pages, and do not equate the GA4 analytics opt-in with AdSense advertising consent.
- Issue #196 remains BLOCKED / UNKNOWN because public source, ads.txt and policy documentation do not expose current owner-side Sites approval, ads.txt status in the account UI, site detail issues, Policy Center/Regulatory, Auto ads state or Privacy & Messaging/CMP settings.
- Official sources reviewed: https://support.google.com/adsense/answer/9724 ; https://support.google.com/adsense/answer/7299563 ; https://support.google.com/adsense/answer/13554116.
- No AdSense review, ad placement, Auto ads, account, CMP/consent, analytics, Production or Cloudflare setting changed.


## PR #611 Production crawl acceptance — 2026-12-17

- The post-merge Production crawl [#50051342636](https://github.com/yqh-core/dev-tools/actions/runs/50051342636) reached terminal workflow **SUCCESS**; both Crawl Main and the downstream quality-gate job succeeded.
- The crawler uploaded the final 168,856-byte `seo-crawl-main` artifact. The quality gate explicitly downloaded that artifact and printed: `crawled=260`, `HTTP 200=260`, `404=0`, `redirect hops=0`, `crawler transport errors=0`, `accepted false positives=0`, `out-of-scope links skipped=41`.
- Edge Brotli negotiation, hashed asset/cache headers, stable-file revalidation and legacy archive noindex checks passed. Post-deploy SEO smoke #50051342644 and API Studio smoke #50051342612 also succeeded.
- This validates the artifact-overwrite repair against a fresh Production crawl. It does not establish Google indexation, rankings, traffic, ad serving or revenue.



## PR #610 closeout and Google noindex guidance review — 2026-12-17

- PR #610 merged as `091167d688352aea7a1b7d8b5af9dcee62ab8708` after exact-head CI #50051484016, independent Verify #50051484067, Main Chromium validation, typecheck/build, artifact checks and both Pages Previews succeeded.
- Post-merge Main CI #50053929528 and Verify #50053929865 both completed SUCCESS.
- Production Main smoke #50054003254 and SEO Production crawl #50054002956 were queued/running at the checkpoint, waiting for the exact Cloudflare deployment. No Production release or crawl acceptance is claimed until terminal success. API Studio Production smoke #50054002849 completed with its product-smoke job skipped because API Studio was not changed.
- Re-read Google Search Central's December 15 JavaScript/noindex clarification. Audited Main source: `/api-studio/` is an intentional `APP_ROUTE` with `noindex,follow`; `scripts/build-seo.mjs` emits this in initial HTML and asserts presence, no canonical/hreflang and no Sitemap entry. Public landing pages use the separate prerendered indexable HTML path. No code change was needed.
- PR #612 was synchronized with new Main and its documentation updated to record #610, Production pending gates and the Dec 15 guidance. New exact-head CI/Verify required; no prior run is treated as validation of the new head.
- No traffic, GSC, GA4, Bing performance, ranking, ad performance or revenue data accessed. No AdSense, CMP, consent, DNS, Cloudflare or Production setting changed.
- Official guidance: https://developers.google.com/search/updates ; https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics ; https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag .


## Google Search Central Dec 17 canonicalization review — 2026-12-17

- Re-checked the official Dec 17 JavaScript canonicalization clarification: initial HTML and rendered HTML should declare the same canonical URL; where a source-HTML canonical cannot be supplied, Google advises omitting it there rather than emitting a conflicting URL and changing it after hydration.
- Audited current Main source at `091167d`: `use-page-seo.ts` uses the shared `canonicalUrl(path)`; SSR in `entry-server.ts` collects that head; `build-seo.mjs` injects it into initial HTML and enforces exactly one self-referencing canonical; the hydrated tool layout uses the same `canonicalUrl(toolPath.value)` helper. No mismatch or code defect was found.
- The non-indexable `/api-studio/` app shell intentionally has source-level `noindex,follow`, no canonical/hreflang and no Sitemap membership; it is not part of the indexable self-canonical route set.
- No code change was required; only the SEO README, dated execution checkpoint and this engineering session record were extended. PR #612's new exact head must run fresh CI + independent Verify; results from older heads are not reused.
- Official sources: https://developers.google.com/search/updates ; https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics ; https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls .
- No traffic, GSC, GA4, rankings, ad-performance or revenue data accessed. No public SEO copy, app code, production config, AdSense, CMP, consent, DNS or Cloudflare setting changed.

## Mainline continuation after PR #613 — 2026-12-17

- PR #613 merged as `6402c7ad68a5304666ea5aab504cfe4f92d836c0` from exact tested head `ad8e7e873f8ae19e9b89fc1e293595bad74f4a00`.
- Exact-head CI #50055606645 and independent Verify #50055606686 completed SUCCESS; the CoderKit and API Studio Pages Preview checks completed SUCCESS. Main Verify's JSON Workspace / P0 / image-network / SVG / key-workflow Chromium step passed, along with type/build and responsive artifact validation.
- The regression fetches the original HTTP response for `/json-workspace/`, asserts exactly one absolute canonical, then opens the real UI and waits for the source SEO skeleton to be replaced before asserting exactly one hydrated canonical with the same href.
- This is a test/acceptance merge only. No application runtime, public copy, route, canonical policy, keyword map, Sitemap, robots, locale, AdSense, CMP, consent or Production settings changed. No fresh Production crawl was needed for this test-only change.
- PR #610's exact application-source baseline `091167d` is now confirmed deployed: Production Main Smoke #50054003254 and Production SEO crawl/quality gate #50054002956 both completed SUCCESS. The crawl gate verified 260/260 HTTP 200, zero 404, redirects, crawler transport errors and accepted false positives; 29 out-of-scope links skipped.
- PR #612 is being fast-forward synchronized with the new Main while preserving its three documentation updates. Its previous head validation is superseded; rerun CI and independent Verify against the new exact head before merge.
- AdSense remains BLOCKED / UNKNOWN under Issue #196 pending owner-side Sites, Policy Center/Regulatory/TCF and Privacy & Messaging/certified CMP evidence. Keep all features free/local-first. No GSC, GA4, Bing performance, ranking, traffic, ad-performance or revenue data was accessed.

## Mainline continuation after PR #614 — List Converter correctness candidate (2026-12-17)

- Main baseline at branch creation: `87902724106123683d8b50464bf70ebf59e9a4b0`; PR #614 Skill v1.0.4 merge.
- Source review found a reproducible normalization-order gap on the existing `/list-converter/` route: optional trimming occurred after duplicate removal and sorting. Consequently, whitespace variants could survive as separate duplicates, and leading whitespace could influence alphabetic ordering with Trim enabled.
- The candidate moves trim immediately after splitting, removes empty normalized entries, and then runs existing duplicate/reverse/sort operations. Trim-disabled values retain their whitespace identity.
- Added unit cases for whitespace duplicates, normalized sorting and trim-disabled compatibility; strengthened the existing E2E duplicate fixture and added an ascending-sort regression with leading spaces. The route's existing List Converter E2E file is already wired into the Main Verify Chromium cohort.
- No route, public copy, title/H1/description, keyword map, canonical, robots, Sitemap, locale, ad/consent, account, DNS, Cloudflare, Pages, Worker or Production setting changed. S1–S12 and S1′ remain frozen; all features remain free/local-first.
- Exact PR head validation and merge remain pending until GitHub CI, independent Verify and applicable Preview checks are terminal SUCCESS.
- AdSense remains BLOCKED / UNKNOWN under Issue #196 pending current owner-side Sites, Policy Center / Regulatory-TCF and Privacy & Messaging / certified CMP evidence. No traffic/GSC/GA4/Bing/ranking/revenue data accessed.


## Mainline closeout after PR #615 — 2026-12-17

- PR [#615](https://github.com/yqh-core/dev-tools/pull/615) was squash-merged after exact-head CI #50065301500, independent Main Verify #50065301468 (Chromium E2E, responsive artifacts and Aggregate Build) and both CoderKit / API Studio Preview checks completed SUCCESS.
- Main merge commit: `9afef01cb8bcc0803a428f81919ef2ff628c07ed`. The existing `/list-converter/` implementation now normalizes optional trim before empty-line removal, duplicate removal, reverse and sorting. Trim-disabled whitespace identity remains unchanged. No page, keyword, public metadata or protected copy changed.
- Post-merge Main CI / Verify used the exact-tree safe reuse classifier; classifiers and Aggregate Build passed. API Studio validation remained out of scope and correctly skipped.
- Post-deploy SEO smoke #50068905880 and SEO Production crawl audit #50068905671 are in progress at the exact Cloudflare Git deployment wait. Prior Production baseline remains `091167d` until exact new deployment identity and both terminal smoke/crawl gates are confirmed.
- Commercialization: the free/local-first model remains in force. AdSense Issue #196 is BLOCKED / UNKNOWN pending owner-side Sites, Policy Center including Regulatory/TCF, and Privacy & Messaging / certified CMP evidence. Public Google guidance was checked: Sites `Ready` and ads.txt `Authorized` are separate states; personalized ads in EEA / UK / Switzerland require a Google-certified CMP integrated with IAB TCF. No review, ad, CMP/consent, account or Production setting changed.
- No traffic, GSC, GA4, Bing performance, ranking, ad-performance, earnings or revenue data accessed; no DNS, Cloudflare, Pages, Worker or billing changes.



## Production verification progression after PR #615 — 2026-12-17 (13:58 UTC)

- Cloudflare Git deployment identity for Main `9afef01cb8bcc0803a428f81919ef2ff628c07ed` was confirmed by the successful `wait-for-deploy` job in Production crawl audit #50068905671.
- Post-deploy SEO smoke #50068905880: the dedicated `production-smoke` job completed SUCCESS, covering deployed crawler-facing pages, Unit Converter SI/IEC storage notation, Crontab Generator five-field Unix contract and enforcing-only Production CSP. The separate `production-homepage-visual` job remained IN PROGRESS while capturing the live homepage across 320 / 360 / 390 / 1440px; therefore the overall workflow is not yet terminal.
- SEO Production crawl #50068905671: deployment wait, edge Brotli negotiation, hashed-asset cache / revalidation and legacy noindex checks passed. The polite Main-site crawl remained IN PROGRESS; report upload and downstream quality-gate result were not yet available.
- Do not claim aggregate Production Smoke or fresh SEO crawl acceptance until the remaining visual and crawl-quality gates are terminal SUCCESS.
- No Cloudflare configuration, DNS, response policy, CSP/CORS, ad, CMP, consent or publisher-account setting was changed.


## Post-deploy Main SEO smoke completed — 2026-12-17 (13:59 UTC)

- The full Post-deploy SEO smoke workflow [#50068905880](https://github.com/yqh-core/dev-tools/actions/runs/50068905880) is terminal **SUCCESS** on Main `9afef01cb8bcc0803a428f81919ef2ff628c07ed`.
- Both `production-smoke` and `production-homepage-visual` jobs passed. Coverage included exact deployment identity and crawler-facing pages, Unit Converter SI / IEC notation and EN/ZH interactions, Crontab five-field Unix behavior, HTTP Status Checker live route and mocked journeys, Random Port Generator production assets and Generate / Refresh / Copy journeys, enforcing-only Production CSP, and homepage artifacts at 320 / 360 / 390 / 1440px.
- The separate Production SEO crawl [#50068905671](https://github.com/yqh-core/dev-tools/actions/runs/50068905671) is still active at the polite Main-site crawl step. Deployment identity, Brotli negotiation, hashed-asset cache / revalidation and legacy noindex probes have passed; report upload and downstream quality gate remain pending.
- No traffic, GSC, GA4 event, Bing performance, rankings, ad metrics or revenue data was accessed. No Production setting was changed.


## Production asset 404 and crawl gate failure — 2026-12-17 (14:06 UTC)

- Exact Main `9afef01cb8bcc0803a428f81919ef2ff628c07ed` was deployed by Cloudflare Pages (CoderKit check SUCCESS). Full Post-deploy Smoke [#50068905880](https://github.com/yqh-core/dev-tools/actions/runs/50068905880) completed SUCCESS, both jobs.
- Production SiteOne crawl [#50068905671](https://github.com/yqh-core/dev-tools/actions/runs/50068905671) crawled 260 URLs and uploaded artifact ID `17124855503` (168,292 bytes). Main crawl job succeeded, but downstream enforcement job #154364420312 failed: 259 HTTP 200 / 1 HTTP 404 / zero redirect hops / zero transport errors / zero accepted false positives / 26 out-of-scope skips.
- Blocking resource: `https://www.digdevbox.com/assets/index-5ff49051.js` HTTP 404, discovered from `https://www.digdevbox.com/ipv4-subnet-calculator/` (document HTTP 200; guide HTTP 200). This is a missing first-party JS asset. The artifact does not include the full served HTML / dynamic import graph / Pages deployment manifest / effective cache evidence; external page fetch could not be established in this session. Cause remains UNKNOWN.
- New issue [#617](https://github.com/yqh-core/dev-tools/issues/617) records the evidence and required acceptance. [PR #618](https://github.com/yqh-core/dev-tools/pull/618) adds same-origin JS/CSS response capture to the existing IPv4 E2E suite and adds its subnet / invalid-prefix / next-previous / 320px checks to the post-deploy Production browser lane. This does not suppress the crawler failure or prove cause. Exact-head gates are pending.
- Previous Random Port Generator asset issue #590 was operationally resolved by a later successful crawl/browser lane, but its historical cause remained UNKNOWN. Do not infer this new 404 has the same cause or treat #590 as proof.
- Do not change Cloudflare, cache rules, DNS, Worker, response headers, Pages, account, secrets or Production configuration; do not weaken the crawl gate or modify protected S1–S12/S1′ copy.
- No traffic, GSC, GA4 events, Bing performance, ranking, ad-performance, earnings or revenue data accessed.
