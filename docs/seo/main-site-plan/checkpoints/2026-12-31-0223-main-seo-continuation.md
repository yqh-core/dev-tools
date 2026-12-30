# DigDevBox Main SEO continuation — 2026-12-31 02:23 +08

## Scope and immutable constraints

- Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Do not start sister-site SEO until the Main closure gates are satisfied.
- Preserve the six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 121 canonical routes / 26 keyword clusters, 30% guide-novelty safeguard, English-first architecture, existing keyword-map / route-registry / cluster / prerender / sitemap / title-lock / internal-link / production-crawl architecture, and S1–S12 / S1′ public-copy freeze.
- All tools remain free and browser-local-first. Do not transmit or sell tool inputs, credentials, files, API payloads, browser storage or saved workspaces.
- No GSC, GA4, traffic, impressions, clicks, rankings, query-volume, ad-performance or revenue data accessed. Do not run traffic-dependent Issue #197.
- WSL is owner-local WSL2 Ubuntu 24.04. GitHub connector access does not execute the owner's local shell. No local commands/tests/probes are claimed here.

## Live GitHub reconciliation

- Current Main HEAD: `48901d408f9a426fcf3ffaf0a0ccff6d4af98cba`, merged by PR #950.
- PR #950 exact merged-SHA push workflows: Verify #52811653831 SUCCESS; CI #52811653938 SUCCESS. These are documentation/build validations only, not application or Production acceptance.
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Keep documentation HEAD, application-source baseline and deployed Production SHA distinct.
- Issue #64 remains the authoritative Main SEO plan/status source.
- Issue #730 remains OPEN / fail-closed. The last recorded Production crawl was 260/260 in-scope URLs HTTP 200 and homepage visual Issue #627 is closed at 8/8; neither closes the separate deployment-transition build-marker parity gate. Capture paired before/during/after requests from Windows system-proxy and owner-local WSL2-direct paths at the next natural Main application deployment only; treat Preview separately. No dummy deployment, manual hosted-runner retry, cache purge, infrastructure mutation or weakened assertion.
- Issue #787 remains OPEN / source-confirmed user-trust gap. JSON Formatter persists raw input/preferences without a visible clear/reset action; JSON Workspace Reset needs proof that prior input cannot be recovered after reload; API Debugger persists nine keys, potentially including plaintext credential-bearing data, without a single clear-all flow. Keep browser-local persistence distinct from server transmission. Required integrated batch: complete storage/network inventory, deliberate clear/reset UX, point-of-use disclosure, regression tests, and coordinated EN/ZH policy update after #730 and formal S1–S12 / S1′ copy clearance. Do not edit protected legal copy piecemeal.
- Issue #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center (including Regulatory/TCF) and certified CMP evidence. ads.txt is not approval. No ad/CMP/consent/account changes or partner outreach.
- Issue #197 is excluded because it requires traffic/GSC data, which the owner explicitly disallowed.

## Current Google Search Central guidance checked

Sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/blog

Applicable decisions:
- Dec 17, 2026 JavaScript canonical clarification: initial HTML and rendered canonical must agree; if the correct canonical cannot be emitted in initial HTML, omit it there rather than emit a conflicting value.
- Dec 15, 2026 JavaScript/noindex clarification: do not place an initial-HTML noindex on a page that may need indexing and rely on JavaScript to reverse it.
- Dec 7, 2026 sitemap clarification: `lastmod` must use valid W3C Datetime; if time is included, include a timezone offset. Update only for significant page changes. Google can ignore inaccurate/unverifiable values.
- Google documents that JS pages pass through crawl, render and index stages. HTTP 200, sitemap membership and a successful crawl are not proof of indexing.
- Important internal links should be real crawlable `<a href>` links. Keep prerendering, semantic HTML, accessibility, mobile usability and clear navigation as quality foundations.
- The Dec 2 AI documentation consolidation reinforces using the normal Search foundations; no separate AI-only SEO system, speculative llms.txt/schema layer, query-fan-out pages or mass-generated variants are justified.
- The Dec 29 year-end Search Central post and current documentation changelog were checked. No Google guidance justifies speculative route, canonical, robots, sitemap, schema or metadata churn.

## Competitor and community signals — qualitative only

Public discussions checked:
- https://www.reddit.com/r/prettyusefulwebsites/comments/1yvoqxl/we_built_15_free_developer_tools_that_process/
- https://www.reddit.com/r/SideProject/comments/1xkr1qk/i_tested_8_online_json_formatters_to_see_if_they/

Signals and product implications:
- Users distrust broad “browser-local/private” claims when the site still loads third-party scripts or cannot demonstrate its data flow. Make the distinction visible: local computation, browser storage, analytics/ads requests and explicit relay/network actions are separate behaviors.
- Useful JSON tool feedback includes precise line/column errors and validation that identifies the failing location, rather than only “invalid JSON”.
- A credible privacy proof should test more than the Format button: inspect idle typing/autosave behavior, explicit Save/Share actions, and offline behavior. Treat these as test-design suggestions from community discussion, not proof about DigDevBox or competitors.
- A recurring differentiation opportunity is fast, focused core workflows with transparent persistence, explicit network boundaries and reliable export/clear controls. Do not copy competitor claims or represent anecdotal comments as representative research.
- Convert these signals into source-backed acceptance criteria only after release/privacy gates permit implementation.

## Commercialization boundary

- Keep all tools free; organic search is the acquisition route. No paid gating.
- Future affiliate/lead referrals must be optional, explicit, user-initiated and revocable, with named recipient, purpose, exact fields, retention/deletion controls and clear disclosure.
- Never share tool inputs, credentials, files, API payloads or saved workspaces with partners.
- Do not send affiliate/lead outreach until #787 and formal EN/ZH policy clearance are complete and named partners have been vetted.
- Qualify future affiliate links appropriately (normally `rel="sponsored"`) and disclose commercial relationships clearly.
- Ad monetization remains gated by #196 owner-side approval/CMP evidence.

## Next execution order

1. Keep #730 as the production-transition parity gate; collect evidence only during the next natural Main application deployment.
2. Continue source-only preparation for #787 without touching protected public copy: enumerate all persistence and network paths, define exact per-key clear/reset semantics, and design tests for idle input, save/share, reload and offline cases.
3. After #730 and formal copy clearance, implement #787 as one integrated source + UX + EN/ZH disclosure + regression batch.
4. Reconcile #196 only from owner-side account/CMP evidence.
5. After Main gates close, select the next existing-route product/task-quality improvement from verified task evidence; only then resume sister-site SEO.
6. Keep evidence scoped: documentation checks are not application acceptance; crawl pass is not indexing; local WSL results are not GitHub checks or Production parity.

## Work performed in this continuation

- Read current GitHub Main HEAD, PR #950, exact merged-SHA push workflow results, Main SEO plan and Issues #64 / #730 / #787.
- Confirmed PR #950's merged Main SHA and successful docs-only Verify/CI workflows.
- Rechecked the live Google Search Central changelog, sitemap documentation and relevant canonical/noindex/AI guidance.
- Reviewed two recent public developer-tool/privacy discussions for qualitative user-friction signals.
- No application source, public copy, route, canonical, robots, sitemap, schema, Production, Cloudflare, DNS, runner, billing, analytics, ads/CMP, consent or partner settings changed.
- No tests, local WSL commands, Production probes or traffic/analytics queries were executed.
