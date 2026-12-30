# DigDevBox Main SEO continuation — 2026-12-31 05:41 +08

## Scope and operating constraints
DigDevBox Main only: `yqh-core/dev-tools` / https://digdevbox.com. Continue under Issue #64, the six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6 and the existing Main BATCH-PLAN. Preserve 121 canonical routes / 26 clusters, English-first single-URL architecture, 30% guide-novelty safeguard, existing keyword-map / route-registry / prerender / sitemap / title-lock / internal-link / production-crawl controls, all-free/local-first product model and S1–S12 / S1′ public-copy freeze. Sister-site SEO remains deferred.

No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data was accessed. No application source, public copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, billing, runner, analytics, consent, ads/CMP or partner settings changed. No partner outreach or application was sent. No tool inputs, credentials, files, API payloads or saved workspaces may be transferred to any partner.

## Live GitHub reconciliation
- PR #960 merged as `e1aa4025abeb3313be56d94c6babd7d1dbf9e581`; post-merge Main CI #52843592259 and Verify #52843592455 succeeded (documentation/build only).
- PR #961 is open, non-draft, mergeable, and currently targets `main`; branch `docs/seo-2026-12-31-0530-main-handoff`, head `62767701b7d2e14de50b81cfe8e59741e54b59c5`. Exact-head CI #52844259645 and Verify #52844259650 succeeded. These runs validate the prior documentation head only; any further commit requires fresh exact-head checks.
- Current application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Documentation Main and application-source identity must remain separate.
- Issue #622 is CLOSED for its scoped acceptance. Issue #730 remains OPEN / fail-closed for Production deployment-transition marker parity. Issue #787 remains OPEN for integrated persistence/network inventory, clear/reset UX, point-of-use disclosures, regression coverage and formal EN/ZH policy review. Issue #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center and certified-CMP evidence. Issue #64 remains the SEO source of truth.

## Google Search Central guidance rechecked — 2026-12-31
Primary sources reviewed:
- Search documentation updates: https://developers.google.com/search/updates
- Search Essentials: https://developers.google.com/search/docs/essentials
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- AI optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Sitemap build guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Crawling error troubleshooting: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
- Canonical consolidation: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls

### Applicable decisions
1. **People-first and original utility remain the content standard.** Search Essentials says technical eligibility and best practices do not guarantee crawl, indexation or serving. Helpful-content guidance emphasizes original information, completeness, demonstrable expertise, factual accuracy and satisfying the visitor's task. Continue improving existing tools and guides only where a real task gap is demonstrated; do not add pages to chase query variants.
2. **No separate AI SEO system or query fan-out.** The AI optimization guide says the same established SEO fundamentals apply and warns against creating separate pages for every possible query variation. No AI-only markup, mass-generated pages, speculative FAQ/video/forum markup or parallel AEO/GEO backlog.
3. **Preserve crawl/render/index separation and source HTML clarity.** Google documents crawling, rendering and indexing as distinct phases. Pre-rendered useful content remains beneficial for users and crawlers that do not execute JavaScript. Initial HTML canonical and rendered canonical must agree; do not use JavaScript to switch canonical to another URL. Do not place an initial `noindex` on any page intended for indexing.
4. **Keep sitemap `lastmod` omitted until trustworthy per-route dates exist.** Google reiterated on Dec 7 that time-bearing W3C Datetime values require a timezone offset and that `lastmod` must represent a significant page update, not incidental footer/copyright churn. The current Main generator intentionally omits `lastmod`; no change is justified without a verified source of per-route significant-change timestamps. Google ignores `priority` and `changefreq`; do not treat the existing `changefreq` as a ranking signal or create timestamp churn.
5. **Handle 404s by truth, not blanket cleanup.** Google's Nov 27 guidance says unknown/nonexistent URLs can correctly remain 404/410; don't block removed URLs in robots.txt (Google needs to see the status), don't redirect unrelated missing URLs to the homepage, and remove genuinely deleted URLs from the sitemap. Use a 301 only for a genuinely equivalent replacement. A useful custom 404 is for visitors, while the HTTP status must remain a real 404. This reinforces keeping unknown `/c-lib/` as 404 rather than inventing a route or redirect.
6. **Keep internal links crawlable and canonical-consistent.** Use ordinary `<a href>` links to the canonical destination, not JS-only navigation as the sole discovery path. Maintain existing static-HTML discovery and link-graph regression controls.

## Product and trust priorities
The qualitative competitor/community pain points already recorded remain hypotheses, not measured market facts: forced accounts/cloud sync, unclear credential and collection persistence, weak import/export portability, protocol/workspace limits, and poor error diagnostics/recovery. The defensible DigDevBox differentiator is useful free developer workflows with accurate data-flow disclosures and reliable task completion, not unqualified “offline”, “private” or “never stored” claims.

### Privacy gate — Issue #787
Source-confirmed persistence spans JSON Formatter, JSON Workspace and API Debugger, including plaintext browser-local API credentials/headers and the one-time cross-tool handoff. Distinguish transient in-memory processing, browser persistence, exports/URL handoffs and explicit network-relayed requests. Do not equate “not uploaded” with “not stored”, or masking with encryption. Complete one integrated source inventory, obvious clear/reset UX and regression coverage; do not patch public EN/ZH legal copy piecemeal while S1–S12 / S1′ copy remains frozen. The formal copy/release gate remains binding.

### Release gate — Issue #730
Historical Production crawl and homepage visual acceptance do not close the independent deployment-transition marker-parity gate. The next qualifying evidence is paired before/during/after probing from the Windows system-proxy path and owner-local WSL2 Ubuntu 24.04 direct path during the next natural Main application deployment. No dummy deployment, hosted-runner rerun, cache purge, Cloudflare/Pages/DNS mutation or weakened assertion. The owner-provided 64/64 steady-state sample is useful but does not establish transition parity; it was not independently re-parsed in this session.

### Commercialization
Keep all tools free. Affiliate referrals and qualified-lead transfers are distinct models. Existing templates in `commercialization/partner-outreach-preparation.md` are READY-TO-ADAPT / NOT SENT. Do not apply or email indiscriminately. Revisit only after #787 privacy remediation, formal copy/release clearance, named-partner and offer vetting, and documented eligibility, relevance, attribution, consent, minimum fields, retention/deletion and downstream-sharing terms. A lead must be separately and voluntarily submitted by a visitor; tool inputs are never leads. For future paid links use clear nearby disclosure and `rel="sponsored"` (or `nofollow` where appropriate).

## WSL execution boundary
The user's environment is owner-local WSL2 Ubuntu 24.04; a separate WSL repository URL is not required. This GitHub connector cannot execute the local shell. No local command, test, benchmark or probe is claimed in this session. Do not substitute another project's Runner or consume hosted Actions capacity that is blocked by billing limits.

## Next execution order
1. Keep #730 fail-closed and wait for the next natural Main application deployment for paired marker evidence; no synthetic deployment.
2. Continue #787 source-level inventory and remediation preparation without changing frozen public/legal copy; implement the integrated source + UX + EN/ZH + regression batch only when release and formal copy gates permit.
3. Once gates permit a product-code batch, choose one bounded existing-route task-completion defect backed by source/test evidence; validate with the owner's WSL where available and exact-head CI/Preview, without repeating blocked hosted workflows.
4. Preserve current sitemap and canonical behavior; do not add `lastmod`, routes, query-fanout pages or markup without a demonstrated need.
5. Keep AdSense and partner outreach blocked until owner-side and privacy gates are actually evidenced.

## Evidence classification
- VERIFIED: GitHub PR/Issue states and workflow conclusions listed above; official Google documentation reviewed on 2026-12-31.
- HISTORICAL: Production crawl, homepage visual and owner-supplied WSL steady-state sample described in #730.
- BLOCKED / UNKNOWN: Production transition parity (#730), complete privacy/policy clearance (#787), account-side AdSense/CMP approval (#196).
- NOT CLAIMED: fresh Production crawl, local WSL execution, application-code validation, Google indexation/ranking, traffic or revenue outcome.
