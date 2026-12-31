# DigDevBox Main SEO continuation — 2027-01-01 01:00 +08

## Scope and frozen decisions

- Main site only: `yqh-core/dev-tools` / `https://digdevbox.com/`. Sister-site SEO remains queued until Main closure.
- Preserve 121 canonical routes / 26 keyword clusters, 116 primary keyword records + 5 aliases, six-video methodology v1.0, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first architecture and S1–S12 / S1′ freeze.
- Keep every user-facing tool free and local-first. No traffic, GSC, GA4, ranking, search-volume, ad-performance or revenue data was accessed.
- No public copy, legal policy, application source, Production, Cloudflare, DNS, consent, ads/CMP, runner, billing or partner settings changed in this continuation.

## Current GitHub and release gates

- Reconciled the Main `BATCH-PLAN.md`, Main SEO README, WSL2 runbook, connected repository inventory, current open PR list and Issues #730, #787 and #196.
- Issue #64 remains OPEN as the existing Main growth backlog; P1 product batches stay gated by #730 and the established plan. Do not expand routes or start sister-site SEO to work around this gate.
- Issue #730 remains OPEN / fail-closed. Historical Production Crawl evidence is 260/260 HTTP 200 and homepage visual #627 is CLOSED (8/8); neither closes the independent deployment-transition marker-parity gate. Next evidence must come from the next natural Main application deployment, with paired before/during/after Windows-proxy and WSL2-direct probes; Preview remains separate. No dummy deployment, cache purge, Cloudflare/DNS mutation, weakened assertion or blocked hosted workflow retry.
- Issue #787 remains OPEN. The required fix remains one integrated source/network/export/share inventory, clear/reset/delete UX, point-of-use disclosure, EN/ZH privacy-policy parity after formal copy clearance, and storage-key regression coverage. The API Debugger plaintext local credential risk remains material; masking is not encryption. Keep local browser persistence distinct from server transmission and explicit user-triggered relay requests.
- Issue #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center and Privacy & Messaging / EEA-UK-Switzerland CMP/TCF evidence. `ads.txt` and source code do not prove site approval or advertising consent. Do not request review or change ad/CMP settings without the required evidence.
- No current open PR was identified as the canonical Main SEO implementation candidate. Existing open PRs found by the current repository search are older QA/documentation items; do not merge or close them as part of this SEO continuation without scope-specific evidence.

## WSL environment and validation boundary

- The connected GitHub installation currently exposes 18 `yqh-core` repositories; repository discovery and organization-scoped code search did not identify a distinct WSL environment repository. This is a visibility/search result, not proof that no public repository exists elsewhere.
- The Main WSL2 runbook is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`. It pins Node.js 22.16.0 and pnpm 9.11.0, requires a clean detached exact-SHA checkout and evidence logs, and explicitly distinguishes local validation from GitHub status checks and Production acceptance.
- WSL local execution bypasses hosted compute for that local run only; it does not bypass GitHub REST/GraphQL quotas or create a GitHub check. The DigImg-scoped `digimg-wsl2` runner must not be reused for Main.
- This connector cannot execute the owner's local WSL shell. No local WSL command, test, benchmark or Production probe is claimed in this checkpoint.
- The owner-described open-source WSL project URL is not yet identifiable in the connected repository inventory. Once its exact repository URL is available, assess whether its workflow can safely support Main exact-SHA local validation without changing repository ownership, tokens, secrets, billing or runner scope.

## Google Search Central update — 2027-01-01 review

- The official Search Central documentation updates page lists December 11, 2026 as the latest December documentation update: UGC Fresh Data eligibility for forum/Q&A platforms. This is not applicable to DigDevBox's utility pages and does not justify adding forum/Q&A markup.
- The December 7 sitemap guidance remains applicable: use valid W3C Datetime timezone formatting for `<lastmod>`, avoid curly quotes in hand-authored XML, and keep sitemap metadata truthful. Do not fabricate timestamps or repeatedly resubmit unchanged sitemaps.
- The November 27 404 guidance remains applicable: retire URLs with intent-appropriate 404/410 or a genuinely relevant redirect; do not redirect removed URLs indiscriminately to the homepage or block 404s in robots.txt.
- Google's JavaScript guidance remains crawl → render → index. Keep initial and rendered canonical signals consistent; do not put an initial-HTML `noindex` on a page that may later be intended for indexing. A 200 response or successful sitemap processing is not proof of indexing.
- The December 2 AI documentation consolidation does not justify a parallel AI-only SEO layer, speculative schema expansion, generic AI pages or keyword-fanout routes. Preserve people-first usefulness, verifiable task completion, crawlable links and truthful product claims.
- A December 27 Search Central Community discussion illustrates that live tests, stored inspection snapshots and sitemap discovery can disagree during recrawl delays; it is anecdotal, not a ranking rule. Do not treat repeated sitemap submission as a shortcut.
- References: https://developers.google.com/search/updates ; https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors ; https://support.google.com/webmasters/thread/482827204/two-urls-remain-discovered-with-no-recorded-crawl-despite-successful-sitemap-processing

## Product and commercialization priorities

- Keep existing pages focused on the user's real task: accurate deterministic results, actionable error locations, robust edge-case behavior, large-input handling only where tested, keyboard/mobile accessibility, and clear privacy/data-flow explanations.
- Preserve the existing competitor synthesis as qualitative evidence only. Do not invent testimonials, claim competitor user-feedback representativeness, copy features without a task-fit rationale, or add thin routes.
- The partner shortlist and outreach preparation already exist at `docs/seo/commercialization/partner-outreach-preparation.md`. DigitalOcean and Zoho Catalyst remain candidates for later owner review; Cloudways remains held for tracking/privacy review; Kinsta remains deferred pending substantial relevant content.
- Affiliate/qualified-lead outreach remains NOT SENT until #787 and formal EN/ZH policy clearance close. Any future lead must be optional, user-initiated, minimal, revocable and disclose recipient, purpose and fields. Never derive leads from tool inputs, credentials, files, API payloads or saved workspaces. Paid links must be clearly disclosed and use `rel="sponsored"` where applicable.

## Next executable sequence

1. Keep #730 fail-closed and capture the required marker evidence at the next naturally occurring Main application deployment; no synthetic deployment.
2. Preserve the #787 source inventory and prepare the integrated code/UX/policy/test batch, but do not change frozen legal/public copy or bypass its release/formal-review gate.
3. Obtain the exact owner-side AdSense/CMP evidence required by #196; do not infer approval from `ads.txt`, source or empty reporting data.
4. Once #730 and formal copy clearance are satisfied, implement and verify #787 as one complete batch; only then revisit contextual affiliate/lead enablement.
5. Begin sister-site SEO only after Main closure.

## Work performed

- Reconciled the current GitHub repository inventory (18 connected owner repositories), Main SEO plan, WSL2 runbook, open PR inventory and three release/privacy/monetization gates.
- Rechecked current official Google Search Central documentation updates and applicable crawl/render/index, sitemap, 404 and AI guidance, plus one recent Community discussion as anecdotal context.
- Recorded the next sequence without creating duplicate audits or reopening frozen SEO architecture.
- Documentation-only checkpoint. No application or Production acceptance, local WSL execution, hosted workflow dispatch, traffic-data access, partner outreach or user-data transfer is claimed.
