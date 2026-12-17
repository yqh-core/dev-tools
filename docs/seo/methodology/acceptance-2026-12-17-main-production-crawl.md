# Main Production release and crawl closeout — 2026-12-17

**Scope:** DigDevBox Main only.  
**Current Main:** `f90d9182ceab103b1d87ef25d4678f3400219694` (PR #620).  
**Pages deployment:** exact commit deployment check succeeded; the Production homepage exposed the exact build marker.  
**Production Smoke:** [#50092137772](https://github.com/yqh-core/dev-tools/actions/runs/50092137772) **FAILURE** on route-level marker parity at `/json-diff/`.  
**Canonical diagnostic workstream:** [Issue #622](https://github.com/yqh-core/dev-tools/issues/622) and [PR #623](https://github.com/yqh-core/dev-tools/pull/623).  
**Main crawl:** [#50092136955](https://github.com/yqh-core/dev-tools/actions/runs/50092136955) and its downstream quality gate **SUCCESS**.

## Production Smoke — deployment is not complete release acceptance

Cloudflare Pages reported a successful deployment for exact Main `f90d918...`; the homepage served that exact marker and the expected H1. The legacy noindex smoke passed.

The route-level observation that caused the Smoke gate to fail:

- `/json-diff/`, Googlebot request marker: `f90d9182ceab103b1d87ef25d4678f3400219694`.
- Same route, ordinary-browser request marker: `7c1a3a69b5b1d745d2f22cff33f371d7d4d12d94`.
- Accepted homepage marker: `f90d9182ceab103b1d87ef25d4678f3400219694`.
- The workflow used `Cache-Control: no-cache` but did not preserve the response headers or raw body hashes in that failed run.
- Production browser and homepage visual jobs were skipped after the route-parity failure.

The observed same-route marker divergence is **VERIFIED for that run**. Its reproducibility and serving-layer cause remain **UNKNOWN**. Do not call this a confirmed Cloudflare cache defect, deployment race, or application regression.

The single diagnostic implementation and follow-up acceptance contract are maintained in [Issue #622](https://github.com/yqh-core/dev-tools/issues/622), [PR #623](https://github.com/yqh-core/dev-tools/pull/623), and [the route-marker diagnostic record](acceptance-2026-12-17-production-route-build-marker-mismatch.md). PR #623 captures safe response headers and body-size/marker metadata, performs bounded sequential Googlebot/browser probes, retains the fail-closed gate, adds Phone Parser to route parity and runs its existing CSV E2E in the live Production browser lane. Do not create a parallel diagnostic implementation.

## Main-only SiteOne crawl — artifact inspected

**Workflow artifact:** `seo-crawl-main`, ID #17132764980, size 168,944 bytes, SHA-256 `af7fd7f1f05108495c251792aee33c0ed4ad8b7842f51c29fa3d18b750e307c5`.

Enforced quality-gate result:

| Metric | Result |
|---|---:|
| URLs crawled | 260 |
| HTTP 200 | 260 |
| HTTP 404 | 0 |
| Redirect hops | 0 |
| Crawler transport errors | 0 |
| Accepted false positives | 0 |
| Out-of-scope host links skipped | 29 |

The five guide `-2:TIMEOUT` routes observed in the preceding crawl did not recur. SiteOne average response time was 0.148s and maximum 0.396s; this is crawler timing, not Core Web Vitals or LCP.

Core crawl checks passed for title, meta description and canonical presence on indexable pages; title/description duplication; redirects and 404s; page-weight budget; image alt; accessible names; `lang`; and HTML structure.

## Non-blocking diagnostic warnings — retain exact scope

The SiteOne HTML report also contains generic warnings/notices. They are not all blocking rules in the repository's crawl gate and must not be interpreted as proof of Google ranking defects:

- One no-H1 finding and one skipped heading level. The route examples include intentional `noindex` surfaces (legacy archive / API Studio app shell); the exact indexable-page impact is not established by the aggregate line.
- Form-label, main-landmark and non-clickable phone-number findings on a small number of pages. Map each exact URL and current source before changing shared components.
- No WebP/AVIF image detected. Do not add decorative imagery to a developer-tool product solely to satisfy a generic crawler score.
- Generic security/header warnings include repeated CORS/CSP heuristics such as wildcard `Access-Control-Allow-Origin` and `unsafe-inline`. The “500 pages” summary is not 500 unique vulnerabilities. Keep source/data-flow review in existing [Issue #195](https://github.com/yqh-core/dev-tools/issues/195); do not apply a blanket CORS/CSP policy that could break required tool relays.
- SiteOne's report says 250 pages do not support Brotli, while the same artifact's separate `main.compression.txt` reports `Content-Encoding: br` for five probes (homepage, `/tools/`, `/api-debugger/`, `/json-workspace/`, `/guides/token-generator/`). The five probes do not prove sitewide compression; the conflicting aggregate result is **TO_VERIFY**. No Cloudflare/Pages compression or cache setting was changed.
- Generic title/description character bands and short/revalidate-only cache notices are not automatic grounds to rewrite frozen S1–S12 / S1′ copy or mutate production caching settings.

The repository quality gate's **SUCCESS** means its enforced Main checks passed; it does not mean every third-party SiteOne recommendation is resolved. Conversely, this successful crawl does not override the independent Production Smoke route-marker failure.

## Release acceptance and next steps

PR #620's exact-head CI / Verify, post-merge Main CI / Verify and the exact Cloudflare deployment check succeeded. The whole-site Main crawl and its downstream quality gate also succeeded. However, **PR #620's complete Production release acceptance remains BLOCKED** until the route-level `/json-diff/` identity mismatch is diagnosed, the standard Production Smoke and browser lane pass (including the live Phone Parser CSV E2E), and the release's required crawl gate passes on the intended release state.

No traffic, Search Console, GA4, Bing performance, ranking, ad-performance, earnings or revenue data was accessed. No route, guide, keyword registry, title, H1, description, canonical, robots, Sitemap, locale or protected public copy was changed. No DNS, Cloudflare, Pages, Worker, Production, billing, AdSense, CMP or consent setting was changed. All products remain free/local-first; AdSense remains BLOCKED / UNKNOWN under Issue #196 pending owner-side Sites / ads.txt, Policy Center / Regulatory-TCF and certified CMP evidence.


## Diagnostic implementation merged — 2026-12-18

- [PR #623](https://github.com/yqh-core/dev-tools/pull/623) merged as Main `8dc48a414775af9d033cbe4f6205743c05ba465`; exact-head CI and independent Verify were both **SUCCESS** before merge.
- Production Smoke now records the response status, final URL, body bytes, build marker and cache/edge/HTTP headers for both user agents. On mismatch it makes four sequential probes with a 10-second request bound and records probe outcomes.
- The marker parity gate remains fail-closed; this PR does not assume the source of the earlier mismatch and does not purge or mutate Cloudflare/Pages configuration.
- The existing Phone Parser spreadsheet-safe/raw CSV browser regression is now part of the Production browser lane and the route is part of priority marker parity.
- **Not yet an acceptance pass:** the old observation on `/json-diff/` remains unresolved until the post-merge Production Smoke demonstrates consistent markers and the Production browser lane completes. Then run one fresh Main-only crawl and its downstream quality gate. Keep Issue #622 open until all evidence is available.
