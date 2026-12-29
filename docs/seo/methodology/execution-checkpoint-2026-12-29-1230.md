## Authoritative continuation — 2026-12-29 13:15 +08

**Scope: DigDevBox Main only** (`yqh-core/dev-tools` / https://www.digdevbox.com/). This correction supersedes older current-status snapshots below; historical checkpoints remain unchanged.

- **Current Main HEAD:** `36cea0206bdf0659d5649ae91d014f4da2a8b608`, documentation-only sync merged by PR #759. Exact current-Main push CI #52454099830 and Verify #52454099757 are both terminal SUCCESS. PR #759 exact-head CI #52450566509 and Verify #52450566615 also passed. These are documentation/build checks only; no application deployment or fresh Production acceptance is implied.
- **Accepted Main product work:** P0-E Numeronym intent mapping PR #650 merged as `6c43250d7fca1d8e32fd69d7a08ab0ea3e3fc64f`; P0-F Regex Tester correctness PR #682 merged as `7eeca57ebc2cebb669cdc998e755f723735c09eb`; P0-H Safe Links whole-message extraction PR #712 merged as `97407954a1c931e4ce309a97db806a9943548a5e`. Do not repeat these slices or reuse historical candidate checks as current evidence.
- **Production gates remain independent:** Production Crawl #52406662096 PASS (260/260 in-scope URLs HTTP 200; zero 404, redirect hops or crawler transport errors; 26 out-of-scope skipped). Homepage visual Issue #627 CLOSED (8/8 across 320×740, 360×800, 390×844 and 1440×900). Independent Production Googlebot/browser build-marker parity Issue #730 remains OPEN / fail-closed.
- **Issue #730 boundary:** historical concurrent marker mismatch remains unexplained; four sequential probes agreed. Owner-supplied WSL2/Windows steady-state sample is 64/64 HTTP 200 with no marker mismatch, but does not establish deployment-transition parity. At the next naturally occurring Main application deployment only, collect paired before/during/after observations from Windows system-proxy and WSL2 direct paths; keep Preview separate. Do not create a dummy deployment, rerun hosted Actions for reproduction, purge cache, mutate Cloudflare/Pages/DNS, or weaken assertions.
- **WSL project identification:** the connected owner inventory exposes 18 `yqh-core` repositories and no separately named open-source WSL environment. The Main read-only exact-SHA WSL2 runbook is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`; it is not proof that the separately mentioned WSL project was found or executed. This GitHub connector cannot execute the owner's local WSL shell. The separate WSL project URL/owner-name is still required to inspect that project's source and entrypoint. DigImg's `digimg-wsl2` runner remains repository-scoped and must not be reused for Main.
- **SEO sequencing:** keep Batch 0 / further P1 product-code work and sister-site SEO gated by #730. Preserve the six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0, S1–S12 / S1′ freeze, existing keyword/route/cluster architecture, English-first single-URL design, no thin pages and no parallel SEO system. Use the next natural deployment evidence to close #730 before opening another product-code batch.
- **Current Google guidance:** Search Central's December 2026 updates include Dec 11 UGC Fresh Data eligibility, Dec 9 explicit-video-file crawlability, Dec 7 sitemap XML / W3C Datetime `lastmod` requirements, and Dec 2 consolidation of AI documentation. Keep source/rendered canonical signals consistent; do not emit initial `noindex` for pages intended to be indexed; use crawlable contextual `<a href>` links; make page value meaningfully task-specific. Search Central Community posts from Dec 22–25 about interactive tool pages and similar tool directories are anecdotal, not ranking rules; use them only as qualitative checks, not as a reason for bulk page creation or copy rewrites.
- **Commercialization/privacy:** all user-facing tools remain free and local-first. Never sell, transmit or forward free-tool inputs. Any future lead/referral action must be separate, optional, user-initiated, minimal, explicit about recipient/purpose/fields, and revocable. AdSense Issue #196 remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and certified CMP/privacy evidence. No partner applications or outreach have been sent.
- **Data boundary:** no GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.

---

## Authoritative continuation — 2026-12-29 12:40 +08

**Scope: DigDevBox Main only** (`yqh-core/dev-tools` / https://www.digdevbox.com/). This checkpoint supersedes earlier current-status snapshots; retain prior entries as historical evidence.

- **Current Main HEAD:** `9d0be19d30e4081c0201b93bf67e2000f512a209`, merged documentation-only PR #758. Exact Main push CI #52450164454 and Verify #52450164648 both completed SUCCESS. These validate the documentation/build path only; no application code change, deployment, or new Production acceptance is implied.
- **Production gates remain split:** Production Crawl #52406662096 PASS (260/260 in-scope URLs HTTP 200; zero 404, redirect hops, or crawler transport errors; 26 out-of-scope skipped); homepage visual Issue #627 CLOSED (8/8 across 320×740, 360×800, 390×844, and 1440×900); independent Googlebot/browser build-marker parity Issue #730 OPEN / fail-closed.
- **Issue #730 evidence and next step:** the historical concurrent Production marker mismatch remains unexplained; four immediate sequential probes agreed. Owner-supplied WSL2/Windows steady-state evidence is 64/64 HTTP 200 with no mismatch, but is not deployment-transition evidence and was not independently re-parsed here. At the next naturally occurring Main application deployment only, collect paired before/during/after observations from Windows system-proxy and WSL2 direct paths; keep Preview separate. Do not create a dummy deployment, rerun hosted Actions, purge cache, mutate Cloudflare/Pages/DNS, or weaken assertions.
- **WSL repository identification:** the connected owner inventory currently contains 18 `yqh-core` repositories and no separately named open-source WSL environment. Main's exact-SHA WSL2 runbook is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`; it is not proof that the separately mentioned WSL project was found or executed. DigImg's `digimg-wsl2` runner remains repository-scoped and must not be reused for Main. The separate WSL project URL/owner-name is still needed to inspect its source and documented entrypoint; no local shell execution is available through this GitHub connector.
- **SEO sequencing:** Batch 0 / further P1 product-code work remains gated by #730; sister-site SEO remains deferred. Do not repeat shipped P0-E Numeronym Generator intent mapping (#650) or P0-H Safe Links whole-message extraction (#712). Preserve the six-video methodology, SEO Growth Engineering Skill v1.0, S1–S12 / S1′ freeze, existing keyword/route/cluster architecture, English-first single-URL design, no thin pages, and no parallel SEO system.
- **Google guidance checked against current Search Central docs:** JavaScript canonical signals should agree between original and rendered HTML; if indexing may be wanted, do not put an initial `noindex` in source and expect JavaScript to reverse it. Keep server/pre-rendered primary content useful and ensure internal links are real crawlable `<a href>` links. Keep sitemap entries canonical and use `lastmod` only for significant, accurately dated changes; nested sitemap-index assumptions and HTML sitemaps as Search Console submissions are not substitutes for valid XML sitemap structure. The Dec 2 AI guidance consolidation does not create a separate AI ranking shortcut: continue people-first, original, task-complete content and ordinary crawl/index fundamentals. No AI-only pages, query-fanout content, special AI schema, `llms.txt`, or chunking-as-ranking-tactic.
- **Recent Search Central Community signal (Dec 19–25, 2026):** discussions about tool pages and interactive directories repeatedly distinguish discovery from indexing and warn that a successful sitemap/HTTP 200/self-canonical does not establish unique indexing value. Product Expert replies point to meaningful page differentiation, visible useful content, and crawlable HTML links; treat these as anecdotal guidance, not official ranking rules or representative research. This reinforces the existing product direction: task-first discovery, verified per-tool privacy boundaries, keyboard/mobile usability, reliable copy/export/recovery, and precise examples/errors.
- **Commercialization/privacy:** all user-facing tools remain free and local-first. Never sell, transmit, or forward tool inputs. Future affiliate/lead referrals must be separate, optional, user-initiated, minimal, explicit about recipient/purpose/fields, and revocable. AdSense Issue #196 remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center, and certified CMP/privacy evidence. No partner applications or outreach have been sent.
- **Data boundary:** no GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance, or revenue data accessed.

**References:** Google Search Central [documentation updates](https://developers.google.com/search/updates), [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [crawlable links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [spam policies](https://developers.google.com/search/docs/essentials/spam-policies); Search Central Community discussions [tool-page differentiation](https://support.google.com/webmasters/thread/482677306/my-website-s-pages-are-not-getting-indexed-by-google-after-hosting-downtime-despite-successful-craw?hl=en-GB), [similar tool pages](https://support.google.com/webmasters/thread/482327575/many-similar-tool-pages-discovered-but-not-indexed-on-a-new-site-%E2%80%94-best-practices?hl=en), [crawlable internal links](https://support.google.com/webmasters/thread/481143345/two-live-urls-pass-inspection-but-remain-unindexed-old-canonical-vs-url-unknown?hl=en-GB).

---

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

