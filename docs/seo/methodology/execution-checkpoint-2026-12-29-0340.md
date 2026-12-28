# DigDevBox Main SEO execution checkpoint — 2026-12-29 03:40 +08

## Scope and exclusions
- Implementation scope: DigDevBox Main only, `yqh-core/dev-tools` / `https://www.digdevbox.com/`. Other site SEO implementation remains deferred until the Main quality loop is closed.
- No GSC, GA4, Bing performance, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data was accessed.
- All user-facing tools remain free and browser/local-first. Never sell, transmit, forward or monetize free-tool inputs, credentials, pasted messages or files.
- Preserve S1–S12 / S1′ freezes, existing route architecture, keyword map, title/H1/meta locks, canonical, robots, Sitemap and locale boundaries. No thin-page expansion or new URL.
- No Production, DNS, Cloudflare, Worker, billing, runner, secret or workflow configuration change was made.

## Current GitHub state
- Main application merge: P0-G Basic Auth Generator PR #704 merged as `764aa41ef1290418c2751561dbf3d3df1b588a33`.
- PR #704 exact-head CI #52366874811 and Verify #52366874850 both completed SUCCESS before merge. The patch changes only the existing Basic Auth service, unit test and E2E test.
- The Python Requests example now builds the Basic Authorization header explicitly from UTF-8 bytes/Base64, keeps credentials in environment variables, and preserves the RFC 7617 optional `charset="UTF-8"` interoperability caveat. No live request execution, credential storage/transmission, cloud processing or telemetry was added.
- Main push CI #52369646047 and Verify #52369645743 are still IN_PROGRESS at this checkpoint. Verify's docs-only classifier passed; Main validation is running the curated Chromium cohort; API Studio validation is correctly skipped. CI has passed dependency install and is running lint. Do not claim Main post-merge acceptance until both are terminal SUCCESS.
- The temporary duplicate transplant PR #708 was closed unmerged after #704 merged; its checks are not acceptance evidence.
- Batch 0 / Issue #622 remains closed within its scoped technical acceptance. P0-F Regex Tester PR #682 remains merged.
- Accepted Production application marker remains `b682438a83d03ab97f7ee9c9743ce983a74689f6`; a Main merge alone does not establish Production deployment or a new Production marker.

## P0-H next candidate — Outlook Safe Links whole-message extraction
- Existing `/safelink-decoder` already validates Outlook Safe Links host/protocol/destination, unwraps up to five nested wrappers, isolates per-row errors, copies successful URLs and proves that neither wrappers nor decoded destinations are fetched.
- The evidence-backed user pain point is manual extraction: some competing workflows accept a copied email body/raw source, while DigDevBox currently expects one URL per line.
- Keep the existing batch and single-link workflows. Evaluate a separate opt-in whole-message extraction path only after Main push CI/Verify are terminal and this handoff is current.
- Treat pasted email/HTML source strictly as inert text. No DOMParser, innerHTML, active HTML rendering, remote resources, fetch, redirect following, navigation, reputation lookup or third-party API.
- Extract only candidates that pass the existing exact Outlook-host and HTTPS validation. Preserve order, occurrence identity, original offset, line and column; do not silently deduplicate.
- Handle prose punctuation and HTML `&amp;` carefully; preserve actual URL data. Enforce explicit size and link-count bounds with visible recoverable errors, never silent truncation.
- Keep decoded destinations inert text, not clickable by default. Preserve the warning that decoding reveals a URL only, not a safety/reputation verdict and not a replacement for Microsoft Safe Links.
- Acceptance includes plain text, raw HTML source, quoted/forwarded mail, multiple URLs on one line, punctuation, duplicate occurrences, nested wrappers, malformed/oversized input, offsets, 320/390px, keyboard/screen-reader, copy feedback and zero outbound requests.
- No new route, title/H1/meta, canonical, Sitemap or locale change; preserve S1–S12 / S1′ boundaries.

## SEO method and Google guidance
- Continue the six-video integrated methodology: user task → SERP/competitor evidence → verified product truth → intent/URL mapping → build/fix → On-Page and technical QA → exact-SHA acceptance → durable documentation.
- Google Search Central updates: JavaScript canonical parity clarification (2025-12-17); initial `noindex` and JavaScript clarification (2025-12-15); Sitemap `lastmod` / XML guidance update (2026-12-07). Keep original and rendered canonical signals aligned; do not put initial `noindex` on pages intended to be indexed; use accurate `lastmod` only for significant changes.
- Recent Search Central Community threads are anecdotal but reinforce checking crawled HTML rather than only live tests, ensuring important internal links are real crawlable anchors, and avoiding repeated sitemap submissions or routine indexing requests. These are not ranking rules.
- Sitemaps aid discovery but do not guarantee crawling or indexing. Technical HTTP/crawl passes are not Google indexation/ranking evidence.

## WSL and commercialization boundaries
- The separate open-source WSL environment is still not identifiable in the connected 18-repository inventory. Do not infer its identity from private `yqh-core/digimg`, reuse its repository-scoped runner, or change runner routing. Exact repository URL is required before inspecting its license, scripts, least-privilege model, secrets, lifecycle, test/browser support and artifacts.
- WSL can supplement exact-SHA local validation but does not create GitHub required checks or bypass GitHub API/service limits. Public `dev-tools` standard hosted runners and self-hosted runners are free under current GitHub billing documentation; investigate the specific constrained resource before changing architecture.
- All products stay free. Future affiliate/referral/qualified-lead programs require relevant partner fit, vetting, transparent commercial disclosure and privacy readiness. Any lead submission must be separate, optional, user-initiated and disclose recipient, purpose and fields. Never sell or forward free-tool inputs.
- AdSense Issue #196 remains BLOCKED / UNKNOWN; no review request, account or ad-setting change was made.

## References
- Six-video methodology: `six-video-integrated-methodology-v1.0.md`
- SEO operating skill: `../skill/SKILL.md`
- Google Search documentation updates: https://developers.google.com/search/updates
- JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Google SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- GitHub Actions billing: https://docs.github.com/en/billing/concepts/product-billing/github-actions
- Community threads: https://support.google.com/webmasters/thread/481143345/ ; https://support.google.com/webmasters/thread/481090923/ ; https://support.google.com/webmasters/thread/465917983/ ; https://support.google.com/webmasters/thread/477379359/
