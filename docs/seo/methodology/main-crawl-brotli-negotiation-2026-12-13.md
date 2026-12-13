# Main production crawl — explicit Brotli negotiation evidence

Date: 2026-12-13  
Repository: `yqh-core/dev-tools`  
Evidence source: [Main production crawl #49131918034](https://github.com/yqh-core/dev-tools/actions/runs/49131918034), application SHA `bb6be52e4048897ba83295ebc2cdfb260eddeb3e`.

## Finding

The production crawler report raised a generic Brotli-support warning for 252 HTML documents. The same workflow's dedicated `curl` edge probe sent `Accept-Encoding: br` to the Main homepage and received `Content-Encoding: br`, but that probe covered the homepage only.

Inspection of `.github/workflows/seo-production-crawl.yml` showed that the SiteOne invocation already received `--accept-encoding=br` for DigImg, while Main used an empty argument list. Consequently, SiteOne's Main crawl did not explicitly request Brotli on each visited URL. The warning therefore did not establish a CDN defect, and the homepage probe did not establish per-route coverage.

## Change

- Pass `--accept-encoding=br` to SiteOne for every Main crawl URL.
- Preserve DigImg's existing `--remove-query-params --accept-encoding=br` behavior because its target-size query parameters select local tool state and are not separate indexable documents.
- Keep the dedicated homepage edge probe. It remains a useful independent Cloudflare-edge check, separate from SiteOne's per-URL requests.
- Add a source-level regression test to `seo-crawl-gate-selection.node-check.mjs`, already run by both CI and Verify, to assert that Main and DigImg each send the intended arguments.

## Acceptance boundary

This changes **crawler request negotiation only**. It does not change Cloudflare compression settings, response headers, caching, DNS, Pages configuration or application runtime. The next normal Main production crawl must record SiteOne's post-change Brotli result before concluding whether the original heuristic warning persists.

The existing Main crawl result remains accepted for its own scope: 260/260 URLs returned HTTP 200, zero 404s, zero redirects, and the production crawl quality gate succeeded. The Brotli argument change improves the quality of the next measurement; it does not retroactively invalidate or alter that result.

No traffic, GSC, GA4, Bing performance, rankings, advertising reports, earnings or revenue data were used.
