# DigDevBox Main SEO execution checkpoint — 2026-12-29 06:51 +08

## Scope and evidence boundary

Main site only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains queued until Main closure. No GSC, GA4, traffic, impressions, clicks, rankings, search-volume, ad-performance or revenue data accessed.

## Mainline reconciliation

- Main HEAD: `6ad7b38414231f6862b4b7c2c4c912179e83c77a`.
- P0-F / Issue #664 / PR #723 merged at this exact Main SHA.
- Post-merge Main push CI #52402534836: SUCCESS.
- Post-merge Main Verify #52402534835: SUCCESS.
- PR #723 scope is existing `/regex-tester/` only; sticky `y` support and its service/browser regressions are merged.
- Production remains separately gated. The latest confirmed application marker is still P0-H `97407954a1c931e4ce309a97db806a9943548a5e`; no P0-F Production deployment or Production acceptance is claimed. Preview and Main checks are not Production acceptance.
- PR #712 Safe Links message extraction is merged at `97407954a1c931e4ce309a97db806a9943548a5e`; P0-H Production Smoke and Main-only crawl acceptance remain technical checks, not Google indexation/ranking claims.

## Current bounded implementation — Issue #726

Branch: `seo/p1-basic-auth-https-guidance-20261229`.

Purpose: show the already-approved HTTPS guidance adjacent to the URL field only when the entered request URL is valid HTTP and the target is not a loopback/local development host.

Implementation:
- Added `shouldShowBasicAuthHttpsGuidance` in the existing Basic Auth service.
- It suppresses guidance for HTTPS, invalid URLs, embedded URL credentials, `localhost`, `*.localhost`, IPv4 127/8 and IPv6 ::1.
- Preserves HTTP generation for local development; does not rewrite or block URLs.
- Shows the existing approved sentence only; no new public editorial copy, title/H1/meta/FAQ, route, canonical, sitemap or keyword-map changes.
- The URL remains validation-only and is never fetched. Credentials remain browser-local and are not transmitted, stored or instrumented.
- Added service boundary tests and Playwright tests for non-loopback HTTP, HTTPS, localhost variants, IPv4/IPv6 loopback, invalid URL, narrow mobile width and focus behavior.
- Exact-head CI/Verify and Preview have not yet run on the final PR head. Do not call this accepted until those checks finish and the diff is reviewed.

Prior research is intentionally reused: Issue #687 records Postman, ReqBin, Hoppscotch and RFC 7617 comparisons. P0-G UTF-8 Python header correction is already merged in PR #704. Do not repeat either task.

## SEO method and current Google guidance

Continue the six-video S0–S10 method: scope/profile; user jobs and feedback; SERP validation; query clustering and URL mapping; page/product brief; original product/content work; on-page QA; technical release gates; authorized release; evidence-led iteration.

Current Google Search Central principles applied:
- Helpful, reliable, people-first content; real task value over commodity copy.
- Crawlable HTML links and useful initial HTML; JS discovery follows crawl → render → index.
- Keep initial and rendered canonical URLs consistent; do not inject a conflicting canonical during hydration.
- Keep initial `noindex` off pages intended for indexing.
- Sitemaps list canonical URLs and help discovery; they do not guarantee crawling or indexation.
- No keyword-density, word-count, fixed-link-count or “eight ranking factors” formula.
- Community discussions are anecdotal; they do not override Google documentation or repo evidence.

Official sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://support.google.com/webmasters/answer/7474347

## Portfolio / WSL inventory

The connected GitHub inventory contains 18 repositories under `yqh-core`; no separately named open-source WSL environment repository was identified, and a repository search for WSL returned no match. The user says a new open-source WSL environment exists, but its exact repository URL is not yet established. No WSL execution or local validation is claimed. Do not substitute DigImg's private runner or alter runner routing. Once the exact repository URL is supplied, inspect its setup, safety, local validation commands and relationship to the Main repository before using it.

## Commercialization and privacy

- All tools remain free and browser-local-first; organic search is the acquisition channel.
- AdSense remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and Privacy & Messaging / certified CMP evidence. No review request, ad placement, Auto ads, CMP or consent change.
- Never sell, transmit or forward free-tool inputs.
- Any future lead referral must be separate, optional, explicit and revocable, with recipient, purpose and exact fields disclosed. Do not collect credentials or sensitive tool inputs.
- Affiliate/lead applications must not invent traffic, conversion or revenue claims.

## Next action

Finish Issue #726 as one cohesive PR: review the exact diff, wait for exact-head CI + Verify + Preview, fix any reproduced failures, then merge only if both required workflows succeed and GitHub reports mergeable. After merge, verify Main CI/Verify and reconcile Production separately. Keep all sister-site SEO queued until Main closure.
