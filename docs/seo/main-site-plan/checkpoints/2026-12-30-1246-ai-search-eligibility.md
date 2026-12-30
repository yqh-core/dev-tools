# DigDevBox Main SEO continuation — 2026-12-30 12:46 +08

## Scope and evidence boundary
- Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains sequenced after Main release, privacy/trust and content-quality closeout.
- This checkpoint adds a narrowly scoped official Google Search AI eligibility clarification and reaffirms existing implementation gates. It is documentation/research only.
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. The latest application-source baseline is not a claim about the live Production marker.
- Preserve 121 canonical routes / 26 clusters, six-video methodology, SEO Growth Engineering Skill v1.0.6, English-first single-URL architecture, 30% guide novelty safeguard, existing keyword/route/cluster registries, and S1–S12 / S1′ public-copy freeze.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad-performance or revenue data was accessed. No traffic data was used.

## Google Search Central — Search generative AI eligibility control
Official sources reviewed on 2026-12-30:
- AI Search optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Search generative AI control help: https://support.google.com/webmasters/answer/16908024
- Search Central updates: https://developers.google.com/search/updates
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Canonical consolidation: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

Decision-relevant facts:
1. Google's Search generative AI control is rolled out worldwide as of 2026-08-31. Its default for properties without a parent override is inclusion in AI Overviews, AI Mode and generative AI features in Discover.
2. Excluding a property prevents its links/content from appearing in those Search generative AI features and from grounding their responses. Google says this control does not act as a ranking or inclusion signal for other parts of ordinary Search.
3. Eligibility for generative AI features still depends on the page being indexed and eligible to appear with a snippet in ordinary Search. Crawlability and technical eligibility are necessary, not a guarantee of crawl, indexation or serving.
4. This is an account/property control, not a reason to add new routes, AI-only schema, `llms.txt`, chunked copy or a separate AEO/GEO architecture. The current AI optimization guide explicitly keeps established SEO fundamentals and original, people-first utility as the foundation.
5. No Search Console settings were opened or changed in this work. No performance reports were queried. The default is inclusion; an account-side control state remains unverified and is not a current code blocker.

Implementation implications for DigDevBox:
- Keep the existing 121-route / 26-cluster architecture and the 30% novelty gate. Do not expand URL inventory for AI visibility.
- Continue to improve the real tool task, edge cases, output correctness, error recovery, accessible interaction and data-handling clarity on existing canonical routes.
- Keep crawl/render/index states distinct; preserve initial-HTML/rendered canonical consistency and real crawlable `<a href>` links.
- Keep sitemap `lastmod` truthful and timezone-qualified when a time is included; do not manufacture timestamps.
- Do not add AI-specific markup or files unless Google introduces a documented requirement that applies to this product.

## Current gates — unchanged
- Production Crawl: last recorded PASS, 260/260 in-scope URLs HTTP 200. This is fetch/crawl evidence, not indexing evidence.
- Homepage visual: Issue #627 CLOSED, 8/8 across the required viewports.
- Production deployment-transition marker parity: Issue #730 OPEN / fail-closed. Next qualifying evidence remains paired before/during/after probes from Windows system-proxy and WSL2-direct paths at the next natural Main application deployment; keep deployment-specific Preview separate. No dummy deployment, forced hosted rerun, cache purge, infrastructure mutation or weakened assertion.
- Privacy/data-flow: Issue #787 OPEN. The bounded 30-route persistence-key reconciliation and clear/reset semantics are already documented in PR #898 and Issue #787. Do not repeat the 121-route scan or 30-route key map. Remaining work is only targeted transitive write/remove/expiry semantics and owner/provider evidence for Cloudflare, collector and Plausible retention/deletion. Keep unknowns UNKNOWN.
- AdSense: Issue #196 BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and certified CMP evidence. Do not request review, change placements or consent settings from source-only evidence.
- All tools remain free/local-first. No tool inputs, code/JSON, credentials, files, API payloads, browser storage or saved workspaces may be transferred to advertisers or lead partners.

## Commercialization decision
- Affiliate and qualified-lead outreach remain preparation-only and NOT SENT until #730, #787 and formal copy/release gates are closed.
- Affiliate is not the same as lead generation. Future affiliate links require clear nearby commission disclosure, useful original evaluation and `rel="sponsored"`.
- Any future lead flow must be separate from the free tool task, optional, deliberate/user-initiated, revocable, minimal, and disclose the named recipient, purpose, exact fields and retention/deletion terms before submission.
- Never use data entered into a developer tool as a lead, even if it is stored locally or relayed to a third-party API.

## WSL / execution boundary
- The linked GitHub inventory exposes 18 `yqh-core` repositories and does not identify a separate WSL repository. The authoritative Main environment is owner-local WSL2 Ubuntu 24.04 with runbook `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`.
- This GitHub connector cannot execute the owner's local shell. No WSL command, test, benchmark, browser run or deployment is claimed. Do not substitute the DigImg-scoped runner or unrelated Windows runner fleet.

## Next execution order
1. Keep #730 fail-closed and wait for the next natural Main application deployment to capture the required paired transition evidence; do not manufacture a deployment.
2. Continue only the remaining bounded #787 owner/provider retention/deletion evidence and targeted transitive semantics; then prepare one integrated product + EN/ZH policy + point-of-use disclosure + clear/reset UX + regression batch for formal S1–S12 / S1′ review.
3. After release/privacy gates close, choose one existing-route product-quality batch from reproducible user-task evidence and validate it on an actually available local execution surface with exact SHAs.
4. Only after Main closeout, sequence sister-site SEO and partner activation separately.


## Google Search Central Community — qualitative cross-check (2026-12-30)

Additional recent public discussions reviewed:
- https://support.google.com/webmasters/thread/482610475/persistent-indexing-issue-only-3-indexed-pages-despite-thousands-of-crawled-urls
- https://support.google.com/webmasters/thread/483013120/pages-still-indexed-but-rarely-appearing-for-ordinary-searches-since-november-29
- https://support.google.com/webmasters/thread/482982261/site-wide-drop-after-the-december-2026-core-update-pages-still-indexed-impressions-down-98

Qualitative themes from the replies (community guidance, not official Google policy or a diagnosis of DigDevBox):
- Product Experts repeatedly point site owners back to original, non-commodity usefulness and warn about large sets of templated or near-duplicate pages that add little beyond what is already available.
- Similar guides should be differentiated by first-hand evidence, real workflows, supported edge cases or unique task outcomes; where pages genuinely overlap, evaluate consolidation only after checking their distinct user purpose and internal references.
- A successful crawl, a sitemap being processed, or a page remaining indexed does not by itself establish that it is competitive for a particular query. Do not treat these community cases as proof of a site-wide issue or as a reason for bulk noindex, mass redirects or manual indexing requests.

DigDevBox decision:
- Preserve the current 121 canonical routes / 26 clusters and the 30% guide novelty safeguard; do not expand or prune URLs based on forum anecdotes.
- For existing tool routes, require visible task-specific value: accurate outputs, useful validation and errors, meaningful edge-case handling, recovery/clear controls, mobile and keyboard usability, and precise privacy/data-handling explanations.
- For existing guides, retain only content that adds tested examples, original reasoning, compatibility limits or task-specific instructions beyond generic summaries. Record the evidence and route-level decision before changing copy or indexability.
- This review used no traffic, Search Console performance, analytics, ranking or revenue data and does not change any production or account setting.

Evidence boundary: documentation/research only. No application source, public copy, routes, metadata, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner or partner settings changed. No local WSL execution claimed.
