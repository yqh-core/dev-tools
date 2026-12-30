# Main SEO continuation — 2026-12-31 00:21 +08

## Scope and source-of-truth

- Scope: DigDevBox Main only, `yqh-core/dev-tools` / `https://www.digdevbox.com/`. Do not start DigImg or Blueprint Atlas SEO batches until Main closure gates permit it.
- Main application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; latest merged SEO documentation HEAD is `311e606d38d1f93793bb5184374ff009b0f9f16f` (PR #940). This checkpoint is documentation/research only and does not change application source or Production.
- Preserve 121 canonical routes, 26 keyword clusters, six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first URL architecture, and frozen S1–S12 / S1′ decisions.
- WSL is the owner's local WSL2 Ubuntu 24.04 environment. GitHub connector operations do not execute local WSL commands; no local command or test is claimed here.
- No GSC, GA4, traffic, impressions, clicks, rankings, search volume, ad performance or revenue data was accessed.

## Fresh Google Search Central review — 2026-12-31

1. **JavaScript canonicalization (Google changelog, December 17, 2025):** canonical in initial HTML should match the rendered canonical. If that cannot be guaranteed, omit canonical from initial HTML rather than emitting conflicting values. Preserve the existing pre-render/canonical regression gates; only change code if a reproducible source/output mismatch is found.
2. **JavaScript noindex (Google changelog, December 15, 2025):** Google says relying on JavaScript to alter an initial `noindex` is not well-defined and may change. For any potentially indexable route, do not ship an initial-HTML `noindex` expecting client JavaScript to remove it. Keep intentional noindex routes explicit and regression-tested.
3. **404 / 410 handling (Google changelog, 2026-11-27):** removed URLs should not remain in sitemaps; allow Googlebot to fetch true 404/410 responses; do not redirect unrelated retired URLs to the homepage. Redirect only to a genuinely equivalent replacement. Do not churn the established 121-route set without a source-backed defect.
4. **People-first value and spam policies:** preserve the existing requirement that each tool/guide satisfy a distinct task, with accurate limits, original examples, real output, failure/recovery guidance and evidence of product behavior. Do not create doorway pages, near-duplicate keyword pages, or content-volume batches.
5. **Community signal (qualitative, not policy):** recent Search Central Community threads illustrate that HTTP 200, sitemap presence and live inspection do not guarantee indexing; generic/commodity tool and guide content may lack standalone value. Treat forum replies as hypotheses only. For DigDevBox, the actionable product principle is task completion and genuine differentiation, not more URLs or manual indexing requests.

Date correction: the JavaScript canonical/noindex clarifications above are dated December 17 and December 15, **2025**, respectively, not 2026. The current 2026 changelog's year-end entries include Dec 7 sitemap/multilingual guidance and Dec 2 AI optimization-guide consolidation; these are separate updates.

Sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors/
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/essentials/spam-policies
- https://support.google.com/webmasters/thread/483013120/pages-still-indexed-but-rarely-appearing-for-ordinary-searches-since-november-29?hl=en
- https://support.google.com/webmasters/thread/482916468/indexing-and-crawling?hl=en

## Live GitHub gates reconciled

- **Issue #730 — OPEN / fail-closed.** Production Crawl historical acceptance remains 260/260 in-scope HTTP 200; homepage visual Issue #627 is CLOSED with 8/8 acceptance. The unresolved item is deployment-transition build-marker parity, not a general crawl or visual failure. Existing 64/64 owner-supplied steady-state Windows/WSL2 responses do not prove behavior during a deployment. Next valid evidence is a bounded paired before/during/after probe at the next natural Main application deployment, with Windows proxy and WSL2 direct path; no dummy deployment, cache purge, Cloudflare/Pages/DNS mutation, assertion weakening or quota-limited Actions retry.
- **Issue #787 — OPEN.** Source-confirmed localStorage persistence differs from broad published privacy wording. Required integrated closure includes a full source inventory of browser persistence and network/export paths, point-of-use disclosures, obvious clear/reset UX, EN/ZH legal copy reconciliation after formal S1–S12 / S1′ clearance, and regression tests tying declared storage to implementation. Local browser persistence must not be described as server transmission. No telemetry, cloud sync, account requirement, paid storage or third-party input transfer.
- **Issue #196 — BLOCKED / UNKNOWN.** AdSense owner-side Sites approval, ads.txt status, Policy Center (including Regulatory/TCF) and Privacy & Messaging / certified CMP evidence are not available in repository source. ads.txt authorization and a script tag do not prove site approval. No review request, ad placement, CMP or consent change.
- **Batch 0 / P1 product work and sister-site SEO remain gated by #730 and Issue #64 sequencing.** Do not bypass the production gate or duplicate completed audits. All tools remain free and local-first.
- **Commercialization:** affiliate/lead-generation preparation already exists at `docs/seo/commercialization/partner-outreach-preparation.md`. No partner has been selected or contacted. Any future lead referral must be a separate, optional, explicit, user-initiated and revocable action with recipient, purpose and exact fields disclosed; never sell, transmit or forward tool inputs, credentials, files, API payloads or saved browser workspaces. Do not invent traffic or conversion claims in partner applications.

## Decision and next executable step

No source-backed reason currently justifies changing routes, titles, canonicals, sitemap, robots, public copy, ads/CMP, consent, Production or Cloudflare configuration in this checkpoint. The highest-value next work remains the naturally occurring #730 deployment-transition evidence, followed by the complete #787 privacy/UX/test batch after formal copy clearance. #196 remains dependent on owner-side account evidence. This is a genuine external/evidence gate, not a reason to create speculative code changes.

## Work performed in this continuation

- Re-read the latest merged PR #940, current Issue #64 and live Issue #730 / #787 states.
- Checked the current Google Search Central changelog and recent Community discussions.
- Preserved the no-traffic/no-GSC boundary and did not run any hosted workflow or local WSL command.
- No application source, public copy, production deployment, DNS, Cloudflare, billing, runner, analytics, ad or consent settings changed.
