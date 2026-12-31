# DigDevBox Main SEO continuation checkpoint — 2027-01-01

> Scope: `yqh-core/dev-tools` / `https://www.digdevbox.com/` only. This is a documentation checkpoint, not a claim of a new application deployment, Production acceptance, Google indexing, traffic growth, or revenue.

## Operating constraints

- Keep DigDevBox Main as the only active SEO construction target; queue sister sites.
- Do not access or report GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance, or revenue.
- Preserve the six-video integrated methodology v1.0, SEO Growth Engineering Skill v1.0.6, 121 canonical routes / 26 keyword clusters / 116 primary keyword records + 5 aliases, 30% guide-novelty safeguard, English-first single-URL architecture, S1–S12 / S1′ copy freeze, and all-free/local-first product model.
- No mass route expansion, thin content, AI-only SEO layer, `llms.txt` workstream, repeated unchanged sitemap submission, or premature partner/advertiser data transfer.
- Use PR-based, evidence-backed changes. Do not dispatch Actions merely to reproduce a transient issue or consume blocked hosted-runner/billing capacity.

## Revalidated method

The six-video methodology remains a six-stage operating loop:

1. Research user needs and jobs-to-be-done.
2. Validate intent and page formats against actual SERPs.
3. Cluster related queries and map each cluster to one canonical target URL.
4. Build or improve a page/tool that completes the user task with demonstrable value.
5. Validate discovery, crawl, render, canonicalization, indexing eligibility, accessibility, and technical delivery.
6. Iterate using reliable quality evidence and user feedback; update, consolidate, or retire pages when justified.

The practical output is not a larger keyword list. It is a defensible page-to-task mapping, accurate product claims, useful task completion, and a reproducible technical release gate.

## Live issue status

### P0 — Issue #730: Production build-marker parity

- Production Crawl previously passed 260/260 URLs (run #52406662096).
- Homepage visual acceptance is closed separately (Issue #627; 8/8 baseline cases across the recorded viewports).
- The remaining independent Production marker-parity gate is OPEN and fail-closed. A historical concurrent Googlebot/browser pair briefly returned different build markers; immediate sequential probes converged, and a bounded owner-supplied WSL2 steady-state sample passed 64/64. Neither proves parity during a deployment transition.
- Next valid evidence opportunity is the next natural Main application deployment: paired before/during/after probes from Windows proxy and direct WSL2, recording UTC time, user agent, status, final URL, build SHA, body length/hash, CF-Ray, cache headers, and response time. Keep Preview evidence separate.
- Do not trigger a dummy deployment, rerun hosted Actions for reproduction, weaken assertions, purge cache, or change Cloudflare/Pages/DNS/Production settings based on the unreproduced observation.

### P0 — Issue #787: privacy and product-truth reconciliation

One integrated remediation batch is still required. The known inventory now includes:

- JSON Formatter: raw JSON, indent size, and sort preference persist in browser localStorage; JSON5 input is accepted and keys are recursively sorted by default, while Production copy currently claims comments are rejected and order is preserved.
- JSON Workspace: workflow nodes and pinned inputs persist locally; workflow state/share exports include inputs using reversible Base64URL encoding; storage is not cloud-synced or encrypted.
- API Debugger: request method/URL/headers/body, environments (including values marked Secret), history, saved requests, assertions, and collection scripts persist in localStorage. Secret masking is not encryption; raw credentials may remain in plaintext browser storage. Explicit relay/network requests are a separate data path.
- API Debugger to JSON Workspace handoff: `digdevbox:ws-handoff` is a one-time localStorage key and must be included in cleanup/recovery tests.
- Analytics consent: reconcile the GA4 consent-gated integration with policy wording without accessing analytics reports or changing consent settings.
- Production page footers and policy summaries need source-to-rendered-output consistency, particularly where generic local-processing copy could obscure a first-party relay path.

Required one-batch acceptance: complete source inventory; EN/ZH policy accuracy; adjacent point-of-use disclosure; clear/reset controls for each persisted data family; explicit network-vs-local distinction; regression tests that detect new/renamed persistence keys and compare policy claims to source behavior. Preserve S1–S12 / S1′ and the formal-copy/release gate; do not publish piecemeal legal copy changes.

### P1 — Issue #196: AdSense / consent evidence

Remain BLOCKED / UNKNOWN pending owner-side evidence from AdSense Sites, Policy Center, and Privacy & Messaging / certified-CMP status. Do not submit/re-submit an application or alter consent settings without the required evidence and clearance. The all-free model does not justify collecting or sharing tool inputs.

## WSL environment identity

The connected GitHub inventory contains 18 `yqh-core` repositories and does not currently expose a separately identifiable open-source WSL environment repository. The Main runbook is `docs/operations/WSL2_MAIN_SITE_LOCAL_VALIDATION.md`; `digimg-wsl2` is DigImg-scoped and must not be treated as a shared Main runner. The GitHub connector cannot execute the owner's local WSL shell. Therefore this checkpoint makes no claim of local WSL execution or quota bypass.

## Current Google guidance incorporated (checked 2027-01-01)

- [Google Search documentation updates](https://developers.google.com/search/updates): December 7, 2026 guidance reiterates W3C Datetime requirements for sitemap `lastmod` values when a time is included (include a timezone offset), accurate significant-change timestamps, and XML correctness. The December 2 AI optimization consolidation does not create a requirement for a separate AI-only SEO layer.
- [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap): Google uses `lastmod` only when consistently and verifiably accurate; `priority` and `changefreq` are ignored. Keep canonical URLs only and do not touch timestamps for cosmetic changes.
- [Troubleshoot crawling errors](https://developers.google.cn/search/docs/crawling-indexing/troubleshoot-crawling-errors): sitemaps are suggestions, not guarantees; standard crawlable links, stable responses, correct redirects/status codes, and useful page content remain important. Repeated submission of unchanged sitemaps is not a substitute for internal discovery or quality.
- [Google Search Central Community sitemap guidance](https://support.google.com/webmasters/community-guide/330782734): community guidance is consistent with treating sitemaps as a discovery aid and prioritizing internal links and content. Treat community posts as practitioner guidance, not a ranking guarantee.
- [Google Search Central blog](https://developers.google.com/search/blog/): December 1 AI-search guidance is not a mandate to create AI-only pages or special markup. Continue to make existing pages crawlable, useful, original, and attributable.

## Next execution sequence

1. Keep #730 fail-closed; collect the deployment-transition evidence only at the next natural Main app deployment.
2. Prepare the #787 integrated source/policy/UX/test batch and formally reconcile the copy-freeze/release gate before changing public legal copy.
3. Keep #196 blocked until owner-side publisher and certified-CMP evidence is available.
4. After those gates, choose one existing high-value route for a bounded task-completion improvement, with SERP evidence, competitor pain-point research, source-level product verification, and an explicit acceptance test. Do not add a new route unless the existing route map proves a distinct unmet intent.
5. Keep all sister-site SEO work queued until Main closeout.

## Monetization boundary

Keep all tools free. Future monetization may be evaluated as clearly disclosed affiliate recommendations, advertising, or optional lead referrals only after the relevant page has a genuine user need and legal/privacy consent requirements are met. Never sell, forward, or use tool inputs, credentials, files, API payloads, localStorage contents, or request history as leads. A lead must be separate, optional, user-initiated, minimal, revocable, and explicit about recipient and purpose. Partner outreach remains unsent and no tracking/lead form is live.
