# DigDevBox main-site SEO execution checkpoint — 2026-12-17


## Current execution overlay — 2026-12-18

**Current Main:** `8dc48a414775af9d033cbe4f6205743c05ba465` (PR #623 merged).  
**Merged scope:** Main Production Smoke now captures response status, final URL, body size, build marker and cache/edge/HTTP headers on a route marker mismatch; it performs four bounded sequential probes and preserves fail-closed behavior. The existing Phone Parser spreadsheet-safe/raw CSV browser regression is included in the Production browser lane and its route is included in priority marker parity.  
**Production release acceptance:** still **BLOCKED / NOT ACCEPTED** based on the prior `/json-diff/` mixed-marker observation. The serving layer and root cause remain **UNKNOWN**. The post-merge Production Smoke/browser result has not yet been verified in this checkpoint. Do not infer a cache issue, purge or change Cloudflare/Pages configuration.  
**Next acceptance:** observe the automatic Main post-merge workflow result once; if it runs, inspect the diagnostic snapshots. A successful marker-parity Smoke must be followed by the Production browser lane (including Phone Parser CSV) and a fresh Main-only crawl plus downstream quality gate. Do not rerun the prior crawl or query traffic data.

**Google Search Central review:** December 15 clarified initial-HTML `noindex` behavior with JavaScript; December 17 clarified that original and rendered canonical URLs should match. The existing indexable-route and canonical-parity architecture remains the right implementation; details are in [Google Search guidance check](google-search-guidance-check-2026-12-18.md).

**Commercialization:** free/local-first remains unchanged. AdSense Issue #196 is **BLOCKED / UNKNOWN** pending publisher-owner evidence for Sites approval, ads.txt crawler status, Policy Center including Regulatory/TCF issues, and Privacy & Messaging / certified CMP configuration. No ad-account action, consent/CMP change, public-copy change, traffic/analytics or revenue lookup.


**Repository:** `yqh-core/dev-tools`  
**Current Main:** `f90d9182ceab103b1d87ef25d4678f3400219694` (PR #620 merged; Phone Parser spreadsheet-safe/raw CSV export).  
**Latest observed Cloudflare Pages deployment:** exact commit `f90d9182ceab103b1d87ef25d4678f3400219694` reported deployed; Production homepage returned the exact build marker and expected H1.  
**Production release acceptance:** **BLOCKED / NOT ACCEPTED**. Post-deploy Smoke #50092137772 failed on a route-level Googlebot/browser build-marker mismatch at `/json-diff/`; do not equate homepage deployment identity with whole-site acceptance.  
**Last fully accepted Production application revision:** `9afef01cb8bcc0803a428f81919ef2ff628c07ed` (PR #615; full Smoke/browser acceptance and Main Production crawl #50085909772 + quality gate passed after PR #619).  
**Latest Main Production crawl:** [#50092136955](https://github.com/yqh-core/dev-tools/actions/runs/50092136955), attempt 1, SiteOne crawl and downstream quality gate **SUCCESS**. The inspected artifact [#17132764980](https://github.com/yqh-core/dev-tools/actions/runs/50092136955/artifacts/17132764980) (168,944 bytes; SHA-256 `af7fd7f1f05108495c251792aee33c0ed4ad8b7842f51c29fa3d18b750e307c5`) records 260 requests, HTTP 200 = 260, 404 = 0, redirects = 0, crawler transport errors = 0, accepted false positives = 0, and 29 out-of-scope host URLs skipped. The five prior guide `-2:TIMEOUT` warnings did not recur. SiteOne still reports nonblocking/general audit warnings: one page without H1, one skipped heading level, form-label / main-landmark / phone-link findings, a 250-page Brotli-support warning, no WebP/AVIF detection, and security-header warnings. These are retained as diagnostics, not converted to a zero-issues claim.  
**Scope:** DigDevBox Main only. No traffic, GSC, GA4, Bing performance, rankings, ad-performance, earnings or revenue data accessed.

## Latest Mainline continuation — PR #620 merged; route-level Production acceptance blocked (2026-12-17)

- [PR #620](https://github.com/yqh-core/dev-tools/pull/620) merged by squash as Main `f90d9182ceab103b1d87ef25d4678f3400219694` from exact head `80c3ade3cb46c58b0bdc7060083d9f5df5c102ec`.
- Product change is confined to existing `/phone-parser-and-formatter/`: batch CSV now has explicitly labeled spreadsheet-safe and raw export modes. Safe mode prefixes a tab for common spreadsheet formula-triggering cells after whitespace/BOM; raw mode preserves original cell values. The tab trade-off is disclosed. No route, guide, keyword, Sitemap, metadata or protected public copy changed.
- Exact PR-head CI #50088266194 and independent Verify #50088266115: **SUCCESS**. Main Chromium E2E, CSV download regression, responsive screenshots, artifact integrity, aggregate Build and applicable CoderKit / API Studio Preview checks passed; API Studio-specific validation was path-skipped.
- Post-merge Main CI #50092054087 and Verify #50092054282: **SUCCESS**.
- Cloudflare Pages deployment check for exact `f90d9182ceab103b1d87ef25d4678f3400219694` succeeded. Production homepage returned marker `f90d9182ceab103b1d87ef25d4678f3400219694`; the initial legacy noindex smoke also passed.
- [Post-deploy Production Smoke #50092137772](https://github.com/yqh-core/dev-tools/actions/runs/50092137772): **FAILURE** at the crawler-facing route build-marker check. For `/json-diff/`, Googlebot HTML marker was `f90d9182ceab103b1d87ef25d4678f3400219694`, while the ordinary-browser HTML marker was `7c1a3a69b5b1d745d2f22cff33f371d7d4d12d94`; the accepted homepage marker was `f90d9182ceab103b1d87ef25d4678f3400219694`. Subsequent Production browser and homepage visual jobs were skipped. Full evidence and the single diagnostic contract are in [Issue #622](https://github.com/yqh-core/dev-tools/issues/622), [PR #623](https://github.com/yqh-core/dev-tools/pull/623), and [the route-marker diagnostic record](acceptance-2026-12-17-production-route-build-marker-mismatch.md).
- The Smoke helper sent both variants with `Cache-Control: no-cache`, but did not capture raw HTML hashes or response/cache headers. The observed divergence is **VERIFIED**; whether it is stable, UA-dependent, cache-related, or produced by a particular serving layer remains **UNKNOWN**. Do not weaken the guard or assume Cloudflare cache / deployment race as root cause.
- [Production crawl #50092136955](https://github.com/yqh-core/dev-tools/actions/runs/50092136955) and its downstream quality gate: **SUCCESS**. Inspected artifact #17132764980: 260 / 260 HTTP 200; 0 404; 0 redirects; 0 crawler transport errors; 0 accepted false positives; 29 out-of-scope host URLs skipped. The five prior guide `-2:TIMEOUT` warnings did not recur. SiteOne emitted other audit warnings; see [the Main Production crawl closeout](acceptance-2026-12-17-main-production-crawl.md).

## Immediate acceptance and investigation order

1. Follow [Issue #622](https://github.com/yqh-core/dev-tools/issues/622) and [PR #623](https://github.com/yqh-core/dev-tools/pull/623) as the single diagnostic workstream for the `/json-diff/` UA build-marker divergence. PR #623 adds status/final-URL/body-size/build-marker and response-header capture, four bounded sequential UA probes, Phone Parser route parity and its live Production CSV E2E. Preserve the fail-closed identity guard; do not duplicate the diagnostic implementation or speculate about cache causes.
2. Complete the existing Main Production crawl #50092136955 and inspect its artifact plus downstream quality gate. Compare the five previously observed guide `-2:TIMEOUT` warnings against the new run; they are transport warnings, not HTTP 404s.
3. Do not claim PR #620 Production acceptance until the exact deployment smoke, production browser lane, whole-site crawl and enforced quality gate all pass with no untriaged first-party resource failure or route build mismatch.
4. After acceptance, resume source-backed existing-route correctness, accessibility, privacy/data-integrity and asset reliability work. No new route, guide or keyword-map promotion without distinct intent, implemented functionality and first-hand value.
5. Preserve S1–S12 / S1′ freeze, existing route/keyword/cluster/guide/canonical/robots/Sitemap registries, 121 tool routes, 121 EN + 121 ZH guide records, 116 primary keyword records + 5 aliases, 30% novelty floor and English-first single-URL indexation. Do not use traffic or GSC as a current decision input.

## SiteOne response-time comparison — classify as a single-crawl anomaly, not a confirmed application defect

The previous accepted Production crawl #50054002956 and latest accepted crawl #50085909772 used the same SiteOne Crawler 2.5.1.20260627 version and same relevant settings (mobile UA, one worker, one request per second, 20-second timeout, 260 URL cap, Brotli enabled). Four unrelated documents returned HTTP 200 with exactly the same response byte sizes across both runs, while measured crawler elapsed time rose sharply only in the later run:

| URL | Response bytes (both runs) | Prior elapsed | Latest elapsed | Status |
|---|---:|---:|---:|---|
| `/sql-prettify/` | 12,370 | 0.148 s | 18.620 s | 200 → 200 |
| `/uuid-generator/` | 12,212 | 0.063 s | 4.948 s | 200 → 200 |
| `/guides/chmod-calculator/` | 10,956 | 0.180 s | 6.476 s | 200 → 200 |
| `/guides/ipv4-address-converter/` | 13,741 | 0.151 s | 4.583 s | 200 → 200 |

The later scan also recorded five distinct `-2:TIMEOUT` guide requests. Same crawler configuration, identical response sizes, successful HTTP statuses and simultaneous timing spikes across unrelated page types do **not** establish a page-code regression or attribute the delay to the origin, Cloudflare edge, runner or crawler network. Treat this as a **single-crawl latency/transport anomaly with UNKNOWN cause**. No route code, cache, Cloudflare or Production setting was changed. Re-check on the fresh post-PR #620 Production crawl; only investigate an implementation defect if the same page(s) reproduce with route-specific evidence.

## Current Production acceptance — PR #619 closeout (2026-12-17)

**This block is authoritative and supersedes the pre-merge investigation snapshot below.** Historical evidence remains below for traceability.

- [PR #619](https://github.com/yqh-core/dev-tools/pull/619) merged as Main `7c1a3a69b5b1d745d2f22cff33f371d7d4d12d94`.
- PR #619 changed test/workflow/control/documentation files only; no new deployable application files were changed. The currently deployed application remains `9afef01cb8bcc0803a428f81919ef2ff628c07ed`. Do not describe Main's workflow-control merge as a new app deployment.
- Post-merge Main CI #50081958241, Main Verify #50081960214 and aggregate Build completed **SUCCESS**.
- [Production Smoke #50085908665](https://github.com/yqh-core/dev-tools/actions/runs/50085908665) completed **SUCCESS**. The live Production build marker was accepted as `9afef01...`; Googlebot and normal-browser HTML markers matched the accepted homepage marker on every priority route, including `/ipv4-subnet-calculator/`.
- The Production homepage/browser lane completed **SUCCESS**. The IPv4 browser suite passed same-origin JavaScript/CSS resource loading, tool readiness, subnet calculations, block navigation and 320px layout. Other included route journeys, homepage visual checks and screenshot/geometry uploads passed.
- Fresh Main-only [Production crawl #50085909772](https://github.com/yqh-core/dev-tools/actions/runs/50085909772), attempt 2, and its downstream quality gate completed **SUCCESS**. Exact artifact #17132905836 (`seo-crawl-main`, 168,794 bytes) was inspected: 260 results; 255 HTTP 200; 404 table empty; redirects table empty; 0 accepted false positives; 26 out-of-scope links skipped.
- The same artifact contains five `-2:TIMEOUT` crawler transport warnings on guide documents only: `/guides/json-to-yaml-converter/`, `/guides/api-debugger/`, `/guides/yaml-to-json-converter/`, `/guides/text-statistics/`, and `/guides/password-generator/`. The quality gate surfaced these as warnings separately from HTTP status codes and passed. They must not be described as HTTP 404s or hidden; re-check these paths on the next deployed-site crawl before treating the timeout pattern as persistent.
- The historical `/assets/index-5ff49051.js` Production 404 is no longer reproducible: the current route-level build-marker checks and IPv4 browser asset test passed, and the fresh SiteOne artifact has no 404 rows. The exact historical serving-layer cause remains **UNKNOWN** because the original failed crawl did not capture the raw served HTML and response headers. No cache purge, asset allowlist, redirect, robots change or speculative Cloudflare/Pages configuration mutation was made.
- [Issue #617](https://github.com/yqh-core/dev-tools/issues/617) is now **CLOSED / COMPLETED** because its current-state production browser and fresh crawl acceptance criteria passed. Closure does not assert an unproven historical root cause.
- Current product-quality candidate: [PR #620](https://github.com/yqh-core/dev-tools/pull/620), Phone Parser spreadsheet-safe CSV export. Latest exact head at this checkpoint: `80c3ade3cb46c58b0bdc7060083d9f5df5c102ec`; CI #50088266194 **SUCCESS**, independent Verify #50088266115 still in Main Chromium E2E at the checkpoint. CoderKit and API Studio previews are **SUCCESS**; API Studio-specific workflow validation is path-skipped. Do not merge until exact-head Verify, screenshot/artifact integrity and all applicable checks are terminal SUCCESS.

## Historical investigation — PR #616 Mainline docs reconciliation and initial IPv4 production asset follow-up (superseded by current closeout above)

### Existing-route production finding
- PR #615 merged the List Converter trim-normalization correction as application SHA `9afef01cb8bcc0803a428f81919ef2ff628c07ed`. Its exact Cloudflare deployment identity and full post-deploy Production Smoke [#50068905880](https://github.com/yqh-core/dev-tools/actions/runs/50068905880) both succeeded.
- Fresh Main Production crawl [#50068905671](https://github.com/yqh-core/dev-tools/actions/runs/50068905671) ran against that deployed revision but its downstream quality gate FAILED on one first-party script 404: `/assets/index-5ff49051.js`, discovered from `/ipv4-subnet-calculator/`. The HTML page and guide themselves returned HTTP 200. Crawl totals: 260 visited, 259 HTTP 200, 1 HTTP 404, zero redirects and zero crawler transport errors. This is a referenced asset failure, not a page-level 404 or evidence of a Google soft 404.
- Artifact-level comparison now narrows the evidence: failed Production crawl artifact #17124855503 identifies `/assets/index-5ff49051.js` from the HTTP-200 IPv4 route. The exact PR #615 Verify `dist` artifact #17122947223 contains `/ipv4-subnet-calculator/index.html` referencing `/assets/index-bd483786.js`, and that bundle exists in the same archive; the failed hash is absent. The PR head and Main squash merge share Git tree `3d0e3f26777104ea3f5093dde94e6e359ded4bd8`, with a successful Cloudflare Pages `coderkit` check on Main `9afef01`.
- This shows a mismatch between the page document observed by Production crawl and the exact verified build output; it does **not** identify which Cloudflare / edge / Pages response layer served the different HTML. The historical cause remains UNKNOWN; do not claim cache staleness or a deployment race, and do not purge cache, whitelist assets, change robots, or mutate Cloudflare configuration on this evidence alone.
- PR #619 now compares each priority route's Googlebot and browser `digdevbox-build-sha` marker to the already accepted Production homepage marker. This marker is inserted by the Cloudflare Pages build plugin into the base HTML template reused by `build-seo.mjs` for every prerendered route. The new route-level check should identify cross-build HTML before the existing browser asset guard; the exact PR head still needs CI / Verify.

### Consolidated correction and regression PR
- Earlier duplicate [PR #618](https://github.com/yqh-core/dev-tools/pull/618) was closed without merging after the more complete [PR #619](https://github.com/yqh-core/dev-tools/pull/619) was created from current Main. PR #619 is the sole active implementation for Issue [#617](https://github.com/yqh-core/dev-tools/issues/617).
- PR #619 extends the existing IPv4 Subnet Calculator browser spec to observe same-origin script/stylesheet responses and failed requests from before navigation; it rejects non-2xx responses while accepting valid HTTP 304 cache revalidation. It also waits for the tool's real default result and retains the existing calculation, custom CIDR, invalid prefix, Next/Previous and 320px acceptance.
- The existing Production browser job runs the IPv4 suite only after production-smoke has independently verified the deployed app identity. Its Playwright test harness checks out classifier-proven `current_main_sha`, while `production-smoke` proves the actual Production application against `deploy_sha`. This keeps test-only files available without confusing them with the deployed app build.
- The CI/Verify ownership checks now enforce this test-harness / production-build identity split.
- The crawl classifier also treats changes to `.github/workflows/post-deploy-seo-smoke.yml` as a **Main-only crawl-control change**. After merge, the successful Main Verify event will therefore trigger a real Main Production crawl even though the PR changes are test/workflow-only and do not require a new site deployment. This deliberately does not fan out to child sites.
- Acceptance note: [IPv4 Subnet Calculator production assets](./acceptance-2026-12-17-ipv4-subnet-production-assets.md). Exact-head CI, independent Verify and applicable Preview checks must pass before merge. No merge or production acceptance is claimed in this checkpoint.

### Production evidence must not be over-interpreted
- Docs/control-only Main merge workflows [SEO crawl #50072405732](https://github.com/yqh-core/dev-tools/actions/runs/50072405732) and [post-deploy smoke #50072405894](https://github.com/yqh-core/dev-tools/actions/runs/50072405894) have outer workflow conclusion SUCCESS, but their crawl, enforcement, production-smoke and homepage-visual jobs were all SKIPPED by the release classifier. These runs are not a fresh crawl and do not close Issue #617.
- Keep Issue #617 open until the merged PR's new Production IPv4 browser check passes against a proven deployed build and a *new* Main Production crawl actually executes and its downstream quality gate passes with no untriaged first-party asset 404.
- Main production deploy and crawl identity remain different concepts: docs/control-plane-only merges do not necessarily publish a new application SHA or execute crawl jobs.

## SEO architecture and release boundaries
- Preserve 121 tool routes, 121 EN + 121 ZH guide records, 116 primary keyword records + 5 intentional aliases, the 30% guide-novelty floor and the last verified 206-URL Sitemap baseline.
- Preserve the English-first single-URL indexation model and S1–S12 / S1′ protected-copy freeze. No route expansion, near-duplicate guides, parallel keyword registry, locale/hreflang expansion or protected copy edits.
- Continue using the existing route, keyword, cluster, guide, canonical, robots, sitemap and prerender source-of-truths. Prioritize real task correctness, resource integrity, initial/rendered canonical parity, accessibility, privacy and failure/retry behavior. Technical crawl success is a release gate, not proof of Google indexing, ranking, traffic or revenue.
- Current Google Search Central guidance was rechecked on 2026-12-17: original-HTML and rendered canonicals should agree; don't use JavaScript to reverse an initial noindex on pages intended for indexing. The current shared SSR/build/hydration canonical sources already align; no public route or metadata change is needed. Keep deliberate noindex app shells separate.

## Commercialization state
- All user-facing features remain free/local-first. Organic Search is the acquisition channel; AdSense is the intended publisher-revenue path only after each property independently qualifies and account-side policy/consent readiness is verified.
- Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) remains **BLOCKED / UNKNOWN** pending owner-side Sites approval (separate from ads.txt status), Site details / Policy Center issues including Regulatory/TCF, and Privacy & Messaging / Google-certified CMP evidence. Google documents the separate Sites and ads.txt statuses [here](https://support.google.com/adsense/answer/12170222), the certified CMP / IAB TCF requirement [here](https://support.google.com/adsense/answer/13554116), CMP setup [here](https://support.google.com/adsense/answer/7670013), and current Regulatory / Policy Center states [here](https://support.google.com/adsense/answer/15689616).
- Repository AdSense loader and ads.txt do not prove Sites approval or active ad serving. The existing GA4 analytics consent flow is not an advertising CMP. No review request, ad placement, Auto ads, publisher-account, CMP, consent, payment, DNS, Cloudflare, Pages, Worker or Production setting changed.
- No paid tiers, paywalls, subscriptions, paid API quotas/downloads, checkout, account upgrades or affiliate fallback.

No traffic, Search Console, GA4, Bing performance, rankings, ad-performance, earnings or revenue data accessed.

## Continuation — Mainline after PR #610 (2026-12-17)

This is the newest Mainline state and supersedes the earlier #609 release pointer below.

### PR #610 merge and exact validation

- **Current Main:** `091167d688352aea7a1b7d8b5af9dcee62ab8708`, squash-merged from [PR #610](https://github.com/yqh-core/dev-tools/pull/610).
- The existing Percentage Calculator now preserves mathematically representable outputs across subnormal and extreme finite inputs, avoiding intermediate underflow/overflow while maintaining ordinary-range operation order and formatting. The shared helper is used by the primary UI and batch flow. Genuinely out-of-range final results remain rejected.
- Exact-head CI [#50051484016](https://github.com/yqh-core/dev-tools/actions/runs/50051484016) and independent Verify [#50051484067](https://github.com/yqh-core/dev-tools/actions/runs/50051484067) completed **SUCCESS** on exact PR head `19d913d63c83f999ab42eabba1cb50ee1f8cf01d`. Main Chromium validation, typecheck/build, artifact checks and both CoderKit / API Studio Pages Previews succeeded.
- Post-merge Main CI [#50053929528](https://github.com/yqh-core/dev-tools/actions/runs/50053929528) and Verify [#50053929865](https://github.com/yqh-core/dev-tools/actions/runs/50053929865) completed **SUCCESS**.
- Production Main smoke [#50054003254](https://github.com/yqh-core/dev-tools/actions/runs/50054003254) and the fresh SEO production crawl [#50054002956](https://github.com/yqh-core/dev-tools/actions/runs/50054002956) were still waiting for the exact Cloudflare deployment at this checkpoint. No Production deployment, live app behavior or new crawl quality-gate pass is claimed yet. API Studio Production smoke run #50054002849 completed, with its product smoke skipped because API Studio was outside the change scope.

### Google Search Central — December 15 JavaScript / noindex clarification

Google's December 15, 2026 documentation update clarifies that Google may skip page rendering and JavaScript execution after it encounters a `noindex` directive. The behavior of attempting to remove the source-level directive with JavaScript is not well-defined and may change. For pages that should be indexed, do not emit `noindex` in the original HTML and expect hydration to reverse it.

**DigDevBox source audit — VERIFIED on current Main:**

- `src/seo/routes.ts` registers `/api-studio` as an `APP_ROUTE` with `robots: 'noindex,follow'`. It is an application workspace, not an SEO landing page, and is deliberately omitted from the Sitemap.
- `scripts/build-seo.mjs` generates the app-shell initial HTML with `<meta name="robots" content="noindex,follow" />` in the head.
- The same build script checks the emitted HTML string for that exact robots tag, rejects any canonical or hreflang tag on the app shell, and rejects it if its canonical URL appears in Sitemap entries.
- Normal public static/tool/guide routes follow the separate prerender path; their content, metadata and canonical are emitted in the initial HTML rather than relying on JavaScript to reverse an initial noindex.
- No application change was required: the existing noindex distinction is intentional and matches Google's updated guidance. The next production smoke/crawl on Main `091167d` remains pending, so source-level correctness is not being represented as live Production verification.

Official sources:
- https://developers.google.com/search/updates (December 15, 2026 change log)
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag

### Google Search Central — December 17 JavaScript canonicalization best practices

Google's December 17, 2026 documentation update says canonicalization happens before and after rendering. The recommended pattern is to set the same canonical URL in the original HTML and rendered HTML. If the canonical cannot be provided in the original HTML, omit it there rather than initially declaring a different canonical and changing it after JavaScript runs. Google warns that multiple/conflicting canonical annotations can lead to unexpected results.

**DigDevBox source audit — VERIFIED against current Main `091167d`:**

- `src/seo/use-page-seo.ts` derives canonical with the shared `canonicalUrl(path)` helper and declares it through `useHead`. This is used by static pages and guide articles; the tool SEO skeleton uses the same helper.
- `src/entry-server.ts` renders these page components with Vue SSR and collects head output with `renderHeadToString`, so the canonical is part of the pre-rendered head.
- `scripts/build-seo.mjs` injects that SSR head into the original HTML template, requires exactly one canonical element, and checks that it self-references the registered route's canonical URL.
- The hydrated tool layout `src/layouts/tool.layout.vue` derives its canonical from the current normalized route through the same `canonicalUrl(toolPath.value)` helper. The helper applies the existing trailing-slash convention. This keeps the client-rendered canonical consistent with the SSR value instead of switching to another URL.
- The `/api-studio/` application shell remains a separate intentional non-indexable surface: source-level `noindex,follow`, no canonical/hreflang, and no Sitemap membership. It is not an indexable landing page and is excluded from this canonical self-reference rule.

**Disposition:** current implementation already follows the clarified guidance. No route registry, canonical policy, rendering path or public page copy was changed. The source audit is not a substitute for the still-pending exact Main Production smoke/crawl on `091167d`.

Official sources:
- https://developers.google.com/search/updates (December 17, 2026)
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

### Active documentation PR #612

- [PR #612](https://github.com/yqh-core/dev-tools/pull/612) remains documentation-only and changes only the SEO README, this execution checkpoint and the dated engineering-session log.
- Its branch has been synchronized with current Main `091167d` using a non-force merge commit; no application source or public page copy is included.
- The synchronization and final Google-guidance update trigger fresh exact-head CI / Verify. Earlier results for superseded branch heads are not reusable. Merge only after the current head's CI and independent Verify are terminal SUCCESS and mergeability is rechecked.

## Continuation — Mainline after PR #609 (2026-12-17)

This addendum supersedes the earlier 071336d current-release snapshot above. Older acceptance records below remain historical evidence and are not reclassified.

### Current Main / Production revision

- **Application-source Main:** fed3a71df3fdce8c1ea011e0fe8797ae19075d33, merged by [PR #609](https://github.com/yqh-core/dev-tools/pull/609).
- PR #609 addresses avoidable intermediate overflow in the existing Unit Converter's linear conversions by applying direct source/destination ratios. It changes no route, SEO metadata, guide, keyword record, canonical, robots, Sitemap, public copy or locale behavior.
- Post-merge Main CI [#50045361097](https://github.com/yqh-core/dev-tools/actions/runs/50045361097) and independent Verify [#50045361055](https://github.com/yqh-core/dev-tools/actions/runs/50045361055) completed **SUCCESS**. Production Smoke [#50045420446](https://github.com/yqh-core/dev-tools/actions/runs/50045420446) completed **SUCCESS** for the exact fed3a71 deployed revision.
- **Production crawl status is not a quality-gate pass:** [run #50045420387](https://github.com/yqh-core/dev-tools/actions/runs/50045420387) attempt 1 uploaded a 278-byte partial artifact after an intermittent hashed asset 404. The retried Main crawl then completed and generated a 167,653-byte report whose payload had 260 URLs, 260 HTTP 200, zero 404 rows and zero redirect rows. The quality-gate job nevertheless downloaded the stale first artifact and failed with missing reports/main.json. Do not call the overall workflow successful or infer a persistent production 404 from the first transient attempt.

### PR #611 post-merge release follow-through

- Main is now `ffb47f3c213882c72f37a914d84140f238a735ea`; the merge is workflow-control + acceptance documentation only, not an application-source change.
- Post-merge Main CI [#50051252884](https://github.com/yqh-core/dev-tools/actions/runs/50051252884) and independent Verify [#50051252767](https://github.com/yqh-core/dev-tools/actions/runs/50051252767) completed **SUCCESS**.
- Post-deploy SEO smoke [#50051342644](https://github.com/yqh-core/dev-tools/actions/runs/50051342644) and API Studio smoke [#50051342612](https://github.com/yqh-core/dev-tools/actions/runs/50051342612) completed **SUCCESS**.
- Automatic Production SEO crawl [#50051342636](https://github.com/yqh-core/dev-tools/actions/runs/50051342636), including the downstream quality-gate job, completed **SUCCESS** after the gate downloaded the final overwritten artifact (168,856 bytes). Exact gate output: 260 URLs; HTTP 200 = 260; 404 = 0; redirect hops = 0; crawler transport errors = 0; accepted false positives = 0; 41 out-of-scope links skipped. Direct Brotli probes, hashed-asset cache checks and legacy archive noindex checks all passed. This is production technical crawl evidence only, not Google indexation/ranking/traffic evidence.

### Active exact-head work

| PR | Scope | Exact current head / merge | Base relation | Validation at this checkpoint | Disposition |
|---|---|---|---|---|---|
| [#611](https://github.com/yqh-core/dev-tools/pull/611) | Replace an incomplete same-run SEO crawl artifact after a rerun. | fa6b1f3f62d9591346e562e02694ff859c3bcb14 → merged as ffb47f3c213882c72f37a914d84140f238a735ea | Merged to Main | Exact-head CI + Verify and post-merge Main CI + Verify **SUCCESS**; post-deploy SEO smoke #50051342644 and API Studio smoke #50051342612 **SUCCESS**. | Merged; Production crawl #50051342636 and quality gate **SUCCESS**: 260/260 HTTP 200; zero 404, redirects, crawl transport errors and accepted false positives; 41 out-of-scope links skipped. Final artifact 168,856 bytes. |
| [#610](https://github.com/yqh-core/dev-tools/pull/610) | Preserve representable extreme/subnormal Percentage Calculator arithmetic on the existing route. | 19d913d63c83f999ab42eabba1cb50ee1f8cf01d → merged as 091167d688352aea7a1b7d8b5af9dcee62ab8708 | Merged to Main | Exact-head CI #50051484016 + Verify #50051484067, Main Chromium, artifact checks and both Pages Previews **SUCCESS**; post-merge CI #50053929528 + Verify #50053929865 **SUCCESS**. | Merged; Production Main smoke #50054003254 and SEO crawl #50054002956 were awaiting exact deployment at latest checkpoint. |
| [#612](https://github.com/yqh-core/dev-tools/pull/612) | Reconcile SEO continuity README, mainline checkpoint and engineering-session record. | Current PR head after sync to 091167d | Current Main | Branch was synchronized after PR #610; final Dec 15 noindex/JS guidance and PR #610 merge status added. Fresh exact-head CI / Verify are required; superseded runs are not reused. | Open; docs-only, exact-head CI + Verify required before merge. |

Both PR branches compare as 0 commits behind current Main. Their changed paths remain limited to the two existing route/workflow areas and acceptance notes; they do not alter the protected SEO surface.

### SEO and product interpretation

- Preserve the existing 121-route / 121 EN + 121 ZH guide registry, 116 primary keyword records + 5 intentional aliases, 206-URL dated Sitemap baseline, 30% guide novelty rule, English-first single-URL indexation and S1–S12/S1′ page-copy freeze.
- The current useful work is task integrity and evidence reliability: numeric fidelity in existing tools and truthful Production crawl artifacts. This supports the actual utility promise and avoids manufacturing new indexable pages.
- Google Search Central's current people-first guidance prioritizes original, trustworthy value and satisfying task outcomes. Its spam policy identifies large-scale low-value page generation and doorway-like near-duplicate pages as abuse patterns. Internal links should remain real crawlable anchors that help users move to a genuine next task.
- The 2026-12-07 Sitemap documentation update says lastmod is only used when consistently/verifiably accurate and refers to a significant page update; if a time is included, the value must include a W3C Datetime timezone offset. Keep omission where the build lacks an authoritative per-page significant-change timestamp. Do not substitute build time.
- The December 11 UGC Fresh Data / QAPage update concerns forum and Q&A platforms; the current tool catalog is not eligible merely by adopting that schema.

### Commercialisation boundary

- All products and user-facing capabilities remain free/local-first. No paid tier, checkout, paid API quota, account upgrade, cloud storage upsell, sponsored link or affiliate inventory is authorized.
- AdSense remains **BLOCKED / UNKNOWN** under [Issue #196](https://github.com/yqh-core/dev-tools/issues/196) until fresh owner-side Sites/ads.txt status, exact site-detail and Policy Center issues (including Regulatory/TCF) and Privacy & Messaging / certified CMP evidence are available. Repository access does not establish the owner's current AdSense account state. No review request, ad placement, Auto ads setting, publisher-account, CMP or consent change was made.
- Current Google AdSense public eligibility guidance expects a publisher to have its own original, high-quality and useful content, with clear site navigation and a good visitor experience. This supports the existing product-first / no-thin-pages approach; it does not make approval predictable or replace the actual Sites status. Sources: https://support.google.com/adsense/answer/9724 and https://support.google.com/adsense/answer/7299563.
- For personalized ads served to users in the EEA, UK or Switzerland, Google requires a Google-certified CMP integrated with IAB TCF. The certified-CMP list is updated by Google; the exact site configuration remains owner-side evidence. The current GA4 analytics consent code is not an advertising CMP. Source: https://support.google.com/adsense/answer/13554116.

- This execution did not inspect GSC, GA4, Bing performance, rankings, traffic, ad performance or earnings. No DNS, Cloudflare, Pages, Worker, production configuration, billing or runner setting was changed.

### Sources

- Google people-first content guidance: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google Search spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google crawlable links guidance: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Google AdSense eligibility requirements: https://support.google.com/adsense/answer/9724
- Google AdSense page-readiness guidance: https://support.google.com/adsense/answer/7299563
- Google publisher CMP / IAB TCF requirements: https://support.google.com/adsense/answer/13554116
- Search Central documentation update log (Dec 7 and Dec 11, 2026): https://developers.google.com/search/updates
- Sitemap guidance last updated 2026-12-07: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

mance, ranking, ad-performance or revenue data accessed.

## Current release identity and evidence

- PR [#606](https://github.com/yqh-core/dev-tools/pull/606) was squash-merged on 2026-12-17 as `071336d9673b6f91d832ab9dd3ebb32323c4aeea`.
- Exact PR head `39e575409dbdb95050709c93942f8d79bd0cdd26`: CI [#49854010117](https://github.com/yqh-core/dev-tools/actions/runs/49854010117) SUCCESS; independent Verify [#49854010094](https://github.com/yqh-core/dev-tools/actions/runs/49854010094) SUCCESS. Main Chromium validation included the existing htpasswd spec and completed 580 passed / 0 failed. Both CoderKit and API Studio Pages Preview deployments succeeded.
- PR #606 changed only the existing `/htpasswd-generator/` route, its existing E2E spec, a source-backed acceptance record, and the dated engineering-session note. It removes the public preset `admin / myPassword`, starts with empty credential fields, fails closed when credentials are omitted, masks both password-entry fields, and reuses the existing rejection-sampling helper for APR1 salt characters.
- Post-merge CI workflow [#49976263078](https://github.com/yqh-core/dev-tools/actions/runs/49976263078) and Verify workflow [#49976263184](https://github.com/yqh-core/dev-tools/actions/runs/49976263184) completed SUCCESS. Verify's aggregate Build succeeded; Main/API Studio validation lanes were skipped by the repository's exact-tree reuse classifier because the exact PR head had already passed their validation.
- Post-merge Cloudflare Pages Production deployment completed for the exact Main commit `071336d9673b6f91d832ab9dd3ebb32323c4aeea`. The deployment wait log confirmed `Cloudflare Pages deployment succeeded for exact commit 071336d...`; the live homepage build marker then returned the same SHA and H1 `Tools for real developer tasks`.
- Production Smoke [#49976378270](https://github.com/yqh-core/dev-tools/actions/runs/49976378270): **SUCCESS**. Production SEO crawl [#49976378328](https://github.com/yqh-core/dev-tools/actions/runs/49976378328) and its quality-gate job: **SUCCESS**.
- **Verified Production application revision:** `071336d9673b6f91d832ab9dd3ebb32323c4aeea` (PR #606). The exact Cloudflare deployment and live homepage marker both match this revision; PR #606 is now deployed, not merely Preview-tested.
- **Latest Production crawl:** [#49976378328](https://github.com/yqh-core/dev-tools/actions/runs/49976378328), crawl job [#154048315265](https://github.com/yqh-core/dev-tools/actions/runs/49976378328/job/154048315265), quality gate job [#154050316794](https://github.com/yqh-core/dev-tools/actions/runs/49976378328/job/154050316794): **SUCCESS**. The gate recorded 260 URLs, 260 HTTP 200, zero 404, zero redirect hops, zero crawler transport errors, zero accepted false positives and 26 out-of-scope links skipped. SiteOne measured 130 ms average response, 188 ms P90 and 382 ms maximum for the crawl's requests.

## SEO system baseline and protected boundaries

The existing source-of-truth and release safeguards remain:

- 121 tool routes; 121 English and 121 Chinese guide records; 116 primary keyword records plus five intentional aliases.
- The previously verified Sitemap contains 206 URLs. Treat this as a dated repository baseline, not a count of indexed URLs.
- Guide novelty threshold: at least 30% distinct content contribution under the established evaluator.
- English-first, single-URL indexation remains active. Chinese UI/runtime strings do not create a separately indexable Chinese URL set.
- S1–S12 and S1′ public-copy freeze remains active. No titles, H1s, descriptions, About, FAQ, Privacy Policy or protected guide copy were changed.
- Keep route, keyword, cluster, canonical, robots, prerender and Sitemap registries as single sources of truth. No thin/near-duplicate routes, synonym/translation page multiplication, or guide-count targets.

## Google Search Central review — 2026-12-17

Official guidance reviewed on this date:

- Search Essentials: https://developers.google.com/search/docs/essentials
- Helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Crawlable links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Ranking systems and user-first principles: https://developers.google.com/search/docs/ranking/principles-for-ranking-results

Application to DigDevBox:

1. Prioritize real task completion, correctness, precise limitations and safe failure behavior over adding pages. The htpasswd fix is an example of a defensible existing-page improvement: it removes a deployable predictable credential rather than changing copy to target more queries.
2. Keep navigation and contextual links as real, descriptive `<a href>` links. Only add a link when it is a genuine next step in the visitor's task; do not fill standalone-tool related blocks with arbitrary links.
3. New guides or URLs require an independent user task, a distinct search-result intent, a real implemented capability, source-backed examples and a recorded canonical/keyword/cannibalization decision. The 30% novelty gate remains a minimum quality guard, not a publishing quota.
4. Avoid scaled low-value pages, doorway patterns, misleading functionality, fake reviews, keyword repetition and claims unsupported by current product source or tests.
5. Technical crawl success is a gate, not proof of Google crawling, indexing, ranking, clicks or revenue. Keep those evidence layers separate.

## Commercialisation status

- Owner's all-free decision remains authoritative: no paid tiers, subscriptions, paywalls, paid quotas, paid downloads, checkout, account upgrades, B2B/team entitlements or hosted-storage upsells.
- Google organic Search is the acquisition path; it does not itself pay publishers. AdSense is the intended revenue mechanism only after each property independently qualifies and the owner-side approval/policy/consent state is verified.
- AdSense Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) remains BLOCKED / UNKNOWN until current owner-side evidence is recorded for Sites approval and ads.txt, Policy Center (including Regulatory/TCF issues), and Privacy & Messaging / certified CMP configuration. No review request, ad placement, Auto ads, account or CMP setting was changed.
- The analytics consent flow is not an advertising CMP. Keep analytics consent, AdSense consent and tool-data processing as distinct systems.
- Source audits found that broad public statements such as “nothing is stored” or “all tools are local-only” cannot be safely published from the available evidence. The 121-route inventory and selected runtime review do not yet establish every transitive dependency or Cloudflare/provider retention behavior. Public About/FAQ/Privacy wording remains held by S1′; do not publish piecemeal copy changes.
- Blueprint Atlas, DigImg and other properties remain outside this repository execution scope.

## Backlog deduplication confirmed against current Main

The older branch `seo/yaml-json-integer-integrity-2026-12-15` is stale and must not be revived or merged. Its change is already in Main:

- PR [#586](https://github.com/yqh-core/dev-tools/pull/586) merged the shared YAML-to-JSON integer-preservation helper and integrated it into the existing YAML-to-JSON tool and JSON Workspace Parse path. Current Main contains `src/utils/yaml-json-precision.ts`, its utility tests, the converter integration and the pipeline integration.
- PR [#594](https://github.com/yqh-core/dev-tools/pull/594) merged the JSON5 converter guard into the existing JSON-to-YAML, JSON-to-CSV and JSON-to-XML workflows.
- PR [#596](https://github.com/yqh-core/dev-tools/pull/596) merged signed 64-bit integer fidelity for the existing YAML-to-TOML converter; its merge is the historical Production marker `c8001df`, later superseded by the verified `48c6a67` Production marker.

These are completed existing-route correctness batches, not new work. The remaining stale branch is 16 commits ahead and 18 behind current Main, so it is not a valid integration candidate. Source and merge records take precedence over an old backlog label. Do not duplicate these changes or re-run their route suites without a new, separately reproduced defect.



## Production acceptance details and interpretation — 2026-12-17

### Browser and route smoke

The exact Production revision `071336d` passed:
- Homepage visual captures at 320, 360, 390 and 1440 CSS pixels.
- Unit Converter interactions in English and Chinese across 320–1440px, including the 14-category display and separate SI decimal / IEC binary notation.
- HTTP Status Checker mocked journeys in English and Chinese across 320–1440px.
- Random Port Generator production asset loading plus Generate / Refresh / exact clipboard Copy at desktop and 320px.
- Crontab Generator route, canonical and five-field Unix cron contract.
- Root canonical host, `robots.txt`, `sitemap.xml`, sampled legacy archive `noindex` headers, selected tool/guide pages and six unique 1200×630 route-specific social-card PNGs (all HTTP 200 with expected metadata).
- Production enforces the existing Content-Security-Policy; no Preview-only Report-Only CSP header leaked.

### Crawler diagnostics that must not be over-interpreted

- Five direct Cloudflare edge probes (homepage, `/tools/`, `/api-debugger/`, `/json-workspace/`, and `/guides/token-generator/`) each confirmed Brotli. In the same run, SiteOne's aggregate analyzer marked 251 HTML pages as not supporting Brotli. This is a **tool-vs-direct-probe discrepancy**, not a confirmed site-wide compression failure. Preserve the per-URL evidence; do not change Cloudflare compression or caching based on that aggregate warning alone.
- SiteOne reported 251 page-level warnings for wildcard `Access-Control-Allow-Origin` and 251 for its generic CSP-strength heuristic (502 warning records total). This is **not HTTP 502 status responses**: the crawl's 260 observed URLs all returned HTTP 200. The static-asset wildcard ACAO behavior and CSP threat-model constraints are already tracked in Issue [#195](https://github.com/yqh-core/dev-tools/issues/195). Do not add blanket CORS changes or relax CSP / `unsafe-eval` from a crawler warning.
- The analyzer also reported title lengths outside its suggested 10–60-character band (40 pages) and descriptions outside 50–160 characters (35 pages). These are SiteOne heuristics, not Google's mandatory character limits. Do not mass-rewrite protected S1–S12 / S1′ copy or chase arbitrary counts. Review a specific indexable page only when a concrete relevance, accuracy or snippet-quality issue is established.
- One form-label warning and two main-landmark warnings were reported in aggregate, without affected URL identities in the retained job log. They are not evidence that a named route is broken. No broad HTML/template change was made without route-level evidence.
- Two sampled pages lacked an `html lang` attribute; legacy noindex pages are part of this crawl sample. Do not change canonical indexable pages from this aggregate alone; inspect a specific route before action.

The aggregate SiteOne report's overall score was 9.2/10, with SEO 10/10, Performance 10/10 and Accessibility 9.2/10. These are crawler-tool scores, not Google ratings or ranking evidence. The repository's stricter production crawl quality gate passed independently of the generic analyzer warnings.


## Current Google documentation deltas checked on 2026-12-17

Official change log: https://developers.google.com/search/updates

### Sitemap `lastmod` guidance (updated 2026-12-07)

Google's current XML Sitemap documentation says:
- `<lastmod>` is used only when consistently and verifiably accurate.
- It should describe the last significant update to that specific page; meaningful main-content, structured-data or on-page-link changes can qualify, while a copyright-year change does not.
- Date-only W3C Datetime values are allowed. When a time is present, a timezone offset is required.
- Google ignores `<priority>` and `<changefreq>`.
- A sitemap is a discovery hint, not a guarantee of crawl or indexing.

Current source finding: `scripts/build-seo.mjs::buildSitemap` emits each entry's absolute canonical `<loc>` and a `<changefreq>` value, but does not emit `<lastmod>`. This is **not a defect**: current route registries do not provide a verified per-page significant-modification timestamp. Do not add the build timestamp, current date, file mtime, or one shared timestamp as a substitute. Keep `lastmod` omitted until each relevant page family has an authoritative update source and tests prove that only significant page changes advance it. Do not describe `changefreq` as a Google crawl-frequency control or tune it for rankings.

Implementation reference: [Google Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), especially the XML sitemap notes.

### Other December updates and applicability

- **2026-12-11 UGC Fresh Data Program:** the changed eligibility examples concern forums and peer-to-peer Q&A platforms, including QAPage examples. DigDevBox is a task-focused utility site with no public forum/Q&A user-generated content in this scope. No program/application or QAPage structured data change is applicable; do not create a discussion layer merely to pursue a Search feature.
- **2026-12-07 sitemap protocol and multilingual guidance:** retain the existing root-level XML sitemap and the English-first single-URL indexation boundary. No separate language URL set or alternate-language sitemap is created until the requirements in `CONSTRAINTS.md` are met.
- **2026-12-01 ranking principles page:** Google's stated principles emphasize usefulness, relevance and trust across classic results and generative AI result surfaces. This supports the current product-first method; it does not justify adding AI-only copy, schema or pages, and it does not guarantee a ranking outcome.
- **2026-11-27 404 guidance:** preserve deliberate 404 behavior for genuinely retired or absent routes; do not redirect unrelated missing URLs to the homepage. Existing retired-route/indexing rules remain governed by the legacy registry and their acceptance tests.

Official references:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- https://developers.google.com/search/docs/ranking/principles-for-ranking-results
- https://developers.google.com/search/docs/crawling-indexing/http-network-errors


## Next execution order

1. Keep `071336d` as the verified application/Production baseline. Do not repeat the 260-URL crawl just to refresh its date; trigger another Production crawl only after a material deployable source change or a specific release/incident question.
2. Reconcile the remaining existing-route correctness candidates against current Main before implementation. A stale branch or a missing route-local E2E file is not sufficient evidence of a defect. Require a reproducible source-level correctness, security, accessibility, data-integrity or failure/retry problem.
3. Continue route discovery and product-task quality improvements using existing route/keyword/cluster registries. Preserve frozen editorial copy, and add no URL unless all distinct-intent and product-value gates pass.
4. Keep the all-free product path. Resolve AdSense only when owner-side account evidence is supplied; until then, continue product trust and organic acquisition engineering without changing ad or consent settings.

## Unchanged scope and authorization

No production deployment was initiated manually. No DNS, Cloudflare, Pages, Worker, billing, runner, account, AdSense, CMP, consent, analytics, public-copy, route registry, keyword map, canonical, robots, Sitemap or locale setting was changed by this checkpoint. No paid spend was incurred. Repository implementation and PR integration remain within the owner's delegated main-site SEO scope; external production/account actions remain separately gated.
