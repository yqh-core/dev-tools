# Production HTML build-marker mismatch by user agent — 2026-12-17

**Scope:** DigDevBox Main Production, existing route `/json-diff/`.  
**Target Main:** `f90d9182ceab103b1d87ef25d4678f3400219694` (PR #620).  
**Tracking:** [Issue #624](https://github.com/yqh-core/dev-tools/issues/624).  
**Production Smoke:** [#50092137772](https://github.com/yqh-core/dev-tools/actions/runs/50092137772).  
**Main Production crawl:** [#50092136955](https://github.com/yqh-core/dev-tools/actions/runs/50092136955).

## Observed result — VERIFIED for this run

- Cloudflare Pages reported a successful deployment for exact commit `f90d9182ceab103b1d87ef25d4678f3400219694`.
- The homepage response exposed build marker `f90d9182ceab103b1d87ef25d4678f3400219694` and the expected H1.
- The initial legacy noindex check passed.
- The subsequent route-level identity check failed for `/json-diff/`:
  - Accepted homepage build marker: `f90d9182ceab103b1d87ef25d4678f3400219694`.
  - Googlebot HTML marker: `f90d9182ceab103b1d87ef25d4678f3400219694`.
  - Normal-browser HTML marker: `7c1a3a69b5b1d745d2f22cff33f371d7d4d12d94`.
- The workflow sends both variants with `Cache-Control: no-cache`, but this run did not save response headers or raw HTML hashes.
- The Production browser lane and homepage visual job were skipped after the smoke failure.
- The Main-only crawl [#50092136955](https://github.com/yqh-core/dev-tools/actions/runs/50092136955) completed **SUCCESS**, as did its downstream quality gate. Inspected artifact [#17132764980](https://github.com/yqh-core/dev-tools/actions/runs/50092136955/artifacts/17132764980): 260 requests, all HTTP 200; 0 404; 0 redirects; 0 crawler transport errors; 0 accepted false positives; 29 out-of-scope host links skipped. The five guide `-2:TIMEOUT` URLs from the previous crawl did not recur.


## Main-only SiteOne crawl detail — 2026-12-17

**Artifact:** `seo-crawl-main`, ID #17132764980, 168,944 bytes, SHA-256 `af7fd7f1f05108495c251792aee33c0ed4ad8b7842f51c29fa3d18b750e307c5`.

- Scope and quality gate: 260 URLs returned HTTP 200; zero HTTP 404, redirects, crawler transport errors or accepted false positives; 29 links to hosts outside the crawler's allowed Main host were skipped. All five previously observed guide `-2:TIMEOUT` URLs did not recur.
- Core crawl checks marked OK: indexable pages have title, meta description and canonical; title / description duplication checks passed; no redirect or 404 row; page-weight, image-alt, accessible-name, lang and HTML-structure checks passed; non-media response latency stayed under 3 seconds.
- SiteOne also emitted warnings / notices that are not the repository's blocking production gate: one page without H1; one skipped heading level; some form labels, main landmarks and non-clickable phone numbers; no WebP/AVIF image detected; security-header warnings; title / description lengths outside its generic recommendation; and 7 assets with short/revalidate-only cache policy. Do not mass-edit frozen page titles or descriptions to meet generic character recommendations.
- **Brotli result needs targeted verification:** the SiteOne report summarizes 250 pages as not supporting Brotli, while the separate `main.compression.txt` evidence in the same artifact reports `Content-Encoding: br` for five probes (homepage, `/tools/`, `/api-debugger/`, `/json-workspace/`, `/guides/token-generator/`). These samples do not prove sitewide compression; the contradictory summary is **TO_VERIFY**. No Cloudflare / Pages cache or compression setting was changed.
- The report's “500 page security warnings” are summary-level checks, not proof that 500 unique vulnerabilities exist. Findings include generic SiteOne warnings for `Access-Control-Allow-Origin: *`, CSP `unsafe-inline`, and other headers. Reconcile against the existing CSP/CORS issue and actual route data flows before changing headers; do not apply a sitewide restrictive policy that breaks required tool relays or APIs.
- The single missing-H1 / heading and accessibility findings must be mapped to the exact affected document and its indexability before action. Legacy/noindex pages and the non-indexable app shell are not equivalent to a missing H1 on an indexable landing page. Preserve the S1′ copy freeze.

The SiteOne crawl quality gate's **SUCCESS** means its enforced Main rules passed; it does not mean every generic crawler recommendation or audit warning is resolved. The separate `/json-diff/` UA build-marker failure remains the Production release blocker.

## Evidence classification

**VERIFIED:** the same canonical route returned different embedded build markers for Googlebot and the normal-browser request during Production Smoke #50092137772.

**UNKNOWN:** whether this discrepancy is reproducible; whether it correlates with user-agent, request order, an intermediary cache, edge behavior, Pages routing or another serving layer; and the precise cause. The successful deployment marker and homepage response do not resolve this route-level contradiction.

Do not classify this as a confirmed Cloudflare cache defect, deployment race or application-source regression without new response-level evidence.

## Diagnostic acceptance plan

On the next authorized, normal release-acceptance run:

1. Capture both user-agent requests for the same canonical route, preferably repeated and with request order varied. Preserve status, final URL, redirect chain, raw HTML response, body SHA-256 and extracted build marker.
2. Record safe response headers for each request: `CF-Ray`, `CF-Cache-Status`, `Age`, `Cache-Control`, `Vary`, `ETag`, `Last-Modified`, `Date` and `Content-Length`. Do not log cookies, authorization or secrets.
3. Confirm that Googlebot and browser requests resolve to the same canonical URL, return the same intended build marker and expose identical title, description, H1 and canonical metadata.
4. Inspect the exact Pages deployment identity and available build artifacts against the live response evidence before attributing the cause.
5. Keep the existing fail-closed marker comparison. It must continue to fail on an unexplained route-level mismatch.
6. Require the normal Production browser lane, fresh Main-only crawl artifact and downstream enforced quality gate before marking release acceptance complete.

## Prohibited workarounds / unchanged scope

- No cache purge, cache-rule adjustment, asset allowlist, redirect, robots/noindex, canonical or Sitemap edit to mask the finding.
- No DNS, Cloudflare, Pages, Worker or Production configuration mutation.
- No weakening of crawler, marker, asset, canonical or route integrity gates.
- No new route, guide, keyword-map entry, locale expansion or public copy change; S1–S12 / S1′ remains frozen.
- No traffic, Search Console, GA4, Bing performance, ranking, advertising, earnings or revenue data accessed.
- All user-facing features remain free/local-first; AdSense is separately blocked on owner-side approval, Policy Center and certified CMP evidence.

This record distinguishes deployment completion from release acceptance. A successful Pages deployment and correct homepage marker are not sufficient while a priority route returns a conflicting build identity.
