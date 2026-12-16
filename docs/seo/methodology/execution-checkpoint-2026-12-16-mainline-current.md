# DigDevBox Mainline SEO and commercialization checkpoint — 2026-12-16

**Repository:** yqh-core/dev-tools  
**Main HEAD before this documentation checkpoint:** 6b8123af30cfe83a7ecb9ff95bfdb8b2fc791f17 (PR #602 merged; this was the base immediately before PR #603).  
**Checkpoint integration:** PR #603 merged as c6626b4cd454a1c81e546ae27e3c51addcf163ec; exact-head CI #49807301241 and independent Verify #49807301418 both SUCCESS.  
**Current application Main:** 9543792c4444ab3e7972369012db07ebea3dd672  
**Timezone:** Asia/Taipei (UTC+8)  
**Scope:** DigDevBox main site only. This checkpoint is based on repository source, exact GitHub checks and the dated Production crawl below. It is not a traffic or revenue report.

## 1. Executive status

### Current execution update — PR #600 / PR #602 integrated (2026-12-16)

The following is the newest control-plane state and supersedes any older active-candidate wording below. It does not replace the separately identified application and Production build markers.

#### PR #600 — production validation survives proven documentation-only Main advances

[PR #600](https://github.com/yqh-core/dev-tools/pull/600) is integrated in Main commit `48c6a6780732d19478db77d46b1fb8301f4abf1e`, the parent of the current PR #602 merge. It updates the release wait, post-deploy smoke and SEO Production crawl guards so that a later Main commit is accepted only when GitHub ancestry, merge-base, complete commit/change-file evidence and the existing deployability classifier prove the advance is non-deployable documentation-only work. Runtime, asset, unknown-path, incomplete-comparison or uncertain-ancestry changes still fail closed. This prevents a docs-only checkpoint from incorrectly superseding a valid application deployment while a release waiter is running; it does not itself deploy or crawl the application.

#### PR #602 — Random Port Generator Production task journey test

[PR #602](https://github.com/yqh-core/dev-tools/pull/602) was squash-merged on 2026-12-16 as `6b8123af30cfe83a7ecb9ff95bfdb8b2fc791f17` from exact head `8cd2544ca96bf05b2e2d234a40a1e62174a67d90`.

- Exact-head CI [#49795620515](https://github.com/yqh-core/dev-tools/actions/runs/49795620515): **SUCCESS**.
- Independent Verify [#49795620557](https://github.com/yqh-core/dev-tools/actions/runs/49795620557): **SUCCESS**.
- Exact branch Preview deployed successfully at https://seo-production-random-port-j.coderkit.pages.dev .
- The post-deploy Production browser lane now runs the existing Random Port Generator E2E spec after production identity and smoke gates. It checks first-party route JS/CSS asset responses, a valid generated port, Refresh, exact clipboard Copy, and that the task output/actions fit a 320px viewport. Workflow-ownership regression coverage prevents the lane from silently disappearing.
- This is a test/control integration only. It did not change application route code, SEO metadata, sitemap, canonical, robots, page copy, Cloudflare configuration or Production settings. The merge itself does not prove that the post-deploy Production test has run; it will provide task acceptance only when a qualifying deployed application revision reaches that lane and the lane executes successfully.

#### Current release and Production evidence boundaries

- Current default-branch documentation/control HEAD: `6b8123af30cfe83a7ecb9ff95bfdb8b2fc791f17`.
- Current application Main remains `9543792c4444ab3e7972369012db07ebea3dd672`.
- Last positively verified Production application build remains `c8001df91ccbcb1970a7033199fea1a5e0caa0c8`; its fresh crawl returned 260/260 HTTP 200 with zero 404s and zero redirects.
- The latest application Main `9543792` is still **NOT PRODUCTION-VERIFIED**. The historical Random Port Generator asset 404 was not reproduced on `c8001df`, but its root cause remains UNKNOWN and the latest Main Generate/Refresh/Copy journey remains TO_VERIFY. Keep Issue #590 OPEN until a matching deployed build identity and the new post-deploy browser lane both pass.
- No new Production deployment, live crawl, manual Actions dispatch, cache purge, or Cloudflare/DNS/Pages/Worker mutation was initiated by the PR #602 merge.

#### Commercialization boundary

The free/local-first product model remains unchanged. AdSense remains **BLOCKED / UNKNOWN** under [Issue #196](https://github.com/yqh-core/dev-tools/issues/196): repository source confirms the publisher loader and ads.txt declaration, but current Sites approval, exact site-level issue text, Policy Center state, Auto ads state, and applicable Google-certified CMP/TCF evidence remain owner-side gates. Do not infer approval or ad serving from source code, ads.txt, analytics consent or empty report rows. No ad placement, Auto ads, CMP, consent, AdSense review request or account setting was changed.

Measurement boundary: no GSC, GA4, Bing performance, traffic, ranking, ad-performance, earnings or revenue data was accessed for this update.


The Main site remains in construction mode. The next increment is not more URLs or a wider keyword list: it is to protect the usefulness, reliability and discoverability of the existing product set.

- **Current documentation/control Main:** `6b8123af30cfe83a7ecb9ff95bfdb8b2fc791f17`, following PR #602; **current application Main:** `9543792c4444ab3e7972369012db07ebea3dd672` (PR #597).
- **Latest product-integrity changes:** PR #588 (TOML-to-JSON integer fidelity), PR #589 (CSV surplus-column collision handling), PR #593 (Random Port Generator production-mode runtime regression coverage), PR #594 (JSON5 numeric-fidelity guards), PR #596 (YAML→TOML signed 64-bit integer fidelity) and PR #597 (JSON→GET parameters numeric-precision guard) are merged.
- **Highest-priority open Production gate:** Issue #590 — recovery of the prior asset 404 was observed on `c8001df`, but latest application Main `9543792` is not Production-verified and the live Generate/Refresh/Copy journey is not yet accepted.
- **SEO architecture:** preserve the existing 121-route / keyword / guide / sitemap source-of-truth system and its content-quality safeguards.
- **Commercial model:** all DigDevBox features remain free. Organic Search is the acquisition channel; AdSense remains blocked/unknown pending owner-side approval, policy and CMP evidence under Issue #196.
- **Measurement boundary:** no GSC, GA4 event, Bing performance, rankings, traffic, ad-performance, earnings or revenue data was accessed for this checkpoint.

## 2. Latest Mainline continuation — PR #596 and #597 (2026-12-16)

### PR #596 — YAML → TOML signed 64-bit integer fidelity

[PR #596](https://github.com/yqh-core/dev-tools/pull/596) merged as `c8001df91ccbcb1970a7033199fea1a5e0caa0c8` from exact head `a769506f3cb87548d48d8475779b9c87a574968b`.

- Existing `/yaml-to-toml/` conversion now parses integer tokens as BigInt, preserves valid TOML signed 64-bit digits, and rejects values outside the range without partial output.
- Exact-head CI #49745056480 and Verify #49745056511: **SUCCESS**; Main validation and aggregate build passed. API Studio validation skipped by expected changed-path classification.
- Exact-head CoderKit Preview deployed commit `a769506`: https://c25f041b.coderkit.pages.dev .
- Post-merge Main CI #49756979602 and Verify #49756979566: **SUCCESS**.

### PR #597 — JSON → GET parameters precision protection

[PR #597](https://github.com/yqh-core/dev-tools/pull/597) merged as `9543792c4444ab3e7972369012db07ebea3dd672` from exact head `d65e106b305ca9b75f69a8ee5aa343d647aa7c60`.

- Existing `/json-to-get-params/` reuses the shared `jsonNumberPrecisionError` scanner after JSON syntax validation and before parsed values are flattened. Unsafe integer and precision-changing decimal tokens fail closed with the shared actionable message and no query output.
- Quoted large identifiers and positive/negative safe-integer boundaries remain valid. The reverse GET params → JSON direction remains unchanged; query values remain strings.
- Exact-head CI #49757369509: **SUCCESS**. Independent Verify #49757369455: **SUCCESS**, including Main typecheck/build, the selected Main Chromium cohort, screenshot uploads, artifact validation and manual-review artifact upload. API Studio product validation skipped as expected for this Main-only scope.
- Exact-head CoderKit Pages Preview comment confirms deployment of `d65e106`: https://9da89e3b.coderkit.pages.dev .
- Post-merge Main CI #49761510595: workflow **SUCCESS**; duplicate CI lane skipped by exact-tree classifier after exact-head CI passed.
- Post-merge Main Verify #49761510642: aggregate **SUCCESS**; build passed, Main and API Studio product lanes skipped by exact-tree reuse/scope classification. This is not represented as a fresh second Main browser run or Production verification.

No new routes, guides, keyword records, titles/H1/meta/body copy, canonical, robots, Sitemap, locale, internal-link graph, analytics, consent, advertising, AdSense, DNS, Cloudflare, Pages, Worker or Production setting changes were made in either batch.

### Current Production incident boundary — Issue #590 (updated 2026-12-16)

Issue [#590](https://github.com/yqh-core/dev-tools/issues/590) remains **OPEN — RECOVERY OBSERVED ON `c8001df` / LATEST APPLICATION MAIN `9543792` NOT PRODUCTION-VERIFIED / ROOT CAUSE UNKNOWN / PRODUCTION TASK JOURNEY TO_VERIFY**.

#### Fresh Production recovery evidence on application Main `c8001df`

PR #596's Main application commit `c8001df91ccbcb1970a7033199fea1a5e0caa0c8` reached the exact Production identity gate. The later Main production crawl [#49757031987](https://github.com/yqh-core/dev-tools/actions/runs/49757031987) completed its deployment wait, Main crawl and quality enforcement jobs with **SUCCESS**. Its artifact [16979701488](https://github.com/yqh-core/dev-tools/actions/runs/49757031987) was downloaded and inspected:

- 260 visited results; all 260 returned HTTP 200; the 404 table has zero rows; the redirects table has zero rows.
- `/random-port-generator/` returned HTTP 200 and the SiteOne heading record contains its H1, “Random port generator”.
- The crawled shared JavaScript entry `/assets/index-144b748e.js` returned HTTP 200 (1,145,561 bytes; cache lifetime 31,536,000 seconds). The shared stylesheet `/assets/index-9e6a6bb1.css` returned HTTP 200 (57,206 bytes; the same one-year cache lifetime).
- The previous failing hash `/assets/index-9d8b9f79.js` is absent from this later report.
- Post-deploy smoke [#49757032164](https://github.com/yqh-core/dev-tools/actions/runs/49757032164) completed **SUCCESS**, including its homepage visual job.

**Conclusion:** the Dec 15 asset 404 was not reproduced in the fresh Production crawl on `c8001df`. This is positive recovery evidence for that exact Production application revision, not proof of the historical root cause or the route's full browser task acceptance. The smoke's visual check is the homepage; it does not exercise Random Port Generator Generate/Copy/Refresh.

#### Latest application Main `9543792` is not Production-verified

PR #597 merged the current application Main as `9543792c4444ab3e7972369012db07ebea3dd672`. Its exact-head CI, Main Verify and CoderKit Preview passed. Its automatic Production wait/smoke [#49761578300](https://github.com/yqh-core/dev-tools/actions/runs/49761578300), however, stopped at the release-identity boundary:

- No exact `Cloudflare Pages: coderkit` check appeared for `9543792`; the live marker observed by the waiter was still `c8001df`.
- After ten of ninety possible polls, Main advanced to the docs-only checkpoint `d114daece5bafa02b881f9cec08a0f92d093d789`; the script correctly aborted the superseded event.
- The paired SEO crawl [#49761578412](https://github.com/yqh-core/dev-tools/actions/runs/49761578412) skipped its Main crawl and quality gate. Later docs-only PR #598 smoke/crawl workflows [#49762055232](https://github.com/yqh-core/dev-tools/actions/runs/49762055232) and [#49762055380](https://github.com/yqh-core/dev-tools/actions/runs/49762055380) also skipped Production work by path scope.

Therefore `c8001df` is the last Production application build marker positively observed in these records. Do not describe `9543792` as deployed or crawled in Production until a matching Pages identity and fresh production crawl are recorded.

#### Evidence limits and next bounded action

The original SiteOne artifact #16895829594 preserves the 404-to-referrer relationship and per-URL status/type/size/cache lifetime, but not the fetched HTML body or exact response headers per URL. Its response-header table aggregates values across the entire crawl. The newer artifact #16979701488 has the same response-evidence limitation. The existing workflow's separate hashed-asset cache probe checks the homepage HTML and its top-level JS/CSS, not the Random Port Generator route's complete dynamic-import graph.

If a first-party JS/CSS 4xx recurs, the narrow evidence improvement should conditionally capture only the affected referrer HTML and an immediate re-probe of the exact failed asset, including a whitelisted header set (Date, Content-Type, Cache-Control, Age, ETag, Last-Modified, CF-Cache-Status and CF-Ray). Label the probe as a second request; do not imply it is the original crawler response. Keep the existing SiteOne failure gate unchanged. The fresh `c8001df` crawl has zero 404 findings, so no speculative cache, DNS, Cloudflare or Pages mutation is warranted on this evidence alone.

Google Search Central's current crawling-error guidance says both document response and rendered content matter, including loading/running embedded resources such as scripts. A soft 404 should only be claimed when rendered content is blank, nearly blank or prominently erroneous. Keep an HTTP-200 document distinct from a missing JS asset. Do not hide the asset in robots.txt, redirect it to the homepage or weaken the crawler gate.

Official guidance checked 2026-12-16:
- https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/essentials

No Cloudflare Pages environment, cache rule, DNS, Worker, secret or Production setting changed. No deployment, cache purge or manual workflow dispatch was initiated by this checkpoint update. No GSC, GA4, Bing performance, traffic, rankings, ad performance or revenue data was accessed. Preserve the 121-route SEO architecture, 30% guide novelty gate, English-first single-URL architecture and S1–S12/S1′ public-copy freeze. AdSense #196 remains BLOCKED / UNKNOWN.

---

## 3. Mainline integration and verification

### PR #588 — TOML to JSON integer fidelity

Merged to Main as 2ebf676b9a43985f26c88e9a8da380c9071b8023 from exact PR head 533f3b1dfc16e1a3eb7ee7d950af0babc24ebebd.

The shared converter now preserves signed 64-bit TOML integers as exact JSON number tokens, rejects integer literals outside TOML's signed 64-bit range before parser narrowing, preserves negative zero and date/time values, and refuses TOML non-finite values rather than silently converting them to JSON null. The implementation is shared by the standalone TOML-to-JSON route and JSON Workspace's TOML Parse step.

Exact-head checks read from GitHub for commit 533f3b1: CI, Main validation, API Studio validation, build and both CoderKit/API Studio Pages preview checks all concluded SUCCESS. This is exact-head validation and Preview evidence, not a new Production crawl.

### PR #589 — collision-safe CSV surplus columns

Merged to Main as 3e6dfbfd33360c46e435d350f142bd17fe146f87 from exact PR head eaa0f7a12b5a8a2edc0c448225d97db986e4ba15.

The shared CSV projection now allocates overflow-column names without overwriting source headers such as __extra_1. It keeps generated columns stable across rows, exposes the full preview shape, and reports the actual generated keys. The shared behavior covers both CSV-to-JSON and JSON Workspace's CSV Parse workflow.

Exact-head CI #49568616952 and Verify #49568617080 concluded SUCCESS; Main and API Studio validation, build, and both CoderKit/API Studio Preview checks passed on that head. Post-merge Main CI #49571490019 was classified docs-only and its CI job skipped; post-merge Verify #49571489941 completed its build and API Studio validation while Main validation was skipped by the classifier. Do not describe those skipped post-merge jobs as a fresh Main runtime test.

## PR #594 — JSON5 converter numeric-fidelity protection (merged 2026-12-16)

[PR #594](https://github.com/yqh-core/dev-tools/pull/594) was squash-merged as Main commit `11acb103220f31097e3b7b058355d74f83012214` from exact head `464cf02a1ed2c3d808e79f608bcc469f9644b47c`.

The batch closes a source-confirmed silent precision-loss gap in three existing JSON5 routes:
- `/json-to-yaml-converter/`
- `/json-to-csv/`
- `/json-to-xml/`

All three routes now call the shared `jsonNumberPrecisionError` before JSON5 parsing in the transformer, so unsafe integer or precision-changing decimal tokens cannot continue to produce transformed output. The validation layer still presents the actionable precision error. The existing route-specific syntax/shape/XML-name checks and JSON5 syntax remain intact. No route, title/H1/meta/body copy, keyword mapping, guide, canonical, robots, Sitemap, locale or internal-link changes were made.

**Exact-head validation on `464cf02`:**
- CI [#49726868736](https://github.com/yqh-core/dev-tools/actions/runs/49726868736): **SUCCESS**; lint, Worker lint/bundle, unit tests and typecheck succeeded.
- Independent Verify [#49726868766](https://github.com/yqh-core/dev-tools/actions/runs/49726868766): **SUCCESS**.
- Main Chromium: **574 passed / 0 failed**, including the three new precision-fidelity journeys.
- Example coverage, SEO crawl-gate self-test, production-mode typecheck/build: **SUCCESS**.
- All configured responsive screenshot uploads, artifact validation and manual-review artifact upload: **SUCCESS**. Production-mode Verify dist contained 1,144 files and artifact `16967317067` was uploaded (SHA-256 `cea7efb2f632b7373e3df03c2882cc63a4b204a01d8be7be49e42819663e6fb6`).
- Exact-head CoderKit and API Studio Preview checks: **SUCCESS**, both identifying `464cf02`.
- API Studio product validation was skipped by the changed-path classifier because this was a Main-only change; it is not represented as a fresh API Studio test pass.

**Post-merge validation on Main `11acb10`:**
- Main ref now resolves to `11acb103220f31097e3b7b058355d74f83012214`.
- Push-triggered Verify [#49729039225](https://github.com/yqh-core/dev-tools/actions/runs/49729039225): aggregate **SUCCESS**. Build aggregation succeeded; Main validation and API Studio validation were skipped by the exact-tree classifier because the exact merged tree had already passed their required validation lanes on `464cf02`.
- Push-triggered CI [#49729039188](https://github.com/yqh-core/dev-tools/actions/runs/49729039188): the duplicate CI lane was skipped by the exact-tree classifier after exact-head CI passed; the classifier itself succeeded. This is safe check reuse, not a second full CI run.
- Post-merge wait-for-deployment and production smoke workflows [#49729077325](https://github.com/yqh-core/dev-tools/actions/runs/49729077325) and [#49729077231](https://github.com/yqh-core/dev-tools/actions/runs/49729077231) are still **IN PROGRESS** at this checkpoint snapshot. Do not describe Production deployment, production smoke or fresh Production crawl as passed. This automatic Main/Git integration pipeline is separate from Preview checks and does not close Issue #590.
- The API Studio Pages check for the merge SHA was still building at this snapshot; do not describe it as terminal success.

This batch does not address or close Production asset incident #590. No traffic, Search Console, GA4, ranking, ad-performance or revenue data was accessed. No Ads/CMP/consent, DNS, Cloudflare environment/cache/Worker or production-setting mutation was made by the repository change.

## 3. Production asset incident — Issue #590

The exact-Main Production crawl run #49572002916 was gated on the deployed Main SHA and found:

- Referring route: https://www.digdevbox.com/random-port-generator/
- Missing asset: https://www.digdevbox.com/assets/index-9d8b9f79.js
- Crawl result: 260 requested URLs; 259 HTTP 200; one HTTP 404; zero redirect hops; zero crawler transport errors; zero accepted false positives.
- The crawl job completed; the quality-enforcement job failed on this asset 404.
- The companion post-deploy smoke #49572002925 passed its configured production-smoke and homepage-visual jobs. API Studio Production smoke #49572002920 was skipped by scope and is not a fresh API Studio pass.

**Root cause remains UNKNOWN.** The evidence does not yet distinguish:
1. stale HTML or an intermediate cache serving a removed asset hash;
2. incomplete or inconsistent asset publication for the deployed Pages revision;
3. an incorrect asset base/path or deployment-manifest reference;
4. a browser/service-worker cache serving an older shell.

The browser-side generator initialization, generate/copy interaction, keyboard behavior and fresh-profile service-worker state were not verified by the crawler. Do not claim the tool interaction itself is browser-confirmed broken or fixed.

### Original Production artifact and repository/cache evidence checked

The original crawler artifact ZIP (artifact 16895829594 from run #49572002916) was downloaded and inspected, rather than relying only on the enforcement summary.

- The report lists 251 HTML-classified responses (the missing JavaScript request's 404 body is also HTML). Its aggregate cache table records 250 responses with Cache-Control public, max-age=0, must-revalidate; 7 with public, max-age=14400, must-revalidate; 2 with public, max-age=31536000, immutable; and 1 with no-store.
- The same aggregate table records CF-Cache-Status values: DYNAMIC (250), REVALIDATED (6), HIT (1), BYPASS (1), MISS (1) and EXPIRED (1). These values are aggregated across the crawl and are not mapped to each URL in the exported report. They must not be used to claim which individual response was HIT or carried the single Age observation.
- The current shared JavaScript bundle, /assets/index-d948c395.js, returned HTTP 200 (1,145,432 bytes); the stylesheet /assets/index-9e6a6bb1.css also returned HTTP 200 (57,206 bytes).
- The distinct /assets/index-9d8b9f79.js request returned HTTP 404 (1,978 bytes) and had no usable cacheLifetime value in the results record.
- This evidence makes a sitewide long-lived stale-HTML cache less likely: the 250 ordinary HTML responses were observed with DYNAMIC status and the dominant HTML revalidation policy. It does not conclusively exclude one URL-specific cache anomaly because the exported header aggregation does not retain a per-URL header mapping, and the exact page HTML body was not included in the artifact.

Repository observations remain:
- Current public/_headers gives immutable caching only to /assets/*; it does not define a separate Cache-Control rule for the HTML documents.
- Current Vite PWA configuration uses the generated service worker with autoUpdate. The inspected configuration does not define a custom runtime API-cache rule; this does not prove the generated worker's complete cache behavior or a visitor's current browser cache state.
- Cloudflare Pages documentation says Pages static HTML defaults to revalidation, while custom Cache Rules or legacy Page Rules on a proxied custom domain can take precedence. That remains a read-only diagnostic possibility, not proof that such a rule exists on this zone.
- The exact response header set for the Random Port Generator HTML and the individual cache status/age for the failing JS URL remain unavailable.

### Exact-tree build artifact comparison

The PR #589 Main Verify artifact was downloaded and inspected:

- Artifact ID 16895393203 (dist, from run #49568617080) was built from PR head eaa0f7a12b5a8a2edc0c448225d97db986e4ba15.
- GitHub's commit objects show that this PR head and deployed Main 3e6dfbfd33360c46e435d350f142bd17fe146f87 have the **same Git tree SHA**: 10a510aa5d0fec916802107634aab065b06481a9. This is exact source-tree parity, even though the commit SHAs differ.
- That Verify dist contains 382 /assets files. It includes assets/index-fe6e8794.js (1,145,352 bytes), assets/index-9e6a6bb1.css (57,206 bytes), assets/random-port-generator-b6bffc97.js (792 bytes), and assets/random-port-generator-95e78649.css. Its generated random-port-generator/index.html references the shared /assets/index-fe6e8794.js entry; the shared bundle maps the route's dynamic import to random-port-generator-b6bffc97.js.
- No file named index-9d8b9f79.js exists in that dist artifact, and no JavaScript file in the artifact contains that hash.
- The Production crawl for deployed Main instead fetched /assets/index-d948c395.js (1,145,432 bytes) successfully and requested /assets/index-9d8b9f79.js, which returned 404. Its CSS hash is the same index-9e6a6bb1.css as the Verify artifact.

**Interpretation:** this is a real difference between the observed Production asset graph and the exact-tree GitHub Verify dist. It is not yet proof of a Pages deployment omission: the two builds are not proven byte-for-byte environment-equivalent. The production main JS filename/size differs from the Verify entry JS; Cloudflare Pages supplies CF_PAGES_COMMIT_SHA at build time, while Verify's build does not. Other Pages build environment values and build logs have not been read.

### Build-environment parity gap

- .github/workflows/verify.yml invokes pnpm run build without explicitly setting VITE_VERCEL_ENV.
- src/config.ts defines app.env from VITE_VERCEL_ENV with default development; src/router.ts includes demoRoutes when app.env is development.
- scripts/build-main-or-api-studio.mjs selects the normal Main build outside the dedicated API Studio preview branch. Cloudflare Pages Git integration, not GitHub Actions, is the publisher.
- The effective CoderKit Pages Production value of VITE_VERCEL_ENV and the exact Pages build environment/log are not available in the connected GitHub repository context. Do not infer them or mutate them. Their parity with Verify must be checked read-only in the Pages project before using the Verify dist as proof of missing-file publication.

### Route-level code-splitting evidence

- The client router in src/router.ts builds tool routes from the tools registry and uses each tool's component loader.
- src/tools/random-port-generator/index.ts registers the actual UI with component: () => import('./random-port-generator.vue'), so the real Random Port Generator component is loaded as a route-level dynamic import.
- src/entry-server.ts and scripts/build-seo.mjs deliberately pre-render tool URLs with the ToolSeoPage SEO skeleton, not the real tool component. A successful static HTML crawl is not evidence that the real route chunk was downloaded or Generate/Copy/Refresh hydrated successfully.
- The exact-tree Verify artifact proves the expected Random Port Generator component chunk name for that build, but it is not the production deployment artifact. The 404 filename index-9d8b9f79.js is not the route component filename in Verify dist.
- The decisive missing evidence is the exact CoderKit Pages Production build log/asset manifest and the production main JS dynamic-import mapping. Compare those first, then verify service-worker/browser behavior if necessary.

**No Cloudflare, DNS, Pages, Worker, cache rule, purge, secret or Production setting was changed.** Root cause remains UNKNOWN. The current evidence points to a Production-vs-Verify asset graph discrepancy rather than a sitewide stale-HTML cache, but does not yet prove whether this is build environment parity, published asset omission, or one URL-specific stale response.

### Google Search interpretation and current technical priorities

The relevant Google Search Central guidance was checked against the live public documentation on 2026-12-16:

- Search Essentials prioritizes helpful, reliable, people-first content; descriptive language in prominent page locations; and crawlable links.
- Google's JavaScript SEO guide separates crawling, rendering and indexing. A URL returning HTTP 200 is normally queued for rendering; a non-200 **document response** may be skipped. This is distinct from a referenced JavaScript asset returning 404.
- This route's document response was crawled as HTTP 200 and the repository intentionally pre-renders its ToolSeoPage skeleton. Therefore, the missing asset is accurately classified as a Production runtime/rendering-integrity defect. It is not accurate to call the document URL itself a 404, or to claim the page is automatically excluded from indexing. A broken entry script can still prevent client-side hydration and the real tool interaction; verify the static content and browser behavior separately.
- Google recommends standard crawlable anchor links with href attributes. Sitemap URLs should be the preferred canonical URLs; sitemap inclusion is a discovery signal, not an indexing command.
- The current site is a small, curated product set, not a web-scale crawl-budget case. Continue to prioritize product-task usefulness, first-party asset health, route/sitemap/canonical parity and true internal links. Do not create bulk URLs or tune crawl budget as a substitute for fixing product quality.

Official references:
- Search Essentials: https://developers.google.com/search/docs/essentials
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Crawlable links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Sitemap best practices: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Technical SEO / crawl-budget guidance: https://developers.google.com/search/docs/fundamentals/get-started

### PR #593 remediation implementation status — 2026-12-16 (merged)

[PR #593](https://github.com/yqh-core/dev-tools/pull/593) was squash-merged into Main as `b74a09c001d73235f09fb609592235768d1d7e43` from exact PR head `ddf6ee02288a37ed386cb9eb1829a91ad21532ae`.

The merged batch:
1. Sets `VITE_VERCEL_ENV=production` explicitly in the Main Verify job, preventing the test build from silently using `src/config.ts`'s development fallback. This is a GitHub Verify change, **not** a Cloudflare Pages Production environment change.
2. Adds a Main Chromium regression for the existing Random Port Generator route: hashed JS/CSS response success, generated port range (1024–65535), Refresh producing a valid port, and Copy writing the exact displayed value to the clipboard.
3. Adds 320px viewport assertions requiring the generated result, Copy and Refresh controls to have bounding boxes fully inside the viewport before a screenshot is retained. Workflow ownership and dated acceptance documentation are updated with the test.

**Exact-head validation on `ddf6ee0`:**
- CI run [#49714122299](https://github.com/yqh-core/dev-tools/actions/runs/49714122299): **SUCCESS**.
- Independent Verify run [#49714122265](https://github.com/yqh-core/dev-tools/actions/runs/49714122265): **SUCCESS**. Main validation completed the full selected Chromium E2E job and uploaded the responsive screenshot. The API Studio validation lane was skipped by the changed-path classifier because this is a Main-only batch; that skip is expected and is not represented as a pass.
- Exact-head Cloudflare Pages CoderKit Preview and API Studio Preview checks both completed **SUCCESS**. These are Preview checks, not Production deployment evidence.
- Screenshot artifact [16960149683](https://github.com/yqh-core/dev-tools/actions/runs/49714122265) was downloaded and visually inspected. The 320×844 capture shows the generated port value and both Copy and Refresh controls within the viewport. This closes the prior screenshot-evidence gap where an earlier capture showed only the page header.

**Production boundary:** PR #593 improves Verify build-mode fidelity and adds a reproducible browser regression, but it does not establish the effective Cloudflare Pages Production environment or prove that the deployed asset graph is fixed. It did not change Production JavaScript, Pages environment variables, cache rules, DNS, Worker, service worker policy, CSP/CORS, or Production settings. No Production deployment, cache purge or fresh post-merge Production crawl is claimed. Issue #590 remains open; root cause of the observed `index-9d8b9f79.js` 404 remains **UNKNOWN** pending the owner-side Pages build/manifest and response evidence.

### Issue #590 acceptance sequence

1. Capture the exact document response for the canonical Random Port Generator URL: status, response body/build marker, Cache-Control, Age, ETag, Last-Modified, CF-Cache-Status and CF-Ray.
2. Extract every referenced first-party JS/CSS asset from that exact HTML response and check each asset against the same Production origin. Compare the referenced hashes with the deployed build asset manifest.
3. Determine whether the failing document is stale, the asset is absent from the deployment, or the generated path is wrong. Inspect the effective custom-domain cache rules and service-worker/browser state read-only before choosing a remedy.
4. Make only the narrow source/deployment correction supported by evidence; add a deterministic regression test for the confirmed failure mode. Do not weaken the crawl quality gate.
5. Verify exact-head CI and independent Verify before merge. Then separately verify exact deployed Main identity, the asset references, Random Port Generator interaction, and a fresh post-deploy crawl.

## 4. SEO architecture and content safeguards

The latest source/build checkpoint records:

- 121 canonical tool routes;
- 121 EN and 121 ZH guide records;
- 116 primary keyword records plus 5 intentional aliases;
- 121 generated guide URLs, 121 tool-to-guide entry links, 547 resolving guide-to-guide links and zero orphan guides;
- Sitemap: 206 registry URLs — 7 static, 121 tool and 78 guide URLs. The other 43 generated guides remain accessible/self-canonical but outside the 30% novelty and shape safeguards.

These are source/build inventory facts, not current Google indexation or ranking claims. Retain the 30% guide novelty threshold; do not pad copy to force sitemap inclusion.

Keep the English-default, single-URL indexation model. Do not add a /zh/ canonical family or hreflang routes while the separate localized-URL gates are unmet. Preserve S1–S12 and the S1′ public-copy freeze: no unapproved title, H1, description, body copy, FAQ, examples, About, Privacy, canonical, robots or sitemap rewrite.

## 5. Commercialization decision

The owner decision dated 2026-12-13 remains definitive:

- DigDevBox tools and user-facing product capabilities remain free.
- Google organic Search is acquisition, not direct revenue.
- AdSense is the intended publisher-revenue mechanism only after each site's approval and applicable policy/consent readiness.
- No subscriptions, Pro/Team/B2B tiers, paywalls, paid API quotas, paid downloads, checkout, affiliate/sponsored listings, cloud-sync upsells or paid entitlements.
- Do not degrade the free task experience to increase ad exposure.

### Current gates

- **AdSense — BLOCKED / UNKNOWN:** Issue #196 still requires current owner-side Sites approval and ads.txt status, exact site-detail issue text, Policy Center including Regulatory/TCF evidence, and Privacy & Messaging / certified CMP evidence. Source code, ads.txt and an authenticated connector do not prove approval or active serving.
- GA4 analytics consent is not an advertising CMP. Do not change the analytics gate or advertising consent based on source-only evidence.
- JSON Workspace remains a free, local-first, no-account workflow; its nine operations remain free. Do not convert persistence, sharing or continuity hypotheses into paid features.
- API Studio remains within its existing free/local-first boundary. Its security, retention and legal gates still apply; do not infer B2B demand or authorize paid entitlements.

No AdSense review, ad-unit placement, Auto ads, account mutation, CMP/consent change or public privacy-copy edit was performed.

## 6. Next execution order

1. Resolve Issue #590 with exact origin/header/asset-manifest evidence before other broad SEO work. The fix must address the actual source, not simply hide the crawler error or weaken the gate.
2. After the asset gate is green, continue existing-route product reliability and task-success improvements, prioritizing data fidelity, safe failure behavior, accessible controls and narrow-screen usability.
3. Maintain the shared route, keyword, cluster, guide, canonical, robots, sitemap and prerender sources of truth. Do not build parallel SEO registries or low-value pages.
4. Prepare any S1′ page-quality changes as source-backed briefs; do not publish protected copy until a formal clearance is recorded.
5. Continue AdSense only when the owner supplies the exact owner-side evidence listed in Issue #196. Until then, leave all advertising/consent settings unchanged.
6. Update this checkpoint and the existing Issue #64 progress record after each coherent batch; do not create a parallel backlog or use routine low-volume traffic exports as an implementation prerequisite.

## 7. Change and evidence ledger

- Verified GitHub Main ref after PR #593: b74a09c001d73235f09fb609592235768d1d7e43.
- Verified exact-head checks: PR #588 head 533f3b1, PR #589 head eaa0f7a, and PR #593 head ddf6ee0 (CI, Main Verify and both Pages Preview checks SUCCESS).
- Verified Production crawl incident: run #49572002916; acceptance remains open under Issue #590.
- No traffic, search-performance or revenue query performed.
- No paid spend, production deploy, DNS, Cloudflare/Pages/Worker/cache, AdSense account, ad-serving or CMP/consent mutation performed by this checkpoint.
- No manual Actions dispatch or repeated validation run initiated for this documentation update.

**Authorization status:** repository documentation and progress-record update is within the delegated main-site SEO scope. Runtime correction and any production/platform mutation remain subject to exact evidence and the repository's CI/Verify/release gates.
