# DigDevBox Main SEO continuation — 2026-12-31 08:10 +08

## Scope and source of truth

- Main only: `yqh-core/dev-tools` / `https://www.digdevbox.com/`. Sister-site SEO remains sequenced after Main closure.
- Current documentation Main at inspection: `cdc97e3e211ba28b279ae1491e1e56bfa4dc7c9c`. This is a documentation commit, not a new application build or Production identity.
- Application-source baseline for the SEO/privacy review: `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- Preserve 121 canonical tool routes / 26 task clusters, six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first single-URL architecture, S1–S12 / S1′ copy freeze and all-free/local-first product model.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data was accessed.

## Work completed in this continuation

- Reconciled the accessible GitHub portfolio: 18 repositories are visible under `yqh-core`; DigDevBox Main remains the active SEO scope. Other sites remain queued.
- Re-read `docs/seo/PROFILE.md`, `docs/seo/CONSTRAINTS.md`, the six-video methodology index, SEO Skill v1.0.6, the Main BATCH-PLAN, WSL2 runbook and live #64 / #730 / #787 / #196 records.
- Rechecked the current Google Search Central documentation changelog and JavaScript SEO guidance. December 7 sitemap guidance reinforces valid W3C Datetime timezone offsets for `lastmod` and clean XML; continue omitting `lastmod` until reliable per-route significant-change timestamps exist. December 2 AI documentation consolidation does not require an AI-only SEO layer. November 27 guidance reiterates that nested sitemap indexes are unsupported and removed URLs should not be blanket-redirected to the homepage. The UGC/forum and explicit-video updates do not apply to the current developer-tool architecture.
- Recorded the current Search Central state as applicability guidance, not a reason to expand routes, add speculative schema, create query-fanout pages or rewrite protected copy. Google's JavaScript SEO documentation continues to distinguish crawling, rendering and indexing and recommends consistent original/rendered canonical signals; pre-rendering remains useful for speed and non-JavaScript consumers.
- Created [the source-backed 58-key browser-persistence matrix](../../../privacy/MAIN_BROWSER_PERSISTENCE_KEY_MATRIX_2026-12-31.md) from the application-source baseline. It lists all 58 keys across 31 tool modules, their data shapes/sensitivity, known retention caps, current clear/reset evidence, shared application/API Studio/consent paths, URL/export/handoff behavior and network boundaries. The matrix deliberately labels unverified deletion/retention semantics rather than inventing them.
- Linked the matrix to Issue #787's next safe work. This is documentation/source inventory only; no application code, protected EN/ZH privacy copy, analytics, consent, Relay or Production configuration was changed.

## Competitor/user pain-point review — qualitative only, 2026-12-31

A focused review of public developer-community discussions was used to test the product-position hypotheses. These posts are anecdotes, not representative research, validated market demand, rankings or conversion evidence.

- **Online JSON formatters:** a November 2026 Reddit post reports a small author-run test of eight formatters. The author says most tested formatting actions did not send the pasted JSON to the formatter service, while third-party scripts/ads and server-side save/share features were the main privacy concern. The author disclosed their own competing tool, so treat the experiment as biased and unverified. Useful implication: explain exactly which actions stay local, which third-party resources load, and whether share/save leaves the browser; do not claim universal “no upload” without action-level evidence. Source: https://www.reddit.com/r/SideProject/comments/1xkr1qk/i_tested_8_online_json_formatters_to_see_if_they/
- **Offline/API clients:** a sysadmin discussion asks for fully local/offline use, Postman collection import, environments and OpenAPI support, citing account/cloud-sync concerns and restricted/air-gapped environments. Replies mention Bruno, Hoppscotch, Kreya and local-first alternatives; these are user suggestions, not audited parity claims. Source: https://www.reddit.com/r/sysadmin/comments/1odz605/looking_for_a_postman_alternative_that_works_fully_offline/
- **Lightweight request workflow:** an August 2026 developer-tools discussion describes frustration with API tools that require accounts, workspaces, teams, sync and ancillary platform features before a simple request. Replies praise Git-friendly local files and minimal request-first clients. Source: https://www.reddit.com/r/DeveloperToolsHub/comments/1vleuo6/has_anyone_found_a_lightweight_postman/
- **Portability and source control:** developers report friction moving collections into Git and maintaining import/export workflows; other threads mention collection reuse, test scenarios and Git-based collaboration. Source examples: https://www.reddit.com/r/softwaredevelopment/comments/w8b3vs/alternative_integration_api_testing_tool_to_postman/ and https://www.reddit.com/r/webdev/comments/1oel5ab/is_there_any_api_testing_tool_better_than_postman/

**Product implications for DigDevBox Main (recommendations, not measured outcomes):**
1. Make task-first utility and no-account access obvious, without adding generic marketing claims or fake counters.
2. Be precise about local processing versus browser persistence versus explicit network/relay operations. The #787 inventory is a stronger differentiator opportunity than a blanket privacy slogan.
3. Improve clear/reset semantics and recovery: users should understand what remains after closing/reopening a tool and how to remove it.
4. Preserve useful import/export/portability and explain exact supported formats and limitations. For API Studio, keep request-first simplicity and local-first/no-account positioning; do not add feature parity promises unsupported by the source.
5. Treat community complaints as hypothesis generators. Validate each proposed product change against current source, a concrete user task, competitor documentation and regression tests before implementation.

## Live gate reconciliation

1. **#730 — OPEN / fail-closed.** Production Crawl last recorded 260/260 in-scope HTTP 200; homepage visual #627 is CLOSED at 8/8. Neither closes the separate deployment-transition build-marker parity gate. Next qualifying evidence remains paired before/during/after Windows-proxy and owner-local WSL2-direct probes at the next natural Main application deployment, with Preview separate. No dummy deployment, hosted retry, cache purge, infrastructure mutation or weakened assertion.
2. **#787 — OPEN.** The 58-key / 31-module source inventory is now represented as a key-by-key matrix. Remaining implementation is one coordinated source + clear/reset UX + point-of-use disclosure + source-linked regression + EN/ZH policy batch, held until #730 release gating and formal S1–S12 / S1′ clearance. Result clearing must not be mistaken for persisted-key deletion. API Debugger raw credential/header/environment values remain plaintext localStorage; masking is not encryption.
3. **#196 — BLOCKED / UNKNOWN.** Owner-side AdSense Sites, Policy Center (including Regulatory/TCF), Privacy & Messaging and certified-CMP evidence remains unavailable through this repository review. ads.txt authorization is not approval. No review request, ad placement, Auto ads, CMP or consent mutation.
4. **Commercialization — PREPARATION ONLY.** All tools remain free. Affiliate and qualified-lead outreach remains NOT SENT. Do not transfer tool inputs, credentials, files, request bodies, API payloads, browser storage or saved workspaces to partners. Any future lead flow must be separate, optional, user-initiated, identify recipient/purpose/fields, and support revocation and retention/deletion.

## WSL2 execution boundary

- The documented environment is owner-local WSL2 Ubuntu 24.04; the Main runbook pins Node 22.16.0 and pnpm 9.11.0 and uses an exact detached SHA with a clean worktree.
- WSL can execute local lint, unit, typecheck, build and curated Playwright checks without allocating a GitHub-hosted runner. This public repository's standard hosted Actions compute is documented as free; WSL is useful for local reproducibility and availability, not as a general way to remove GitHub API/GraphQL rate limits, secondary limits or GitHub service quotas.
- The connected GitHub tool can read/update GitHub but cannot execute the owner's local WSL shell. No local command, benchmark, test or probe is claimed. Do not register a runner or reuse the DigImg-scoped runner.

## Next execution order

1. Keep #730 fail-closed until the next natural Main application deployment supplies the required transition evidence.
2. Review the new key matrix against the current Main source and extend it only where direct storage APIs, owner-side retention, or URL/export paths are not yet fully represented.
3. After release/copy clearance, implement #787 as one integrated product + tests + UX + EN/ZH policy batch. Do not make piecemeal legal-copy edits.
4. Reconcile #196 only from owner-side account evidence; keep ad and lead partner actions unperformed until privacy and approval gates close.
5. After Main gates close, select one bounded existing-route task-completion improvement from verified source/competitor pain. Do not expand the 121-route architecture or create sister-site SEO work early.

## Evidence and non-actions

This continuation and matrix are documentation/source-review artifacts. No local WSL shell execution, Production acceptance, Google indexing/ranking, traffic or revenue claim is made. No application source, public copy, route, canonical, robots, sitemap, Production, Cloudflare, DNS, analytics, consent, ads, billing, runner or partner setting changed.
