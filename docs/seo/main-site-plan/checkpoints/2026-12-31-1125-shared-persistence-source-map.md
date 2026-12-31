# DigDevBox Main — shared persistence source-map continuation — 2026-12-31 11:25 +08

**Scope:** DigDevBox Main only — `yqh-core/dev-tools` / https://www.digdevbox.com/. Documentation/source reconciliation only.

## GitHub baseline and release gates

- Documentation Main at the start of this batch: `08f90ba28d65779ff30c4ad372b349788c0ea633`.
- Latest merged SEO knowledge PR: #982, Google ranking-principles reconciliation. Its merge-SHA CI #52891948008 and Verify #52891948022 were terminal SUCCESS; documentation/build validation only.
- Current open PR inventory contains QA/documentation records only; no active Main SEO product-code PR is open.
- Production Crawl: last recorded 260/260 in-scope HTTP 200 (historical acceptance). Homepage visual #627: CLOSED, recorded 8/8. These do not close #730.
- #730 remains OPEN / fail-closed for deployment-transition marker parity. The only qualifying next diagnostic is paired before/during/after evidence at the next natural Main application deployment; no dummy deployment, hosted rerun, cache purge or infrastructure mutation.
- #787 remains OPEN. The 58-key / 31-module tool inventory is now complemented by exact owner mapping for shared app, API Studio, handoff and analytics-consent paths. This is still source-level evidence, not runtime acceptance.
- #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center, Privacy & Messaging and certified-CMP evidence.

## Source work completed

Updated `docs/privacy/MAIN_BROWSER_PERSISTENCE_KEY_MATRIX_2026-12-31.md` with direct source ownership and semantics for:

- Shared app state: `locale`, collapsed categories, `isMenuCollapsed`, VueUse theme preference, favorites, recent tools and `digdevbox:guide-seen`.
- API Studio: `api-studio:theme`, `api-studio:tree`, `api-studio:selected-environment`, `api-studio:request-history` and `api-studio:collection-run-history`.
- One-time API Debugger → JSON Workspace handoff: `digdevbox:ws-handoff`.
- Analytics-only consent: `digdevbox.analytics-consent.v1` and the `_ga*` cookie clearing path.

Important source-confirmed bounds:
- Recent tools: maximum 12.
- API Studio request history: maximum 50 entries and 30-day age retention; credential-like redaction is heuristic.
- API Studio collection-run history: maximum 25 runs, 30-day age retention, 100 result summaries per run and 512 KiB serialized storage ceiling; the allow-listed record excludes URLs, headers, bodies, response data, raw errors, scripts and environment values.
- API Studio reads legacy `api-debugger:saved` and `api-debugger:collection-scripts` during migration; these are already included in the 58-key tool inventory and are not double-counted.
- API Studio uses shared `api-debugger:env`; environment selection is a separate preference key.
- The analytics consent gate is not an advertising CMP. Rejecting analytics clears matching `_ga*` cookies; this does not establish AdSense consent readiness.
- Generic VueUse storage calls without an explicit expiry remain “no time-based expiry identified”; do not infer deletion from a result-clear action.

## Google guidance and community recheck

Live official Search Central changelog reviewed on 2026-12-31: the latest 2026 entry is Dec 11 (UGC Fresh Data Program eligibility for forum/Q&A platforms), which does not apply to DigDevBox. Dec 9 explicit-video-file guidance is also inapplicable; Dec 7 sitemap guidance on timezone-qualified W3C Datetime `lastmod` and valid XML remains relevant. The JavaScript canonicalization clarification (2025-12-17) and JavaScript `noindex` clarification (2025-12-15) are already represented in the current dynamic rules and Skill v1.0.4; do not misdate them as December 2026 updates or duplicate the rules. Sources: https://developers.google.com/search/updates and the existing Skill dynamic-rules / CHANGELOG.

Recent Search Central Community threads about interactive exam-tool pages (2026-12-22) and relaunch/templated tool pages (2026-12-25) reinforce the need to distinguish “Discovered - currently not indexed” from “Crawled - currently not indexed”, and to prioritize distinct task value and contextual crawlable links. These are anecdotal discussions, not ranking rules or diagnosis of DigDevBox. Sources:
- https://support.google.com/webmasters/thread/482333549/new-next-js-site-blog-pages-indexing-quickly-but-interactive-exams-tool-pages-are-not-indexed
- https://support.google.com/webmasters/thread/482646852/relaunched-in-november-google-showed-16-pages-then-dropped-most-of-them-in-december

## Decisions preserved

- Keep 121 canonical routes / 26 clusters, six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first single-URL architecture, all-free/local-first and S1–S12 / S1′ public-copy freeze.
- No route expansion, keyword fan-out, AI-only SEO subsystem, public-copy edit or partial privacy-policy fix.
- After #730 and formal copy clearance, implement the integrated #787 batch: key deletion/clear-reset semantics, point-of-use notices, shared footer/FAQ/About and EN/ZH policy alignment, plus source-driven regression and exact-SHA acceptance.
- Affiliate and lead outreach remain preparation only. No partner application/contact or user-data transfer. Tool inputs, credentials, files, API payloads and saved workspaces are never leads.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed. No local WSL command/test/probe claimed. No application source, public copy, Production, Cloudflare, DNS, analytics, consent, AdSense, billing or runner settings changed.

## WSL execution boundary

Main's exact-SHA runbook remains `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` (Node 22.16.0, pnpm 9.11.0, lockfile-matched Playwright, clean detached checkout). The GitHub connector can inspect/update GitHub but cannot execute the owner's local WSL2 Ubuntu 24.04 shell. No local execution is claimed. Do not reuse the DigImg-scoped `digimg-wsl2` runner.
