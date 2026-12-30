# DigDevBox Main SEO continuation — 2026-12-30 09:57 +08

## Scope and source of truth
- Main site only: `yqh-core/dev-tools` / https://www.digdevbox.com/. Defer sister-site SEO and commercialization until Main release, privacy and product-quality gates close.
- Preserve the six-video integrated methodology, SEO Growth Engineering Skill v1.0.6, 121 existing tool routes / 26 task clusters, English-first single-URL architecture, 30% guide novelty safeguard and frozen S1–S12 / S1′ public copy.
- All tools remain free and local-first. Organic search is the acquisition strategy. Do not add thin routes, parallel keyword systems, tracking, speculative AI-search markup or unapproved public-copy changes.
- Do not inspect GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue.

## Current GitHub state
- Main HEAD at this checkpoint: `0e57708eabda2b0d650932092fe8ddafe8b1482b`.
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. A compare from that baseline to this Main HEAD reports 115 commits ahead and lists only `docs/seo/**` changes; no application source files changed in that interval. This is repository evidence, not a new Production deployment.
- PR #861 is an open docs-only checkpoint based on `8a1209d`, now behind current Main. Its exact-head CI #52658451478 and Verify #52658451470 succeeded, but its 09:53 snapshot is superseded by the 09:55 Main checkpoint and this continuation. Do not merge the stale snapshot.
- PR #859 is open and dirty against current Main (base `a542216`, head `7dd419d`). Its exact-head CI #52658126345 and Verify #52658126380 succeeded, but it contains a unique unsent partner-email section. Those drafts are being preserved in this fresh current-Main documentation branch; do not merge #859 as-is.
- No application code, public copy, Production, Cloudflare, DNS, analytics, ads, CMP, consent, billing or runner settings changed.

## Production acceptance gates
- Production Crawl: last recorded PASS, 260/260 in-scope URLs HTTP 200; historical evidence, not a fresh crawl on this documentation checkpoint.
- Homepage Production visual: Issue #627 CLOSED, 8/8 across documented viewports.
- Deployment-transition build-marker parity: Issue #730 OPEN / fail-closed. The next qualifying evidence is paired before/during/after probes from Windows system-proxy and WSL2-direct paths at the next natural Main application deployment, with deployment-specific Preview separate. No dummy deployment, hosted rerun solely for reproduction, cache purge, infrastructure mutation or weakened assertion.

## Privacy and user-trust source-review delta — Issue #787
This is static source evidence only, not browser, provider-retention or Production acceptance.

- Earlier inventories already record tool-specific localStorage, URL-query persistence, API Debugger/API Studio saved requests and environments, request/run history, browser file import/export, explicit upstream API calls, relay/network behavior, analytics and owner-only provider-retention gaps.
- Additional shared-layout keys confirmed on Main:
  - `src/layouts/tool.layout.vue`: `digdevbox:guide-seen`, set when a visitor expands a tool guide. No explicit clear/reset control was found in this component.
  - `src/components/CollapsibleToolMenu.vue`: `menu-tool-option:collapsed-categories`, a JSON map of category expanded/collapsed preferences. No explicit reset-all control was found in this component.
- Shared application preferences also include `locale`, `isMenuCollapsed`, `favoriteToolsName` and `recentToolsName`; the latter store provides remove-favorite, remove-recent and clear-recent operations. Analytics consent is separately stored under `digdevbox.analytics-consent.v1`.
- The English and Chinese privacy policy still describe tool input as not transmitted or stored and localStorage as one interface preference. These statements cannot be treated as complete while source-confirmed persistence and separate network/analytics paths remain under review.
- Keep protected EN/ZH privacy and S1–S12 / S1′ public copy unchanged until the full inventory, point-of-use disclosure review and formal approval are complete. Never send tool inputs, credentials, files, API payloads or saved workspaces to partners.

## Google Search Central and quality principles
- The live Search Central changelog's latest December entry is Dec 11, 2026, concerning eligibility details for the UGC Fresh Data Program for forum/Q&A platforms; it is not a DigDevBox-specific requirement.
- Continue applying Search Essentials and people-first guidance: useful original task answers, accurate titles/headings, crawlable links, consistent canonical signals, useful page experience and no spam-policy manipulation.
- The AI optimization guide reinforces normal SEO fundamentals; no separate AI-only schema, mass content chunking, `llms.txt` or parallel AEO system is justified.
- Official references: https://developers.google.com/search/updates ; https://developers.google.com/search/docs/essentials ; https://developers.google.com/search/docs/fundamentals/creating-helpful-content ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide ; https://developers.google.com/search/docs/essentials/spam-policies

## Competitor and product-value direction
- Existing public competitor feedback research is qualitative and non-representative. Treat signals such as Unicode correctness, JSON/CSV fidelity, precise diagnostics, safe redaction, task speed, keyboard navigation, deep links and transparent privacy as QA hypotheses, not proof of defects.
- Improve existing task routes through correctness, recoverable errors, understandable output, responsive and keyboard interaction, and clear privacy boundaries. Protect strong pages; do not equate page count with competitiveness.

## Commercialization
- All DigDevBox tools remain free. Do not introduce paid gates.
- Affiliate and lead-partnership email drafts are now preserved in `docs/seo/commercialization/partner-outreach-preparation.md` as NOT SENT. They are eligibility inquiries, not evidence of approval. Recheck official terms, named recipient and privacy gates before any future send.
- Affiliate links, if approved later, must be clearly disclosed and appropriately qualified with `rel="sponsored"` (or `nofollow` where appropriate).
- A qualified lead must be a separate, optional, user-initiated submission to a named recipient with explicit purpose, fields, retention/deletion and onward-sharing disclosure. Never derive leads from tool activity or tool data.
- AdSense Issue #196 remains BLOCKED / UNKNOWN pending owner-side Sites, ads.txt, Policy Center and certified-CMP evidence. No review request, ad placement or consent setting changed.

## WSL execution boundary
- The connected GitHub owner inventory exposes 18 repositories; no separate repository for the newly described open-source WSL environment was identified, including a repository search for `user:yqh-core wsl`.
- `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` is the existing Main WSL2 runbook, not proof of the new environment's identity. `digimg-wsl2` remains DigImg-scoped.
- The GitHub connector can inspect and update GitHub but cannot execute the owner's local WSL shell. No local command, test or probe is claimed. The new environment remains unverified until its exact repository/entrypoint is identified.

## Next execution order
1. Continue #787's repository-wide dependency, non-tool script, clear/reset and point-of-use disclosure inventory; keep Cloudflare/Pages/Worker/collector/provider retention owner-only where not exposed.
2. Keep #730 fail-closed until the next natural application deployment yields the required paired transition evidence.
3. After release/privacy gates close, implement one bounded existing-route quality batch with source, tests, accurate guides, crawlable contextual links and exact-SHA acceptance.
4. Keep partner drafts unsent until privacy/release gates close and the owner approves the exact recipient and message.
5. Only after Main closeout, sequence sister-site SEO and partner applications.
