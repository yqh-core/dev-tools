# DigDevBox Main SEO execution checkpoint — 2026-12-29 05:00 +08

## Scope and exclusions
- Main site only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data accessed or used.
- All user-facing tools remain free and browser-local where currently specified. S1–S12 / S1′, route, title, H1, metadata and public-copy freezes remain intact.
- No Production, Cloudflare, DNS, Worker, secrets, billing, consent, AdSense, analytics, Runner or workflow configuration changes.

## Current repository state
- Main HEAD: `8f87ff86a1d410727ce64a23bfd9b7716f62875f` (PR #717, documentation-only P0-I KEEP decision).
- PR #716 and PR #717 are merged; latest Main CI #52383804015 and Verify #52383803942 both SUCCESS.
- Accepted Production application marker remains `b682438a83d03ab97f7ee9c9743ce983a74689f6`. The documentation-only Main commits do not imply a new application deployment.

## Completed batches
- P0-G Basic Auth Generator: PR #704 merged; UTF-8 Requests example includes the RFC 7617 server-charset caveat.
- P0-H Outlook Safe Links whole-message extraction: Issue #698 implemented and merged by PR #712 at `97407954a1c931e4ce309a97db806a9943548a5e`.
  - Exact-head CI #52380914317 and Verify #52380914389: SUCCESS.
  - Post-merge Main push CI #52383491665 and Verify #52383491678: SUCCESS.
  - Implementation remains on existing `/safelink-decoder/`; inert text only, no HTML execution/network/navigation/telemetry, strict Outlook host validation, source order/duplicates/positions, bounded input and candidates, keyboard/clipboard/responsive coverage.
- P0-I Percentage Calculator: KEEP. Seven task modes, batch/sequential workflows, worked explanations, privacy and responsive/keyboard coverage already address the verified task gaps. No code or frozen-copy change justified.

## Release gate still open
- Post-deploy SEO Smoke #52383576549: IN_PROGRESS at 04:59 +08; homepage visual capture job remained in progress. Other smoke checks shown in the job report had completed successfully.
- SEO Production Crawl #52383576636: IN_PROGRESS at 04:59 +08; polite production crawl still running.
- These runs target P0-H merge SHA `97407954a1c931e4ce309a97db806a9943548a5e`. Do not dispatch duplicate runs, claim Production acceptance, or begin another product-code batch until both runs reach terminal success and the deployed marker is reconciled.
- No new deployment, Google indexing, ranking, traffic or revenue outcome is claimed.

## Next bounded work
1. Recheck the two existing post-deploy runs to terminal state; inspect artifacts and marker parity. Do not repeat completed checks.
2. After release gates close, reassess Issue #664 (Regex Tester sticky `y` flag) against current Main. The source still exposes `g/i/m/s/u/v` controls but not `y`; keep it a separate existing-route improvement. Preserve Worker isolation, 300 ms timeout/recovery, `u/v` exclusivity, zero-width global/sticky termination, keyboard/mobile tests and frozen public copy.
3. Continue the existing batch plan only after the single active product batch is fully accepted. No new URL or keyword-variant page is implied.

## WSL environment boundary
- The connected GitHub inventory contains 18 `yqh-core` repositories; an owner-scoped repository search for `wsl` returned no standalone open-source WSL repository.
- The separately described WSL project is not identified. Require its exact GitHub URL before inspection or use.
- `yqh-core/digimg` and its private DigImg runner remain DigImg-only. Do not reuse it, migrate runners, or reroute workflows.
- Local WSL can supplement builds/tests/browser checks after its repository, license, scripts, toolchain and artifact handling are verified. It cannot bypass GitHub API/service limits or create GitHub required checks.

## Google Search Central guidance checked
- Google Search Central's December 2026 updates: Dec 7 sitemap guidance clarifies W3C Datetime/time-zone requirements for `lastmod` and manual XML quote handling; Dec 2 consolidates AI-features guidance into the AI optimization guide. The forum/Q&A Fresh Data update and explicit-video guidance are not applicable to this developer-tool site.
- Existing implementation rule remains: do not add sitemap `lastmod` unless a reliable per-URL significant-content timestamp exists; do not use build/deploy time as a proxy. Keep standard crawlable links, consistent canonical signals, initial-HTML indexability and useful original task content.
- JavaScript canonical/noindex clarifications in Google's documentation update log are dated Dec 17/15 **2025**, not 2026. Do not mislabel these as 2026 updates.
- Sources:
  - https://developers.google.com/search/updates
  - https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
  - https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
  - https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
  - https://developers.google.com/search/docs/crawling-indexing/links-crawlable

## Commercialization boundary
- Keep all tools and features free. Organic Search remains the primary acquisition channel.
- Future affiliate/referral/qualified-lead partnerships must be relevant, disclosed and privacy-ready.
- Lead referrals must be a separate, optional, explicit, user-initiated flow that discloses recipient, purpose, fields, retention and deletion controls.
- Never sell, forward or repurpose text, code, JSON, URLs containing secrets, credentials, tokens, files or any other payload submitted to free tools.
- Do not apply to partners or send application emails until the site's audience and partner fit can be truthfully described. No monetization change is included here.
