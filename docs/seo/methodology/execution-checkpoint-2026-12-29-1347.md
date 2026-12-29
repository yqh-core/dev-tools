# DigDevBox Main SEO execution checkpoint — 2026-12-29 13:47 +08

## Scope and operating boundaries

- Main site only: `yqh-core/dev-tools` / https://www.digdevbox.com/.
- Continue the six-video integrated methodology, SEO Growth Engineering Skill v1.0, Operating Model v1.1, S1–S12 / S1′ freeze, existing route/keyword/cluster architecture and no-thin-pages rule.
- All tools remain free and local-first. Do not sell, transmit or forward tool inputs.
- No GSC, GA4, traffic, clicks, impressions, rankings, search-volume, ad-performance or revenue data accessed.
- No partner applications or outreach sent. Lead referrals must later be separate, optional, user-initiated, minimal, recipient/purpose/fields disclosed and revocable.

## GitHub state

- Current Main HEAD: `c9357a8bd8b68c1bbeec7aa24a7f0a6cb7e6c461`, squash merge of documentation-only PR #766.
- PR #766 exact-head Verify #52458455108 and CI #52458455137: SUCCESS.
- PR #766 changed only `docs/seo/README.md`, `docs/seo/main-site-plan/BATCH-PLAN.md`, and the dated execution checkpoint. It did not change application source, public copy, routes, metadata, canonical, sitemap, robots, Production or infrastructure.
- Application-source baseline remains `08f6e9c8cce8a3ee1255dc0ad0dd506180e4779a`; documentation commits must not be confused with the deployed application marker.

## Independent acceptance gates

| Gate | State | Evidence / limit |
|---|---|---|
| Production crawl | PASS | Run #52406662096: 260/260 in-scope URLs HTTP 200; zero 404, redirect-hop or transport errors; 26 out-of-scope skipped. |
| Homepage Production visual | CLOSED | Issue #627: 8/8 across 320×740, 360×800, 390×844 and 1440×900. |
| Googlebot/browser Production build-marker parity | OPEN / fail-closed | Issue #730; historical concurrent mismatch remains unexplained. |
| WSL2 steady-state sample | Supporting evidence only | Owner-supplied 64/64 HTTP 200; not deployment-transition proof or a GitHub check. |

## WSL2 execution boundary

- Main's local runbook: `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`.
- The runbook uses exact-SHA checkout, Node 22.16.0, pnpm 9.11.0, frozen install, lint, Relay checks, unit tests, typecheck, example coverage, SEO crawl-gate self-test, build and the curated Main Verify Playwright cohort.
- Keep the clone in the WSL Linux filesystem, refuse dirty worktrees, and preserve exact logs. Do not register or repurpose a runner, alter workflows/secrets/billing, or reuse DigImg's repository-scoped runner.
- The connected GitHub integration cannot execute the owner's local WSL shell. No local WSL command is claimed as executed by this session. The connected repository inventory has 18 repositories and no separate WSL-named repository; the exact external repository URL/name is needed before its source can be inspected.

## Issue #730 — only valid next diagnostic

At the next naturally occurring Main application deployment, capture paired before/during/after Production marker observations from Windows system-proxy and WSL2 direct paths. Record UTC, user agent, status, final URL, build SHA, body length/hash, CF-Ray, cache headers and response time; establish convergence over a defined stable interval. Keep deployment-specific Preview separate.

Do not create a dummy deployment, rerun hosted Actions merely to reproduce the issue, purge cache, mutate Cloudflare/Pages/DNS, change user-agent behavior or weaken assertions. The issue remains OPEN until reproducible evidence closes the gate.

## Current Google Search guidance

Checked 2026-12-29 against the official Search Central documentation:
- Initial HTML `noindex` must not be used on a page intended for indexing with an expectation that JavaScript will reverse it.
- Keep original and rendered canonical signals consistent.
- Use real crawlable contextual anchors and useful pre-rendered page content.
- Sitemap `lastmod` must be accurate and include a timezone offset; update only for material changes.
- HTTP 200 and sitemap inclusion do not guarantee indexing.
- The AI documentation consolidation is not a separate ranking shortcut; do not create AI-only pages, bulk query-fan-out content or special AI schema as a ranking tactic.

Official sources: https://developers.google.com/search/updates ; https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide ; https://developers.google.com/search/docs/essentials/spam-policies

Recent Search Central Community threads on similar utility pages reinforce the distinction between discovery and indexing, but Product Expert replies are anecdotal, not ranking rules. Preserve task-specific usefulness, original examples, visible explanations, precise error guidance, privacy clarity and crawlable internal discovery. Do not expand near-duplicate URLs.

## Commercialization readiness

- All tools stay free and local-first.
- AdSense Issue #196 remains BLOCKED / UNKNOWN pending owner-side Sites, Policy Center and certified CMP/privacy evidence.
- Future advertising/affiliate/lead referrals remain a separate readiness track. Never forward tool inputs; any later referral must be explicitly disclosed and user-initiated.
- No partner application, outreach or commercial commitment was made.

## Next order

1. Close Issue #730 with the next naturally occurring deployment's paired marker evidence.
2. Once closed, select one source-backed defect in an existing canonical route and complete its product-fact, UX, SEO, test and release loop.
3. Only after Main's closure, resume sister-site SEO sequencing. Do not repeat already merged work or create thin/near-duplicate pages.

This checkpoint is documentation only. It does not claim new Production acceptance, Google indexing, ranking, traffic, conversion or revenue outcomes.
