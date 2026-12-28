# DigDevBox Main SEO execution checkpoint — 2026-12-29

**Scope:** `yqh-core/dev-tools` / `https://www.digdevbox.com/` only. Sibling sites remain deferred.
**Checked at:** 2026-12-29 00:10 JST.
**Latest observed Main commit:** `da3b1692c820cd2c5e606a4d96d10d98ae10a77c` (PR #677; documentation-only).
**Traffic boundary:** No GSC, GA4, Bing performance, visits, impressions, clicks, rankings, search volume, ad performance or revenue data was inspected.

## Current release and acceptance state

- PR #672 merged as `2c74d12c17a987f21a1584ed36f4f838764b5440`. It adds a deployment-pinned Cloudflare Pages preview comparison when the Production custom-domain marker mismatches. Preview evidence is diagnostic only; the Production marker gate remains fail-closed.
- Post-merge Main CI #52332375754: SUCCESS. Main Verify #52332375728: IN_PROGRESS at this checkpoint. Do not dispatch or rerun workflows.
- Issue #622 remains OPEN. The new preview-vs-Production diagnostic result is not yet available. The old/new marker discrepancy at `/http-headers/` remains unexplained; root cause UNKNOWN. Do not attribute it to cache, DNS, Cloudflare, billing or a specific serving layer without evidence. No cache purge, DNS, Cloudflare, Pages, Worker, production variable, billing or production-setting mutation is authorized.
- P0-E Numeronym Generator intent alignment remains the latest deployable application revision: `6c43250d7fca1d8e32fd69d7a08ab0ea3e3fc64f`. The Main-only crawl #52322998438 passed 260/260 HTTP 200, with 198 indexable HTML rows carrying title, description and H1; this is technical crawl evidence, not Google indexing or search performance.
- P0-F Regex Tester / Regex Memo remains held in Draft PR #662 until Issue #622 is closed with exact Production evidence. Do not start a second product-code batch.
- Homepage visual Issue #627 remains CLOSED on actual Production run #50257338617 (8/8); PR #652's later `domcontentloaded` change is test-wait stabilization, not a new Production release.

## WSL2 execution boundary

- DigImg's WSL2/self-hosted runner is repository-scoped to `yqh-core/digimg` and label `digimg-wsl2`; it is not a shared DigDevBox runner. DigImg Issue #79 records a queue of 6 jobs / 0 running in its latest owner-side snapshot and keeps GitHub-hosted compute hard-stopped for that billing window. Issue #128 records intermittent GitHub archive/checkout timeouts. Do not push DigDevBox changes to DigImg or route Main workflows to that runner.
- DigDevBox has a separate WSL2 exact-SHA local validation runbook in PR #674. Exact head `506d2d9e43a50af7a338a94392b7a8330aaeff39`; CI #52332625849 SUCCESS; Verify #52332625766 IN_PROGRESS. It is documentation only; no local WSL run is claimed. Reconcile its base with current Main before any merge and require terminal exact-head CI/Verify SUCCESS.
- Main is a public repository and its standard GitHub-hosted runners are not the same billing situation as DigImg's private repository. Keep current workflow routing; do not assume WSL removes API, storage or artifact limits.

## Google Search Central and community re-check

Official documentation reviewed:
- Search Central updates: https://developers.google.com/search/updates
- Sitemap guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Crawling errors: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
- AI optimization guide: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

Operational consequences for Main:
1. Keep one accurate absolute canonical aligned between initial HTML, rendered HTML, redirects, internal links and Sitemap. Do not use initial `noindex` on a page intended for indexing.
2. Update Sitemap `lastmod` only for significant page changes; if time is present, include the timezone offset. Do not substitute deployment/build time.
3. Keep real 404/410 behavior for removed URLs, remove them from Sitemap, repair internal links and do not redirect unrelated removed URLs to the homepage.
4. Continue task-first product content and verified first-hand evidence. No AI-only markup, query-fanout URLs, `llms.txt` project or bulk-generated thin pages.

Recent Search Central Community discussions checked:
- 2026-12-22 tool-page discussion: https://support.google.com/webmasters/thread/482327575/many-similar-tool-pages-discovered-but-not-indexed-on-a-new-site-%E2%80%94-best-practices?hl=en
- 2026-12-22 interactive tool-page discussion: https://support.google.com/webmasters/thread/482333549/new-next-js-site-blog-pages-indexing-quickly-but-interactive-exams-tool-pages-are-not-indexed?hl=en

These are qualitative, non-authoritative community signals. They reinforce the existing DigDevBox policy: distinguish discovery from crawl and index selection; improve each existing page's genuinely distinct task value, input/output explanation, edge cases, examples, visible server-rendered content and contextual links. Do not treat forum anecdotes as a diagnosis, ranking factor or reason for mass rewrites or repeated indexing requests.

## SEO methodology and scope

- Continue the integrated six-video methodology and SEO Growth Engineering Skill v1.0.5. The latest skill rules require real user task/SERP research, competitor feature and feedback review, source-backed product truth, a Keep/Fix/Differentiate/Do-not-build decision, targeted implementation and exact-SHA acceptance.
- Preserve S1–S12 and S1′ protected-copy boundaries, existing route/keyword/cluster registries, 121 existing tool routes, the 30% guide novelty floor, English-first single-URL indexation, and existing sitemap/crawl/build gates.
- Do not inspect traffic or analytics. Do not expand sibling sites, add thin URLs, create parallel keyword maps, or repeat full-site audits without a concrete changed-scope reason.
- Keep all user-facing products free. Affiliate/referral and qualified lead-generation are future-gated by partner fit, user intent evidence and privacy/consent readiness. Lead capture must be separate, optional, user-initiated, minimal, clearly disclosed and revocable. Never sell or forward free-tool inputs. AdSense #196 remains BLOCKED / UNKNOWN; no account, review, ad, CMP or consent action.

## Next action sequence

1. Allow Main Verify #52332375728 to reach terminal state; inspect the one already-wired post-merge diagnostic from PR #672. Do not manually dispatch another Smoke/Crawl.
2. Close #622 only if exact Production evidence proves stable marker parity. If the diagnostic is mixed or inconclusive, keep UNKNOWN and investigate the serving path from the evidence.
3. Once #622 is closed, resume one P0-F tool batch at a time, beginning with a fresh exact-Main review of Draft PR #662 and its tests; do not reuse stale branch/check evidence.
4. Complete PR #674's exact-head checks, reconcile it with current Main, and only then have the owner run the WSL2 local runbook on a clean exact SHA. Record actual local command results separately from GitHub CI/Verify and Production acceptance.
5. After Batch 0 closes, proceed through the existing P0/P1 tool matrix: compare real competitor task flows and user feedback; fix verified functional, privacy, mobile, keyboard/accessibility or content-accuracy gaps; then verify HTML, canonical, Sitemap and internal-link behavior.

## Evidence references

- Main PR #672: https://github.com/yqh-core/dev-tools/pull/672
- Main PR #674: https://github.com/yqh-core/dev-tools/pull/674
- Main Issue #622: https://github.com/yqh-core/dev-tools/issues/622
- Main SEO Growth Issue #64: https://github.com/yqh-core/dev-tools/issues/64
- DigImg WSL2 Issue #79: https://github.com/yqh-core/digimg/issues/79
- DigImg network Issue #128: https://github.com/yqh-core/digimg/issues/128
