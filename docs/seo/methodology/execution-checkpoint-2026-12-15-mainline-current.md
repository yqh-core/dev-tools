# DigDevBox Mainline SEO execution checkpoint — 2026-12-15

**Repository:** `yqh-core/dev-tools`  
**Current application Main:** `97173633b36451587f998b7fc6e921dd8cece850` (PR #587 squash merge; #586/#584/#583 are its parents)  
**Timezone:** Asia/Taipei (UTC+8)  
**Scope:** DigDevBox Main site only. No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data accessed.

## 1. Latest integrated changes

PR [#572](https://github.com/yqh-core/dev-tools/pull/572) was squash-merged on 2026-12-14 at 17:31:30 UTC as `9488f1c9f2f399f4fa61a4bff20d80f11efd72f8`. It protects `/tools/` as a server-rendered discovery surface: exactly 121 `.catalog-card` elements in the initial HTML (including missing-href cards), non-empty single-slash root-relative destinations, unique paths and canonical trailing slashes; representative tool routes are asserted and API Studio remains a separate flagship. The obsolete “101 tools” source comment was reconciled. Exact-head CI #49345142131 and Verify #49345142207 both **SUCCESS**; post-merge CI #49348770599 and Verify #49348770787 both **SUCCESS**.

PR [#573](https://github.com/yqh-core/dev-tools/pull/573) then synchronized the SEO README, current checkpoint and #572 acceptance ledger. It was documentation-only and squash-merged as `ecd99c206b86b4947e2d0591bb11ed5eda733b8f` on 2026-12-14 at 17:45:47 UTC. Exact docs-only CI #49349826311 and Verify #49349826354 passed. The Cloudflare Pages `apistudio` preview context remained `IN_PROGRESS` after merge; GitHub reported the PR clean/mergeable and the required docs-only checks were green; this is not production deployment evidence.

Post-#573 Main CI #49351748095 and Verify #49351748301 both completed **SUCCESS**. The automatically triggered production SEO crawl audit #49351848773 and post-deploy smoke #49351848801 passed their change-detection jobs, then skipped the actual Production crawl/smoke because PR #573 was documentation-only. No new Production crawl or application deploy is claimed.

PR [#574](https://github.com/yqh-core/dev-tools/pull/574) closed the existing Roman Numeral Converter P2 correctness batch. Exact-head CI #49355178443 and Verify #49355178490 passed, its Cloudflare Pages Preview succeeded, and it merged as `e4ca4d5608ca1413bd0053c06bb78d1ce8d80135`. Post-merge Main CI #49440431525 and Verify #49440431563 both completed **SUCCESS**. This is CI/Verify evidence only, not Production deployment/crawl evidence.

PR [#576](https://github.com/yqh-core/dev-tools/pull/576) synchronized the latest Mainline README/checkpoint and merged documentation-only as `7bd523df143076f6d02b0d79acdbc0b7153fd695`. Its final exact-head CI #49440886383 and Verify #49440886455 both completed **SUCCESS**.

PR [#578](https://github.com/yqh-core/dev-tools/pull/578) updated the SEO README and current Mainline checkpoint after PR #577. It was documentation-only and merged as `a49657d26909f0051c7c7924087c96c43819200c`; exact-head CI #49462962629 and Verify #49462962681 both completed **SUCCESS**.

PR [#579](https://github.com/yqh-core/dev-tools/pull/579) fixed strict calendar parsing on `/date-converter/` and `/unix-timestamp-converter/`. Exact head `7b6319a3887af214485f2538bdae378a0dfeb36f` passed CI #49463474179 and independent Verify #49463474254; squash merge commit: `2e2f771eaad6c60b5c7536e9988a46b12b8581f1`. Post-merge CI #49470427910 and Verify #49470427859 both completed **SUCCESS**; Verify's independent API Studio validation and aggregate Build passed, while Main validation was skipped under the exact-tree classifier after exact-head Main validation had passed. This is not Production deploy/crawl evidence.

PR #570 remains the immediately preceding runtime change: it fixed GuideArticle's stale content during asynchronous route/locale transitions and added a delayed-Chinese-chunk Chromium regression. Its merge commit is `763832d91dd8f341a3978a38de94e11674ad8769`.

PR [#583](https://github.com/yqh-core/dev-tools/pull/583) subsequently fixed the existing Unit Converter's avoidable intermediate overflow in Fahrenheit/Celsius arithmetic; it was squash-merged as `1e298e2d6be63839c0d6bd02b5eb237d5d4ad61d`. Exact-head CI #49491811160 and independent Verify #49491811046 both **SUCCESS**; Preview succeeded; post-merge Main CI #49539138647 and Verify #49539138635 both **SUCCESS**.

PR [#584](https://github.com/yqh-core/dev-tools/pull/584) then added a pre-parse JSON numeric-fidelity guard across JSON Prettify, JSON Workspace's JSON-input operations, and JSON Diff's main-thread and Worker paths; it also corrected falsey JSON validation for `false`, `null` and `0`. It was squash-merged as `cf45630f15bdda820b1f5cb9f64a3653c77fb75d`. Exact-head CI #49493995441 and independent Verify #49493995410 both **SUCCESS**; Preview succeeded. Post-merge Main CI #49539178821 completed **SUCCESS**; independent Verify #49539178976 remained **IN PROGRESS** when this checkpoint was prepared. No post-merge Verify success is claimed here.

## 2. Current SEO engineering baseline

- 121 canonical tool routes; 121 EN and 121 ZH guide records.
- 116 primary keyword records plus 5 intentional aliases.
- 121 generated guide URLs, 121 tool-to-guide entry links, 547 resolving guide-to-guide links and zero orphan guides.
- Sitemap: 206 registry URLs = 7 static + 121 tool + 78 guide pages. The other 43 generated guide pages remain accessible/self-canonical but outside the current 30% novelty + shape safeguards.
- English-default, single-URL indexation architecture. Do not add a `/zh/` canonical family or hreflang URL expansion.
- Keep the existing route, keyword, cluster, guide, canonical, robots, Sitemap and internal-link sources of truth. Do not create parallel systems or low-value pages.
- S1–S12 and S1′ public-copy freeze remain in force. Do not edit protected titles, H1s, descriptions, FAQs, examples, About, Privacy or other frozen copy without a separate coordinated clearance record.

The last completed Production technical crawl still applies only to application revision `603dc60f62bbbf345c85b2abb4daebd583386237`: 260/260 sampled URLs returned HTTP 200 with zero 404/redirect; five representative Brotli probes succeeded. It predates PRs #560–#584 and must not be represented as post-merge Production validation.

## 3. Completed P2 existing-route batch — Roman Numeral Converter (PR #574)

**Route:** `/roman-numeral-converter/`  
**PR:** [#574](https://github.com/yqh-core/dev-tools/pull/574), branch `seo/roman-numeral-converter-correctness-2026-12-15`.  
**Exact PR head:** `3f0cc9824a59cd628db99e67291681dc007cc661`.  
**Merged Main:** `e4ca4d5608ca1413bd0053c06bb78d1ce8d80135` (squash merge, 2026-12-15 01:41:32 UTC).

### Source-confirmed defects and fixes

1. The canonical regex accepted an empty string because each group could match zero characters. Empty input returned zero and Copy remained enabled. The validator now explicitly requires non-empty, trimmed input before applying the canonical regex.
2. The Arabic-result copy source previously stringified the ComputedRef object; it now reads `outputNumeral.value`.

### Acceptance and validation

- Service tests cover empty/whitespace and newline values, canonical numerals 1–3999, malformed subtractive/repetition forms and both conversion directions.
- Main Chromium tests verify blank/malformed feedback, disabled Copy, valid recovery, exact clipboard contents (`XLII` → `42`) and a 320px no-overflow screenshot.
- The spec is registered exactly once in Main Verify and workflow validation ownership. Dedicated screenshot artifact is included; approved `actions/upload-artifact` reference count moved from 43 to 44.
- Exact-head CI [#49355178443](https://github.com/yqh-core/dev-tools/actions/runs/49355178443) and Verify [#49355178490](https://github.com/yqh-core/dev-tools/actions/runs/49355178490) both **SUCCESS**; exact-head Cloudflare Pages Preview successful.
- PR #574 squash-merged as `e4ca4d5608ca1413bd0053c06bb78d1ce8d80135`. Post-merge Main CI [#49440431525](https://github.com/yqh-core/dev-tools/actions/runs/49440431525) and Verify [#49440431563](https://github.com/yqh-core/dev-tools/actions/runs/49440431563) both completed **SUCCESS** after the merge. No Production deployment or fresh post-merge Production crawl is claimed.

This was a correctness improvement to an existing P2 route. No URL, public copy, metadata, keyword mapping, canonical, robots, Sitemap, locale architecture, guide content, analytics, ads, consent/CMP, DNS, Cloudflare, Pages, Worker or Production setting changed. Preview and CI are not Production deployment evidence.

## 4. Completed P1 existing-route batch — Percentage Calculator finite-result guard (PR #577)

**Route:** `/percentage-calculator/`  
**PR:** [#577](https://github.com/yqh-core/dev-tools/pull/577), branch `seo/percentage-batch-finite-output-2026-12-15`.  
**Priority:** P1 on the existing route. No new URL or keyword allocation.

### Source-confirmed defect

`runPercentageBatch` validated that each input cell was a finite number but did not validate the arithmetic outputs. Multiplication, division, subtraction or intermediate absolute-value sums can overflow even when both input cells are finite. This could make a row count as successful and expose `Infinity` / `NaN` in the formula/result and exported CSV/TSV.

### Implementation and acceptance

- A shared postcondition checks generated formulas and results for non-finite output tokens. Affected rows become a normal row-level error and their formula/result fields are cleared.
- The new error key is localized in English and Simplified Chinese and displayed through the existing batch error mapping.
- Unit tests exercise all seven modes using finite values that overflow their calculated output.
- Chromium checks verify the English error, no visible `Infinity` / `NaN`, and the Chinese localized error.
- The acceptance contract is [Percentage Calculator batch finite-result guard](./acceptance-2026-12-15-percentage-batch-finite-output.md).

**Validation and merge:** Exact-head CI [#49441499487](https://github.com/yqh-core/dev-tools/actions/runs/49441499487) and independent Verify [#49441499481](https://github.com/yqh-core/dev-tools/actions/runs/49441499481) both completed **SUCCESS** on exact PR head `892b82faac4e37d7e66dead3bdb3e53f44924481`. Cloudflare Pages Preview for commit `892b82f` reported **Deploy successful**. PR #577 was squash-merged as `aff8f631c1312c068d6ca7c5b4598cdbcf47a712`.

This is an existing P1 route correctness fix. No URL, page title/H1/description, keyword map, canonical, robots, Sitemap, guide, protected editorial copy, analytics, advertising, consent/CMP, DNS, Cloudflare, Pages, Worker or Production setting changes. No traffic/GSC/GA4/Bing/ranking/revenue data used.

## 5. Completed P1 existing-route batch — strict calendar validation (Date Converter + Unix Timestamp Converter)

**Routes:** `/date-converter/` and `/unix-timestamp-converter/`  
**PR:** [#579](https://github.com/yqh-core/dev-tools/pull/579).  
**Exact PR head:** `7b6319a3887af214485f2538bdae378a0dfeb36f`.  
**Merged application Main:** `2e2f771eaad6c60b5c7536e9988a46b12b8581f1` (squash merge).

### Source-confirmed defects and implementation

- Native `new Date()` accepted the impossible RFC 3339 day `2023-02-31T12:00:00Z` and normalized it to March 3, 2023 while still returning a valid Date. Both tools now use date-fns `parseISO` for RFC 3339 inputs.
- Native Date parsing could ignore an RFC 7231 weekday mismatch. Both tools now use shared `parseStrictUTCDateString`, accepting only exact canonical `toUTCString()` round-trips for RFC 7231 / UTC formats.
- General JS locale-date parsing remains unchanged.

### Acceptance and validation

- Unit tests accept a canonical RFC 7231 string and reject wrong weekdays and impossible calendar days.
- Chromium regressions on both routes cover February 31 rejection, valid leap day acceptance, weekday mismatch rejection and canonical weekday acceptance.
- Exact-head CI [#49463474179](https://github.com/yqh-core/dev-tools/actions/runs/49463474179) and independent Verify [#49463474254](https://github.com/yqh-core/dev-tools/actions/runs/49463474254) both completed **SUCCESS** on the exact PR head.
- PR #579 squash-merged as `2e2f771eaad6c60b5c7536e9988a46b12b8581f1`.
- Post-merge CI [#49470427910](https://github.com/yqh-core/dev-tools/actions/runs/49470427910) is **SUCCESS**. Post-merge Verify [#49470427859](https://github.com/yqh-core/dev-tools/actions/runs/49470427859) completed **SUCCESS**, including independent API Studio validation and aggregate Build; Main validation was skipped by exact-tree reuse after the PR head's successful Main validation. No Production deployment, Preview success or fresh Production crawl is claimed.

No route, public copy, metadata, keyword mapping, canonical, robots, Sitemap, guide content, protected editorial copy, analytics, ads, CMP/consent, DNS, Cloudflare, Pages, Worker or Production setting changed. No traffic/GSC/GA4/Bing/ranking/revenue data used.

## 6. Google Search Central documentation review — 2026-12-15

- The December 7 Sitemap guidance reiterates that `<lastmod>` should be emitted only when it reflects a verifiable significant page change; date-time values require an explicit timezone offset. Current `scripts/build-seo.mjs` emits no `<lastmod>`, so no guessed timestamp or sitemap change is justified.
- The December 9 explicit-video file guidance and December 11 UGC/forum program update do not apply to DigDevBox's current product-led, English-first, non-UGC site.
- The December 15 JavaScript guidance clarifies that Google may skip rendering after encountering `noindex` in the initial HTML. The `/api-studio` app shell is intentionally non-indexable: the current build writes `noindex,follow` in its first HTML, omits canonical/hreflang, excludes the route from Sitemap and asserts those conditions. This is aligned with the guidance; never place this initial `noindex` on pages intended for indexing.
- Google ended FAQ rich results effective May 7, 2026 and removed its FAQ rich-result documentation June 15. Visible FAQs remain useful product content; no FAQ rich-result benefit is expected. Existing FAQPage markup is unchanged, and no Google FAQ rich-result eligibility is claimed.
- Google's current SoftwareApplication rich-result documentation requires `name`, `offers.price`, and a rating or review. The DigDevBox generator emits the app name and free offer but no verified review/aggregateRating source. The current markup therefore is **not eligible** for this Google rich result; do not fabricate ratings. No new review markup or fake evidence is added.
- Google's December 1 AI Search guidance says AI Search features build on core Search ranking/quality systems. Continue the existing user-task/product-evidence workflow; do not create a parallel “GEO” page system.
- References: [Google Search documentation updates](https://developers.google.com/search/updates), [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [SoftwareApplication structured data](https://developers.google.com/search/docs/appearance/structured-data/software-app), [Search appearance structured data](https://developers.google.com/search/docs/appearance/structured-data).
- References: [Search Central documentation updates](https://developers.google.com/search/updates?hl=en), [Sitemap `<lastmod>` guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [AI Search guidance](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation).

## 7. Commercialization decision and gates

- All user-facing DigDevBox functionality remains free. Organic Search is the acquisition route; AdSense is the intended publisher-revenue route only after property-specific approval and policy/consent readiness.
- AdSense remains **BLOCKED / UNKNOWN** under [Issue #196](https://github.com/yqh-core/dev-tools/issues/196), pending owner-side Sites approval and ads.txt state, the exact site-detail issue, Policy Center (including Regulatory/TCF) evidence, and Privacy & Messaging / certified CMP evidence.
- GA4 analytics consent is not an advertising CMP. Repository source and public ads.txt cannot prove approval, ad serving or account readiness.
- Do not add subscriptions, paid tiers, paywalls, checkout, paid API quotas/downloads, affiliate/sponsorship or hosted storage. Do not request AdSense review or change ads, account, consent/CMP, DNS, Cloudflare, Pages, Worker or Production settings from repository-only evidence.
- Existing privacy/data-flow inventories remain source-level evidence, not a Cloudflare/provider retention attestation. Public privacy disclosure copy remains S1′-held until the full evidence and coordinated copy-clearance gate are complete.

## 8. Remaining blockers and execution order

1. PRs #583, #584 and #586 are merged with exact-head CI/Verify and Preview evidence. PR #584 post-merge CI/Verify both completed successfully. PR #586 post-merge Verify run #49545704559 has Main validation skipped by exact-tree reuse; its independent API Studio validation was still running at this checkpoint. Refresh that existing run; do not dispatch duplicates.
2. Continue the existing-route numeric-integrity queue with JSON to TOML. Use the acceptance contract below; do not widen it to other adapters without separate source proof.
2. Continue Issue #195 only when exact Production response-origin/header evidence or a new, reproducible source-backed compatibility defect exists. Do not repeat the known failed resolver probe, blanket-remove static Pages ACAO, alter CSP by guesswork or introduce `unsafe-eval`.
3. Keep Issue #196 BLOCKED / UNKNOWN until owner-side AdSense and certified CMP evidence is available. No review request, placements or Auto ads change.
4. Keep the five bilingual guide accuracy findings documented in Issue #64. They are source-backed factual issues, but public copy remains frozen until coordinated EN/ZH copy clearance; do not add a false OTP verification feature merely to match inaccurate guide text.
5. Keep DigDevBox Main ahead of DigImg and other sites until the Main existing-route acceptance queue advances.

## 9. Completed P1 existing-route batch — ETA Calculator finite-result guard

**Route:** `/eta-calculator/`  
**Branch:** `seo/eta-calculator-finite-result-guard-2026-12-15`  
**Branch base:** docs-only Mainline merge `534a5b087fc08e46c2bc689a65d55e755db77fa2`; merged application Main is `6ab5460a33b057b9748af1d489a9ab588f62132a`.

### Source-confirmed defect

`calculateRemainingEta` checks the five input values for finiteness but did not enforce finite derived outputs. For example, `Number.MAX_VALUE` units at one unit per 86,400,000 ms overflows the base duration. A base duration of `1e308` with a 100% buffer also overflows when base and buffer are added. All source inputs in both examples are finite.

The observed-pace path already had result postconditions; the known-rate path lacked the equivalent guard. Its Vue caller did not catch the RangeError or present a user-facing range message, so `Infinity` could flow into duration and finish-time formatting.

### Active implementation and acceptance

- Add finite postconditions to `calculateRemainingEta`.
- Unify the Vue estimate error boundary for known-rate and observed modes; catch numeric-range failures and show a localized error rather than formatting or copying invalid durations.
- Validate the total estimate plus planned pause before exposing finish-time or copy actions; reject finite durations outside the browser Date range and weekday scheduler's supported calendar horizon.
- English/Chinese error messages, service overflow tests and Chromium regressions for arithmetic and finish-timestamp bounds are included.
- Contract: [ETA Calculator finite-result guard](./acceptance-2026-12-15-eta-calculator-finite-result.md).
- Exact PR head `0c35601facd62b659199e8a884b6e202d5360ca4`: CI [#49472348379](https://github.com/yqh-core/dev-tools/actions/runs/49472348379) **SUCCESS**; independent Verify [#49472348619](https://github.com/yqh-core/dev-tools/actions/runs/49472348619) **SUCCESS**. Verify completed Main typecheck/build, the Main Chromium E2E cohort and responsive screenshot artifact validation. Exact-head Cloudflare Pages Preview reported **Deploy successful**. PR #581 squash-merged as `6ab5460a33b057b9748af1d489a9ab588f62132a`. Post-merge Main CI [#49490756422](https://github.com/yqh-core/dev-tools/actions/runs/49490756422) and Verify [#49490756545](https://github.com/yqh-core/dev-tools/actions/runs/49490756545) both **SUCCESS**. No Production deployment or fresh Production crawl is claimed.

This remains existing-route correctness work. No routes, title/H1/meta, keyword/canonical/Sitemap, guide copy, public frozen editorial text, analytics, ads/CMP, DNS, Cloudflare, Pages, Worker or Production settings changed. No traffic/GSC/GA4/Bing/ranking/revenue data used.

## 10. Completed P1 existing-route batch — Unit Converter temperature arithmetic range (PR #583)

**Route:** `/unit-converter/`  
**Branch:** `seo/unit-converter-temperature-overflow-2026-12-15`  
**Base:** application Main `6ab5460a33b057b9748af1d489a9ab588f62132a`  
**Merge:** `1e298e2d6be63839c0d6bd02b5eb237d5d4ad61d`

### Source-confirmed defect and implementation

Fahrenheit-to-Celsius evaluated `((value - 32) * 5) / 9`; Celsius-to-Fahrenheit evaluated `(value * 9) / 5 + 32`. For finite values near `Number.MAX_VALUE`, intermediate multiplication overflowed even when the final mathematical result remained representable.

The implementation now multiplies by finite ratios `5 / 9` and `9 / 5` respectively. Supported units, normal-range behavior, precision policy, route and page copy remain unchanged.

### Acceptance and validation

- Service regression verifies `Number.MAX_VALUE` Fahrenheit converts to finite Celsius and Kelvin values and round-trips to the original Fahrenheit value.
- Main Chromium regression verifies the visible °C, °F and K result rows for the extreme finite input.
- Contract: [range-safe Unit Converter temperature conversion](./acceptance-2026-12-15-unit-converter-temperature-range.md).
- Exact PR head `20e93a3dbf37455bc1f8f1e6f23dfbac5830c237`: CI [#49491811160](https://github.com/yqh-core/dev-tools/actions/runs/49491811160) and independent Verify [#49491811046](https://github.com/yqh-core/dev-tools/actions/runs/49491811046) both **SUCCESS**; exact-head Cloudflare Pages Preview successful.
- Post-merge Main CI [#49539138647](https://github.com/yqh-core/dev-tools/actions/runs/49539138647) and Verify [#49539138635](https://github.com/yqh-core/dev-tools/actions/runs/49539138635) both **SUCCESS**.

No Production deployment or fresh Production crawl is claimed. No route, metadata, keyword mapping, canonical, robots, Sitemap, guide, frozen public copy, analytics, ads/CMP, DNS, Cloudflare, Pages, Worker or Production setting changed.

## 11. Completed P1 existing-route batch — JSON numeric precision integrity (PR #584)

**Routes:** `/json-prettify/`, `/json-workspace/`, `/json-diff/`  
**Branch:** `seo/json-numeric-precision-guard-2026-12-15`  
**Base:** Main `cb80cf4ae40ffe6f818b0905904da0f38f1b5482`  
**Merge:** `cf45630f15bdda820b1f5cb9f64a3653c77fb75d`

### Source-confirmed defect and implementation

JavaScript `JSON.parse` / `JSON5.parse` materializes numeric literals as IEEE-754 `Number`. Unsafe integers and certain high-precision decimals may therefore change silently when serialized; comparisons can also collapse distinct input numbers after rounding.

A JSON5-aware pre-parse scanner now blocks unsafe integer magnitudes, precision-changing decimal tokens, non-finite JSON5 values, underflow and negative zero. It is applied to:
- JSON Prettify's shared formatter and validation.
- JSON Workspace's JSON-input format, minify, tree, query, transform and diff operations.
- JSON Diff's main-thread inputs and Worker parsing path.

The same batch fixes validation for valid JSON primitives `false`, `null` and `0`. Tests also preserve safe integer boundaries, equivalent decimal spellings and digits in quoted strings, property names and comments.

The contract explicitly does not claim arbitrary-precision arithmetic or lossless handling for the separate YAML/CSV/XML/TOML/.env adapters. Contract: [JSON numeric precision integrity](./acceptance-2026-12-15-json-numeric-precision.md).

### Acceptance and validation

- Utility/unit tests cover integer, fractional, exponent, hexadecimal, underflow, negative-zero and non-finite cases plus safe and ignored-token cases.
- Pipeline tests cover all JSON Workspace JSON-input operations; Chromium tests cover JSON Prettify, JSON Workspace and JSON Diff's user-visible rejection behavior.
- Exact PR head `08bdc2ecf7ec9278d4a0f56e9424868cdba3eab2`: CI [#49493995441](https://github.com/yqh-core/dev-tools/actions/runs/49493995441) and independent Verify [#49493995410](https://github.com/yqh-core/dev-tools/actions/runs/49493995410) both **SUCCESS**; exact-head Cloudflare Pages Preview successful.
- Post-merge Main CI [#49539178821](https://github.com/yqh-core/dev-tools/actions/runs/49539178821) completed **SUCCESS**; independent Verify [#49539178976](https://github.com/yqh-core/dev-tools/actions/runs/49539178976) remained **IN PROGRESS** when this checkpoint was prepared. Refresh only this existing Verify run; do not dispatch duplicates.

No Production deployment or fresh Production crawl is claimed. No URL, title/H1/meta/FAQ/public copy, keyword map, guide, canonical, robots, Sitemap, locale, analytics/consent, ads/CMP, AdSense, DNS, Cloudflare, Pages, Worker or Production setting changed. No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data accessed.

## 12. Completed P1 existing-route batch — YAML integer integrity (PR #586)

**Routes:** `/yaml-to-json-converter/` and JSON Workspace's YAML Parse step  
**Branch:** `seo/yaml-json-integer-integrity-2026-12-15`  
**Exact PR head:** `29c03f018e3394bfc261ab2a19d80bf90c5eb1d6`  
**Merged Main:** `79ea10a8324dc1258f06689d2d655c88d840e2ee` (squash merge).

### Source-confirmed behavior and implementation

The YAML parser's default integer conversion could round integers outside JavaScript's safe range before JSON serialization. Non-finite YAML values could serialize as JSON `null`, and the standalone transform previously suppressed valid top-level `0` and `false`.

The merged implementation uses the existing `yaml` dependency's `intAsBigInt` mode, converts only safe integers to JSON numbers, rejects unsafe integer magnitudes and non-finite values, preserves merge-key processing and quoted large integer strings, and correctly emits falsey scalar values.

### Acceptance and validation

- Unit and pipeline tests cover both safe-integer boundaries, positive/negative unsafe integers, quoted values, merge keys, non-finite values and falsey scalars.
- Chromium tests cover the standalone converter and JSON Workspace YAML file import.
- Exact-head CI [#49542646887](https://github.com/yqh-core/dev-tools/actions/runs/49542646887): **SUCCESS**.
- Exact-head Verify [#49542647387](https://github.com/yqh-core/dev-tools/actions/runs/49542647387): **SUCCESS**, including Main Chromium E2E and responsive screenshot/artifact integrity.
- Exact-head Cloudflare Pages CoderKit Preview: **SUCCESS** for commit `29c03f0`; [Preview](https://50cb1441.coderkit.pages.dev).
- PR #586 merged as `79ea10a8324dc1258f06689d2d655c88d840e2ee`.
- Post-merge Verify [#49545704559](https://github.com/yqh-core/dev-tools/actions/runs/49545704559): docs/source-tree classifier **SUCCESS**; Main validation **SKIPPED** because the exact same tree already passed PR-head Main validation; independent API Studio validation was **IN_PROGRESS** when this checkpoint was recorded. Do not mark this post-merge workflow fully closed until that job is terminal.

No Production deployment or fresh Production crawl is claimed. No URL, title/H1/meta/FAQ/public copy, keyword map, guide, canonical, robots, Sitemap, locale, analytics/consent, ads/CMP, AdSense, DNS, Cloudflare, Pages, Worker or Production setting changed. No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data accessed.

## 13. Completed P1 existing-route batch — JSON to TOML numeric fidelity (PR #587)

**Route:** \`/json-to-toml/\`  
**Branch:** \`seo/json-to-toml-precision-guard-2026-12-15\`  
**Exact PR head:** \`4a78f059a7a8d0b9a3953586068add5365372b42\`  
**Merged Main:** \`97173633b36451587f998b7fc6e921dd8cece850\` (squash merge).

### Source-confirmed behavior and implementation

The existing JSON5 converter had not applied the shared JSON numeric-fidelity guard. Unsafe finite integers, precision-changing decimals, underflow and negative zero could therefore be changed by JavaScript Number before TOML serialization.

The batch applies the shared guard on this existing route. The guard remains strict by default for JSON-facing workflows; TOML alone opts into values that the locked TOML serializer can preserve: \`inf\`, \`-inf\`, \`nan\` and signed negative zero as \`-0.0\`. The UI shows a precise representation warning and does not silently return an empty output.

### Acceptance and validation

- Service/unit tests cover safe boundaries, unsafe integers, precision-changing decimals, underflow, quoted values, JSON5 comments, negative-zero round-trip and TOML non-finite values.
- Chromium tests cover rejected numeric values, recovery with quoted identifiers, TOML-supported non-finite values and the 320px layout.
- Exact-head CI [#49548035862](https://github.com/yqh-core/dev-tools/actions/runs/49548035862): **SUCCESS**.
- Exact-head Verify [#49548035868](https://github.com/yqh-core/dev-tools/actions/runs/49548035868): **SUCCESS**, including Main typecheck/build, targeted Chromium E2E, all responsive screenshot uploads, final artifact validation and upload.
- Exact-head Cloudflare Pages CoderKit Preview: **SUCCESS** for \`4a78f05\`; [Preview](https://1a584797.coderkit.pages.dev).
- Exact-head Cloudflare Pages API Studio Preview: **SUCCESS**; [Preview](https://ee1c7bee.apistudio-7a6.pages.dev).
- PR #587 merged as \`97173633b36451587f998b7fc6e921dd8cece850\`.
- Post-merge Main CI [#49550584131](https://github.com/yqh-core/dev-tools/actions/runs/49550584131) and Verify [#49550583971](https://github.com/yqh-core/dev-tools/actions/runs/49550583971) both completed **SUCCESS**.

No Production deployment or fresh Production crawl is claimed. No URL, title/H1/meta/FAQ/public copy, keyword map, guide, canonical, robots, Sitemap, locale, analytics/consent, ads/CMP, AdSense, DNS, Cloudflare, Pages, Worker or Production setting changed. No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data accessed.

## 14. Active P1 existing-route candidate — TOML to JSON integer fidelity

**Surfaces:** \`/toml-to-json/\` and JSON Workspace's \`Parse to JSON\` step with \`Source = TOML\`  
**Branch:** \`seo/toml-json-64bit-fidelity-2026-12-15\`  
**Base Main:** \`97173633b36451587f998b7fc6e921dd8cece850\`

### Source-confirmed behavior

Both existing paths parse TOML into JavaScript values and then rely on JSON.stringify. The locked parser returns BigInt for integer values outside JavaScript's safe-number range; JSON.stringify throws on BigInt. The standalone page's \`withDefaultOnError\` then suppresses the exception into empty output, while the JSON Workspace path turns it into a generic step exception.

The parser's BigInt wrapper applies signed 64-bit narrowing. The candidate validates original integer tokens before parsing so invalid out-of-range literals cannot be silently wrapped to another integer.

TOML also supports \`inf\`, \`-inf\` and \`nan\`, but JSON does not. JSON.stringify maps non-finite values to \`null\`, which is not a faithful conversion.

### Candidate implementation

- Add a shared source scanner for TOML integer ranges, excluding strings, multiline strings, comments, float/date tokens, numeric-looking bare keys and table headers.
- Enforce the TOML signed 64-bit range before parser narrowing.
- Emit BigInt values as exact raw JSON numeric tokens without converting through Number or quoting them.
- Preserve negative zero as JSON \`-0\` and date/time values as ISO strings.
- Reject non-finite TOML values with visible, actionable feedback.
- Reuse one shared conversion service in the standalone page and JSON Workspace TOML Parse.
- Contract: [TOML to JSON integer fidelity](./acceptance-2026-12-15-toml-json-integer-fidelity.md).

**Validation status:** implementation, utility/service/pipeline tests, browser coverage and acceptance documents are being assembled on the branch. No exact-head CI, Verify or Preview result is claimed yet. No merge until every exact-head gate is terminal SUCCESS.

**Scope:** existing surfaces only. No new URL, title/H1/meta, keyword, guide, canonical, robots, Sitemap, locale or S1′ public-copy change. No traffic or commercial-performance data accessed. No Production, Ads/CMP, consent, Cloudflare or DNS change.

## 15. Validation and authorization ledger

- PR #570: merged as `763832d91dd8f341a3978a38de94e11674ad8769`; exact-head CI/Verify passed.
- PR #572: merged as `9488f1c9f2f399f4fa61a4bff20d80f11efd72f8`; exact-head SHA `95fc770a013c68f0ba8861d4fb618eac4f519c32`; CI #49345142131 and Verify #49345142207 **SUCCESS**; post-merge CI #49348770599 and Verify #49348770787 **SUCCESS**.
- PR #573: documentation-only; merged as `ecd99c206b86b4947e2d0591bb11ed5eda733b8f`; exact docs CI #49349826311 and Verify #49349826354 **SUCCESS**; post-merge Main CI #49351748095 and Verify #49351748301 **SUCCESS**. The external Cloudflare Pages `apistudio` preview context remained pending after merge; no preview success is claimed.
- PR #573 downstream production workflows: SEO crawl audit #49351848773 and post-deploy SEO smoke #49351848801 completed their change detectors successfully and **SKIPPED** actual crawl/smoke because the change set was documentation-only. API Studio production smoke #49351851287 was also skipped. No new Production crawl or deploy is claimed.
- PR #574: merged as `e4ca4d5608ca1413bd0053c06bb78d1ce8d80135`; exact-head SHA `3f0cc9824a59cd628db99e67291681dc007cc661`; CI #49355178443 and Verify #49355178490 **SUCCESS**; exact-head Cloudflare Pages Preview successful. Post-merge Main CI #49440431525 and Verify #49440431563 both **SUCCESS**.
- PR #576: documentation-only; merged as `7bd523df143076f6d02b0d79acdbc0b7153fd695`; final exact-head CI #49440886383 and Verify #49440886455 **SUCCESS**.
- PR #577: merged as `aff8f631c1312c068d6ca7c5b4598cdbcf47a712`; exact-head SHA `892b82faac4e37d7e66dead3bdb3e53f44924481`; CI #49441499487 and independent Verify #49441499481 both **SUCCESS**; Cloudflare Pages Preview successful. This is not Production deployment/crawl evidence.
- PR #578: documentation-only; merged as `a49657d26909f0051c7c7924087c96c43819200c`; exact-head CI #49462962629 and Verify #49462962681 both **SUCCESS**.
- PR #579: merged as `2e2f771eaad6c60b5c7536e9988a46b12b8581f1`; exact PR head `7b6319a3887af214485f2538bdae378a0dfeb36f`; exact-head CI #49463474179 and Verify #49463474254 **SUCCESS**. Post-merge CI #49470427910 and Verify #49470427859 **SUCCESS**; Verify's API Studio validation and aggregate Build passed, and Main validation was skipped after exact-head validation was reused.
- PR #581: merged as `6ab5460a33b057b9748af1d489a9ab588f62132a`; exact PR head `0c35601facd62b659199e8a884b6e202d5360ca4`; CI #49472348379 and independent Verify #49472348619 **SUCCESS**; exact-head Cloudflare Pages Preview successful. Post-merge Main CI #49490756422 and Verify #49490756545 both **SUCCESS**; Verify completed Main typecheck/build, Chromium E2E and screenshot artifact validation. This is not Production deployment or fresh Production crawl evidence.
- Duplicate PR #571: closed without merge; overlapping Lint failure was due to two arrow-parens violations.
- Production deployment/crawl after PR #581: **NOT VERIFIED**. The 260-URL production crawl remains tied to the older `603dc60` application revision.
- AdSense account approval / serving / CMP readiness: **BLOCKED / UNKNOWN**.
- Traffic, GSC, GA4 event data, Bing performance, rankings, ad performance, earnings and revenue: **NOT ACCESSED**.
- Paid spend, Production/DNS/Cloudflare/Pages/Worker changes, account-side AdSense review, CMP/consent changes: **NOT PERFORMED**.

This checkpoint supersedes earlier dated active Mainline summaries. Older documents remain historical evidence and should not be used as the current PR/branch state.

- PR #583: merged as `1e298e2d6be63839c0d6bd02b5eb237d5d4ad61d`; exact PR head `20e93a3dbf37455bc1f8f1e6f23dfbac5830c237`; CI #49491811160 and Verify #49491811046 **SUCCESS**; exact-head Preview successful; post-merge Main CI #49539138647 and Verify #49539138635 **SUCCESS**.
- PR #584: merged as `cf45630f15bdda820b1f5cb9f64a3653c77fb75d`; exact PR head `08bdc2ecf7ec9278d4a0f56e9424868cdba3eab2`; CI #49493995441 and Verify #49493995410 **SUCCESS**; exact-head Preview successful. At checkpoint preparation, post-merge Main CI #49539178821 and Verify #49539178976 were **IN PROGRESS**; no terminal result is claimed.

- PR #584 post-merge Main CI #49539178821 and Verify #49539178976 both later completed **SUCCESS**; the earlier in-progress note above is superseded by this ledger.
- PR #585 post-merge Main CI #49539903647 and Verify #49539903661 both completed **SUCCESS**.
- PR #586 exact-head CI #49542646887 and Verify #49542647387 both **SUCCESS**; Pages CoderKit Preview for exact head `29c03f0` **SUCCESS**; squash merge `79ea10a8324dc1258f06689d2d655c88d840e2ee`. Post-merge Verify #49545704559: Main validation skipped by exact-tree reuse; API Studio validation was still in progress at this checkpoint.

- PR #587 exact-head CI #49548035862 and independent Verify #49548035868 both **SUCCESS**, including Main Chromium E2E and all screenshot/artifact checks; exact-head CoderKit and API Studio Pages Previews both **SUCCESS**; squash merge `97173633b36451587f998b7fc6e921dd8cece850`.
- PR #587 post-merge Main CI #49550584131 and Verify #49550583971 both completed **SUCCESS**.
