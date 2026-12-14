# DigDevBox Mainline SEO execution checkpoint — 2026-12-15

**Repository:** `yqh-core/dev-tools`  
**Current Main baseline:** `763832d91dd8f341a3978a38de94e11674ad8769`  
**Timezone:** Asia/Taipei (UTC+8)  
**Scope:** DigDevBox Main site only. No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data accessed.

## 1. Latest integrated change

PR [#570](https://github.com/yqh-core/dev-tools/pull/570) was squash-merged on 2026-12-14 at 16:54:49 UTC. Merge commit: `763832d91dd8f341a3978a38de94e11674ad8769`.

- Prevents GuideArticle from reusing content loaded for a previous tool route or locale while the next lazy-loaded guide dictionary is pending.
- Associates the resolved guide with both the active tool path and normalized locale; clears stale state during transitions.
- Uses the build-time guide snapshot as a fallback only for the default English locale. A pending Chinese locale no longer displays stale English guide sections.
- Adds `aria-busy` state and avoids rendering an empty table of contents while the active guide is unavailable.
- Adds a Chromium regression which delays the Chinese guide chunk during an in-place English-to-Chinese switch and checks that old article sections disappear before the Chinese sections appear.

Exact PR-head checks on `84d99928f92ad9d00ea21ca912a7bb9ce51a01c3` completed successfully: CI #49336343936, Verify #49336343888, Main validation/build, API Studio validation, CoderKit Preview and API Studio Preview. The post-merge Main commit's CI/Main validation jobs were classified as skipped/reused; the API Studio-only post-merge work is not Main-site Production evidence. No Main Production deployment or fresh Production crawl is claimed.

## 2. Current SEO engineering baseline

The latest recorded source/build inventory remains:

- 121 canonical tool routes; 121 EN and 121 ZH guide records.
- 116 primary keyword records plus 5 intentional aliases.
- 121 generated guide URLs, 121 tool-to-guide entry links, 547 resolving guide-to-guide links and zero orphan guides.
- Sitemap: 206 registry URLs = 7 static + 121 tool + 78 guide pages. The other 43 generated guide pages remain accessible/self-canonical but outside the current 30% novelty + shape safeguards.
- English-default, single-URL indexation architecture. Do not add a /zh/ canonical family or hreflang URL expansion.
- Keep the existing route, keyword, cluster, guide, canonical, robots, sitemap and internal-link sources of truth. Do not create parallel systems or low-value pages.
- S1–S12 and S1′ public-copy freeze remain in force. Do not edit protected titles, H1s, descriptions, FAQs, examples, About, Privacy or other frozen copy without a separate coordinated clearance record.

The last completed Production technical crawl still applies only to application revision `603dc60f62bbbf345c85b2abb4daebd583386237`: 260/260 sampled URLs returned HTTP 200 with zero 404/redirect; five representative Brotli probes succeeded. It predates PRs #560–#570 and must not be represented as post-merge Production validation.

## 3. Active existing-route acceptance batch

**Branch:** `seo/tools-catalog-static-discovery-2026-12-15`

The next source-backed opportunity, recorded in Issue #64 at 2026-12-14 16:36 UTC, is to protect full initial-HTML discovery on `/tools/`.

Source review:
- `src/pages/ToolsCatalog.vue` renders one `.catalog-card` RouterLink for each item in `toolStore.toolsByCategory`.
- The directory is backed by the existing shared tools registry/store; it does not need a second route list.
- The existing static HTML discovery helper fetches the response and parses it with JSDOM without executing client JavaScript. The spec already checks homepage, tool/guide journey and selected guide entry links but did not assert the full directory response.
- The API Studio flagship destination is intentionally separate from the 121 canonical tool routes.

Acceptance added to the existing `static-html-discovery.e2e.spec.ts`:
1. Fetch `/tools/` through the initial HTML request helper (no client-side hydration).
2. Require exactly 121 `.catalog-card` elements, selecting cards regardless of whether an href exists so missing destinations cannot disappear from the count.
3. Reject empty, external, protocol-relative or non-canonical hrefs; require all destinations to be unique and trailing-slash canonical paths.
4. Confirm representative existing routes, including JSON Workspace, JWT Parser, Percentage Calculator and HTTP Status Codes.
5. Confirm API Studio appears as the separate flagship link and is not counted as a tool card.
6. Remove the obsolete fixed “101 tools” value from the source comment; tool count continues to come from the shared registry.

This is a regression-coverage task, not a claim that the live directory is currently missing links. No runtime component, public copy, title/H1/meta, canonical, robots, Sitemap, keyword map, locale URL architecture or page inventory is changed. Exact-head CI/Verify must pass before merge. If the acceptance fails, inspect the actual SSR/store source and repair only the reproduced root cause; do not weaken the 121-route baseline.

## 4. Commercialization decision and gates

- All user-facing DigDevBox functionality remains free. Organic Search is the acquisition route; AdSense is the intended publisher-revenue route only after property-specific approval and policy/consent readiness.
- AdSense remains **BLOCKED / UNKNOWN** under [Issue #196](https://github.com/yqh-core/dev-tools/issues/196), pending owner-side Sites approval and ads.txt state, the exact site-detail issue, Policy Center (including Regulatory/TCF) evidence, and Privacy & Messaging / certified CMP evidence.
- GA4 analytics consent is not an advertising CMP. Repository source and public ads.txt cannot prove approval, ad serving or account readiness.
- Do not add subscriptions, paid tiers, paywalls, checkout, paid API quotas/downloads, affiliate/sponsorship or hosted storage. Do not request AdSense review or change ads, account, consent/CMP, DNS, Cloudflare, Pages, Worker or Production settings from repository-only evidence.
- Existing privacy/data-flow inventories remain source-level evidence, not a Cloudflare/provider retention attestation. Public privacy disclosure copy remains S1′-held until the full evidence and coordinated copy-clearance gate are complete.

## 5. Remaining blockers and execution order

1. Finish the `/tools/` initial-HTML discovery acceptance on the branch above. The first exact-head run passed, but review identified that `.catalog-card[href]` could omit a card missing its href. The follow-up now counts every `.catalog-card`, validates each destination and removes the obsolete 101-tool source comment. Merge only after the updated exact-head CI and independent Verify are terminal SUCCESS; preserve the Main Chromium evidence and exact tested SHA.
2. Continue Issue #195 only when exact Production response-origin/header evidence or a new, reproducible source-backed compatibility defect exists. Do not repeat the known failed resolver probe, blanket-remove static Pages ACAO, alter CSP by guesswork or introduce `unsafe-eval`.
3. Keep Issue #196 BLOCKED / UNKNOWN until owner-side AdSense and certified CMP evidence is available. No review request, placements or Auto ads change.
4. Keep the five bilingual guide accuracy findings documented in Issue #64. They are source-backed factual issues, but public copy remains frozen until coordinated EN/ZH copy clearance; do not add a false OTP verification feature merely to match inaccurate guide text.
5. After the catalog batch, choose the next Main work only from a reproduced existing-route task/reliability gap. Do not move to DigImg or another site before the Main-site acceptance queue progresses.

## 6. Validation and authorization ledger

- PR #570: merged; exact-head CI/Verify and preview checks passed.
- PR #570 post-merge Main workflow: Main application checks were skipped/reused by the repository's exact-tree/path classifier; separate API Studio post-merge checks are not Main Production evidence.
- Catalog acceptance candidate on `seo/tools-catalog-static-discovery-2026-12-15`: first exact-head CI #49341479085 and Main Verify #49341479121 passed. A focused follow-up strengthens card selection and removes an obsolete source comment; its new SHA must receive its own exact-head CI/Verify before merge.
- Production deployment/crawl after PR #570: **NOT VERIFIED**.
- AdSense account approval / serving / CMP readiness: **BLOCKED / UNKNOWN**.
- Traffic, GSC, GA4 event data, Bing performance, rankings, ad performance, earnings and revenue: **NOT ACCESSED**.
- Paid spend, Production/DNS/Cloudflare/Pages/Worker changes, account-side AdSense review, CMP/consent changes: **NOT PERFORMED**.

This checkpoint supersedes earlier dated active Mainline summaries. Older documents remain historical evidence and should not be used as the current PR/branch state.
