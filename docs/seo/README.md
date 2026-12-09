# DigDevBox SEO knowledge base

This directory is the version-controlled SEO knowledge base for the DigDevBox main-site repository. It combines the six-video research set, integrated methodology, DigDevBox-specific commercial SEO method, reusable SEO Growth Engineering Skill, project evidence and an evidence-led operating review.

## Latest integrated technical SEO controls — 2026-12-09

Current Main: `4a0477f0fefd6c9892b94950881c5fd1f3ce2be6`.

Two source-integrity batches have been integrated after exact-head validation:

- [PR #453](https://github.com/yqh-core/dev-tools/pull/453), merge commit `bbfc01a6da0ed262b7b7e9888f765fbb43ab9b0f`: adds no-script static-HTML reciprocal tool↔guide discovery checks for Numeronym Generator, Percentage Calculator, ETA Calculator and Text Statistics; the exact Main-only E2E path is exempted from the independent API Studio validation lane while unknown `src/pages/**` files remain fail-closed.
- [PR #454](https://github.com/yqh-core/dev-tools/pull/454), merge commit `a9e82580194b0aefcaddf3b68b1849a4940dec0c`: treats `noscript` content as raw text for the scripting-enabled `text/html` parser used by generated-HTML validators; adds regression tests for scripts, links, robots metadata and JSON-LD, and records the exact validation-only helper as non-deployable.
- [PR #455](https://github.com/yqh-core/dev-tools/pull/455), merge commit `4a0477f0fefd6c9892b94950881c5fd1f3ce2be6`: synchronizes the README and long-running backlog with the #453/#454 integration evidence and records B3 as a completed source-count audit.

Exact-head checks:
- PR #453: CI #48240849962 SUCCESS; Verify #48240850014 SUCCESS.
- PR #454: CI #48243246628 SUCCESS; Verify #48243246459 SUCCESS, including Main build, targeted Chromium E2E and responsive/diagnostic artifact checks.

Post-merge Main validation:
- PR #453: CI #48242874486 workflow SUCCESS; Verify #48242874339 workflow SUCCESS with aggregate build SUCCESS.
- PR #454: CI #48244688862 workflow SUCCESS; Verify #48244689400 workflow SUCCESS with aggregate build SUCCESS.
- PR #455: CI #48245061729 workflow SUCCESS; Verify #48245061406 workflow SUCCESS with aggregate build SUCCESS.
- The post-merge CI / Verify path classifiers correctly skipped application validation lanes for these documentation, tests and validation-helper-only commits. This is repository integration evidence, not a production deployment or live crawl.

B3 source-count hygiene audit is complete: route totals are derived from the route registries and generated Sitemap inventory, not fixed production constants. Small integer counts in unit tests are synthetic fixture expectations; the 116-guide novelty sample and comment-count measurements are historical evidence, not current page counts. See Issue #64 for the source-by-source audit.

PR #452 remains open and release-held because it changes rendered page markup and its branch is based on superseded Main. Do not merge it without its separate release decision and a fresh exact-head cycle.

No Production deployment/publication, DNS/Cloudflare environment change, analytics/consent change, AdSense action, paid service or spend occurred. S1′ editorial copy remains frozen.

## Build-first route/Sitemap inventory baseline — 2026-12-09

PR [#434](https://github.com/yqh-core/dev-tools/pull/434) merged to `main` at `a9d062b92bf265cbb23c1991585c8e089bd15b15`. The source-derived private route/Sitemap inventory guard is now part of the production build. Verified output: 249 prerendered pages (7 static + 121 tools + 121 guides), 1 separately generated `noindex,follow` app shell, and 206 Sitemap URLs (7 static + 121 tools + 78 qualifying guides; 43 generated guides remain outside the Sitemap). All 206 Sitemap URLs mapped to generated, self-canonical, indexable HTML; the internal-link graph reported zero orphaned Sitemap routes. These are generated-output and discovery checks, not Google indexation counts. Exact-head CI and Verify passed; Verify's targeted browser suite passed 216 tests. Post-merge Main CI and Verify both completed successfully using the repository's tree-identical validation reuse. No deployment, editorial freeze change, analytics/consent change, AdSense review or paid service was performed. Full evidence and limitations are recorded in [the 2026-12-09 acceptance record](methodology/acceptance-2026-12-09-route-inventory.md) and Issue #64.


## Representative tool↔guide discovery coverage — integrated 2026-12-09

The Main static-HTML browser regression now covers homepage discovery, the JSON Workspace tool/workflow/guide path, and reciprocal tool↔guide anchors for four existing canonical pages: Numeronym Generator, Percentage Calculator, ETA Calculator and Text Statistics. PR #453 integrated the cases into the existing Verify Chromium lane. Assertions inspect actual anchors in the server-returned initial HTML, not links added after hydration. The workflow classifier treats only the exact `src/pages/static-html-discovery.e2e.spec.ts` path as Main-only for the independent API Studio lane; unknown `src/pages/**` paths remain fail-closed. No page output, copy, route, metadata or production setting changed.

## Generated HTML parser edge-case hardening — integrated 2026-12-09

PR #454 integrated the `noscript` raw-text correction into the shared HTML start-tag scanner used by generated-HTML validation. Under the documented scripting-enabled `text/html` parsing mode, markup-looking content inside `noscript` is not treated as active metadata, links or JSON-LD. Regression coverage spans script extraction, href extraction, noindex detection and the structured-data output gate. The parser links to the HTML Standard and explicitly documents that it does not emulate the disabled-scripting parse mode.

The parser is a validation-only helper, not a site asset or page generator; the production deployability classifier records that exact helper path as non-deployable. Unknown script/build paths remain deployable by default. PR #454 exact-head CI/Verify and post-merge Main aggregate build all passed. No generated HTML, routes, page copy, canonical, robots, Sitemap, locale, analytics/consent or production environment was changed.


## Post-freeze page-quality preparation — 2026-12-09

Prepared source-backed briefs for the existing Percentage Calculator, ETA Calculator and Text Statistics routes. The brief records product facts, current keyword-map ownership, title locks, limitations, existing guide/cluster relationships, release-held dependencies and post-clearance acceptance questions. It is preparation only: no S1′ page title, H1, description, body, FAQ, example, URL, canonical, robots, Sitemap or application code was changed. No new URL or keyword-map entry was added. See [the three-page post-freeze brief](briefs/2026-12-09-percentage-eta-text-statistics-post-freeze-review.md).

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
