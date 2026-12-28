# DigDevBox Main SEO execution checkpoint — 2026-12-29 05:45 +08

## Scope
Main site only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains queued. No GSC, GA4, traffic, impressions, clicks, rankings, search volume, ad performance or revenue data accessed.

## Verified production baseline
- P0-H application SHA: `97407954a1c931e4ce309a97db806a9943548a5e`.
- Production Smoke #52383576549: SUCCESS; homepage marker matched the application SHA.
- Main-only Production SEO Crawl #52383576636 and quality gate #162035120592: SUCCESS; 260/260 HTTP 200, zero 404, redirects or crawler transport errors; 26 external/sibling-host URLs skipped.
- These are technical delivery checks only. They do not establish Google indexation, ranking or traffic.

## Active product batch: P0-F / Issue #664
- Current Main base: `3506a799babce83ec0b9f6fe2674063ff85a056c`.
- PR #723: `feat/regex-sticky-y-mainline-20261229`, exact head `ca8fe4840aada7f70580e28b4b22968c9c540083`.
- Exact-head CI #52389080124: SUCCESS. Exact-head Verify #52389080181: SUCCESS. Main validation and build passed; API Studio validation was skipped as out of scope.
- Reviewed all 8 changed files. Runtime scope is the existing `/regex-tester/` route only.
- Service regressions cover sticky-only `dy` matching at a nonzero `lastIndex` without scan-ahead, global+sticky progression, and astral-Unicode zero-width progression by code point.
- Playwright covers the `Sticky (y)` explanation, reactive result changes when toggled, and preset reset when a preset omits `y`.
- Product behavior remains native JavaScript RegExp execution in the existing isolated Worker. Preserve the 300 ms timeout/recovery and `u/v` mutual exclusion.
- PR #722 is superseded; PR #724 is closed unmerged. Their checks are historical and do not transfer.

## Product and SEO decision
The sticky flag closes a real JavaScript RegExp task-completeness gap without adding a thin route or changing protected public SEO copy. Keep the product focused on native JavaScript behavior, browser-local feedback, visible captures, pattern/flag explanations, replacement preview, named test cases and bounded Worker execution. Do not imitate multi-engine execution, cloud workspaces, uploads, accounts, AI generation or a paid debugger without separate evidence and an explicit product decision.

## Frozen boundaries
- Preserve S1–S12 / S1′, one canonical page per real task, current route/keyword/cluster architecture and public title/H1/meta/canonical/Sitemap locks.
- Keep tools free and browser-local-first. Never sell or forward free-tool inputs.
- Any future lead referral must be separate, optional, explicit and revocable, disclosing recipient, purpose, fields and deletion controls.
- AdSense remains blocked/unknown; no ad/CMP/consent/account-side changes.
- Issue #195 remains read-only until effective Production CSP/CORS consumer evidence exists.
- The separate open-source WSL repo is not identified in the connected `yqh-core` repository inventory. Do not use DigImg's private WSL runner for Main; no WSL run is claimed.

## Google Search Central method checkpoint
- Google documents JavaScript processing as crawl, render and index; server-side or pre-rendering remains useful for speed and crawlers that do not execute JavaScript.
- JavaScript canonical parity and `noindex` guidance were clarified on 2025-12-17 and 2025-12-15 respectively (not 2026). The latest December 2026 Search Central changelog includes 2026-12-07 sitemap guidance: `<lastmod>` must use W3C Datetime and include a timezone offset when a time is supplied; it also includes a 2026-12-11 UGC Fresh Data Program update that is not applicable to this tool site. Preserve source/rendered canonical parity and initial-HTML indexing directives.
- Use crawlable anchor `href` links, accurate canonical URLs, Sitemap as discovery support, and `lastmod` only when the actual significant page modification time is known and accurate.
- People-first task completion, original evidence and technical eligibility remain the basis; no crawler pass guarantees inclusion or ranking.
- Six-video methodology remains: observe SERP and user jobs; map query clusters to one suitable URL; choose the right page format; create genuinely useful tools/content; pass on-page and technical QA; build trust/distribution; iterate with evidence. The user's no-traffic instruction overrides the measurement chapter for this execution cycle.

## Next bounded candidate
Do not repeat the Basic Auth Python UTF-8 parity fix: P0-G is already implemented and merged by PR #704 at `764aa41ef1290418c2751561dbf3d3df1b588a33`; current Main source and service tests confirm explicit UTF-8 Base64 Authorization-header generation, environment-variable credentials, URL validation and no Requests tuple-auth. After PR #723 merges, reconcile the batch plan against current Main and select the next existing-route task from source-backed product gaps, the 121-tool competitor matrix and real user tasks. Do not use traffic metrics to select it, create a new route, or transmit credentials.

## Commercialization
All tools remain free. Organic search is the acquisition channel; AdSense remains blocked/unknown pending owner-side Sites, Policy Center and Privacy & Messaging / CMP evidence. Lead referral is a separate future product decision, not permission to sell or transmit tool inputs. Any lead flow must be optional, explicit, revocable, disclose the recipient/purpose/fields, and avoid sensitive data unless a separate lawful, consented workflow is approved.

## Sources
- Google Search Central updates: https://developers.google.com/search/updates
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Canonicalization: https://developers.google.com/search/docs/crawling-indexing/canonicalization
- Sitemap guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Crawlable links: https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- Search Essentials: https://developers.google.com/search/docs/essentials
