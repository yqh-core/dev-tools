# DigDevBox Main SEO post-merge reconciliation — 2026-12-30 09:32 +08

## Scope and constraints
- Main-site SEO only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains deferred until Main release and privacy gates close.
- Preserve the six-video integrated methodology, SEO Growth Engineering Skill v1.0.6, 121 existing tool routes / 26 task clusters, English-first single-URL architecture, 30% guide novelty safeguard, and frozen S1–S12 / S1′ public copy.
- Keep every user-facing tool free and local-first. No thin URL expansion, duplicate keyword system, speculative AI-search tactics, new tracking, or unauthorized public-copy changes.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data was accessed.

## GitHub state after PR #850
- PR #850 merged successfully into Main as `794ed16b98575d7e3c0b070bbd7299f6cbee197a`.
- Exact merge-SHA CI #52655227845 and Verify #52655227871: terminal SUCCESS.
- Post-merge SEO crawl audit #52655289764: workflow SUCCESS; deployment wait, crawl and quality-gate jobs SKIPPED because the merge changed documentation only.
- Post-deploy SEO smoke #52655289835: workflow SUCCESS; Production smoke and homepage visual jobs SKIPPED by docs-only classification.
- API Studio production smoke #52655289746: workflow SUCCESS; production-smoke job SKIPPED.
- These are documentation validation results, not a new application deployment, fresh Production crawl, Production smoke or browser acceptance.
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`.

## Production gates
- Production Crawl: last recorded PASS remains 260/260 in-scope URLs HTTP 200, zero 404, redirect hops or crawler transport errors; 26 out-of-scope URLs skipped.
- Homepage Production visual: Issue #627 CLOSED; the actual Production browser lane passed 8/8 across 320×740, 360×800, 390×844 and 1440×900 with retained screenshots and geometry evidence.
- Deployment-transition marker parity: Issue #730 remains OPEN / fail-closed. A transient Googlebot/browser marker mismatch was observed historically but has not been reproduced or explained across a deployment transition. The 64/64 owner-supplied WSL2 steady-state sample is bounded evidence only and does not prove transition parity.
- Next #730 evidence is limited to paired before/during/after probes at the next naturally occurring Main application deployment, using Windows system-proxy and WSL2-direct paths; inspect Preview separately. No dummy deployment, hosted workflow rerun, cache purge, Cloudflare/Pages/DNS mutation, user-agent blocking or weakened assertion.

## Privacy and trust gate — Issue #787 remains OPEN
- Confirmed source findings include browser persistence in JSON Formatter, JSON Workspace, API Debugger (including plaintext credential-bearing request headers), HTTP Status Checker, WHOIS and Regex Tester. Regex patterns can persist in localStorage and the URL/query history; this does not establish that sample text is transmitted.
- Other identified paths include user-triggered API relay / HTTP status / WHOIS requests, JSON Workspace reversible share fragments and local file import/export, API Debugger file-run relay and one-time local response handoff, and the Image Compress funnel beacon.
- The current EN/ZH privacy policy still contains claims that do not match the known persistence paths. The complete route-wide storage/network/share/export/download/clear-reset inventory and owner-side Cloudflare/Pages/Worker/collector retention evidence are not complete.
- Keep protected Privacy/About/FAQ copy frozen until the complete inventory and formal EN/ZH S1–S12 / S1′ review. Do not transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces to advertisers, affiliates or lead buyers.

## Google Search Central and community review — 2026-12-30
- The official 2026 Search Central documentation changelog's latest December entry is Dec 11: updated UGC Fresh Data Program eligibility for forum/Q&A platforms. This program is not applicable to DigDevBox.
- Dec 7, 2026 sitemap guidance reiterates W3C Datetime requirements for `lastmod`; if a time is supplied, include a timezone offset. Continue omitting `lastmod` until reliable per-route significant-change timestamps exist.
- The Dec 17 canonicalization and Dec 15 JavaScript/noindex clarifications belong to the **2025** changelog section, not December 2026. Keep original and rendered canonical values identical; if the canonical cannot be supplied in original HTML, omit it there rather than changing it after rendering. Do not put an initial `noindex` on a page that may need indexing, because Google may skip rendering.
- Google's Dec 29, 2026 year-end recap and current AI optimization guide reinforce that foundational SEO remains relevant, technical eligibility is not an indexing guarantee, and useful original non-commodity content is preferable to creating pages for every query variation or AI fan-out.
- Search Central Community guidance is diagnostic context, not a ranking rule: sitemaps are hints / best-effort discovery, and crawlable ordinary `<a href>` links plus useful internal linking remain important. Google's official crawling/indexing FAQ confirms a sitemap does not guarantee crawling, indexing or ranking.
- Practical direction unchanged: improve existing task completion, accuracy, edge-case handling, precise errors/recovery, tested limits, accessible mobile/keyboard flows, clear/reset behavior, transparent data handling and contextual internal links. Do not expand page count to imitate competitors.

Official references:
- https://developers.google.com/search/updates
- https://developers.google.com/search/blog/2026/12/thank-you-2026
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/help/crawling-index-faq
- https://support.google.com/webmasters/community-guide/340064456/how-will-google-find-my-pages

## Competitor/user-feedback signal — exploratory only
- A Reddit discussion about a JSON workflow app reports positive reactions to Tree View, TypeScript conversion, schema generation and size analysis; commenters requested JSON diff and flat-JSON-to-CSV export, and asked about handling 20–40 MB files.
- Another small developer discussion cites ad clutter and privacy uncertainty as reasons to build a local-first formatter. A separate test post claims formatting itself stayed client-side on several sites but identifies save/share features and third-party page dependencies as the larger privacy surface.
- These are small, self-selected discussions, not representative surveys or verified competitor performance. Use them as hypotheses to validate against DigDevBox's actual feature coverage and tests, not as reasons to add more routes or promise large-file support.
- DigDevBox already has JSON Workspace workflows for compare/transform/schema/type tasks. The differentiated opportunity is reliable task execution plus accurate persistence disclosure, safe clear/reset, robust file limits and error recovery, not another generic formatter landing page.
- Do not market JSON Formatter as "nothing is stored" while #787 confirms localStorage persistence and the published policy is stale.

Research references:
- https://www.reddit.com/r/webdev/comments/1mykwob
- https://www.reddit.com/r/webdev/comments/1mfcbv9
- https://www.reddit.com/r/SideProject/comments/1xkr1qk/i_tested_8_online_json_formatters_to_see_if_they/

## Commercialization
- All tools remain free. Organic search is the intended acquisition channel.
- Affiliate/referral and qualified-lead partner outreach remains NOT SENT. Draft preparation is allowed; partner applications, lead forms, CTAs and data transfers remain gated on #787 and formal privacy review.
- Affiliate referrals and qualified-lead sales are distinct models. Any future lead flow must be separate from tool execution, optional, user-initiated, minimal, explicit about recipient/purpose/fields, revocable and never populated from tool input or stored workspace data.
- AdSense Issue #196 remains BLOCKED / UNKNOWN pending owner-side Sites approval, ads.txt, Policy Center (including Regulatory/TCF) and Privacy & Messaging / certified-CMP evidence.

## WSL environment boundary
- The connected owner inventory exposes 18 repositories and does not identify the separately described open-source WSL environment.
- The known `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` is the Main owner-local WSL2 Ubuntu 24.04 runbook, not proof of the new environment's identity. The `digimg-wsl2` runner is DigImg-scoped and must not be reused for Main.
- This GitHub connection can inspect/update GitHub but cannot execute the owner's local WSL shell. No local command or test is claimed. The exact repository URL / owner-name or accessible entrypoint is still needed to integrate the separate environment.

## Next execution order
1. Keep #730 fail-closed and collect transition evidence only at the next natural Main application deployment.
2. Continue #787's route-wide source inventory and owner-side retention evidence; then complete formal bilingual policy review and one integrated privacy + point-of-use disclosure + clear/reset + regression batch.
3. After release/privacy gates close, ship the next evidence-backed existing-route product-quality batch with source, tests, accurate guide content, crawlable links and exact-SHA acceptance.
4. Only after Main closeout, sequence sister-site SEO and partner applications. No thin URL expansion or second keyword system.
