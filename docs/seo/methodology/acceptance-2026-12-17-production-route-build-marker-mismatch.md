# Production route build-marker mismatch diagnostics — 2026-12-17

**Scope:** DigDevBox Main Production Smoke workflow and existing Phone Parser route acceptance only.  
**Tracking:** [Issue #622](https://github.com/yqh-core/dev-tools/issues/622).  
**Observed Main release:** `f90d9182ceab103b1d87ef25d4678f3400219694`.

## Observed production mismatch

After PR #620's Phone Parser change was merged, Cloudflare Pages reported a successful `coderkit` deployment for exact Main `f90d918...`. The Production Smoke accepted the homepage's live build marker as that exact SHA, but the route-marker parity guard failed on `/json-diff/`:

- Googlebot HTML marker: `f90d918...`.
- Normal-browser HTML marker: `7c1a3a6...` (older Main).
- Both HTTP response and canonical URL checks passed before the marker assertion.
- The smoke helper sends `Cache-Control: no-cache`, but its prior failure did not log response cache headers or repeated probe observations.
- Production browser lane was skipped because the upstream smoke gate failed.

The specific cache/edge/Pages layer remains **UNKNOWN**. Do not describe this as a proven cache race or purge anything based on one mismatched pair.

## Bounded diagnostic and acceptance changes

1. Before failing a route marker mismatch, capture the initial Googlebot/browser response status, final URL, body length, build marker and headers: `CF-Cache-Status`, `Age`, `Cache-Control`, `ETag`, `Last-Modified`, `Vary`, `CF-Ray`, `Date`, `Server`, `Content-Type` and `Content-Length`.
2. Run four sequential probes (Googlebot, normal browser, then each repeated) with a 10-second per-request bound, using the existing `Cache-Control: no-cache` request policy. Preserve their marker/header snapshots or individual errors.
3. Continue failing closed on any marker mismatch. Do not accept a stale HTML response, whitelist a route or soften the gate. Do not purge cache or alter Cloudflare/Pages configuration before the captured evidence points to a specific layer.
4. Add the existing `/phone-parser-and-formatter/` route to priority build-marker parity.
5. Run the merged Phone Parser browser suite against live Production after the marker smoke succeeds, including spreadsheet-safe and raw CSV downloads, formula-like inputs, international phone numbers, input bounds and mobile behavior.
6. Add permanent workflow/ownership tests that assert the diagnostics and the deployed Phone Parser E2E are kept in the Production smoke lane.

## Scope and safeguards

- No route, URL, guide, keyword registry, title, H1, description, canonical, robots, Sitemap, locale or S1–S12 / S1′ editorial change.
- No runtime application source changes. The CSV UI implementation is already in PR #620/Main; this change adds Production verification only.
- No cache purge, asset allowlist, rewrite/redirect, DNS, Cloudflare, Pages, Worker, consent, AdSense or account setting changes.
- Production acceptance remains incomplete until a subsequent exact Main Smoke passes marker parity, the live Phone Parser browser suite passes, and a fresh Main-only crawl plus its downstream quality gate complete successfully.
- No traffic, GSC, GA4, rankings, ad-performance or revenue data is queried.

