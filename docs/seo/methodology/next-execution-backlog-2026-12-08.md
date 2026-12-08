# DigDevBox SEO next-execution backlog

Baseline: 2026-12-08  
Parent review: methodology/digdevbox-global-review-2026-12-08.md  
Status: active evidence-led execution ledger; runtime changes and production actions retain their separate approval gates.

This backlog reuses the existing repository issues. It is not intended to replace Issues #57, #58, #59 or #64.

## Execution update — 2026-12-08 (first-party data linked and read)

This update supersedes the earlier assumption that current GSC/GA4 data are unavailable. Full evidence and caveats are in `../live-evidence/2026-12-08-gsc-ga4-serp-baseline.md`.

| Track | Current state | Next gate |
|---|---|---|
| A1 GSC 28/90-day data | **DONE — initial snapshot read** for `sc-domain:digdevbox.com`; small query sample, 73 page rows over 90 days | Report www-main pages separately from subdomains |
| A2 Bing Webmaster | **BLOCKED / NOT REFRESHED**; only dated November evidence exists in current repo history | Obtain current query/page export or record connector unavailability |
| A3 Search Console AI reporting | **TO_VERIFY**; do not interpret an unavailable report as zero AI exposure | Check property UI availability and record what is actually exposed |
| A4 indexing / URL examples | **PARTIAL** — 19 URLs inspected; seven primary www targets confirmed indexed, Text Statistics canonical record is stale (last crawl 2026-09-28), JSON Workspace is unknown to Google | Recheck only verified canonical targets and finish URL-level exports through #58/#59 |
| A5 analytics / event delivery | **PARTIAL** — GA4 connected; 4 organic sessions / 2 active users / 0 key events in 2026-11-08..12-05; code confirms opt-in page_view-only tracking | Define consent-respecting tool events and production verification; do not enable enhanced measurement by default |
| B1 route inventory | **PARTIAL** — current source registry was counted at 121 tools and route-map coverage; static/guide built-sitemap totals still need exact generated artifact | Derive same-build counts from registries and sitemap |
| B2 homepage / sitemap comparison | **TO_VERIFY** | Compare exact current generated counts; do not reuse 210-URL November snapshot as current |
| C existing landing pages | **RERANKED** — Percentage Calculator remains the leading GSC impression candidate (224 impressions, 0 clicks over 90 days across URL variants); its current title/description already match the actual seven-mode capability | Hold copy until canonical-normalized post-recrawl data and current snippet evidence are available |

Important corrections:
- The Search Opportunity join matched 0 of 44 GSC pages to 3 GA4 organic landing-page rows. Its scores are not usable yet because the source host coverage, URL normalization and timezones differ.
- The current GA4 property includes nine web streams. Main-site reports must filter `hostName = www.digdevbox.com`; GSC main-site reports must filter the domain property to www URLs. Exclude Pages Preview hosts.
- The main-site consent script explicitly sends page views only after acceptance. Do not enable GA4 Enhanced Measurement, site search, or new key events without a separately reviewed event/consent design.
- The Percentage Calculator title `Percentage Calculator — 7 Modes` and current description already describe implemented calculation modes. Do not rewrite it solely because aggregate CTR is zero; visible query data are sparse and its canonical target is indexed.



## Execution update — 2026-12-08 (host-normalized page data and task/SERP fit)

The latest main-host-normalized report is in `../live-evidence/2026-12-08-gsc-ga4-serp-baseline.md`.

| Track | Refined state | Decision |
|---|---|---|
| A1 GSC | **DONE — host/path normalized**; current 28d 3 clicks / 30 impressions across 21 main-site URL families; prior 28d 1 / 15 across 11; 90d 5 / 357 across 41 | Keep both apex + www rows, exclude subdomains, normalize to www canonical path; small samples only |
| A2 Bing | **BLOCKED / not refreshed** | Retain dated November evidence; no unsupported current Bing claims |
| A3 AI Search reporting | **TO_VERIFY** | Check actual property/report availability; no zero-exposure inference |
| A4 indexing | **PARTIAL, clarified**; JSON Workspace = discovered-not-indexed; Text Statistics alternate canonical to non-www with last Google crawl 2026-09-28, before 2026-11-19 source-host change | Monitor post-migration Google recrawl; no page rebuild or bulk indexing |
| A5 measurement | **PARTIAL**; GA4 4 organic sessions / 2 users / 0 key events for 2026-11-08..12-05; 181 page views in 10 main-host all-channel rows; consent code page_view only | Main-host/path normalization; define event contract separately without weakening consent |
| B1/B2 technical counts | **PARTIAL**; 121 tools and seven static routes are source-confirmed; homepage and directory both render 121; one noindex app route excluded. Exact current guide count and deployed sitemap total are not freshly verified | Read exact generated artifact from a full current build before correcting count comments |
| C existing pages | **RERANKED** by current GSC + task SERP fit | Numeronym first candidate for bounded content review; Percentage Calculator hold; ETA keep software/build task positioning; Regex defer broad SEO rewrite |

### Page-specific decisions
- **Numeronym Generator:** 12 main-site impressions/0 clicks over 90d across URL variants; visible `numeronym` query around positions 6–8.5. SERP has definition plus dedicated-generator intent; existing single page already supports both generation and lookups. Keep current canonical; no new definition page. Next authorized editorial review: make the definition and generator action immediately clear in first-screen copy.
- **Percentage Calculator:** 224 impressions/0 clicks; current seven-mode title/description match product features. Hold snippet while query sample remains tiny.
- **ETA Calculator:** broad ETA SERP is travel/maritime; product is software-build/CI/migration/batch completion-time estimation. Retain `ETA Calculator — Software Build & Task Completion`; do not chase travel queries.
- **Regex Tester:** 12 impressions and page rank around 78 in 90d; crowded SERP. Keep explicit JavaScript flavor; no broad copy-only rewrite without a product/long-tail opportunity.
- **JSON Workspace:** Google now reports Discovered — currently not indexed, rather than unknown. Homepage featured task, JSON cluster and generated sitemap source all include the route; current targeted crawl is 200 / one H1 / 1,126 words. Monitor a later Google fetch; do not recreate or bulk-submit.

### Technical / analytics corrections
- The GSC connector's strict www-only filter omitted main-host non-www rows. Correct main-site reporting is both `digdevbox.com` and `www.digdevbox.com`, excluding subdomains, then canonical path normalization.
- The automated Search Opportunity join still matched zero rows. It is not a usable priority score; only homepage has an obvious path overlap in the manual view. Timezones also differ.
- Text Statistics' Google-selected non-www canonical was last crawled 2026-09-28. Repository source aligned the canonical host to www on 2026-11-19 (commit `abbbecc6516c77c4b9c783c431fadb8756ed2be5`). Wait for a fresh post-change Google crawl before remediation.
- Do not use the 210-URL November sitemap as a current count. The source derives tool/static entries and applies a guide novelty gate; exact fresh generated total is still unknown.

## Track A — Re-establish current measurement truth

| Order | Work | Evidence/input | Completion condition |
|---|---|---|---|
| A1 | Pull current GSC 28/90-day reports and previous-period comparisons | Domain/property scope, query/page/country/device | Dated export with scope, aggregation caveats and extraction timestamp |
| A2 | Pull current Bing Webmaster query/page evidence | Same reporting window where available | Candidate page/query pairs identified without claiming cross-engine equivalence |
| A3 | Check new Search Console AI reporting views | AI clicks/CTR, AI query groups and impression share if surfaced | Property-level availability recorded; absence is not interpreted as zero |
| A4 | Refresh index coverage and exact URL examples | Page indexing report + URL Inspection/live tests | Each still-relevant URL is classified by intended state and current evidence |
| A5 | Verify analytics/event pipeline | Consent behavior, production environment, event definitions and delivery | Documented limits and a trustworthy tool_start → tool_success funnel where instrumented |

Do not start with a broad SEO code audit while this baseline is missing.

## Track B — Reconcile the technical inventory

| Order | Work | Completion condition |
|---|---|---|
| B1 | Derive tool/static/guide/app/redirect route counts from source registries | One deterministic count report |
| B2 | Compare the registry report with built sitemap and homepage displayed count | Values and definitions are consistent or explicitly explained |
| B3 | Correct stale comments in build scripts only after B1/B2 | Narrow source-only change; no page output changes |
| B4 | Reconcile Issue #58/#59 URL-level findings | Only evidenced URL changes; intentional exclusions retained |

## Track C — Improve existing landing pages

Choose a small batch only after Track A data confirms the opportunities. Candidate set from the November evidence, not a current priority ranking:
- Percentage Calculator: verify current snippet/query performance after the seven-mode production release.
- Basic Auth Generator and Safe Links Decoder: refresh Bing queries and current snippets before any edit.
- Numeronym Generator, ETA Calculator, Text Statistics and IP Locator: rerank from current query/page data.
- Regex Tester, JSON Formatter/Workspace, JWT/Auth and API testing: match the real query family to the actual product workflow.

For every page, require product-fact lock, SERP evidence, one canonical target, tested examples, limitations/privacy, contextual internal links, event definition and release gate.

## Track D — Editorial assets and authority

- Forge Notes: retain guides only where the guide answers an independent task, has examples/troubleshooting or original tests, and connects to a relevant tool.
- DigImg: strengthen reproducible compression comparisons with explicit image corpus, settings, byte counts, SSIM method and scope.
- Main tools: consider public documentation, API examples and workflow references only when a useful working asset exists.
- Community: contribute genuinely useful answers; no mass posting or paid/automated links.

## Track E — International readiness

Geek Typing remains technical-health-only for the US/EU growth plan until English content, page metadata, locale routing, canonical/hreflang and the product UX are complete. Do not roll out additional languages based only on translated keyword lists.

## Stop conditions

- No real task or SERP support → NO_BUILD.
- Product does not support the promise → improve product before SEO copy.
- Existing URL already serves the intent → update/merge before creating another.
- GSC totals without URL detail → do not perform bulk indexation changes.
- Events are not consent-compliant or verifiable → do not use them as a growth KPI.
- No fresh measurement → do not present historical rankings or clicks as current.

## Cadence

Run A first, then B where count drift is verified. Track C should be a bounded batch, not a sitewide rewrite. Track D and E remain selective and evidence-gated.
