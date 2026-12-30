# DigDevBox Main SEO live reconciliation — 2026-12-31 05:07 +08

**Scope:** DigDevBox Main only — `yqh-core/dev-tools` / https://www.digdevbox.com/. Sister-site SEO remains deferred. This is a documentation/evidence checkpoint, not application or Production acceptance.

## Live GitHub state — VERIFIED 2026-12-31 05:07 +08

- Current `main` documentation HEAD: `c67c4759b7a0eabb9005337ff26859fb21b9b984` (`docs(seo): record latest community guidance on tool differentiation`).
- Current application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; do not conflate documentation HEAD with deployed application SHA.
- Latest SEO production crawl workflow on documentation HEAD: run [#52839931648](https://github.com/yqh-core/dev-tools/actions/runs/52839931648) completed SUCCESS for change detection only. The matrix crawl, deployment wait and quality-gate jobs were SKIPPED because this was documentation-only. It is not a new 260/260 Production crawl or release acceptance.
- PR #933 is merged (merge SHA `2b03c21a28e06ef484686e6906c6e3794b6e9a91`); its post-merge checkpoint records the prior #932 documentation merge and WSL repository-access boundary. Do not mistake #933's docs merge for application validation.
- Existing source-of-truth: Issue #64; current route registry remains 121 canonical routes / 26 clusters; six-video integrated methodology v1.0; SEO Growth Engineering Skill v1.0.6; 30% guide novelty safeguard; English-first architecture; S1–S12 / S1′ freeze.
- #622 CLOSED for its scoped acceptance. #730 OPEN / fail-closed. #787 OPEN. #196 BLOCKED / UNKNOWN. #197 remains excluded because it requires traffic/GSC data.

## Release and privacy gates — VERIFIED

### #730 — deployment-transition marker parity

- Production Crawl's last substantive accepted baseline remains 260/260 in-scope URLs HTTP 200; homepage visual #627 remains CLOSED at 8/8.
- These are separate from #730's independent Production marker-parity acceptance.
- Issue #730 remains OPEN / fail-closed. It requires paired before/during/after probes from Windows proxy and owner-local WSL2-direct paths at the next natural Main application deployment. The owner-supplied steady-state WSL2 sample on 2026-12-29 was 64/64 HTTP 200 with no marker mismatch, but it does not prove deployment-transition parity.
- Do not manufacture a deployment, retry blocked hosted Actions, purge cache, mutate Cloudflare/Pages/DNS, or weaken the assertion.

### #787 — browser persistence and truthful privacy

- Source-confirmed browser persistence includes JSON Formatter, JSON Workspace and API Debugger. API Debugger persists request headers/body, environment values (including masked secrets), history and saved records in plaintext localStorage; masking is not encryption.
- The one-time API Debugger → JSON Workspace handoff key and the API relay's explicit network path must remain in the same source/data-flow inventory.
- Keep the complete remediation integrated: all persistence/network paths, real clear/reset/delete semantics, point-of-use disclosures, EN/ZH policy alignment and regression coverage.
- No piecemeal public legal-copy changes while S1–S12 / S1′ clearance and the release gate remain closed.

### #196 — advertising approval

- Still BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center (including Regulatory/TCF) and certified-CMP evidence. ads.txt authorization is not site approval.
- No AdSense review request, ad inventory, Auto ads, CMP or consent mutation.

## Google Search Central and Community — current evidence

Checked the live official documentation on 2026-12-31:

- December 2026 Search Central changelog: Dec 11 UGC forum/Q&A eligibility; Dec 9 explicit-video crawling; Dec 7 sitemap `lastmod` W3C Datetime/time-zone and XML guidance; Dec 4 Favorites button documentation; Dec 2 AI-feature documentation consolidation and feature availability changes. UGC/forum and explicit-video updates do not apply to DigDevBox's current developer-tool product.
- JavaScript SEO remains a crawl → render → index pipeline. Keep meaningful initial HTML, crawlable real `<a href>` links, meaningful HTTP status codes and source/rendered canonical agreement. A 200 response is not proof of index selection.
- Sitemap `lastmod` must be consistently verifiable and represent a significant page update; when a time is included it needs a timezone offset. Current Main intentionally omits `lastmod` until trustworthy per-route significant-change timestamps exist. Do not insert build timestamps.
- Spam policies explicitly prohibit doorway pages and substantially similar pages created primarily to target similar queries. Keep the existing 121 routes / 26 clusters; no commodity route expansion, keyword-fanout pages, bulk paraphrasing, AI-only SEO layer or speculative schema.
- Recent Search Central Community threads (Dec 22) discuss similar interactive tool pages and discovered/crawled-not-indexed states. Treat replies as anecdotal, not ranking rules. The practical implication is already aligned with this plan: improve actual tool task-completion, distinct functionality, accuracy, limits, edge cases, recovery, accessibility and contextual internal navigation on existing pages; do not infer a DigDevBox indexing problem from other sites' posts.

Official sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/essentials/spam-policies
Community examples:
- https://support.google.com/webmasters/thread/482333549/new-next-js-site-blog-pages-indexing-quickly-but-interactive-exams-tool-pages-are-not-indexed
- https://support.google.com/webmasters/thread/482327575/many-similar-tool-pages-discovered-but-not-indexed-on-a-new-site-best-practices

## WSL access and work boundary

- The known execution environment is owner-local WSL2 Ubuntu 24.04. The connected GitHub repository inventory has not exposed a separate WSL environment repository; this GitHub connector cannot execute the owner's local shell.
- No WSL command, local test, build, browser probe or deployment-transition sample is claimed in this checkpoint.
- The user reports having prepared an open-source WSL environment to reduce dependence on GitHub-hosted quotas. To integrate it into this workflow, its exact repository URL or accessible handoff is still required. Do not substitute the DigImg-only runner or another project's runner.
- Do not dispatch duplicate Actions or consume known blocked hosted capacity. Use local WSL for builds/tests when its actual repository and execution handoff are available; use hosted GitHub checks only where the repository's acceptance rules require them.

## Commercialization — preserve the free-first model

- All user-facing tools and capabilities remain free and local-first; organic Search is the primary acquisition channel.
- AdSense remains separately gated by #196.
- Affiliate placements and qualified-lead referrals are different models. Any future affiliate link requires a clear material-connection disclosure and appropriate `rel="sponsored"`; content must include genuine original evaluation rather than copied merchant text.
- Any future lead flow must be a separate optional, user-initiated submission with a named recipient, explicit purpose, exact fields, retention/deletion and revocation controls. Never repurpose tool inputs, pasted code/JSON, credentials, files, API payloads, browser storage or saved workspaces as leads.
- Partner outreach remains NOT SENT pending #787, formal EN/ZH clearance and named-partner vetting. No partner data transfer.

## Work boundary and next action

- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data accessed.
- No application source, public copy, routes, canonical, sitemap, robots, Production, Cloudflare, DNS, analytics, consent, ads/CMP, billing, runner or partner settings changed.
- No Production deployment or Google indexing claim made.
- **Next:** keep #730 fail-closed until the next natural Main application deployment provides paired transition evidence; prepare #787's integrated source/UX/test remediation without editing protected legal copy; request the exact WSL environment repository/handoff to enable local execution. Continue existing-route quality work only within the current release and copy gates.
