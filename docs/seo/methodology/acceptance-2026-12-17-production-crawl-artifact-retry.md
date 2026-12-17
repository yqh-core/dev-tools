# Acceptance — production crawl artifact retry integrity (2026-12-17)

## Objective

Ensure the production SEO quality gate reads the final crawl report when a failed GitHub Actions crawl job is retried within the same workflow run.

## Source-confirmed incident

Workflow run [#50045420387](https://github.com/yqh-core/dev-tools/actions/runs/50045420387) exercised the exact Production build marker `fed3a71df3fdce8c1ea011e0fe8797ae19075d33`.

- Attempt 1 failed early during a hashed JavaScript asset request (HTTP 404) and uploaded a 278-byte artifact named `seo-crawl-main`, containing diagnostics but no `main.json`.
- Only the failed Main crawl job was retried. Attempt 2 passed the Brotli probes, hashed JS/CSS HTTP 200 + immutable cache-header checks, stable-file revalidation, legacy noindex sampling and the full SiteOne crawl. Its new artifact with the same name was 167,653 bytes and contained `main.json` / `main.html`.
- The quality-gate job downloaded the stale 278-byte artifact from attempt 1 and failed with `ENOENT: no such file or directory, open 'reports/main.json'`, despite the successful second crawl artifact being present in the same run.

The downloaded successful attempt-2 report contains 260 URLs, all HTTP 200, zero 404 rows, zero redirect rows, and all indexable pages with titles, meta descriptions and canonical URLs. The failure was in artifact selection after a retry, not a reported site-quality finding.

## Implementation

Set `overwrite: true` on the existing `seo-crawl-${{ matrix.slug }}` artifact upload. A rerun of the same matrix slug replaces the earlier incomplete artifact rather than leaving duplicate same-name artifacts for the downstream download action to select. Slugs remain unique across parallel matrix jobs; a rerun of one site does not affect the other site artifacts.

No crawl rules, URL inventory, status acceptance rules, thresholds, site scope, retry policy, production fetch behavior, cache policy or quality-gate logic are changed.

## Validation

- Workflow syntax / CI static contract must pass on the exact PR head.
- Independent Verify and applicable workflow checks must reach terminal success before merge.
- The workflow change is a crawl-control-plane change. The repository's detector should trigger a new Main-only Production crawl from the exact successful Verify event without a new deployable application release.
- Confirm the new run consumes one final artifact per slug and produces a terminal quality-gate result.

## SEO and commercial boundaries

Main-site release evidence only. No route, title, H1, metadata, page copy, guide, keyword map, canonical, robots or Sitemap changes. S1–S12 and S1′ remain frozen. No GSC/GA4/traffic/ranking/ad-performance/earnings data accessed. No AdSense, CMP, consent, DNS, Cloudflare, Pages, Worker or Production configuration changes.
