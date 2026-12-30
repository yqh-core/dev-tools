# DigDevBox Main SEO continuation — post-PR #868 — 2026-12-30

## Current Main and exact evidence
- Main HEAD at this checkpoint: `f0b390e8da245b6284277865ad989b40614a636c` (PR #868 merge).
- Application-source baseline: `63719cfc0c1caad17798a47f0c0edf954ee92c13`.
- GitHub compare from the application-source baseline to this Main HEAD: 120 commits ahead, 0 behind; all 37 changed paths are under `docs/seo/**`. This is documentation/research synchronization, not an application-code change or deployment.
- PR #868 merged as `f0b390e8da245b6284277865ad989b40614a636c`. Exact merge-SHA CI #52661065185 completed SUCCESS at workflow level with docs-only classification; application CI was skipped. Exact merge-SHA Verify #52661065246 completed SUCCESS; docs-only classification and Build passed, while Main application/API Studio validation were skipped as intended.
- Post-deploy smoke wrapper #52661139223 and SEO production-crawl wrapper #52661138968 completed at workflow level, but Production Smoke, homepage visual, crawl and quality-gate jobs were SKIPPED by docs-only classification. These are not new Production acceptance.
- No application source, public copy, route, canonical, robots, sitemap generation, Cloudflare, DNS, analytics, advertising, CMP, consent, billing or runner setting changed in PR #868.

## Scope and frozen operating model
- Active SEO implementation remains DigDevBox Main only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Preserve 121 existing tool routes, 26 task clusters, six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, English-first single-URL architecture, 30% guide novelty safeguard, existing route/keyword/cluster architecture, and frozen S1–S12 / S1′ public-copy rules.
- All tools remain free and browser-local-first. Organic Search is the acquisition channel. Do not add paid gates, thin/query-fanout pages, parallel SEO architecture, speculative AI-only markup or unapproved public copy.
- No GSC, GA4, Bing, traffic, clicks, impressions, rankings, search volume, ad-performance or revenue data was accessed.

## Production gates
- Production Crawl: last accepted historical result remains 260/260 in-scope URLs HTTP 200. No fresh crawl is claimed here.
- Homepage Production visual: Issue #627 CLOSED, 8/8 across the recorded 320×740, 360×800, 390×844 and 1440×900 baselines.
- Deployment-transition build-marker parity: Issue #730 remains OPEN / fail-closed. The earlier concurrent marker mismatch has not been reproduced or explained across a deployment transition. Only paired before/during/after observations at the next natural Main application deployment qualify, from Windows system-proxy and WSL2-direct paths, with deployment-specific Preview checked separately. No dummy deployment, forced hosted reproduction, cache purge, infrastructure mutation or weakened assertion.
- AdSense Issue #196 remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and certified CMP/privacy evidence.

## Privacy and user trust — Issue #787
- Issue #787 remains OPEN; no partial fix or protected public-copy edit is authorized.
- Latest bounded legacy scan (2026-12-30 10:16 +08): 164 legacy HTML and 62 legacy JS files were statically scanned; 24 HTML `setJS()` call sites all passed root-relative `/static/script/...` paths; no extra JS call sites were found beyond the loader definition. This closes only that static call-site inventory gap. It is not runtime network evidence and does not establish provider-side logging/retention.
- Remaining closure work stays coordinated: complete relevant `src/lib`, Pages Functions and tracker/relay call-site inventory; owner-authorized Cloudflare/Worker logging and retention evidence; production feature-flag state without opening analytics reports; resolve Image Compress funnel-event authorization; point-of-use persistence/network disclosures; distinct clear-saved-data vs reset-to-default controls; regression coverage; and formal EN/ZH policy review under S1–S12 / S1′.
- Keep the source inventory, user-facing disclosure, privacy-policy changes and regression tests in one complete batch. Never claim local browser persistence is the same as server transmission.

## Google Search Central and community recheck — 2026-12-30
- The live Search Central documentation changelog lists December 11, 2026 as its latest December entry. That update concerns UGC Fresh Data eligibility and Q&A markup for forums/Q&A platforms; it does not apply to DigDevBox.
- December 7 sitemap guidance remains applicable: use W3C Datetime with timezone when `lastmod` includes a time, update only for significant verifiable content changes, and avoid curly quotes in manually authored XML. Sitemap membership remains a discovery signal, not an indexing guarantee.
- Google's December 29, 2026 year-end Search Central recap highlights the December refresh to the AI optimization guide, new crawling documentation, Google-Agent/Web Bot Auth material, CDN migration guidance and official Search fundamentals / Technical SEO fundamentals playlists. This is a documentation and learning recap, not a new DigDevBox-specific ranking tactic. Continue ordinary Search Essentials, original task value, crawlable links, accurate rendered HTML and useful page experience; do not create a parallel AEO/GEO system.
- December 28 Search Central Community discussions include Product Expert advice warning that large sets of templated pages with little unique value can remain unselected or be excluded. Treat this as practitioner diagnosis, not a ranking rule. It reinforces the existing 30% novelty safeguard and the decision to improve actual task utility instead of expanding page count.
- JavaScript canonicalization and initial-`noindex` clarifications remain dated December 17 and December 15, **2025**, not 2026. Preserve the corrected chronology in the existing guidance checkpoint.

Official sources:
- https://developers.google.com/search/updates
- https://developers.google.com/search/blog/2026/12/thank-you-2026
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/essentials/technical
- https://support.google.com/webmasters/thread/482982261/site-wide-drop-after-the-december-2026-core-update-pages-still-indexed-impressions-down-98?hl=en
- https://support.google.com/webmasters/thread/482949913?hl=en

## Commercialization and partner readiness
- The affiliate candidate review and two outreach templates already exist in `docs/seo/commercialization/affiliate-candidate-review-2026-12-29.md` and `docs/seo/commercialization/partner-outreach-preparation.md`.
- Templates are READY-TO-ADAPT / NOT SENT. No partner application, outreach, tracking, public CTA, lead form or data transfer is authorized by this checkpoint.
- Keep every tool free. Future affiliate links must be genuinely relevant, disclosed beside the link and appropriately qualified (`rel="sponsored"` or `nofollow` as applicable), without mandatory third-party scripts.
- Never transfer tool inputs, credentials, files, API payloads, browser storage or saved workspaces. Any future lead must be a separate, optional, explicit, user-initiated submission to a named recipient with exact purpose/fields, retention/deletion and onward-sharing disclosed in advance. It must not be necessary to use any free tool.
- Reassess official partner terms and eligibility only after #730 and #787 close and the required public-copy review is complete.

## WSL execution boundary
- The connected GitHub owner inventory exposes 18 repositories; the `user:yqh-core wsl` repository search returned no separate WSL repository. This does not prove the user's local environment does not exist; it means its repository/entrypoint is not visible through this GitHub connection.
- `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md` is the existing Main WSL2 runbook, not evidence of the separately described environment's identity. DigImg's runner remains DigImg-scoped.
- The GitHub connector cannot invoke the owner's local WSL shell. No local command, build, test or probe is claimed. A local WSL run may reduce reliance on hosted Actions execution, but it does not remove GitHub API/service quotas.

## Next action
Continue the bounded read-only #787 source review and keep #730 fail-closed until the next natural Main application deployment provides the required paired observations. After both gates close, select one source-backed existing-route improvement and deliver it as a single source + UX + documentation + regression-test batch with exact-SHA acceptance. Sister-site SEO remains sequenced after Main closure.
