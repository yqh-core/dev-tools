# Main SEO continuation — 2026-12-30 22:12 +08

**Scope:** DigDevBox Main only — `yqh-core/dev-tools` / https://www.digdevbox.com/. This is a GitHub-state, source/privacy, and Google-guidance reconciliation. No application source, public copy, routes, canonical, robots, sitemap, Production, Cloudflare, DNS, billing, runner, account, analytics, ads, consent or partner setting changed. No GSC, GA4, traffic, clicks, impressions, rankings, query volume, ad-performance or revenue data accessed.

## Exact GitHub state correction

- Parent Main HEAD at branch creation: `f7e3ef16082f49c71165e9e30cee418cdd9eaf36`.
- Application-source baseline remains `63719cfc0c1caad17798a47f0c0edf954ee92c13`; keep it distinct from documentation HEAD and Production marker.
- PR #927 is **CLOSED, NOT MERGED** (closed 2026-12-30 13:56:50 UTC / 21:56:50 +08). The 21:55 README and BATCH-PLAN text that calls it an open stale Draft is superseded. Do not reopen or merge its old head; no need to repeat its documentation work.
- This correction is being prepared as documentation-only PR from the current Main parent. Exact-head checks and merge-SHA checks must remain distinct; no validation is claimed until observed.

## Current acceptance gates

- Production Crawl: last recorded PASS, 260/260 in-scope URLs HTTP 200; zero 404, redirect hops or crawler transport errors; 26 out-of-scope links skipped. This is a historical crawl checkpoint, not a new crawl in this turn.
- Homepage Production visual: Issue #627 CLOSED, 8/8 at 320×740, 360×800, 390×844 and 1440×900.
- Production deployment-transition marker parity: Issue #730 OPEN / fail-closed. The historical concurrent mismatch has not been reproduced or explained across a deployment transition. Next valid evidence only at the next natural Main application deployment: paired before/during/after probes from Windows system-proxy and WSL2-direct paths, with deployment-specific Preview separate. No dummy deployment, forced hosted rerun, cache purge, UA blocking, infrastructure mutation or weakened assertion.
- Privacy / data-flow: Issue #787 OPEN. Source and live-page evidence confirms the EN/ZH Privacy Policy still claims inputs are not stored and only one interface preference is persisted, which conflicts with actual JSON Formatter / JSON Workspace and API Debugger behavior. This is a user-trust and policy-accuracy defect, not evidence of server-side upload.
- AdSense: Issue #196 BLOCKED / UNKNOWN pending owner-side Sites approval, ads.txt status, Policy Center / Regulatory / TCF, and Privacy & Messaging / certified CMP evidence. Do not submit a review or change ad/consent configuration.

## Bounded #787 findings reconciled

- JSON Formatter persists raw JSON and formatting preferences in browser localStorage.
- JSON Workspace persists pipeline nodes, pinned inputs and parameters in localStorage. Share links encode workflow inputs/settings into URL fragments using reversible Base64URL; state export can include inputs. Encoding is not encryption. Reset-to-default does not prove removal of the storage key.
- API Debugger has nine independent localStorage keys for method, URL, headers, body, environment, history, saved requests, assertions and collection scripts. The inspected calls have no TTL; item-count caps are not time-based retention. Clear history writes an empty array/envelope rather than proving key deletion.
- API Studio request history and collection-run history are separate stores with 30-day logical expiry and bounded item/size caps. Expiry is normalized on load, not by a background timer; clearing writes an empty envelope and leaves the key.
- JSON Workspace share links / exports, user-initiated network requests, browser-local persistence and transient in-memory processing are distinct data paths. Never conflate “not uploaded” with “not stored”.
- Provider-side logging / retention / deletion remains UNKNOWN without owner-side Cloudflare and downstream configuration evidence.
- Do not patch About, FAQ or EN/ZH legal copy piecemeal. The integrated source inventory + point-of-use disclosure + clear/reset UX + bilingual policy + regression batch remains gated by #730 and formal S1–S12 / S1′ copy clearance. Existing internal draft is NOT APPROVED FOR PUBLICATION.

## WSL boundary

- The connected yqh-core inventory contains 18 repositories; no separate WSL-named repository is identified or required.
- The documented environment is owner-local WSL2 Ubuntu 24.04. The GitHub connector can inspect/update GitHub but cannot execute the local WSL shell. No local commands, tests, benchmarks or probes are claimed in this session. Owner-run 64/64 steady-state sample remains historical owner-supplied evidence, not deployment-transition acceptance.
- Do not ask for a WSL repository URL or substitute DigImg's scoped runner. Use the documented Main WSL2 validation runbook when the owner executes local commands.

## Google guidance delta checked 2026-12-30

- Google's Dec 29, 2026 Search Central year-end recap reports product/reporting and platform changes; it does not establish a new ranking factor or require an AI-only SEO implementation.
- Current Search Central changelog continues to emphasize consistent JavaScript canonical signals (initial and rendered canonical should match; otherwise omit the initial canonical), and warns against relying on JavaScript to reverse an initial-HTML `noindex` when a page may need indexing.
- Sitemap metadata must remain truthful: only use `lastmod` for significant real changes and include a timezone offset. The current Main sitemap intentionally has no `lastmod`; do not fabricate timestamps.
- Nov 27 guidance on 404s reinforces per-URL disposition: update sitemap references for removed URLs, do not blanket-redirect unrelated 404s to the homepage, and do not block 404 URLs in robots.txt as a cleanup shortcut.
- Dec 29 Search Central Community sitemap-fetch examples describe “Couldn't fetch” as potentially pending processing, not necessarily a broken sitemap. Community replies are qualitative troubleshooting context, not official policy or DigDevBox account evidence. Do not repeatedly resubmit or mutate a correct sitemap from that label alone.
- Preserve ordinary crawlable anchors, useful task-complete tool pages, accurate status codes and initial/rendered metadata parity. No AI-only schema, `llms.txt`, forced chunking, query-fanout pages, route expansion or sitemap change is justified.

## Operating baseline and execution order

- Preserve 121 existing canonical tool routes / 26 clusters, English-first single-URL architecture, six-video integrated methodology, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard and S1–S12 / S1′ freeze.
- All tools remain free and local-first. No paywalls, subscriptions, accounts, cloud persistence or telemetry added.
- Continue Main-only. Do not begin sister-site SEO implementation.
- Keep #730 fail-closed until the natural-deployment diagnostic is available.
- Continue source-side #787 evidence/acceptance preparation without publishing protected copy or bypassing release gates.
- Keep #196 blocked until owner-side account evidence is available; affiliate / qualified-lead outreach remains NOT SENT.
- Never sell, transmit or forward tool inputs, credentials, files, API payloads, browser storage, request history or saved workspaces. Any future lead referral must be separate, optional, explicit, user-initiated, minimal, recipient/purpose-specific and revocable.

**Evidence classification:** Google documentation is normative; Search Central Community posts are qualitative; GitHub records establish repository/source state; owner-local WSL observations remain owner-supplied unless captured as reproducible evidence. This checkpoint is documentation-only and does not imply new application, Production, indexing or ranking acceptance.
