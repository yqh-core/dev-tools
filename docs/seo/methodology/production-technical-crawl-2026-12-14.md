# DigDevBox Main production technical crawl — 2026-12-14

**Main application revision:** `603dc60f62bbbf345c85b2abb4daebd583386237`  
**Documentation-only Main revision at report time:** `fa350894abb5fcb7ed9bb4d3eebd529e5a39612f`  
**Workflow:** [Production SEO technical crawl #49246300874](https://github.com/yqh-core/dev-tools/actions/runs/49246300874)  
**Evidence artifact:** `seo-crawl-main` (artifact ID `16731527526`), `main.json`, `main.html`, `main.exit-code.txt`, `main.compression.txt`, `main-legacy-noindex.txt`.  
**Crawler:** SiteOne Crawler v2.5.1.20260627; mobile user agent; one worker; one request per second; max depth 4; max 260 visited URLs; 20-second request timeout; `--accept-encoding=br`.

## Result

The production technical crawl and the repository's crawl-quality gate both completed **SUCCESS**.

- 260 total URLs in the crawl: 252 HTML documents, 4 CSS files, 3 JavaScript files and 1 favicon.
- HTTP responses: **260/260 status 200**; 0 HTTP 404 findings; 0 redirects; SiteOne exit code 0.
- Average request time: 0.163 seconds; slowest non-media response: 0.596 seconds; total response size: about 4.96 MB.
- `robots.txt`: HTTP 200, 159 bytes.
- TLS checks: trusted certificate, valid at crawl time, modern protocols and TLS 1.3.
- SiteOne quality summary: overall 9.0/10; Performance 10.0, SEO 9.7, Security 8.5, Accessibility 8.4, Best Practices 8.5. These are crawler-specific technical scores, not Google rankings or search-performance measurements.

The following release workflows also passed on the same application revision:

- Post-deploy SEO smoke [#49246300764](https://github.com/yqh-core/dev-tools/actions/runs/49246300764): **SUCCESS**.
- API Studio production smoke [#49246300893](https://github.com/yqh-core/dev-tools/actions/runs/49246300893): **SUCCESS**.
- Production technical crawl and quality gate [#49246300874](https://github.com/yqh-core/dev-tools/actions/runs/49246300874): **SUCCESS**.

## Findings interpreted against the actual Main scope

### Indexation, canonical and duplicate control

- SiteOne reports every indexable page has a `<title>`, meta description and canonical URL.
- Title and description uniqueness checks passed: 252 titles and 251 descriptions, with no duplicate values reported by the crawler's configured threshold.
- 40 titles and 35 descriptions fall outside SiteOne's generic recommended character ranges. Those notices are **not** permission to rewrite protected title/meta copy: the S1′ freeze, title-lock regression checks and current page strategy remain in force.
- Three noindex surfaces are present: `/api-studio/` (application shell), `/legacy/` (archive entry) and `/legacy/formatcpp/` (historical C++ tool). Their noindex state is intentional.
- The heading-structure detail identifies `/legacy/formatcpp/` as the legacy page with the H2→H3 heading sequence and no H1. It is noindex and outside the current English-first product-page scope. Do not add it to the sitemap or reindex it just to improve a crawler score.
- The seven sampled legacy endpoints in `main-legacy-noindex.txt` all returned HTTP 2xx with `X-Robots-Tag: noindex, follow`.

### Crawl boundary and skipped URLs

SiteOne recorded 29 links as **Not allowed host** (including 16 links to `notes.digdevbox.com`, other DigDevBox subdomains, external vendors and an `example.com` documentation URL). These were skipped because the Main-only crawl does not crawl other hosts. They are not 404 results and must not be described as broken internal links. Other properties remain outside this Main-site workstream.

### Brotli: analyzer finding conflicts with live edge evidence

- SiteOne's summary flags 252 HTML pages as not supporting Brotli, even though the crawler command explicitly included `--accept-encoding=br`.
- The separate production curl preflight for `https://www.digdevbox.com/` returned HTTP 200 with `Accept-Encoding: br` and `Content-Encoding: br`.
- `Vary: accept-encoding` was present in the observed response-header inventory.
- Therefore the report does **not** establish that Brotli is missing at the Cloudflare edge. It establishes a discrepancy between SiteOne's per-page heuristic and the direct homepage probe.

**Evidence improvement:** the existing production crawl workflow now records Brotli negotiation for five representative Main URLs (home, tools catalog, API Debugger, JSON Workspace and Token Generator guide) in a per-URL report. The probe remains diagnostic/non-blocking; it does not change Cloudflare settings or infer that all 252 pages are compressed from a homepage-only result.

### Security response headers

SiteOne's generic security analyzer reports 252 page-level warnings for each of:

- `Access-Control-Allow-Origin: *`
- `Content-Security-Policy` containing `unsafe-inline` in script/style policy.

This is a hardening signal, not proof of compromise or exposure of private user input.

- Existing source inventory [CSP/CORS source review](csp-cors-source-inventory-2026-12-11.md) already explains that Cloudflare Pages applies a wildcard ACAO default to static resources, while `public/_headers` does not establish the effective headers for Pages Function responses. The current crawl includes static Pages HTML/assets; it is not an independent exercise of the dynamic `/api/apiproxy` Function's effective production headers.
- The API Debugger calls its first-party relay through the same-origin relative `/api/apiproxy` path. No external-origin consumer requiring a new CORS policy was established.
- The observed CSP remains the existing policy: `script-src` contains `unsafe-inline` and `wasm-unsafe-eval`; this is distinct from `unsafe-eval`. The CSP Report-Only Preview and Worker sandbox findings remain tracked by Issue #195 / PR #530. Do not add `unsafe-eval`, broaden origins, or change enforcing Production CSP as a shortcut.

The crawl found strong HSTS, nosniff, Referrer-Policy and Permissions-Policy headers. Generic COOP/COEP/CORP and Cloudflare Server-banner recommendations are notices and require feature-compatibility review before any change.

### Accessibility and content-quality notices

SiteOne's summary flags 2 pages with missing form labels, 3 pages without a main landmark, 2 pages with non-clickable phone numbers and 1 page with skipped heading levels. Some aggregate accessibility counts differ between the summary and the detailed analyzer table, and the exported report does not map all these warnings to exact route URLs.

- The heading warning is attributable to the noindex legacy C++ page described above.
- The remaining form-label, main-landmark and phone-link notices need route-level source attribution before code changes. Keep them in the existing production crawl follow-up / accessibility workstream (Issue #259); do not apply a blanket DOM or shared-component change based only on aggregate counts.
- SiteOne reports no WebP/AVIF images. The Main site is a tool/workspace product, not an image catalog; do not invent imagery solely to suppress this generic notice.

### Cache policy

- All static assets were cacheable.
- Content-hashed `/assets/*` JS/CSS resources returned the expected one-year `immutable` cache policy.
- Six stable static files were reported with a shorter cache/revalidation policy (four hours plus ETag in the observed response set). Stable files such as the service worker and consent bootstrap must not be made immutable without content-hash/versioned URLs; the current workflow explicitly protects them from accidental immutable caching.
- HTML documents retained `max-age=0, must-revalidate`, which is expected for the current static-site deployment model.

## Follow-up now incorporated in the existing crawl workflow

- The live Brotli step is extended to sample five representative Main URLs rather than using the homepage as the only direct edge probe. This is evidence collection only; the new per-route results await a post-merge crawl and failures remain warnings until the SiteOne mismatch is explained.
- The legacy noindex verification samples `/legacy/` and `/legacy/formatcpp/` in addition to the previously sampled legacy routes, so the exact legacy page associated with the heading warning is covered.
- No new runner, GitHub Action, workflow lane or product test project was added.

## Decisions / safety boundary

1. Keep the three noindex surfaces excluded; do not edit protected public title/H1/meta copy or legacy content just to optimize crawler scores.
2. Keep CORS/CSP as an evidence-led hardening task under Issues #195/#259. No response-header, Worker, DNS, Cloudflare, consent/CMP or AdSense setting was changed by this crawl follow-up.
3. Treat the Brotli result as **inconclusive at all-page level** until the new per-route evidence is collected; do not modify Cloudflare compression configuration from the current generic warning.
4. Keep external hosts and sibling properties out of this Main-only crawl.
5. Do not use this report as evidence of Google indexation, ranking, search demand, traffic, ad serving or revenue.

No GSC, GA4, Bing performance, ranking, ad report, earnings or revenue data was queried.
