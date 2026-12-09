# DigDevBox SEO next-execution backlog

Baseline: 2026-12-08  
Parent review: methodology/digdevbox-global-review-2026-12-08.md  
Status: active evidence-led execution ledger; runtime changes and production actions retain their separate approval gates.

This backlog reuses the existing repository issues. It is not intended to replace Issues #57, #58, #59 or #64.

## Owner direction — build-first SEO (effective 2026-12-08)

This section supersedes the earlier measurement-first ordering below. The owner clarified that DigDevBox is still being built and the current task is comprehensive SEO construction, not repeated analysis of a very small traffic sample.

- Do not request Bing Search Performance or Bing AI Performance exports, GSC exports, or other owner-prepared reports as a prerequisite to work.
- Do not make a low-volume query sample, an AI visibility report, an analytics event funnel or a fresh full-site audit a gate for implementation.
- Work from existing source architecture, actual product capability, archived six-video research, the SEO Growth Engineering Skill, existing SERP work and build/crawl checks.
- Prioritize technical SEO and source integrity, then page usefulness and intent alignment, internal discovery, information architecture, structured data, mobile usability, performance and accessibility.
- Respect the S1′ freeze: do not change protected page copy until authoritative clearance. Continue only safe shared-architecture and non-frozen tasks; prepare a cohesive page-quality batch for after clearance.
- Use existing free resources. No paid SEO tool, paid tracker, paid link, ad, promotion or other spend without separate explicit cost approval.
- Traffic and search reports are supporting diagnostics only. Reuse the current baseline and refresh it only when a concrete release/regression question makes it useful.

### Current build baseline

The exact-head Verify evidence recorded in Issue #64 comment #7516067324 reports 249 generated HTML pages (7 static + 121 tools + 121 guides) and 206 sitemap URLs. The sitemap includes 78 guides that pass the current shape and measured-novelty rules. This is build evidence, not a Google indexation count.

### Build-first execution order

1. Preserve and strengthen shared technical SEO controls without changing frozen page content.
2. Reconcile source/build inventory and remove stale count documentation.
3. Prepare and, after freeze clearance, execute a systematic quality pass across existing tool pages: real task promise, supported inputs/outputs, first-screen usability, precise metadata, worked examples, limitations, privacy/data flow and relevant tool/guide links.
4. Improve existing guide pages for independent explanatory value, examples, troubleshooting, content freshness and contextual links. Do not add pages or link volume by quota.
5. Refine homepage and directory discovery, category/task navigation and paths from discovery to successful tool completion when those surfaces are authorized for editing.
6. Maintain structured data, canonical/robots/sitemap parity, mobile performance, accessibility and post-build verification.
7. Review search data periodically after meaningful site changes; do not let low current traffic displace the build backlog.

## Execution update — 2026-12-08 (first-party data linked and read)

This update supersedes the earlier assumption that current GSC/GA4 data are unavailable. Full evidence and caveats are in `../live-evidence/2026-12-08-gsc-ga4-serp-baseline.md`.

| Track | Current state | Next gate |
|---|---|---|
| A1 GSC 28/90-day data | **DONE — initial snapshot read** for `sc-domain:digdevbox.com`; small query sample, 73 page rows over 90 days | Report www-main pages separately from subdomains |
| A2 Bing Webmaster | **DEFERRED — not a prerequisite**; November data remains historical | Do not request owner exports for current SEO work; use only as optional future diagnostics |
| A3 Search Console AI reporting | **OPTIONAL / DEFERRED**; report availability does not gate implementation | Revisit only when it informs a concrete decision; absence is not zero exposure |
| A4 indexing / URL examples | **PARTIAL** — 19 URLs inspected; seven primary www targets confirmed indexed, Text Statistics canonical record is stale (last crawl 2026-09-28), JSON Workspace is unknown to Google | Recheck only verified canonical targets and finish URL-level exports through #58/#59 |
| A5 analytics / event delivery | **DEFERRED** for the current SEO build phase; GA4 remains consent-limited and page_view-only | Do not add events or alter consent as a prerequisite; design instrumentation later if separately authorized |
| B1 route inventory | **DONE** — exact-head build reports 7 static + 121 tools + 121 guides = 249 generated HTML pages | Re-derive from registries on material route/inclusion changes |
| B2 homepage / sitemap comparison | **DONE** — 206 sitemap URLs = 7 static + 121 tools + 78 qualifying guides; 43 generated guides are not submitted in sitemap | Keep homepage/tool count tied to the source registry; never call 249 generated pages or 206 sitemap URLs “indexed pages” |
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

## Track A — Optional supporting measurement (deferred during construction)

| Order | Work | Evidence/input | Completion condition |
|---|---|---|---|
| A1 | Reuse the dated GSC/GA4 baseline already in this repository | Exact property scope, host normalization and reporting windows | Keep figures labelled BASELINE; no refresh required before implementation |
| A2 | Bing Webmaster Web/AI reports | Owner-side CSV/XLSX only if later useful and volunteered | Optional diagnostics only; do not request exports or block construction |
| A3 | Search Console AI reporting views | Property UI when naturally available | Optional context only; absence is not interpreted as zero exposure |
| A4 | Targeted index/URL inspection | Only when a release or concrete crawl/index anomaly needs resolution | Resolve the exact URL and intended state; no bulk export exercise |
| A5 | Analytics/event delivery | Existing consent-limited configuration | Deferred; no consent weakening or measurement infrastructure change without separate approval |

Low traffic is expected at this stage and is not a reason to pause SEO construction. Reuse existing verified evidence; do not repeat full reports merely to restate small samples.

## Track B — Technical SEO and source integrity

| Order | Work | Completion condition |
|---|---|---|
| B1 | Route inventory and sitemap counts | **DONE** — exact-head build evidence is 249 generated HTML pages / 206 sitemap URLs |
| B2 | Route/canonical/sitemap/app-shell parity | Existing build gates validate uniqueness, slash normalization, noindex app-shell exclusion and sitemap inclusion rules; retain these as hard checks |
| B3 | Remove stale hardcoded page-count comments in source/tests | Source-only change; no rendered page output change |
| B4 | Reuse and selectively improve crawl/build gates | No repeated full audit; add a regression test only for a concrete unguarded failure mode |
| B5 | Reconcile Issue #58/#59 URL-level findings | Only evidenced URL changes; preserve intentional redirects/noindex/canonical states |

## Track C — Improve existing landing pages

Do not gate these tasks on low-volume traffic exports. While the S1′ freeze remains in force, do not edit protected page content. Prepare implementation briefs from actual tool capability, existing keyword/SERP research and the Skill; after authoritative freeze clearance, execute cohesive batches across the current canonical pages rather than waiting for a large traffic sample. Candidate set from existing evidence, not a ranking forecast:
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

Run build-first work from Track B and the existing source architecture. Keep Track A deferred and optional. Prepare Track C page-quality batches while S1′ is frozen, then execute after clearance. Work in coherent batches with focused tests and one required CI/Verify cycle; do not run repeated audits or trigger workflows for tiny edits. Track D and E remain selective, no-cost and product-readiness-gated.



## Execution update — 2026-12-09 (technical integrity and next page brief)

### Mainline integration verified
The following SEO batches are now merged to the current `main` and have their recorded exact-head acceptance:

- PRs #418–#422: archived SEO research/operating model, route inventory and app-shell robots integrity, sitemap-to-generated-HTML parity, JSON-LD output integrity, and YAML/TOML reliability.
- PRs #425–#426: task-cluster internal discovery/static-route metadata coverage, and structured-data/converter regression coverage. Superseded #423/#424 were closed.
- PRs #428–#432: main-site SEO profile/constraints and Skill v1.0.1; accurate noindex 404 fallback and narrowly scoped SEO-doc validation; explicit single-URL locale boundary; exact real-anchor / nofollow internal-link graph; shared exact HTML href parsing for canonical/redirect/link gates.
- PR #432 merge SHA: `0a435203d6ae0929d1b0d1d5d92751d156afd63a`. Exact-head CI #48199938001 and Verify #48199937960 passed. Post-merge Main CI #48201516798 and Verify #48201516843 passed. The exact-head acceptance included 152 test files / 1,707 tests, build/crawl validation, targeted Chromium and artifact integrity.

PR #433 is a separate open continuation for exact HTML element parsing in sitemap and structured-data output gates. It must complete exact-head CI and Verify before merge; do not duplicate its implementation or treat it as integrated while open.

### B3 source-count comment hygiene — implementation candidate

The source review found two stale fixed counts in `src/seo/ToolSeoPage.vue` comments ("101 tool components" and "101/101 guides"). The current route registry has evolved beyond those old values. This batch removes the hard-coded figures and describes guide coverage as route-driven and checked by `auditToolSeoData()`; it does not change rendering or page copy.

Candidate branch: `seo/remove-stale-route-count-comments-2026-12-09`. The branch also adds the prepared brief:
`docs/seo/briefs/2026-12-09-numeronym-generator-post-freeze-review.md`.

The comment-only source correction and the brief must be validated on the exact PR head. Do not call B3 complete until the PR is merged and its required Main checks are complete.

### Existing-page work prepared, not released

Numeronym Generator is prepared as the first bounded page-quality review after authoritative S1′ clearance. The new brief records the current tool capabilities, existing guide and SERP/task split, low-sample GSC observation, no-new-URL decision, title lock and post-clearance acceptance checklist.

No protected page copy, title, H1, metadata, route, link, canonical or sitemap entry was changed. No freeze clearance was inferred from the brief.

### Next order

1. Validate and integrate PR #433 only after its exact-head CI/Verify pass.
2. Validate the source-comment + post-freeze brief batch on its exact head; keep the count correction separate from user-facing content.
3. Continue safe technical SEO improvements from actual false-positive or crawl/render failures; do not create duplicate gates or repeat whole-site audits.
4. Once an authoritative S1′ clearance exists, execute the Numeronym review from the prepared brief; otherwise continue non-frozen architecture, accessibility and performance work.
5. Keep production publishing/deployment, Cloudflare/DNS, analytics consent, paid spend and AdSense actions separately gated.

This update records repository/build evidence only; it does not claim production deployment, Google indexing, ranking improvement, organic traffic growth or revenue.
