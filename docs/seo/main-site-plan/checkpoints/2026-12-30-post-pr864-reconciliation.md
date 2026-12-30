# DigDevBox Main SEO post-PR #864 continuation — 2026-12-30

## Current Main and acceptance
- Scope remains DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Current Main HEAD: `532505ab5ae3490dfd0c29c80bb547c259ec549a`.
- Application-source baseline: `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- Main is 117 commits ahead of the application-source baseline; compare reports only `docs/seo/**` paths changed. No application source changed in this documentation sequence.
- PR #864 merged as `532505ab5ae3490dfd0c29c80bb547c259ec549a`. Exact PR-head docs-only classifier and Verify Build succeeded; CI, Main validation and API Studio validation were skipped by docs-only classification. Post-merge Main CI docs-only classifier succeeded / CI skipped; Verify docs-only classifier and Build succeeded / Main and API Studio validation skipped.
- Cloudflare Pages `apistudio` preview status was in progress at the last PR check; this is not a Main Production deployment or application acceptance.
- PRs #859 and #861 are closed as superseded. Their unique partner drafts are preserved in Main and remain NOT SENT.

## SEO foundations and boundaries
- Preserve the six-video integrated methodology, SEO Growth Engineering Skill v1.0.6, 121 existing tool routes / 26 task clusters, English-first single-URL architecture, 30% guide novelty safeguard and frozen S1–S12 / S1′ public copy.
- All tools remain free and local-first. Organic Search remains the acquisition strategy. No thin routes, parallel keyword systems, speculative AI markup, tracking, or unapproved public-copy changes.
- Do not inspect GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue.

## Privacy and data-handling inventory — Issue #787
Static source evidence only; not browser runtime, provider retention or Production acceptance.

### Confirmed shared preferences
- `locale`: selected language preference via `src/App.vue`; user can change it through the language selector. No explicit reset-to-default/clear action was found.
- `vueuse-color-scheme`: dark/light preference. Exact dependency verification: `@vueuse/core@10.3.0` is locked in `pnpm-lock.yaml`; `src/stores/style.store.ts` calls `useDark()`; tagged VueUse v10.3.0 source defaults `storageKey = 'vueuse-color-scheme'` and uses localStorage. Command palette toggles light/dark, but no reset-to-system or clear-key action was found.
- `isMenuCollapsed`: main navigation preference; navbar toggle exists.
- `menu-tool-option:collapsed-categories`: JSON map of per-category tool-menu collapse choices; per-category toggles exist, no reset-all action found.
- `digdevbox:guide-seen`: set to `1` after a visitor expands a tool guide. Closing the guide does not clear the key; no reset action found.
- `favoriteToolsName`: favorites. Individual favorite buttons can remove items; no clear-all control found on the home page.
- `recentToolsName`: recent tools, capped at 12; the home page exposes a Clear recent action.
- `digdevbox.analytics-consent.v1`: optional GA4 consent state; distinct from the separate consent-independent Image Compress funnel path already documented in #787.

### Legacy archive script boundary
- `public/legacy/static/script/huaban/ga.js` is a no-logic placeholder; its header says the original statistics script could not be recovered and this path is retained only to avoid 404.
- `public/legacy/legacy-index.js` is a static registry; inspected source contains no storage/network logic.
- `public/legacy/static/script/tool.js` `setJS()` rewrites root-relative script paths to `/legacy/...`; non-root paths (including external URLs) are left unchanged. Inventory all actual `setJS()` callers before concluding that no legacy page loads external resources.
- This does not establish complete 93-page legacy resource coverage or runtime network behavior.

### Existing material findings and policy gate
- Earlier #787 inventories remain authoritative for 134 tool Vue components, 15 composables, API Debugger/API Studio saved workspaces and histories, URL/query persistence, browser file import/export, explicit upstream requests, Pages Functions, relay/limiter state, analytics, and provider-retention uncertainty.
- EN/ZH privacy policy still materially under-describes browser persistence and separate network/analytics paths. Keep protected public copy and S1–S12 / S1′ unchanged until full inventory, point-of-use disclosure review and formal approval.
- Do not claim local browser storage is encrypted. Do not transfer tool inputs, code, credentials, files, API payloads, browser storage or saved workspaces to partners.
- #787 remains OPEN; source inventory, dependency coverage, all route-level clear/reset paths and owner/provider retention evidence are not complete.

## Production gates
- Production Crawl: last recorded PASS, 260/260 in-scope URLs HTTP 200; historical evidence, not a fresh crawl here.
- Homepage Production visual: Issue #627 CLOSED, 8/8 across documented viewports.
- Deployment-transition build-marker parity: Issue #730 OPEN / fail-closed. Required paired before/during/after probes from Windows system-proxy and WSL2-direct paths only at the next natural Main application deployment; Preview separate. No dummy deployment, hosted rerun solely for reproduction, cache purge, infrastructure mutation or weakened assertion.
- AdSense Issue #196 remains BLOCKED / UNKNOWN pending owner-side Sites, ads.txt, Policy Center and certified-CMP evidence. No review request or ad/consent setting changed.

## Google Search Central current applicability
- Current official Search Central changelog through Dec 11, 2026: the latest December entry is UGC Fresh Data eligibility for forum/Q&A platforms, not applicable to DigDevBox's static developer-tool pages.
- JavaScript canonicalization and initial-`noindex` clarifications are dated 2025-12-17 and 2025-12-15. Historical 2026 date labels in older plan paragraphs are superseded; see the current correction in `docs/seo/main-site-plan/README.md`.
- Continue Search Essentials and people-first guidance: original task value, crawlable links, stable source/rendered canonical signals, deliberate initial robots directives, and accurate sitemap signals. Do not add AI-only schema, `llms.txt`, mass query-fanout pages or routine indexing-request churn.
- Official sources: https://developers.google.com/search/updates ; https://developers.google.com/search/docs/essentials ; https://developers.google.com/search/docs/fundamentals/creating-helpful-content ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide ; https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links ; https://developers.google.com/search/docs/essentials/spam-policies

## Competitor and product direction
Existing qualitative competitor research identifies ad clutter/privacy uncertainty, fragmented copy/paste workflows, large-input reliability, offline/low-friction use and precise diagnostics as pain-point signals. These are non-representative hypotheses. Strengthen existing routes through verified correctness, task completion, recoverable errors, transparent data paths, keyboard/mobile usability and contextual links—not raw page count.

## Commercialization
- All tools remain free; no paid gates.
- DigitalOcean/CJ and Zoho Catalyst affiliate inquiry drafts plus a separate named-recipient qualified-lead inquiry are in `docs/seo/commercialization/partner-outreach-preparation.md`; all remain NOT SENT.
- Recheck live terms, eligibility, geography, attribution, payouts, disclosure and privacy obligations before any application or send; close #730 and #787 and obtain owner approval first.
- Google requires paid/affiliate links to be qualified with `rel="sponsored"` (or acceptable `nofollow`); thin affiliate pages without original user value are not a viable strategy. No generic affiliate roundup or third-party tracking script.
- Qualified leads must be a separate optional, user-initiated submission to a named recipient with explicit purpose, exact fields, retention/deletion and onward-sharing disclosure. Never derive leads from tool activity or tool data.

## WSL and all-repository boundary
- The connected owner inventory exposes 18 repositories. Recent author-commit search shows current work concentrated in `dev-tools` and `digimg`; open WIP PRs are numerous in DigImg. No DigImg or sister-site changes were made in this Main-only continuation.
- No separate repository for the newly described open-source WSL environment was identified, including `user:yqh-core wsl` search. `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` is the existing Main WSL2 runbook, not proof of the new environment's identity; DigImg's runner remains repository-scoped.
- No local WSL command or test was run. The new environment remains unverified until its exact repository/entrypoint is available.

## Next execution order
1. Continue #787's remaining route-level dependency, non-tool script, `setJS()` caller, share/export and clear/reset inventory; preserve owner/provider retention as UNKNOWN when not exposed.
2. Keep #730 fail-closed until the next natural Main application deployment supplies paired transition evidence.
3. After release/privacy gates close, implement one bounded existing-route quality batch with source-backed tests, accurate task guides, crawlable contextual links, mobile/keyboard acceptance and exact-SHA evidence.
4. Keep partner drafts unsent until gates close and the owner approves the exact recipient and message.
5. Start sister-site SEO only after Main closeout.
