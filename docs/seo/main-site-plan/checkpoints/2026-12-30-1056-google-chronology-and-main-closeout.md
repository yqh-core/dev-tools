# DigDevBox Main SEO continuation — 2026-12-30 10:56 +08

## Scope, identity and execution boundary
- Scope remains DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister sites remain queued until Main's release, privacy and content-trust gates are closed.
- Current Main HEAD at this checkpoint: `ec8154fe31ad9263bb68a43180b39aa2fb98b972` (PR #878 affiliate-terms research merge). Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; the recent SEO merges are documentation-only and do not represent an application deployment.
- Preserve the six-video integrated methodology, SEO Growth Engineering Skill v1.0.6, 121 existing routes / 26 task clusters, English-first single-URL architecture, 30% guide novelty safeguard, and frozen S1–S12 / S1′ public-copy rules.
- All user-facing tools remain free and local-first where their actual data paths permit. No paid gate, account requirement, cloud sync, new directory route, query-fanout page, thin page or parallel keyword architecture.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data was accessed.

## Google Search Central chronology correction — verified 2026-12-30
The official Search Central documentation-updates page was opened and checked directly:
https://developers.google.com/search/updates

**Correction to the 10:39 checkpoint:** the JavaScript `noindex` clarification dated December 15 and JavaScript canonicalization clarification dated December 17 are under **December 2025**, not December 2026. The prior checkpoint's year attribution was incorrect. Keep the technical criteria, but correct the chronology in future references.

Latest 2026 Search Central documentation updates visible on the official changelog:
- **December 11, 2026:** UGC Fresh Data Program eligibility clarification for forum/Q&A platforms. Not applicable to DigDevBox's tool-site architecture.
- **December 9, 2026:** explicit-video-file crawling guidance. Not applicable to this developer-tools site.
- **December 7, 2026:** sitemap guidance includes W3C Datetime timezone requirements for `<lastmod>`, XML manual-authoring quote cautions, and other migrated clarifications. For DigDevBox, continue omitting `lastmod` until reliable per-route significant-change timestamps exist; do not manufacture dates.
- **December 2, 2026:** AI-related Search documentation consolidated into the AI optimization guide, including generative-AI controls and attribution/factuality. Foundational SEO remains applicable; do not create AI-only markup or query-fanout content.
- **November 27, 2026:** sitemap-index nesting and HTML sitemap submission clarifications, plus expanded 404 troubleshooting. Keep the generated XML sitemap architecture simple and ensure removed URLs return real 404s rather than soft-404 homepage redirects.
- **November 19, 2026:** updated site-reputation-abuse policy wording. Do not host third-party content to exploit the site's ranking signals.

Relevant evergreen principles confirmed in Search Essentials and JavaScript SEO basics:
1. Google Search processing has crawling, rendering and indexing stages; an HTTP 200 response is not proof of indexation.
2. Keep important content available in the original/pre-rendered HTML where practical; Google can render JavaScript, but rendering is a separate stage and not all crawlers execute it.
3. Use unique descriptive titles/snippets, crawlable anchor links and consistent canonical URLs. Prefer canonical declarations in original HTML and ensure rendered output does not conflict.
4. Prioritize useful, original, people-first content that completes the visitor's task; avoid pages made primarily to capture query variants.
5. Structured data must represent visible, accurate page content and be tested; do not add markup solely for a perceived ranking boost.

Official references:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/essentials
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/fundamentals/get-started

## GitHub state reconciled
- PR #876 competitor user-signal research merged as `29ca8c3c5ed3cd8e32a427e1cf669009a726d693`; exact-head CI/Verify and post-merge Main CI/Verify were recorded SUCCESS. It adds bounded public competitor signals for Regex101 and JSON workflow/structural-diff tools. Community anecdotes and listing snapshots are directional evidence only, not representative user research or demand metrics.
- PR #878 affiliate-program terms recheck merged as `ec8154fe31ad9263bb68a43180b39aa2fb98b972`; exact-head CI/Verify SUCCESS. Post-merge Main CI #52666245019 and Verify #52666244956 were QUEUED in the latest recorded checkpoint; do not claim terminal post-merge success until refreshed.
- PR #880 is still open and documents the #876 competitor closeout. It predates the #878 merge and should not be merged as a stale-base substitute; reconcile against current Main before any further use.
- Existing SEO docs are the system of record. This checkpoint extends the existing plan and does not create a parallel SEO backlog.

## Newly reconciled product and trust findings
### JSON Formatter page promise
The live `/json-prettify/` explanatory copy says key order is not sorted, while Main source `src/tools/json-viewer/json.models.ts` defaults `sortKeys=true` and recursively sorts object keys; the visible switch defaults on and arrays retain their order. This is a source-confirmed and live-copy-confirmed mismatch, not a traffic finding.
- Required correction after formal copy clearance: explain the default-on sort behavior and the preserve-input-order mode when the switch is off.
- Do not hot-edit protected copy while S1–S12 / S1′ remains frozen. Bundle the correction with page-specific behavior tests and a reviewed copy diff.

### Privacy and measurement
- Issue #787 remains OPEN. EN/ZH policy statements do not yet accurately cover all browser-local persistence and separate measurement/network paths. Local persistence must not be described as server transmission; platform/provider retention remains UNKNOWN where it has not been verified.
- Keep optional GA4 consent, Image Compress first-party measurement, user-triggered external requests, local storage and platform technical logs as separate data flows.
- Do not sell, forward or repurpose tool inputs, uploaded files, credentials, pasted code/JSON, API payloads, browser storage, API histories or saved workspaces.

## Production and release gates
- Production Crawl: last recorded accepted evidence is 260/260 in-scope URLs HTTP 200; this checkpoint does not claim a fresh crawl.
- Homepage visual: Issue #627 CLOSED, recorded 8/8 across 320×740, 360×800, 390×844 and 1440×900.
- Production Googlebot/browser deployment-transition marker parity: Issue #730 OPEN / fail-closed. Steady-state WSL/Windows samples do not prove deployment-transition parity. Collect paired before/during/after probes only at the next natural Main application deployment; do not create a dummy deployment, rerun blocked hosted workflows, purge cache, change infrastructure or weaken assertions.
- Privacy/trust: #787 OPEN; complete source inventory, point-of-use disclosures, clear/reset UX, EN/ZH policy review and source-linked regression coverage before claiming closure.
- AdSense: #196 BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and Privacy & Messaging / certified-CMP evidence. ads.txt authorization is not site approval. No review request or ad-serving change is authorized by this source review.

## Commercialization — all-free model
- PR #878 records the current official DigitalOcean and Zoho Catalyst affiliate terms. They remain candidates for owner review, not approved placements. Recheck program eligibility, payout, attribution, geographic/data-center restrictions and current terms at application time.
- Affiliate links and qualified-lead sales are different models. Any future affiliate placement must be contextual, voluntary, visibly disclosed and use `rel="sponsored"`; reject unnecessary scripts, forced tracking and deceptive placement.
- A qualified lead may only be generated through a separate, optional, user-initiated action with a named recipient, precise purpose, minimal disclosed fields, explicit consent, retention/deletion rules and downstream-sharing restrictions. No lead may be inferred from or extracted out of free-tool usage.
- Affiliate/lead outreach remains **NOT SENT**. Existing email drafts remain preparation only; do not claim traffic, audience size, conversion or revenue.

## WSL and execution boundary
- The connected GitHub owner inventory currently exposes 18 repositories; no separately identifiable shared Main WSL execution repository is present. The known Main runbook is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` for owner-local WSL2 Ubuntu 24.04.
- The user's newly mentioned open-source WSL environment is not yet identifiable through this GitHub connection. Do not claim access, execute local shell commands, change runner routing or reuse DigImg-scoped infrastructure. If its repo is later visible/connected, inspect its security, reproducibility and entrypoint before use.
- This connector can inspect and update GitHub; it cannot execute the owner's local WSL shell. No local tests, WSL commands, fresh Production crawl or deployment acceptance are claimed here.

## Next execution order
1. Keep the Main release gate fail-closed; gather the next natural deployment-transition marker evidence for #730 without generating a dummy deployment.
2. Continue #787 source inventory and close the factual privacy/consent gaps; retain owner/platform unknowns as unknown.
3. Prepare the JSON Formatter copy correction and other existing-route page-quality candidates as review-ready diffs, but do not publish protected copy until S1–S12 / S1′ clearance and release gates permit it.
4. Continue competitor pain-point research by workflow (not vanity feature counts): regex explain/share and test ergonomics; JSON sorting/query/tree/transform/diff; predictable errors, large-input recovery, mobile/keyboard accessibility and clear privacy disclosures.
5. Only after Main closeout, sequence sister-site SEO individually; keep all products free and reuse the same evidence-first method without cloning thin pages.

## Change classification
Documentation-only checkpoint and plan synchronization. No application source, public copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, ads, CMP, consent, billing, runner settings or WSL host changed. No tests or deployments were run by this session.


## Google Search Central Community signal review — 2026-12-30
Recent public Google Search Central Community threads were reviewed as **anecdotal practitioner evidence**, not official ranking rules:
- Dec 17 thread on live URLs with stale canonical / unknown URL reports: a Product Expert recommends inspecting the stored crawled HTML for actual crawlable `<a href>` links; if links are present, distinguish crawl scheduling from discovery failure. The thread also cautions that sitemap presence is a hint, not a guarantee.
- Dec 22 thread on interactive tool pages versus blog pages: discussion reinforces comparing the actual rendered/crawled content and distinct page value rather than assuming a passing live test guarantees indexing.
- Dec 25 thread on a 135-tool site: community responders challenge generic commodity pages and keyword-list copy, emphasizing a clear reason for a visitor to choose the site and a genuinely useful presentation of the tool.
- Dec 27 thread on Cloudflare Pages and sitemap pending status: a Product Expert cautions against treating pending sitemap state or manual indexing quota messages as a technical failure and against repeated manual indexing requests.

Practical application to DigDevBox (without accessing any traffic or Search Console data):
1. Keep the current crawlable HTML links and contextual internal-link graph; do not replace anchor links with JavaScript-only navigation.
2. When owner-authorized URL-level evidence is available, inspect Google's stored crawled HTML rather than repeatedly running live tests or requesting indexing. This checkpoint does not inspect GSC.
3. Avoid expanding commodity tool pages or adding keyword-list text. Differentiate existing routes through verified edge cases, reliable limits, precise errors/recovery, privacy/data-flow clarity, mobile/keyboard usability and genuinely integrated workflows.
4. Keep sitemap membership, HTTP status, robots, canonical, internal discovery, rendered content and indexing as separate states.

Community sources:
- https://support.google.com/webmasters/thread/481143345/two-live-urls-pass-inspection-but-remain-unindexed-old-canonical-vs-url-unknown
- https://support.google.com/webmasters/thread/482333549/new-next-js-site-blog-pages-indexing-quickly-but-interactive-exams-tool-pages-are-not-indexed
- https://support.google.com/webmasters/thread/482788433/only-homepage-indexed-most-pages-discovered-currently-not-indexed
- https://support.google.com/webmasters/thread/482916468/indexing-and-crawling

Community advice is not treated as a substitute for Google's published documentation or evidence from DigDevBox itself.
