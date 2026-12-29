## Authoritative continuation — 2026-12-29 12:35 +08

**Scope: DigDevBox Main only** (`yqh-core/dev-tools` / https://www.digdevbox.com/). This checkpoint supersedes older current-status snapshots; retain them as historical evidence.

- **Current Main HEAD:** `64da8b18e5d075aa371728e48baeb9daf4483b7d`, merged documentation-only PR #757. Exact-head CI #52449632508 and Verify #52449632464 passed; merge-SHA Main CI #52449719518 and Verify #52449719444 also passed. These are documentation/build validations only; no application deployment or new Production acceptance is implied.
- **WSL2 runbook:** PR #756 is merged as `230dfda04e5ff88bf93910b62f4b6059eb1a5a3b`. It records before/during/after phases, Windows system-proxy versus WSL2 direct path, response-body SHA-256 and curl total time, plus status/final URL/body bytes/build marker/Cloudflare headers. It is read-only and metadata-only; the connected GitHub interface cannot execute the owner's local WSL shell. The current owner repository inventory has no separately named WSL repository; do not assume another project or reuse DigImg's runner.
- **Production acceptance remains explicitly split:** Crawl #52406662096 PASS (260/260 in-scope URLs HTTP 200; zero 404, redirect-hop or crawler transport errors; 26 out-of-scope skipped); homepage visual #627 CLOSED (8/8 at 320×740, 360×800, 390×844 and 1440×900); independent Googlebot/browser build-marker parity #730 OPEN / fail-closed.
- **#730 next evidence:** historical concurrent marker mismatch remains unexplained. Owner-supplied 64/64 steady-state requests are bounded supporting evidence, not deployment-transition proof. Collect paired before/during/after observations from Windows system-proxy and WSL2 direct paths only at the next naturally occurring Main application deployment; keep Preview separate. No dummy deployment, hosted Actions rerun, cache purge, infrastructure mutation or weakened assertions.
- **SEO sequencing:** Batch 0 / further P1 product-code work and sister-site SEO remain gated by #730. Do not repeat shipped P0-E Numeronym Generator intent mapping (#650) or P0-H Safe Links whole-message extraction (#712). Preserve the six-video methodology, SEO Growth Engineering Skill v1.0, S1–S12 / S1′ freeze, existing keyword/route/cluster architecture, English-first single-URL design, no thin pages and no parallel SEO system.
- **Google guidance refresh:** Search Central's December 17 and 15, 2025 JavaScript documentation clarifies that initial and rendered canonical values should agree, and pages intended for indexing should not carry an initial `noindex`. The latest December 2026 documentation updates also include Dec 11 UGC Fresh Data eligibility, Dec 9 video-file crawlability, Dec 7 sitemap `lastmod`/XML details, and Dec 2 consolidation of AI guidance. The December 2 AI optimization guide consolidation reiterates unique, useful, non-commodity content, technical crawlability and people-first usefulness; scaled query-fanout or low-value generated pages remain against spam policy. Do not add AI-only pages, special AI schema, `llms.txt` or chunking as ranking shortcuts. References: https://developers.google.com/search/updates ; https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide ; https://developers.google.com/search/docs/essentials/spam-policies
- **Recent Search Central Community signal (Dec 22–25, 2026):** several discussions about tool directories and interactive pages emphasize that HTTP 200, self-canonical and sitemap presence do not by themselves establish indexing value; advice repeatedly points to crawlable `<a href>` internal links and meaningful differentiation from commodity tools. One Dec 25 discussion challenges generic tool sites to demonstrate why their implementation is more useful than established alternatives. These are community observations, not official Google ranking rules or representative research. Use them as a qualitative cross-check only.
- **Product competitiveness:** existing qualitative evidence points to task-first discovery, demonstrable per-tool privacy boundaries, keyboard/mobile usability, reliable copy/export/recovery and accurate examples/errors. Differentiate through verified product behavior and useful workflows rather than keyword lists or thin copy. Treat these as product hypotheses to validate, not representative user research or permission to bypass #730.
- **Commercialization/privacy:** all tools remain free and local-first. Never sell, transmit or forward tool inputs. Future referrals must be separate, optional, user-initiated, minimal, explicit about recipient/purpose/fields and revocable. AdSense #196 remains BLOCKED / UNKNOWN pending owner-side policy/privacy/CMP evidence. No partner applications or outreach sent.
- **Data boundary:** no GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.

---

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

