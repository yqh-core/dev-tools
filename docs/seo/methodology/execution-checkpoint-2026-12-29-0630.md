# DigDevBox Main SEO execution checkpoint — 2026-12-29 06:35 +08

## Scope and evidence boundary
Main site only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains queued. No GSC, GA4, traffic, impressions, clicks, rankings, search-volume, ad-performance or revenue data accessed.

## Mainline and active PR
- Main HEAD / PR base: `3506a799babce83ec0b9f6fe2674063ff85a056c` (live ref checked).
- P0-F / Issue #664: [PR #723](https://github.com/yqh-core/dev-tools/pull/723), branch `feat/regex-sticky-y-mainline-20261229`.
- Current exact PR head: `ea9301b33c1a159bdddada4b9c016e538e310a81`; 23 commits ahead / 0 behind Main; eight changed paths plus four documentation updates and one checkpoint file (the PR's changed-file summary must be refreshed after GitHub indexing).
- Code-inclusive predecessor `1be5904fa4e910dba8d2855034092587a945b9a3`: CI #52396379347 SUCCESS; Verify #52396379317 SUCCESS. Verify jobs: docs classifier SUCCESS, Main validation SUCCESS, Build SUCCESS, API Studio validation SKIPPED (out of scope).
- Current docs-only head `ea9301b`: no new PR/push workflow runs were returned by GitHub at 06:35. Do not attribute predecessor checks to this SHA. Keep PR Draft and hold merge until exact-head release evidence is available or a documented docs-only validation policy explicitly allows equivalent evidence.
- CoderKit Preview succeeded for code-inclusive predecessor `1be5904`; Preview is not Production acceptance.

## Product source and test review (code predecessor)
- Existing `/regex-tester/` route only. Sticky `y` is included in UI state, computed flags, explanation, reactive evaluation and preset reset.
- Service tests cover sticky-only matching anchored at `lastIndex`, no scan-ahead, one-match behavior without `g`, continued matching with `gy`, and zero-width progression by Unicode code point under `u`.
- Playwright covers sticky explanation, reactive result count, preset reset and responsive/keyboard behavior.
- Existing isolated Worker and 300 ms timeout/recovery remain unchanged; `u/v` mutual exclusion remains intact.
- No public title/H1/meta, canonical, sitemap, keyword-map, guide-copy, route, dependency, API, telemetry, upload, account, ads, consent or monetization changes.

## Production baseline and evidence boundary
- P0-H application marker: `97407954a1c931e4ce309a97db806a9943548a5e`.
- Production Smoke #52383576549: SUCCESS.
- Main-only SEO Production Crawl #52383576636 and quality gate #162035120592: SUCCESS; 260/260 HTTP 200, zero 404, redirects or crawler transport errors; 26 out-of-scope URLs skipped.
- These are technical delivery/crawl checks only. They do not establish Google indexation, ranking, traffic or revenue. PR #723 Preview is not Production.

## Next bounded candidate
After PR #723 closeout and Main/Production reconciliation, next candidate is [Issue #726](https://github.com/yqh-core/dev-tools/issues/726): show the already-approved HTTPS sentence beside the URL field only for valid non-loopback `http:` Basic Auth targets. Preserve `localhost`, `*.localhost`, IPv4 loopback and IPv6 loopback HTTP. Do not rewrite URLs, block HTTP, change generated examples, add public copy, or send credentials/network requests.

P0-G's Python UTF-8 Authorization-header correction is already merged in PR #704. Do not repeat Issue #687 research or PR #704 work.

## Current Google Search Central and community methodology
- Search Essentials: helpful, reliable, people-first content, crawlable links and clear descriptive language. Eligibility and technical passes do not guarantee crawling, indexing or ranking.
- JavaScript processing remains crawl → render → index. Preserve useful initial HTML, crawlable links, accessible assets and canonical parity.
- December 2026 Search Central updates reviewed: consolidated AI optimization guide; updated 404 troubleshooting; sitemap `lastmod` timezone clarification (timezone required when a time is supplied, and dates must reflect significant actual changes); and UGC Fresh Data Program guidance, which is not applicable to this tool site.
- Official AI optimization guidance: core SEO fundamentals remain applicable; prioritize distinctive first-hand value and clear technical structure. No special LLMs.txt, forced content chunking, special AI schema or mass query-variant pages are required for Google Search.
- Current 404 guidance: keep true removed URLs as 404/410 when no close replacement exists; remove them from sitemaps; do not block them in robots.txt to hide the status; do not redirect every 404 to the homepage. Decide per URL intent.
- Community discussions are anecdotal only. Recent tool-site threads reinforce commodity-content and rendering risks, but do not diagnose DigDevBox's URLs. No forum anecdote overrides official documentation or repo evidence.
- Six-video method executes S0–S10: scope/profile; user jobs and feedback; SERP validation; query clustering/URL mapping; page/product brief; original content/product work; on-page QA; technical release gates; authorized release; evidence-led iteration. Course “eight factors” are a checklist, not Google's published ranking formula. No fixed keyword density, word count, H1 count or internal-link count targets.

## Commercialization and privacy
- All tools remain free and browser-local-first. Organic search is the acquisition channel.
- AdSense remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and Privacy & Messaging / certified CMP evidence. No review request, ad placement, Auto ads, CMP or consent change.
- Never sell or forward user-entered free-tool inputs. Any future lead referral must be a separate, optional, explicit and revocable workflow disclosing recipient, purpose and exact fields; do not collect credentials or sensitive tool inputs.
- Affiliate/lead partners will be selected only when relevant to developer tasks and supported by honest disclosure and clear user benefit. No invented traffic, conversion or revenue claims in applications.

## WSL environment
The connected GitHub inventory contains 18 `yqh-core` repositories and does not identify the separately mentioned open-source WSL environment repository. No WSL execution, runner change or validation is claimed. Exact repository URL is required before inspection or local validation. Do not reuse DigImg's private runner or alter workflow routing.

## Sources
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/essentials
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/essentials/spam-policies
- https://support.google.com/webmasters/thread/475942052/my-next-js-site-is-not-being-indexed
- https://support.google.com/webmasters/thread/413152944/pages-discovered-in-sitemap-but-not-crawled-or-indexed-after-2-months-of-launch
