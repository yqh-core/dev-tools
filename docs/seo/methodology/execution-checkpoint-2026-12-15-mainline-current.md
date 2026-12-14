# DigDevBox Mainline SEO execution checkpoint — 2026-12-15

**Repository:** `yqh-core/dev-tools`  
**Current Main baseline:** `9488f1c9f2f399f4fa61a4bff20d80f11efd72f8`  
**Timezone:** Asia/Taipei (UTC+8)  
**Scope:** DigDevBox Main site only. No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data accessed.

## 1. Latest integrated change

PR [#572](https://github.com/yqh-core/dev-tools/pull/572) was squash-merged on 2026-12-14 at 17:31:30 UTC. Merge commit: `9488f1c9f2f399f4fa61a4bff20d80f11efd72f8`.

- Protects `/tools/` as a server-rendered discovery surface by asserting exactly 121 `.catalog-card` elements in the initial HTML, including elements missing `href`.
- Requires each destination to be a non-empty single-slash root-relative path; rejects external/protocol-relative links, duplicate destinations and non-canonical trailing-slash paths.
- Confirms representative existing tool routes and separately confirms the API Studio flagship link is not counted as one of the 121 tools.
- Replaces the stale fixed “101 tools” source comment with registry-based wording. This is comment-only; no runtime behavior changed.
- Updates the SEO README, execution checkpoint and acceptance contract.

Exact PR-head checks on `95fc770a013c68f0ba8861d4fb618eac4f519c32` passed: CI [#49345142131](https://github.com/yqh-core/dev-tools/actions/runs/49345142131) and independent Verify [#49345142207](https://github.com/yqh-core/dev-tools/actions/runs/49345142207), including Main typecheck/build, SEO gates, full Chromium E2E, responsive screenshot artifacts/integrity, API Studio validation and aggregate Build.

Post-merge Main CI [#49348770599](https://github.com/yqh-core/dev-tools/actions/runs/49348770599) and Verify [#49348770787](https://github.com/yqh-core/dev-tools/actions/runs/49348770787) also completed **SUCCESS**. The path classifier intentionally skipped Main application validation because the merged changes were test/docs/comment-only; API Studio validation and aggregate Build passed. This is not a Production deployment or fresh Production crawl.

PR #570 remains the immediately preceding runtime change: it fixed GuideArticle's stale content during asynchronous route/locale transitions and added a delayed-Chinese-chunk Chromium regression. Its merge commit is `763832d91dd8f341a3978a38de94e11674ad8769`.

## 2. Current SEO engineering baseline

- 121 canonical tool routes; 121 EN and 121 ZH guide records.
- 116 primary keyword records plus 5 intentional aliases.
- 121 generated guide URLs, 121 tool-to-guide entry links, 547 resolving guide-to-guide links and zero orphan guides.
- Sitemap: 206 registry URLs = 7 static + 121 tool + 78 guide pages. The other 43 generated guide pages remain accessible/self-canonical but outside the current 30% novelty + shape safeguards.
- English-default, single-URL indexation architecture. Do not add a `/zh/` canonical family or hreflang URL expansion.
- Keep the existing route, keyword, cluster, guide, canonical, robots, Sitemap and internal-link sources of truth. Do not create parallel systems or low-value pages.
- S1–S12 and S1′ public-copy freeze remain in force. Do not edit protected titles, H1s, descriptions, FAQs, examples, About, Privacy or other frozen copy without a separate coordinated clearance record.

The last completed Production technical crawl still applies only to application revision `603dc60f62bbbf345c85b2abb4daebd583386237`: 260/260 sampled URLs returned HTTP 200 with zero 404/redirect; five representative Brotli probes succeeded. It predates PRs #560–#572 and must not be represented as post-merge Production validation.

## 3. Next existing-route acceptance candidate — Roman Numeral Converter

**Route:** `/roman-numeral-converter/`  
**Keyword-map priority:** P2; existing bidirectional Roman/Arabic conversion intent. No search-volume, difficulty or SERP metrics are asserted.

Source review identified two reproducible logic defects:

1. `ROMAN_NUMBER_REGEX` uses optional/repeated segments that all accept zero characters. Therefore `isValidRomanNumber('')` returns `true`; `romanToArabic('')` then reduces the empty string to `0`. The Vue component's `useValidation` marks the empty value valid, displays `0`, and leaves the Copy button enabled.
2. The Arabic output copy source is `() => String(outputNumeral)`. `outputNumeral` is a ComputedRef object, not its value. The lockfile pins `@vueuse/core@10.3.0`; its `useClipboard` calls `toValue(source)`, invoking this getter. The getter therefore yields the object string rather than the converted numeral.

The existing service test file covers `arabicToRoman` but not `isValidRomanNumber` / `romanToArabic`; no route-specific E2E spec is registered in `.github/workflows/verify.yml` or `scripts/workflow-validation-ownership.check.mjs`.

Planned acceptance in the existing Main test lane:
- Reject empty Roman input and return a null/invalid result rather than zero.
- Add service tests for empty input, representative valid values, malformed subtractive/repetition patterns, whitespace and boundary values in both directions.
- Correct the Arabic-result copy getter to read the computed value.
- Add a focused Chromium regression for blank input validation and disabled Copy, valid input recovery, and exact clipboard output for a known result.
- Register the new existing-route E2E once in Main Verify and the workflow-validation ownership list, with the established screenshot/artifact pattern.

No new URL, public copy, title/H1/meta, keyword assignment, canonical, robots, Sitemap, locale architecture or guide content is part of this task. Do not increase the 121-route inventory or use test count as a goal.

## 4. Google Search Central documentation review — 2026-12-15

- The December 7 Sitemap guidance reiterates that `<lastmod>` should be emitted only when it reflects a verifiable significant page change; date-time values require an explicit timezone offset. Current `scripts/build-seo.mjs` emits no `<lastmod>`, so no guessed timestamp or sitemap change is justified.
- The December 9 explicit-video file guidance and December 11 UGC/forum program update do not apply to DigDevBox's current product-led, English-first, non-UGC site.
- Google's December 1 AI Search guidance says AI Search features build on core Search ranking/quality systems. Continue the existing user-task/product-evidence workflow; do not create a parallel “GEO” page system.
- References: [Search Central documentation updates](https://developers.google.com/search/updates?hl=en), [Sitemap `<lastmod>` guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [AI Search guidance](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation).

## 5. Commercialization decision and gates

- All user-facing DigDevBox functionality remains free. Organic Search is the acquisition route; AdSense is the intended publisher-revenue route only after property-specific approval and policy/consent readiness.
- AdSense remains **BLOCKED / UNKNOWN** under [Issue #196](https://github.com/yqh-core/dev-tools/issues/196), pending owner-side Sites approval and ads.txt state, the exact site-detail issue, Policy Center (including Regulatory/TCF) evidence, and Privacy & Messaging / certified CMP evidence.
- GA4 analytics consent is not an advertising CMP. Repository source and public ads.txt cannot prove approval, ad serving or account readiness.
- Do not add subscriptions, paid tiers, paywalls, checkout, paid API quotas/downloads, affiliate/sponsorship or hosted storage. Do not request AdSense review or change ads, account, consent/CMP, DNS, Cloudflare, Pages, Worker or Production settings from repository-only evidence.
- Existing privacy/data-flow inventories remain source-level evidence, not a Cloudflare/provider retention attestation. Public privacy disclosure copy remains S1′-held until the full evidence and coordinated copy-clearance gate are complete.

## 6. Remaining blockers and execution order

1. Implement the narrow Roman Numeral Converter correctness fix and exact existing-route unit/Chromium acceptance described in Section 3. Preserve all public SEO and route contracts.
2. Continue Issue #195 only when exact Production response-origin/header evidence or a new, reproducible source-backed compatibility defect exists. Do not repeat the known failed resolver probe, blanket-remove static Pages ACAO, alter CSP by guesswork or introduce `unsafe-eval`.
3. Keep Issue #196 BLOCKED / UNKNOWN until owner-side AdSense and certified CMP evidence is available. No review request, placements or Auto ads change.
4. Keep the five bilingual guide accuracy findings documented in Issue #64. They are source-backed factual issues, but public copy remains frozen until coordinated EN/ZH copy clearance; do not add a false OTP verification feature merely to match inaccurate guide text.
5. Keep DigDevBox Main ahead of DigImg and other sites until the Main existing-route acceptance queue advances.

## 7. Validation and authorization ledger

- PR #570: merged as `763832d91dd8f341a3978a38de94e11674ad8769`; exact-head CI/Verify and Preview checks passed. Its changes predate the current Main baseline.
- PR #572: merged as `9488f1c9f2f399f4fa61a4bff20d80f11efd72f8`; exact-head SHA `95fc770a013c68f0ba8861d4fb618eac4f519c32`; CI #49345142131 and Verify #49345142207 **SUCCESS**.
- PR #572 post-merge Main CI #49348770599 and Verify #49348770787 **SUCCESS**. Main application validation was skipped by the path classifier; independent API Studio validation and aggregate Build passed.
- Duplicate PR #571: closed without merge; overlapping Lint failure was due to two arrow-parens violations.
- Production deployment/crawl after PR #570: **NOT VERIFIED**. The 260-URL production crawl remains tied to the older `603dc60` application revision.
- AdSense account approval / serving / CMP readiness: **BLOCKED / UNKNOWN**.
- Traffic, GSC, GA4 event data, Bing performance, rankings, ad performance, earnings and revenue: **NOT ACCESSED**.
- Paid spend, Production/DNS/Cloudflare/Pages/Worker changes, account-side AdSense review, CMP/consent changes: **NOT PERFORMED**.

This checkpoint supersedes earlier dated active Mainline summaries. Older documents remain historical evidence and should not be used as the current PR/branch state.