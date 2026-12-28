# DigDevBox Main SEO continuation checkpoint — 2026-12-29 02:30 JST

## Scope and operating constraints

- Primary scope: `https://www.digdevbox.com/` / `yqh-core/dev-tools` only. Other sites remain deferred.
- Follow the six-video integrated methodology, SEO Growth Engineering Skill and frozen S1–S12 / S1′ editorial rules.
- Do not access GSC, GA4, traffic, rankings, search volume, ad performance or revenue data in this phase.
- All user-facing tools remain free and browser-local where applicable. Organic search is the primary acquisition channel.
- Do not create thin routes, parallel keyword maps, bulk metadata rewrites or speculative schema.
- Keep GitHub checks tied to the exact commit SHA. Do not rerun an unchanged expensive validation merely to refresh a status.
- GitHub Actions billing/runner constraints remain a hard boundary; do not repeat blocked billing workflows or route Main through DigImg's private runner.

## Verified repository state

- Latest Main documentation commit observed: `9ca692a0108cb19457b910e3af752e62aa2cb2f0` (PR #696, docs-only).
- Last accepted Production application marker recorded in the current plan: `b682438a83d03ab97f7ee9c9743ce983a74689f6`. A docs-only Main commit is not a Production deployment.
- Issue #622 is CLOSED. Production Smoke #52335555227 recorded browser/Googlebot marker parity on 32 priority routes and homepage visual 8/8; Main-only crawl #52335555095 recorded 260/260 HTTP 200 with zero 404s, redirects or crawler transport errors. These are technical acceptance results, not Google indexing or ranking evidence.
- PR #682 is merged and Issue #657 is closed for the Regex Tester correctness batch. Separate follow-up Issue #664 (sticky `y` flag) remains open; it is a distinct bounded feature candidate, not evidence of a defect in the already-merged batch.
- P0-G Basic Auth Generator: current active candidate is Draft PR #697, exact head `e602095f30308e21570f5f3a025f0921adec0009`. Exact-head CI #52356728036 is SUCCESS; Verify #52356728084 is IN_PROGRESS as of 02:29 JST. The Verify classifier passed; the main-validation job's typecheck/build passed, the selected Chromium E2E cohort is running, and API Studio validation is correctly skipped. The PR base is `e80abe16950e93d476551e7f7ffebe642de433d9`, while Main advanced to `9ca692a0108cb19457b910e3af752e62aa2cb2f0` through docs-only PR #696. Do not merge or transplant while Verify is running. After terminal success, reconcile the three-file patch onto current Main, review the exact diff and require fresh exact-head CI/Verify.
- P0-H Safe Links research is recorded in Issue #698. Existing decoder already supports validated Outlook Safe Links URL decoding, nested wrappers, batch rows and browser-local processing. The candidate gap is extraction of multiple Safe Links from pasted email text; no implementation is authorized until a testability/privacy review records KEEP / FIX / DIFFERENTIATE / DO_NOT_BUILD.
- The separate open-source WSL environment has not been identified in the connected 18-repository `yqh-core` inventory or by public repository-name search. The `digimg-wsl2-01` runner belongs only to private `yqh-core/digimg`; do not reuse it. The Main WSL2 runbook is a local exact-SHA validation procedure, not a runner migration. No local WSL execution or runner migration is claimed. Obtain the exact new repository URL before inspecting or using that environment.
- PR #654's scheduled multi-site crawl change remains stale and is not authorization for sibling-site implementation. Keep the manual default Main-only.

## Google Search Central guidance checked 2026-12-29

Official current documentation reviewed:
- Search documentation updates: https://developers.google.com/search/updates
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Crawling error troubleshooting: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
- Crawling and indexing FAQ: https://developers.google.com/search/help/crawling-index-faq

Relevant policy/documentation checkpoints:
- 2026-12-07 sitemap documentation: use truthful `lastmod` values and valid W3C Datetime/time-zone information when a modification time is supplied. Do not fabricate build timestamps.
- 2026-11-27 crawling-error guidance: correct true 404/410 responses, remove retired URLs from sitemaps, do not block 404 URLs in robots.txt, and do not redirect unrelated missing URLs to the homepage.
- 2026-11-24 ranking principles documentation: use Google's documented ranking principles as context, not as a recipe or a reason to chase isolated ranking factors.
- 2025-12-17 JavaScript canonical clarification: canonical declared in original HTML and after rendering must agree; if a canonical cannot be supplied in original HTML, do not output a conflicting one.
- 2025-12-15 JavaScript noindex clarification: do not put a `noindex` directive in original HTML for a page that may later need indexing, because Google says the rendered behavior is not well-defined.
- Google explicitly states a sitemap helps discovery but does not guarantee crawling, indexing or ranking. A successful technical crawl is not an indexation guarantee.
- No forum/Q&A structured-data or explicit-video-specific changes are applicable to DigDevBox's developer-tool pages based on the site's current product scope. Do not add `llms.txt` as a Google ranking task.

## Current execution sequence

1. Finish P0-G #697 on the current Main lineage with exact-SHA CI and Verify; no merge while Verify is IN_PROGRESS.
2. Reassess Issue #664 and P0-H #698 against current source and the existing test inventory. Choose one bounded next batch; avoid overlapping Vue/E2E files or starting parallel product-code work.
3. Keep route, title, H1, meta, keyword-map, canonical and sitemap changes frozen unless a specific, evidenced correctness defect justifies a formal S1–S12 / S1′ unfreeze.
4. Continue source-level and production technical verification only where it resolves a known acceptance gap. Distinguish HTTP/HTML/canonical/robots correctness from Google's actual index selection.
5. Commercialization remains future-stage: evaluate relevant affiliate/referral and qualified-lead partners only when the product, user intent and privacy/consent controls are ready. Any lead action must be separate, optional, user-initiated and disclose recipient, purpose and fields. Never sell or forward data pasted into free tools. AdSense Issue #196 remains BLOCKED / UNKNOWN.

## Explicitly not done

- No GSC, GA4, traffic, ranking, search-volume, ad-performance or revenue access.
- No production deployment, Cloudflare/DNS/Worker/cache/Pages/billing mutation.
- No AdSense review or ad/consent/CMP change.
- No WSL runner registration, token, secret, workflow or machine change.
- No sibling-site SEO implementation.
