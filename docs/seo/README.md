# DigDevBox SEO knowledge base

This directory is the version-controlled SEO knowledge base for the DigDevBox main-site repository. It combines the six-video research set, integrated methodology, DigDevBox-specific commercial SEO method, reusable SEO Growth Engineering Skill, project evidence and an evidence-led operating review.

## Latest build-first execution — 2026-12-09

PR [#434](https://github.com/yqh-core/dev-tools/pull/434) merged to `main` at `a9d062b92bf265cbb23c1991585c8e089bd15b15`. The source-derived private route/Sitemap inventory guard is now part of the production build. Verified output: 249 prerendered pages (7 static + 121 tools + 121 guides), 1 separately generated `noindex,follow` app shell, and 206 Sitemap URLs (7 static + 121 tools + 78 qualifying guides; 43 generated guides remain outside the Sitemap). All 206 Sitemap URLs mapped to generated, self-canonical, indexable HTML; the internal-link graph reported zero orphaned Sitemap routes. These are generated-output and discovery checks, not Google indexation counts. Exact-head CI and Verify passed; Verify's targeted browser suite passed 216 tests. Post-merge Main CI and Verify both completed successfully using the repository's tree-identical validation reuse. No deployment, editorial freeze change, analytics/consent change, AdSense review or paid service was performed. Full evidence and limitations are recorded in [the 2026-12-09 acceptance record](methodology/acceptance-2026-12-09-route-inventory.md) and Issue #64.

## Latest existing-page quality batch — 2026-12-09

A current-Main recheck retired stale tasks: PR #444 already closed the four P0 browser-coverage gaps (JSON Prettify, Password Generator, UUID Generator and Regex Memo); PR #425 already corrected task-cluster related-tool relevance; static-route EN/ZH metadata regression tests are already integrated. These items are not being duplicated.

The active PR [#452](https://github.com/yqh-core/dev-tools/pull/452) batches:
- Numeronym Generator: localized accessible input name, named/scoped tables, bounded local scrolling, and keyboard + 320px/390px acceptance.
- Text Statistics: native localized input label, named/scoped term table, bounded local scrolling, and keyboard + 320px/390px acceptance.
- ETA Calculator: 320px observed-pace + weekday-schedule + deadline acceptance, including a correction to the additional-pause input layout so it remains visible/editable at 320px.
- Percentage Calculator: keyboard Tab/Enter mode switching and seven-mode, batch/sequential overflow acceptance at 320px.

Exact-head status:
- CI #48238778811 on superseded head `35687fd97743308108a91cffb86c15eee4a606c1`: SUCCESS.
- Verify #48238778810 on that same head: FAILURE, 237/238 Chromium tests passed. The one failure was the new ETA 320px pause-input visibility case; all other browser cases passed and responsive screenshot artifacts were uploaded.
- The ETA form layout and test helper have been corrected on the active branch. A fresh exact-head CI/Verify cycle is required; no earlier result is reused.

The Numeronym and Text Statistics Vue changes alter rendered markup, so PR #452 remains **release-held** under the separate production-publication gate. The batch changes no URLs, page SEO copy, protected editorial copy, canonical, robots, Sitemap or locale URL strategy. No production deploy, analytics/consent change, AdSense action, paid service or spend was performed. See the [detailed acceptance record](methodology/existing-page-quality-acceptance-2026-12-09.md) and [SEO Growth Plan #64](https://github.com/yqh-core/dev-tools/issues/64).
## Start here
1. Site profile and source-of-truth map: PROFILE.md
2. Content, cost, privacy, release and merge boundaries: CONSTRAINTS.md
3. Global DigDevBox SEO review — 2026-12-08: methodology/digdevbox-global-review-2026-12-08.md
4. DigDevBox SEO operating model v1.1: methodology/digdevbox-seo-operating-model-v1.1.md
5. Six-video integrated methodology v1.0: methodology/six-video-integrated-methodology-v1.0.md
6. DigDevBox SEO methodology and commercialization v1.0: methodology/digdevbox-seo-methodology-commercialization-v1.0.md
7. SEO Growth Engineering Skill: skill/SKILL.md
8. Official Google Search updates checked 2026-12-08: references/google-search-updates-2026-12-08.md

## Archived research
- Video 01 — SERP and SEO foundations: source-research/video-01-serp-foundations.md
- Video 02 — Keyword research and search intent: source-research/video-02-keyword-research.md
- Video 03 — SEO foundations and Google Search: source-research/video-03-seo-basics-and-google-search.md
- Video 04 — On-Page and structured data: source-research/video-04-on-page-and-structured-data.md
- Video 05 — Technical SEO: source-research/video-05-technical-seo.md
- Video 06 — Content and AI-assisted production: source-research/video-06-content-and-ai-production.md

The six source files are full-text archival transcriptions of the original DOCX reports. Page boundaries are preserved. Tables and figures are searchable extracted text where available; consult the original DOCX for visual layout. Original video/media files are intentionally not copied into this public repository.

## Existing project evidence already maintained here
- Product-site SERP research: product-site-serp-research-2026-11-20.md
- Bing SERP and query research: bing-serp-research-2026-11-20.md
- GSC live snapshot: gsc-live-snapshot-2026-11-20.md
- US/EU keyword clusters: us-keyword-clusters-2026-11.md
- Percentage Calculator seven-mode release evidence: percentage-calculator-seven-modes-release-2026-11-24.md
- Numeronym Generator post-freeze page-quality brief: briefs/2026-12-09-numeronym-generator-post-freeze-review.md (preparation only; not S1′ clearance).
- Current GSC / GA4 / SERP baseline and measurement findings (2026-12-08): live-evidence/2026-12-08-gsc-ga4-serp-baseline.md

Related GitHub tracking:
- Issue #57 — recover/reconcile old commercial-overhaul work without overwriting newer mainline SEO architecture.
- Issue #58 — historical GSC exclusion reason summary and remaining URL-level evidence.
- Issue #59 — URL-level coverage triage and live redirect/sitemap reconciliation.
- Issue #64 — keyword coverage, high-exposure page priorities, measurement limitations and organic acquisition backlog.

## Evidence policy
- VERIFIED — current source/test/live observation with date and scope.
- BASELINE — historical measurement with its exact window.
- TO_VERIFY — not checked against current source or production.
- RECOMMENDATION — inference or proposed action.
- BLOCKED — missing evidence, access or authorization.

Never convert keyword-map priority, third-party volume/KD, average position, a successful CI build, a production HTTP response, or a GSC indexing category into a stronger claim than the evidence supports.

## Change control
- Keep site/runtime code and SEO knowledge documents separate.
- The six-video reports are source material; the operating model is the current synthesis.
- Update date-sensitive Google guidance only after checking current Google Search Central/Search Console documentation.
- Record evidence window, source URL, affected routes, decisions and reviewer.
- Do not create a competing backlog; update/reconcile existing Issues #57/#58/#59/#64 where appropriate.
- No production deployment, DNS, analytics-consent change, AdSense review or sitewide page expansion is authorized by this archive.
