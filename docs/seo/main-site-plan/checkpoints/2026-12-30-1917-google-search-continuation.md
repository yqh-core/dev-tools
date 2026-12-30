# DigDevBox Main SEO continuation — 2026-12-30 19:17 +08

## Scope and source-of-truth
- Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains sequenced after Main release, privacy/trust and content-quality gates.
- Latest authoritative Main-plan checkpoint previously recorded: 2026-12-30 13:40 +08; PR #912 merge `3f84865693aaf7aab54f838a8d811c94f54ebc52`. This session re-read the live BATCH-PLAN, MASTER-PLAN, SEO README, PROFILE, CONSTRAINTS, #64, #730, #787 and #196. Do not infer later application or Production changes from a documentation pointer.
- Main application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; documentation merge SHA and deployed application SHA are separate identities.

## Current gates reconciled
- #730 OPEN / fail-closed: last recorded Production Crawl 260/260 in-scope HTTP 200; homepage visual #627 CLOSED at 8/8; deployment-transition marker parity remains unresolved. Only qualifying next evidence is paired before/during/after probes at the next natural Main application deployment from Windows system-proxy and WSL2-direct paths, with Preview separate. No dummy deployment, hosted rerun, cache purge, infrastructure mutation or assertion weakening.
- #787 OPEN: do not repeat completed 121-route / 30-route persistence inventories. Latest bounded source note (13:52 +08) records API Studio run-history storage key `api-studio:collection-run-history`, logical 30-day expiry applied on load/parse, caps and allow-list, plus empty-envelope writes rather than localStorage key removal on clear. Remaining work is selected transitive write/remove/expiry semantics and owner/provider retention/deletion evidence; unknowns stay UNKNOWN. Integrated code, UX and EN/ZH policy remediation remains gated by #730 and formal S1–S12 / S1′ clearance.
- #196 BLOCKED / UNKNOWN: AdSense Sites approval, Policy Center and certified CMP evidence remain owner-side unknowns. ads.txt authorization or script presence is not approval. No review request, ad/CMP mutation or ad placement.
- WSL: accessible `yqh-core` inventory contains 18 repositories and does not identify a separate WSL repository. The recorded Main environment is owner-local WSL2 Ubuntu 24.04; the in-repo runbook is not a separate runner. GitHub connector access cannot execute local shell commands. No WSL execution, benchmark or probe is claimed. Continue independent GitHub work; do not reuse the DigImg-scoped runner.

## Live Google Search Central review — 2026-12-30
Sources reopened directly:
- Search Central documentation updates: https://developers.google.com/search/updates
- SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Generative AI optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

### Current changelog and applicability
- The live changelog's latest December 2026 entries are dated Dec 11. Dec 11 UGC Fresh Data Program changes concern forum/Q&A platforms; Dec 9 explicit-video guidance concerns sites hosting significant explicit video; neither applies to DigDevBox's current developer-tool product.
- Dec 7 sitemap guidance: a time-bearing `lastmod` must use W3C Datetime with a timezone offset; only publish a value when it reflects a significant, verifiable page change. Continue not inventing build-time freshness.
- Dec 2 consolidates AI-feature documentation into the AI optimization guide. Dec 1 adds Search Console generative-AI reporting information; it does not override the user's no-traffic/no-reporting boundary.
- Dec 4/3 Favorites, aggregator/supplier and ecosystem-carousel changes are Search interface/product availability updates, not implementation requirements for DigDevBox.

### Stable principles reinforced by the current Starter / AI guides
- SEO serves both crawler understanding and the searcher's decision to visit; no technique guarantees indexing or a top position.
- Google primarily discovers URLs through links; a sitemap is a discovery hint, not a guarantee of crawl, indexing or ranking. Keep the existing sitemap and static HTML discovery gates; do not inflate URL count.
- Unique, useful, non-commodity content and accurate, maintained information matter more than page quantity. Do not generate pages for every query variation or AI query fan-out.
- Google says ordinary SEO fundamentals remain relevant to AI Search; eligibility still depends on ordinary Search technical/indexing/snippet requirements and crawlable content. No separate AEO/GEO system, `llms.txt`, AI-only schema or content-chunking project is justified.
- The Starter Guide explicitly cautions against reorganizing a site unnecessarily. Keep the existing 121 canonical tool routes / 26 task clusters, English-first single-URL architecture and 30% guide novelty safeguard.

### Decisions
- ADOPT: preserve server-rendered/static HTML discovery, crawlable contextual anchors, accurate canonical/robots/sitemap parity, product correctness, unique task evidence and trustworthy privacy disclosures.
- REJECT: query-fanout page expansion, speculative AI-only SEO, fabricated testimonials/metrics, and directory growth for its own sake.
- NO CHANGE: public titles/H1/descriptions/body copy remain frozen under S1–S12 / S1′; no route, canonical, robots, sitemap, locale, analytics, consent or production configuration change follows from this documentation review.

## Execution and commercialization
- All tools remain free and local-first; no paywall, account gate, cloud persistence or paid tier.
- Affiliate / qualified-lead partner preparation remains NOT SENT. Follow the existing `commercialization/partner-outreach-preparation.md`: verify program eligibility and official terms, contextual relevance, disclosures and privacy first. Any future lead referral must be separate, optional, user-initiated, revocable, minimal and explicit about recipient, purpose and fields. Never use tool inputs, code/JSON, credentials, files, API payloads, browser storage or saved workspaces as leads.
- No partner has been selected/contacted; no lead form, affiliate link, tracking or data transfer launched. Application emails remain a later deliverable after the existing gates and a specific eligible program are established.

## Next executable order
1. Keep #730 fail-closed and wait for the next natural Main application deployment for the paired transition diagnostic; do not manufacture a deployment.
2. Continue only bounded #787 source semantics/provider evidence; do not repeat completed scans and do not edit protected policy copy before formal clearance.
3. Keep #196 blocked pending exact owner-side evidence.
4. After release/privacy/formal-copy gates close, choose one existing-route task-completion or correctness improvement supported by source and reproducible tests; no new URL by default.
5. Only after Main closeout, sequence sister-site SEO and approved partner applications.

## Evidence boundary
Documentation and official-source review only. No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data accessed. No local WSL commands run. No application code, public copy, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner or partner settings changed.


## Additional official guidance reviewed in this continuation — 2026-12-30

Newly checked Google Search Central's Dec 29 year-end recap and Danny Sullivan's Dec 2026 post, "How to be heard within the AI search conversation":
- Google says relevant discussions on forums, blog comments and reviews can inform AI responses, and site owners may participate in conversations about their products/services. The explicit guardrail is authenticity: do not hire undisclosed people to post praise; follow the host community's rules. Practical DigDevBox decision: earn trust by answering real developer questions with reproducible examples and transparent affiliation; reject astroturfing, paid praise and irrelevant link drops. This is an authentic brand/distribution activity, not a ranking guarantee.
- Google's Favorites feature is a possible audience-retention/discovery surface, not a direct ranking shortcut. The current official publisher guide says the site must appear in Google's Favorites tool; domain/subdomain properties are eligible (not subdirectories); AI Mode/AI Overviews display requires the property to be included in Search generative AI features. A publisher can add Google's localized button or a deeplink, but this introduces a third-party integration and user-facing UI. Decision: CANDIDATE / NOT IMPLEMENTED. First verify eligibility and product fit, then separately review privacy, performance, placement and consent; do not inject the external script into every page by default.
- Google Search Profiles are not a near-term DigDevBox task: current eligibility requires at least 10,000 followers/subscribers on one of YouTube, Instagram, X or TikTok, age 18+ and policy compliance. No account eligibility is established here. No profile was created or claimed.
- The official AI conversation post describes platform properties and new Search Console reporting, but the no-traffic/no-GSC boundary remains unchanged; none of those reports were opened.

Sources:
- https://developers.google.com/search/blog/2026/12/the-ai-search-conversation
- https://developers.google.com/search/docs/appearance/favorites (last updated 2026-12-04)
- https://support.google.com/websearch/answer/16904498 (Search Profile eligibility)
- https://developers.google.com/search/blog/2026/12/thank-you-2026

