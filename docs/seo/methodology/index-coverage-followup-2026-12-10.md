# DigDevBox GSC and index-coverage follow-up — 2026-12-10

## Scope and evidence windows

Connected Search Console property: `sc-domain:digdevbox.com`.

- Latest finalized 28-day window: 2026-11-09 through 2026-12-06.
- Latest finalized 90-day window: 2026-09-06 through 2026-12-06.
- URL Inspection snapshot: 2026-12-10.
- Read-only OpenSEO crawls: 2026-12-08. General crawl budget 50 pages; targeted Text Statistics and JSON Workspace crawls 10 pages each.
- This note does not contain a new production fetch, indexing request, or deployment.

## Search Console page performance

The finalized 90-day page report returned 74 rows across the apex host and other DigDevBox subdomains.

| Page family / host | Clicks | Impressions | Average position | Interpretation |
|---|---:|---:|---:|---|
| Apex homepage | 4 | 14 | 18.3 | Small sample; not a stable baseline |
| PDF Signature Checker | 1 | 2 | 5.0 | Very small, high-position sample |
| Percentage Calculator, slash and non-slash | 0 | 224 | 8.3 / 9.2 | Highest main-site page-level exposure in this extract, but no clicks |
| Text Statistics, apex URL | 0 | 4 | 5.0 | Low sample; its last Google crawl is stale |
| ETA Calculator | 0 | 21 | 39.6 | Low visibility in this period |
| Regex Tester, slash URL | 0 | 11 | 78.3 | Low visibility in this period |
| IP Locator subdomain | 1 | 29 | 15.8 | Separate subdomain; not main-site performance |

The finalized 28-day report returned 34 rows, mostly single-digit impressions. The apex homepage row was 3 clicks / 7 impressions / average position 21.1; the www homepage row was 0 clicks / 1 impression / position 99. This host split is too small to claim growth or diagnose a ranking change.

A filtered query/page view for Percentage Calculator was sparse: the no-slash URL returned calculation-expression examples (two rows with 2 and 1 impressions), and the slash URL returned one Thai-language query with 1 impression. It does not explain the full 224 page-level impressions. Do not rewrite the locked page title or description from this sample.

## Google URL Inspection — 2026-12-10

| Inspected URL | Coverage | Crawl / canonical evidence |
|---|---|---|
| `https://www.digdevbox.com/` | Submitted and indexed | Last crawl 2026-11-27; Google canonical and declared canonical both www |
| `https://digdevbox.com/` | Page with redirect | Google reports a successful fetch; apex root is a redirect source |
| `https://www.digdevbox.com/percentage-calculator/` | Submitted and indexed | Last crawl 2026-12-06; canonical match |
| `https://digdevbox.com/percentage-calculator/` | Page with redirect | Canonical target is www |
| www `/tools/`, `/json-workspace/`, `/toml-to-yaml/`, `/yaml-to-toml/` | Discovered — currently not indexed | No Google crawl date or fetch/canonical verdict yet |
| Same four paths on apex | URL is unknown to Google | No Inspection result; not proof of a missing source route |
| `https://www.digdevbox.com/text-statistics/` | Alternate page with proper canonical tag | Google and declared canonical are apex; last crawl 2026-09-28 |
| `https://digdevbox.com/text-statistics/` | Submitted and indexed | Apex self-canonical; last crawl 2026-09-28 |

Text Statistics is the main caution. Both Google inspections predate the November source change to the www site origin. The apex URL remains indexed and self-canonical in the stored September inspection; the www URL remains alternate to apex in the same old inspection. Do not mutate current canonical or redirect rules using this stale data. A fresh post-migration Google crawl is required to determine Google's current canonical choice.

## Read-only crawl evidence

### General 50-page crawl

The Dec 8 audit started at the www homepage and fetched all 50 pages within its configured budget. The sample showed HTTP 200 responses, one H1 and indexable content. The audit stopped at `crawl-page-limit` with 174 discovered URLs not crawled; this is a sample boundary, not a crawl error on those remaining URLs.

Provider heuristic findings were all informational:
- 17 pages with titles over its 60-character heuristic.
- 16 pages with meta descriptions over its 160-character heuristic.
- 4 pages with shorter meta descriptions.

These heuristic thresholds are not Google requirements. S1′ editorial freeze remains active; do not batch-rewrite protected titles or descriptions solely to reduce the warnings.

### Targeted Text Statistics crawl

Dec 8 crawler result for `https://www.digdevbox.com/text-statistics/`:
- HTTP 200; 1 H1; 738 words; indexable.
- Listed in the crawled Sitemap sample.
- 13 internal links; 50ms reported response time.
- No exact canonical field exposed by this crawl.

This is live crawler evidence, distinct from the stale September Google Inspection record.

### Targeted JSON Workspace crawl

Dec 8 crawler result for `https://www.digdevbox.com/json-workspace/`:
- HTTP 200; 1 H1; 1,126 words; indexable.
- Listed in the crawled Sitemap sample.
- 14 internal links; 47ms reported response time.

Source verification on Main confirms JSON Workspace is already linked from the homepage's featured JSON task and included in the JSON task cluster and tool SEO registry. The GSC state is therefore a Google discovery/indexing state, not a missing source route.

### Tool directory and directional converters

Source inspection on Main confirms:
- `/tools/` is registered in the router, static prerender route list and server-rendered page map; homepage hero and “All Tools” entries link to it.
- `/toml-to-yaml/` and `/yaml-to-toml/` remain distinct directional routes in the configuration-conversion task cluster.
- Both converters expose specific validation messages. Current browser tests cover nested conversion and malformed input; YAML→TOML additionally covers the TOML root mapping requirement and null-value incompatibility. Localized content and no-overflow checks run at 320, 390 and 1440px.

No duplicate route, new guide or bulk internal-link change is warranted from the present evidence.

## Decisions

1. Keep all current routes and locked page metadata unchanged.
2. Do not issue bulk indexing requests; the relevant Google states are Discovered-not-indexed or stale inspection data.
3. Recheck Text Statistics only after Google records a post-November crawl; the current live crawler check alone cannot prove Google's canonical.
4. Keep the Percentage Calculator as a monitoring candidate, not an automatic rewrite task. Its page-level impressions are concentrated around positions 8–9, but the query-level detail remains too sparse to justify copy changes.
5. Do not treat subdomain clicks as main-site traffic.
6. Do not interpret the audit's informational title/description length warnings as critical indexing defects.

## Work log references

- GitHub Issue [#59 — GSC coverage drilldown](https://github.com/yqh-core/dev-tools/issues/59).
- GitHub Issue [#64 — keyword and organic acquisition backlog](https://github.com/yqh-core/dev-tools/issues/64).
- PR [#484 — image tool responsive browser acceptance](https://github.com/yqh-core/dev-tools/pull/484).
- Search Console and audit research log in the DigDevBox OpenSEO project.

No public copy, title/H1/meta, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent, DNS, Cloudflare/Pages/Worker, Production or AdSense setting was changed in this follow-up.
