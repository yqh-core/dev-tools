# DigDevBox Main SEO continuation — 2026-12-30 10:46 +08

## Scope and exact repository state

- Scope: DigDevBox Main only — `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Main HEAD at review: `6a0f2caf9cc454a1f1c2e477047f8782a01828ee` (commit: `docs(seo): refresh Google JavaScript SEO guidance for Dec 30`, 2026-12-30 10:41:50 +08).
- The application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; the current SEO work since that source baseline is documentation-only. Do not represent documentation merges as a new application deployment or Production acceptance.
- Connected owner repository inventory: 18 repositories under `yqh-core`; no separately identifiable shared WSL environment repository was found in this inventory.
- The existing `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` is the Main owner-local WSL2 Ubuntu 24.04 runbook (Node 22.16.0 / pnpm 9.11.0). It is not proof that this session can execute the owner's local shell. The DigImg `digimg-wsl2` runner remains repository-scoped and must not be reused for Main.
- Preserve the six-video integrated methodology, SEO Growth Engineering Skill v1.0.6, 121 existing tool routes / 26 task clusters, English-first single-URL architecture, 30% guide novelty safeguard, and frozen S1–S12 / S1′ public-copy rules.
- All user-facing products and tools remain free. No new routes, thin/query-fanout pages, paid feature gates, parallel keyword system, AI-only markup or sister-site SEO implementation.

## Current Main release, privacy and monetization gates

- Issue #730: Production deployment-transition build-marker parity remains OPEN / fail-closed. The latest recorded Production Crawl is 260/260 in-scope URLs HTTP 200; homepage visual Issue #627 is CLOSED with 8/8 recorded. Neither closes the independent #730 deployment-transition gate. Collect the prescribed paired before/during/after probes only at the next natural Main application deployment. No dummy deployment, blocked Actions retry, cache purge, infrastructure change or weakened assertion.
- Issue #787: privacy/data-handling accuracy remains OPEN. The source review has identified browser-local persistence and separate network/measurement paths; full inventory, owner/provider retention evidence, point-of-use disclosure, clear/reset UX, EN/ZH policy reconciliation and regression coverage remain incomplete. Keep unknown retention facts UNKNOWN. Do not partially edit protected legal copy while the S1–S12 / S1′ review gate is frozen.
- Issue #196: AdSense remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and certified-CMP evidence. ads.txt authorization is not approval.
- Affiliate / lead outreach: existing partner drafts and candidate research are preparation only and remain NOT SENT. The affiliate candidate review identifies DigitalOcean and Zoho Catalyst for further eligibility/terms verification; Cloudways is held for tracking/privacy risk and Kinsta deferred pending stronger explanatory content. No application, integration, public CTA, form or tracking is authorized yet.
- Any future lead referral must be separate from tool use, optional, user-initiated and revocable; disclose the named recipient, purpose, exact fields and retention before explicit consent. Never transfer pasted code/JSON, credentials, uploaded files, API payloads, browser storage, saved workspaces or API histories. Keep all tools free.
- No GSC, GA4 reports, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data was accessed.

## Google Search Central documentation delta checked 2026-12-30

Official live source: https://developers.google.com/search/updates

- 2026-12-11: UGC Fresh Data Program eligibility clarification for forum/Q&A platforms. Not applicable to DigDevBox's current product/site type.
- 2026-12-09: clarification about Googlebot fetching explicit video files on explicit-content sites. Not applicable to DigDevBox.
- 2026-12-07: migrated/clarified older crawling guidance, including robots.txt redirect troubleshooting, XML Sitemap `<lastmod>` timezone requirements and avoiding curly quotes in manually authored XML sitemaps.
- 2025-12-17: JavaScript canonicalization clarification. Keep an original-HTML canonical stable through rendering; if an initial canonical cannot be kept stable, omit it rather than render a conflicting value.
- 2025-12-15: JavaScript/noindex clarification. Do not rely on JavaScript to remove an initial `noindex` if the page may need indexing.

### Bounded source applicability check

Read-only inspection of Main source on this exact Main snapshot found:

1. `scripts/build-seo.mjs` generates `dist/sitemap.xml` from the single route registries. The current XML writer emits `<loc>` and `<changefreq>`, but no `<lastmod>`; therefore the new timezone rule does not expose a current invalid-lastmod defect. The sitemap is generated, not manually edited, so the curly-quote warning does not indicate a current issue.
2. `src/seo/site.ts` remains the central canonical origin/path normalizer; non-root canonical URLs use a trailing slash. `src/seo/use-page-seo.ts` supplies page-level canonical metadata, and the prerender build checks each generated page for a self-referencing canonical. The existing canonical-hydration parity acceptance record remains the relevant rendered-output regression reference. No new source defect was established by this documentation update.
3. `src/seo/routes.ts` intentionally separates indexable static/tool/guide routes from the `/api-studio` app shell. The app shell explicitly emits initial `noindex,follow`, no canonical/hreflang, and is excluded from the sitemap. This is an intentional non-indexable application route, not an initial-noindex bug for an indexable landing page.
4. The Google changelog entries above are not a reason to create new routes or change production settings. Keep the current crawlable links, prerendered HTML, unique task-specific titles/snippets, canonical consistency and source-backed page content.

## Competitor research and product hypotheses

- PR #876 `docs(seo): capture competitor user signals for Main differentiation` is OPEN, documentation-only, head `9fa8fabe4775e4b2fe34ef2ac0c2058e1d1021d6`; it is not merged and must not be treated as Main state.
- Its new research note covers Regex101 debugging workflows, JSON formatter privacy/large-input concerns, browser-extension usability details and structural JSON diff expectations. Community posts are explicitly self-selected/anecdotal; the extension figures are a dated public listing snapshot, not a hands-on website benchmark.
- Current hypotheses remain subordinate to the release gates: finish privacy accuracy (#787); then evaluate JSON error-path navigation and structural diff correctness; then regex multi-test/capture/flavor diagnostics; prioritize keyboard, accessibility, mobile and reliable copy/reset/export over decorative feature expansion.
- Do not implement competitor feature lists without task-specific validation, deterministic fixtures and exact-SHA acceptance. Do not copy competitor paid tiers.

## Six-video method and operating decision

Continue the six-video chain: user task and SERP intent → query clusters and existing URL mapping → genuine tool/page capability → task-complete content and on-page structure → crawl/render/index technical delivery → trust/discovery and responsible iteration. Use public SERP/community evidence only where it can change a specific product or page decision; distinguish verified facts from anecdotal feedback and tool estimates. Do not create a second keyword architecture or expand page count as a proxy for progress.

## Work performed in this checkpoint

- Reconciled current Main HEAD, latest SEO documentation commits and open PR/issue state.
- Reviewed the current six-video methodology and the existing Main WSL2 runbook.
- Read the latest official Search Central documentation updates and cross-checked their applicability against sitemap, canonical and app-shell source.
- Reviewed the new competitor-signal PR #876 without treating it as merged.
- No application source, public copy, routes, canonical, robots, sitemap generator, Production, Cloudflare, DNS, analytics, ads, CMP, consent, billing, runner settings or local WSL host was changed.
- No tests, local shell commands, fresh Production crawl, live browser acceptance or new Production deployment were executed in this session.

## Next action order

1. Keep #730 fail-closed and use only the next natural deployment for the required paired marker evidence.
2. Continue the bounded #787 source/owner-evidence inventory and prepare one complete, reviewable EN/ZH privacy + point-of-use disclosure + clear/reset + regression batch; do not publish protected copy before formal clearance.
3. Review and reconcile PR #876's competitor note with the existing competitor matrix; merge only after exact-head documentation checks and no duplicated hypotheses.
4. Once the Main release/privacy gates are closed, choose one existing-route product-quality batch and ship source + tests + task guidance + accessibility/mobile + exact-SHA acceptance together.
5. Keep affiliate application drafts unsent until #787 and disclosure review are complete; verify current official program terms before choosing a partner. Do not begin lead-generation implementation without a named provider and compliant explicit-consent flow.
