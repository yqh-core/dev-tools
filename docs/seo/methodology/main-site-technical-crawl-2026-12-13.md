# Main-site production technical crawl — 2026-12-13

> Status: **PASSED** — exact Main Git deployment `1becd75c34bcbbc935b31dc924233bbc4f1894e2`. This is technical crawl evidence, not traffic, ranking, search-demand or revenue evidence. No manual Production deployment occurred.

## Run and exact evidence

- Workflow: [SEO production crawl #49090050754](https://github.com/yqh-core/dev-tools/actions/runs/49090050754)
- Crawl job #151005458734: **SUCCESS**
- Enforced quality-gate job #151006802687: **SUCCESS**
- Deployment wait job #151004327889: **SUCCESS**
- Crawler: SiteOne Crawler `2.5.1.20260627`, mobile Safari user agent, one request per second, maximum depth 4, maximum 260 visited URLs.
- Evidence artifact: [seo-crawl-main #16666685641](https://github.com/yqh-core/dev-tools/actions/runs/49090050754/artifacts/16666685641), SHA-256 `d3a028fe54de5e7676620e33d85d9a73a983d6f53878d760ea3b5d6ec33609b1`; downloaded and inspected.

## Release-gate result

- 260 observed URL responses: **260 HTTP 200**, **0 HTTP 404**, **0 redirect hops**, **0 crawler transport errors**.
- The enforced gate summary was: `crawled=260`, `HTTP 200=260`, `404=0`, `redirect hops=0`, `crawler transport errors=0`, `accepted false positives=0`, `out-of-scope links skipped=29`.
- `robots.txt` returned HTTP 200. The crawler reported every indexable page had a title, meta description and canonical URL; title/description uniqueness checks passed. No missing title/description/canonical, redirect, 404 or transport-error release blocker was found.
- The 29 skipped links were out-of-scope hosts (including sibling DigDevBox properties such as `notes.digdevbox.com`, plus external domains) under this Main-only crawl policy. They are not 404s or transport errors.
- The crawl was bounded by a 260-URL/depth-4 budget. This certifies the observed crawl and its quality gate; it is not a claim that every possible URL or sibling subdomain was exhaustively crawled.

## Observations to interpret correctly

### Indexation, H1 and accessibility

- SiteOne reported 12 noindex pages. The exported SEO metadata table has 11 empty-H1 rows and **all 11 had `robotsIndex=0`**: `/api-studio/` plus ten `/legacy/*` routes. The summary's ten missing-H1 issues and ten heading-hierarchy warnings correspond to legacy noindex routes in the detail table. The crawler showed `/api-studio/` as noindex and without extracted headings; it is not part of the current indexable-content scope.
- The detailed missing-form-label rows list legacy archive routes only (for example `/legacy/formatphp/`, `/legacy/confundirjs/`, `/legacy/formatfilter/`, `/legacy/json2excel/` and `/legacy/formatcs/`). Do not translate these into a finding that current indexable tools have unlabeled forms.
- The report has an aggregate warning for 12 pages without a main landmark and one HTML structural issue, but the exported evidence does not provide a complete URL mapping for those findings. Keep them as unresolved route-attribution questions; do not assume they affect all current indexable pages.
- The sampled legacy archive responses returned `X-Robots-Tag: noindex, follow`; the workflow's seven-route legacy check passed. Keep those routes crawlable so crawlers can read the noindex directive and follow links.

### Brotli discrepancy — SiteOne v2.5.1 response-header normalization defect

The crawl artifact records `options.acceptEncoding = "gzip, deflate, br"`, so the pinned SiteOne run did request Brotli. Its 252-page warning is nevertheless not reliable evidence that Cloudflare failed to serve Brotli.

Source inspection of the exact pinned upstream tag `v2.5.1` explains a false-negative path:

- [`src/engine/http_client.rs`](https://github.com/janreges/siteone-crawler/blob/v2.5.1/src/engine/http_client.rs#L197-L215) explicitly notes that reqwest auto-decompression strips the `Content-Encoding` response header. The fallback reconstruction only runs when both `Transfer-Encoding: chunked` and `Vary: Accept-Encoding` are present, and it inserts the value `gzip` regardless of the original encoding.
- [`src/analysis/best_practice_analyzer.rs`](https://github.com/janreges/siteone-crawler/blob/v2.5.1/src/analysis/best_practice_analyzer.rs#L864-L881) counts a page as Brotli-supported only when `VisitedUrl.content_encoding == Some("br")`. A stripped header (or the fallback mislabelled as gzip) therefore becomes a false negative.
- The same run's independent curl probe for `https://www.digdevbox.com/` recorded HTTP 200 with request `Accept-Encoding: br` and response `Content-Encoding: br`. This is direct evidence the root page can be Brotli-compressed, not proof every route or asset is.

A new Main-only, read-only matrix now uses curl (without auto-decompression) to probe the homepage, the indexable `/json-to-code/` route and one actual content-hashed JS plus CSS asset. It records status, `Accept-Encoding`, `Content-Encoding`, `Vary`, `Transfer-Encoding`, `Content-Length`, `Content-Type`, `Cache-Control` and ETag in `reports/main-brotli-header-matrix.tsv`, included in the existing crawl artifact. Failures are informational warnings only; the matrix does not change crawl quality gates or production configuration. Do not change Cloudflare compression settings based on SiteOne v2.5.1's heuristic.

### Cache

- The crawl observed 252 HTML responses with `Cache-Control: public, max-age=0, must-revalidate`, an explicit revalidation policy.
- It observed CSS/JS responses with ETag and a mix of 4-hour to one-year max-age values, plus one image with a 4-hour cache lifetime. Six static assets fell under SiteOne's short/revalidate-only notice.
- The separate exact-Production workflow check confirmed content-hashed `/assets/*.js` and `.css` files referenced by the homepage were served as `public, max-age=31536000, immutable`; stable `/sw.js` and `/analytics-consent.js` were not marked immutable. Keep this distinction: the SiteOne cache summary does not show that the hashed-asset acceptance gate failed.

### Security scanner

SiteOne emitted two generic warnings across the 252 HTML responses: `Access-Control-Allow-Origin: *` and a CSP containing `'unsafe-inline'`.
- The current `public/_headers` source confirms the enforcing CSP includes inline script/style allowances and `wasm-unsafe-eval`, but not `unsafe-eval`.
- `public/_headers` does not declare the wildcard ACAO header, and `functions/_middleware.ts` only handles canonical redirects. The crawl report does not prove which upstream/edge layer supplied ACAO; its configuration source remains to be traced.
- PR #530 remains security-held. Do not add `unsafe-eval`, weaken Production CSP, remove required script/style sources, or change CORS/Cloudflare settings without a separate security and compatibility design.
- Generic SiteOne suggestions for COOP/COEP/CORP, WebP/AVIF, or hiding the `Server` header are not automatic release requirements.

## Follow-up work in priority order

1. Run a read-only Brotli matrix for root HTML, one indexable tool HTML page and actual hashed CSS/JS. Reconcile the SiteOne analyzer discrepancy before considering any edge change.
2. Trace the origin of `Access-Control-Allow-Origin: *` from the actual response and supported platform configuration. Treat it separately from CSP; do not mutate account-side settings.
3. Attribute the aggregate main-landmark/HTML-structure warnings to exact routes before fixing anything. Keep legacy noindex pages and API Studio separate from indexable-content backlog.
4. Leave current title/meta/canonical, route inventory, S1′ public copy, robots, Sitemap, locale and consent frozen. Do not treat this technical crawl as evidence of rankings, traffic, demand, monetization or revenue.

---
