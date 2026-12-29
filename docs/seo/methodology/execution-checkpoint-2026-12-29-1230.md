# DigDevBox Main SEO continuation — 2026-12-29 12:30 +08

**Scope:** `yqh-core/dev-tools` / `https://www.digdevbox.com/` only. Sister-site SEO remains deferred.
**Main HEAD:** `230dfda04e5ff88bf93910b62f4b6059eb1a5a3b` (docs-only PR #756 merge).
**Traffic boundary:** No GSC, GA4, Bing performance, visits, impressions, clicks, rankings, search volume, ad performance or revenue data was inspected.

## Accepted work

- PR #650 merged P0-E: internal primary keyword for `/numeronym-generator/` is `numeronym generator`; meaning/lookup variants remain secondary. Public copy, title, route, feature and indexability were not changed.
- PR #712 merged P0-H: existing Safe Links route gained whole-message extraction while preserving line-batch and single-link flows.
- PR #756 merged the WSL2 read-only Production marker-probe runbook hardening. Exact-head CI #52449261495 and Verify #52449261502 passed; post-merge Main CI #52449467281 and Verify #52449467252 passed. These are docs/build checks only.

## Production acceptance — keep the gates separate

- Production Crawl #52406662096: PASS, 260/260 in-scope URLs HTTP 200, zero 404, redirect-hop or crawler transport errors; 26 out-of-scope URLs skipped.
- Homepage visual Issue #627: CLOSED, 8/8 across 320×740, 360×800, 390×844 and 1440×900.
- Independent Googlebot/browser marker parity Issue #730: OPEN / fail-closed. Historical concurrent mismatch is unexplained. Owner-supplied 64/64 steady-state WSL2/Windows sample is supporting evidence only, not deployment-transition proof.

## WSL2 evidence procedure

The Main runbook records `before/during/after`, network path, HTTP status, final URL, body bytes and SHA-256, response time, build marker and Cloudflare headers. It keeps response bodies/headers temporary and writes metadata-only JSONL. The GitHub connector cannot execute the owner's local WSL shell; no local command is claimed by this session.

At the next naturally occurring Main application deployment only, collect paired phase observations from WSL2 direct and Windows system-proxy paths. Verify the Windows curl route before labeling it. Keep deployment-specific Preview observations separate from Production. Do not create a dummy deployment, rerun hosted Actions to reproduce, purge caches, mutate Cloudflare/Pages/DNS, or weaken assertions.

## Next SEO sequence

1. Keep #730 fail-closed until transition evidence is collected and reviewed.
2. Do not start Batch 0 / further P1 product-code work or sister-site SEO before #730 closes.
3. After closure, select one bounded Main tool task at a time using the six-video methodology and SEO Growth Engineering Skill v1.0: fresh SERP intent, competitor workflow and user-friction evidence, source-level product truth, Keep/Fix/Differentiate/Do-not-build decision, exact tests and exact-SHA acceptance.
4. Preserve S1–S12 / S1′ freeze, existing route/keyword/cluster registries, English-first single-URL design, no thin pages, no parallel SEO system, and all-free/local-first operation.

## User trust and commercialization

Qualitative competitor/user-friction evidence is recorded in Issue #730. Prioritize demonstrable per-tool privacy boundaries, task-first discovery, keyboard/mobile usability, reliable copy/export/recovery, and accurate examples/errors. Do not claim every tool is offline/local unless its actual data path proves it.

All tools remain free. Never sell or forward tool inputs. Future referrals/leads must be separate, optional, user-initiated, minimal, explicit about recipient, purpose and exact fields, and revocable. AdSense #196 remains BLOCKED / UNKNOWN pending owner-side policy/privacy/CMP evidence. No partner applications or outreach are authorized yet.

## Current Google Search guidance

- Search Central describes crawling, rendering and indexing as separate stages; HTTP 200 is not an indexing guarantee.
- Keep initial and rendered canonical values consistent; do not emit initial `noindex` on pages intended to be indexed.
- Keep Sitemap URLs accurate; update `lastmod` only for significant changes and use valid W3C Datetime with timezone when a time is included.
- Prioritize unique, useful, people-first, task-complete content and crawlable internal links. Forum posts are qualitative signals, not ranking rules.
- Do not create AI-only pages, bulk query-fanout pages, special AI schema or `llms.txt` as a ranking shortcut.

References:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/help/crawling-index-faq

