# DigDevBox SEO knowledge base

This directory is the version-controlled SEO knowledge base for the DigDevBox main-site repository. It combines the six-video research set, integrated methodology, DigDevBox-specific commercial SEO method, reusable SEO Growth Engineering Skill, project evidence and an evidence-led operating review.

## Latest build-first execution — 2026-12-09

PR [#434](https://github.com/yqh-core/dev-tools/pull/434) merged to `main` at `a9d062b92bf265cbb23c1991585c8e089bd15b15`. The source-derived private route/Sitemap inventory guard is now part of the production build. Verified output: 249 prerendered pages (7 static + 121 tools + 121 guides), 1 separately generated `noindex,follow` app shell, and 206 Sitemap URLs (7 static + 121 tools + 78 qualifying guides; 43 generated guides remain outside the Sitemap). All 206 Sitemap URLs mapped to generated, self-canonical, indexable HTML; the internal-link graph reported zero orphaned Sitemap routes. These are generated-output and discovery checks, not Google indexation counts. Exact-head CI and Verify passed; Verify's targeted browser suite passed 216 tests. Post-merge Main CI and Verify both completed successfully using the repository's tree-identical validation reuse. No deployment, editorial freeze change, analytics/consent change, AdSense review or paid service was performed. Full evidence and limitations are recorded in [the 2026-12-09 acceptance record](methodology/acceptance-2026-12-09-route-inventory.md) and Issue #64.


## Representative tool↔guide discovery coverage — 2026-12-09

The Main static-HTML browser regression already covers homepage discovery and the JSON Workspace tool/workflow/guide path. A new test-only branch extends the same no-script initial-HTML check to reciprocal tool↔guide anchors for four existing canonical pages: Numeronym Generator, Percentage Calculator, ETA Calculator and Text Statistics. It checks actual anchors in server-returned HTML, not links added after hydration. The spec is already included in the existing Verify Chromium lane. The workflow classifier treats this one E2E path as Main-only so the separate API Studio build/E2E lane can be skipped; unknown `src/pages/**` paths remain fail-closed. Exact-head CI/Verify are required before integration; no page output, copy, route, metadata or production setting is changed.

## Generated HTML parser edge-case hardening — 2026-12-09

The shared HTML start-tag scanner now models the normal scripting-enabled `text/html` parse mode for `noscript`: its contents are raw text rather than live metadata, links or JSON-LD. This closes a false-positive path in canonical / robots / tool-marker / structured-data validation. Regression coverage spans script extraction, href extraction, noindex detection, the structured-data output gate and the production deployability classifier. The scanner's explicit mode assumption and the HTML Standard reference are documented beside the parser implementation.

The parser is a validation-only helper, not a site asset or page generator; the production deployability classifier now records that exact helper path as non-deployable. Unknown script/build paths remain deployable by default. No generated HTML, routes, page copy, canonical, robots, Sitemap, locale, analytics/consent or production environment is changed.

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
