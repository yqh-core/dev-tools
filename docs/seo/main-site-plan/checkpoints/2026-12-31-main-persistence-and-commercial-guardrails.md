# DigDevBox Main continuation — browser persistence and commercial guardrails — 2026-12-31

## Scope and method

Main only: `yqh-core/dev-tools` / `https://www.digdevbox.com/`. Continue under Issue #64, the six-video integrated methodology v1.0 and SEO Growth Engineering Skill v1.0.6. Preserve 121 canonical routes / 26 clusters, English-first single-URL delivery, the 30% guide-novelty safeguard, existing keyword/route/cluster/prerender/sitemap/title-lock/internal-link architecture, all-free/local-first model and S1–S12 / S1′ freeze. Sister-site SEO remains queued until Main closeout.

No GSC, GA4, traffic, impressions, clicks, rankings, search-volume, ad-performance or revenue data was accessed. No production, Cloudflare, DNS, Worker, billing, analytics, consent/CMP or AdSense settings changed. No partner outreach or application was sent; no tool inputs or credentials were transferred.

## GitHub reconciliation

- PR #963 is MERGED as `06d059f8dd08443043f3e8d573f0823b2d1fe039`. Exact-head CI and Verify passed. This was documentation-only reconciliation; it is not application or Production acceptance.
- PR #962 was closed as superseded. Its unique commercial-link guardrails were ported to current Main in PR #964 rather than merging stale 05:45 plan pointers.
- PR #964 is Draft/open on exact head `aee6dbe7e72b17d57facbdee9b82936185ae1c1c`. CI #52849902639 and Verify #52849902631 are SUCCESS; docs-only classification and Build passed. The only Cloudflare check currently visible is `Cloudflare Pages: apistudio`, not the DigDevBox Main `coderkit` Preview. Do not merge until the correct Main Preview is independently evidenced, then re-fetch and review the exact diff/head.
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- #730 remains OPEN / fail-closed; #787 remains OPEN; #196 remains BLOCKED / UNKNOWN; #64 remains the SEO source of truth.

## Six-video method and current Google guidance

Apply the existing sequence: user task and market → actual SERP evidence → intent and cluster → existing URL decision → product/page brief → genuine task completion → On-Page and internal links → crawl/render/index technical QA → authorized release → later evidence-led iteration. Do not turn the methodology into a word-count, keyword-density or page-count target.

Current official references rechecked:
- Search Essentials: https://developers.google.com/search/docs/essentials
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Qualify outbound links: https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links
- Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Search documentation updates: https://developers.google.com/search/updates

Google's outbound-link guidance says paid placements should use `rel="sponsored"`; `nofollow` remains acceptable, while `sponsored` is preferred. Spam policies explicitly permit qualified commercial links but prohibit link schemes, doorway abuse, misleading functionality and scaled low-value content. Therefore no thin affiliate pages, bought ranking links, forced referrals or commercial UI that interferes with task completion.

The recent Search Central Community notes remain qualitative signals, not policy or ranking guarantees. Similar tool pages must earn a distinct reason to exist through real task value, reliability, correct behavior, useful diagnostics, performance, portability, accessibility and transparent data handling—not added copy for its own sake.

## Expanded browser-persistence source inventory

The new [Main browser-persistence inventory](../commercialization/main-browser-persistence-inventory-2026-12-31.md) records a read-only scan of all 134 tool Vue files, 282 non-test tool TS/JS files and 148 non-tool src Vue/TS/JS files against the application baseline.

- 58 distinct tool storage keys across 31 tool modules, including raw user inputs, request state, environment values, history and saved work.
- Additional API Studio stores: `api-studio:tree`, `api-studio:selected-environment`, `api-studio:request-history`, `api-studio:collection-run-history`; some API Debugger keys are shared and must not be counted twice.
- Shared UI state includes locale, theme, menu preferences, guide state, favorites and recent tools.
- A one-time API→JSON Workspace handoff uses `digdevbox:ws-handoff`.
- Analytics consent is a separate state/cookie path and is not advertising consent or proof of a certified TCF CMP.

This source baseline shows that the current blanket bilingual privacy statements about no tool-input storage / only one preference are inaccurate. Do not patch public copy piecemeal: S1–S12 / S1′ remains frozen. #787 requires one integrated source/data-flow inventory, clear/reset UX, point-of-use disclosures, regression coverage and formal bilingual policy clearance. This source scan is not runtime or Production verification.

## Commercialization readiness

- Keep every tool and feature free; Google organic Search remains the acquisition channel and AdSense the intended publisher revenue route only after property-specific owner-side approval/policy/CMP evidence. #196 remains BLOCKED / UNKNOWN.
- Affiliate and lead-generation outreach drafts already exist in `docs/seo/commercialization/partner-outreach-preparation.md` for DigitalOcean/CJ, Zoho Catalyst and a named lead provider. They are NOT SENT and must not be sent until #730/#787 gates close, partner terms/eligibility are rechecked and the owner approves the exact message.
- PR #964 adds the Google commercial-link and qualified-lead safeguards. No affiliate links, forms, tracking, lead capture or partner data transfer are being implemented now.
- Never sell or forward pasted text, files, code, credentials, API requests/responses, JSON Workspace state or browser-local tool data. Any future lead flow must be a separate optional user-initiated submission naming recipient, purpose and exact minimum fields, with explicit revocable consent and retention/downstream-use disclosure.

## WSL and execution boundary

The documented environment is the owner's local WSL2 Ubuntu 24.04, not a separate GitHub repository. The connector can inspect/update GitHub but cannot execute the local WSL shell. The existing `wsl2-production-marker-probe.md` is a bounded read-only script for the next natural Main deployment only; it must capture before/during/after evidence from both Windows system-proxy and WSL2 direct paths. Do not create a dummy deployment, claim a probe was run here, or weaken marker-parity assertions.

## Next gate sequence

1. Keep PR #964 Draft until the correct `coderkit` Main Preview appears; then exact-head review, merge under the existing CI/Verify rules, and verify post-merge Main CI/Verify.
2. Keep #730 fail-closed until paired before/during/after marker evidence exists at a natural Main deployment. The prior 64/64 steady-state sample does not establish deployment-transition parity.
3. Complete #787's integrated remediation design after the release gate: per-key retention and clear/reset map, sensitive-data disclosure, tests, then formal bilingual copy clearance.
4. Only after these gates, start one bounded existing-route product-quality batch chosen from source-backed competitor pain points. Do not add routes or broad feature parity without a validated user-task gap.
5. Keep sister-site SEO queued until DigDevBox Main is closed out.

No application source, public copy, routes, indexability, production deployment, partner integration or user-data flow changed in this continuation.
