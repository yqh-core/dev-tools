# Main SEO continuation — 2026-12-30 22:20 +08

**Scope:** DigDevBox Main only — `yqh-core/dev-tools` / https://www.digdevbox.com/. Documentation consolidation and live GitHub-state reconciliation. No application source, public copy, routes, canonical, robots, sitemap, Production, Cloudflare, DNS, billing, analytics, ads, consent, or partner settings changed. No GSC, GA4, traffic, clicks, impressions, rankings, query-volume, ad-performance or revenue data accessed.

## GitHub state and consolidation

- Parent Main HEAD remains `f7e3ef16082f49c71165e9e30cee418cdd9eaf36`; application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`. Keep documentation HEAD, application-source baseline and Production marker distinct.
- PR #929 was closed unmerged as superseded after its 22:10 checkpoint was consolidated into PR #930. It overlapped the same BATCH-PLAN continuation area; do not merge it separately.
- PR #930 is the single canonical documentation candidate. Its branch now synchronizes `docs/seo/README.md`, Main `BATCH-PLAN.md`, `MASTER-PLAN.md`, Main-plan `README.md`, and dated continuation checkpoints.
- At the previous PR #930 head `69bc9580563b92631758a96726c920ff880251f5`, CI #52767539520 and Verify #52767539637 were SUCCESS. After the 22:20 consolidation commits, new exact-head CI/Verify were observed as IN_PROGRESS / QUEUED; prior-head checks do not validate the new head. The independent Cloudflare Pages `apistudio` check was still IN_PROGRESS at the 22:18 observation. Keep PR #930 Draft until all applicable checks are terminal and the unrelated check's scope is understood. No application/Production acceptance is implied.
- PR #927 remains CLOSED, NOT MERGED. PR #928 is merged.

## Current Main acceptance gates

- Production Crawl: last recorded 260/260 in-scope URLs HTTP 200; historical evidence only.
- Homepage visual: Issue #627 CLOSED, 8/8 across the recorded mobile/desktop viewports.
- #730 OPEN / fail-closed: marker parity across a natural Main application deployment remains unproven. Only the next natural deployment can supply the paired before/during/after Windows system-proxy and WSL2-direct evidence. No dummy deployment, cache purge, forced quota-blocked workflow or weakened assertion.
- #787 OPEN: privacy-policy and tool-disclosure mismatch remains user-visible. Complete the existing bounded source inventory, actual clear/reset semantics, point-of-use disclosures, EN/ZH policy correction after formal S1–S12 / S1′ clearance, and source-linked regression coverage as one atomic batch. Distinguish in-memory processing, browser-local persistence, user-initiated URL/share/export, and network-relayed requests. Do not describe “not uploaded” as “not stored”; do not promise key deletion when the implementation writes an empty/default envelope.
- #196 BLOCKED / UNKNOWN: owner-side AdSense Sites, site details, Policy Center including regulatory/TCF issues, and Privacy & Messaging / certified CMP evidence remains required. ads.txt authorization does not prove site approval or ad-serving eligibility. No review submission, Auto ads, ad placement or CMP mutation.

## WSL environment discovery boundary

- The linked GitHub account currently exposes 18 repositories, all under `yqh-core`; none is named for WSL. Owner-scoped repository searches for `wsl`, `WSL2`, and `wsl.conf` did not identify a separate WSL repository. The documented environment remains owner-local WSL2 Ubuntu 24.04.
- This does not prove the user's WSL project does not exist; it means its repository could not be identified from the currently connected inventory/search. Do not claim local shell access or successful WSL tests. No WSL command, test, benchmark or probe was executed in this session.
- GitHub connector access is distinct from local WSL shell execution and cannot be represented as a bypass of GitHub's own API/secondary rate limits. Use WSL only through the owner's documented local workflow and preserve evidence with exact commit/command/output.

## Google guidance checked 2026-12-30

- Google's Dec 17 JavaScript canonical guidance: initial and rendered canonical values should agree; if an accurate canonical cannot be provided in initial HTML, omit it there rather than output a conflicting value.
- Google's Dec 15 JavaScript `noindex` clarification: do not rely on JavaScript to reverse an initial-HTML `noindex` for a URL that may need indexing.
- Sitemap `lastmod` should represent a verifiable significant update and use valid W3C Datetime; if no reliable page-modification data exists, omit it. Keep the current Main sitemap's truthful no-`lastmod` behavior.
- Google's Dec 29 year-end recap does not establish a new ranking factor or require an AI-only SEO layer. No `llms.txt`, AI-only schema, forced chunking, query-fanout pages, route expansion or sitemap churn is justified.
- Community sitemap “Couldn't fetch” cases are qualitative troubleshooting examples, not Google policy or DigDevBox account evidence. Do not repeatedly resubmit an unchanged valid sitemap or bulk-request indexing.
- Future monetization must preserve fully usable free tools, avoid deceptive ad-first behavior and thin affiliate pages, disclose commercial relationships, and qualify paid links with `rel="sponsored"` or appropriate `nofollow`.

## Operating baseline and next sequence

- Preserve 121 existing canonical tool routes / 26 clusters, English-first single-URL architecture, six-video integrated methodology, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard and S1–S12 / S1′ freeze.
- All tools remain free/local-first. No paywalls, accounts, cloud sync, telemetry or partner data transfer.
- Keep Main-only; defer sister-site SEO implementation.
- Finish #787 evidence and acceptance mapping without repeating completed route-wide inventories. Do not publish protected EN/ZH copy until formal clearance.
- Keep #730 fail-closed until natural deployment evidence exists. Keep #196 blocked until owner-side account evidence exists.
- Affiliate / qualified-lead preparation is not outreach. Any later lead referral must be separate from tool workflows, optional, user-initiated, minimal, recipient/purpose-specific, explicitly consented and revocable. Never repurpose tool inputs, JSON, URLs, credentials, files, API payloads, request history, localStorage or saved workspaces as lead data.

**Evidence classification:** Google documentation is normative; Community posts are qualitative; GitHub records establish repository state; owner-local WSL observations remain owner-supplied until reproducibly captured. This checkpoint is documentation-only and is not application, Production, indexing or ranking acceptance.
