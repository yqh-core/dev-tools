# DigDevBox SEO next-execution backlog

Baseline: 2026-12-08  
Parent review: methodology/digdevbox-global-review-2026-12-08.md  
Status: proposed, not execution authorization.

This backlog reuses the existing repository issues. It is not intended to replace Issues #57, #58, #59 or #64.

## Track A — Re-establish current measurement truth

| Order | Work | Evidence/input | Completion condition |
|---|---|---|---|
| A1 | Pull current GSC 28/90-day reports and previous-period comparisons | Domain/property scope, query/page/country/device | Dated export with scope, aggregation caveats and extraction timestamp |
| A2 | Pull current Bing Webmaster query/page evidence | Same reporting window where available | Candidate page/query pairs identified without claiming cross-engine equivalence |
| A3 | Check new Search Console AI reporting views | AI clicks/CTR, AI query groups and impression share if surfaced | Property-level availability recorded; absence is not interpreted as zero |
| A4 | Refresh index coverage and exact URL examples | Page indexing report + URL Inspection/live tests | Each still-relevant URL is classified by intended state and current evidence |
| A5 | Verify analytics/event pipeline | Consent behavior, production environment, event definitions and delivery | Documented limits and a trustworthy tool_start → tool_success funnel where instrumented |

Do not start with a broad SEO code audit while this baseline is missing.

## Track B — Reconcile the technical inventory

| Order | Work | Completion condition |
|---|---|---|
| B1 | Derive tool/static/guide/app/redirect route counts from source registries | One deterministic count report |
| B2 | Compare the registry report with built sitemap and homepage displayed count | Values and definitions are consistent or explicitly explained |
| B3 | Correct stale comments in build scripts only after B1/B2 | Narrow source-only change; no page output changes |
| B4 | Reconcile Issue #58/#59 URL-level findings | Only evidenced URL changes; intentional exclusions retained |

## Track C — Improve existing landing pages

Choose a small batch only after Track A data confirms the opportunities. Candidate set from the November evidence, not a current priority ranking:
- Percentage Calculator: verify current snippet/query performance after the seven-mode production release.
- Basic Auth Generator and Safe Links Decoder: refresh Bing queries and current snippets before any edit.
- Numeronym Generator, ETA Calculator, Text Statistics and IP Locator: rerank from current query/page data.
- Regex Tester, JSON Formatter/Workspace, JWT/Auth and API testing: match the real query family to the actual product workflow.

For every page, require product-fact lock, SERP evidence, one canonical target, tested examples, limitations/privacy, contextual internal links, event definition and release gate.

## Track D — Editorial assets and authority

- Forge Notes: retain guides only where the guide answers an independent task, has examples/troubleshooting or original tests, and connects to a relevant tool.
- DigImg: strengthen reproducible compression comparisons with explicit image corpus, settings, byte counts, SSIM method and scope.
- Main tools: consider public documentation, API examples and workflow references only when a useful working asset exists.
- Community: contribute genuinely useful answers; no mass posting or paid/automated links.

## Track E — International readiness

Geek Typing remains technical-health-only for the US/EU growth plan until English content, page metadata, locale routing, canonical/hreflang and the product UX are complete. Do not roll out additional languages based only on translated keyword lists.

## Stop conditions

- No real task or SERP support → NO_BUILD.
- Product does not support the promise → improve product before SEO copy.
- Existing URL already serves the intent → update/merge before creating another.
- GSC totals without URL detail → do not perform bulk indexation changes.
- Events are not consent-compliant or verifiable → do not use them as a growth KPI.
- No fresh measurement → do not present historical rankings or clicks as current.

## Cadence

Run A first, then B where count drift is verified. Track C should be a bounded batch, not a sitewide rewrite. Track D and E remain selective and evidence-gated.
