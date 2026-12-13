# DigDevBox main-site SEO constraints

Effective baseline: 2026-12-09  
Repository scope: `yqh-core/dev-tools` only  
Companion profile: `docs/seo/PROFILE.md`

These constraints are release and content safeguards. Where a fact is unknown, keep it UNKNOWN instead of inferring a convenient answer.

## Protected content and URL governance

1. Preserve the S1′ page-content freeze. Do not edit protected page titles, H1s, descriptions, body copy, FAQs, examples or other frozen editorial content until an authoritative clearance record is present in the repository.
2. Keep the frozen S1–S12 SEO baseline and S1′ scope intact; do not silently reinterpret an old plan or a passing test as clearance.
3. Do not add URLs, clone near-duplicate tool pages, create doorway pages or expand the guide directory to satisfy a numeric target. A new URL requires a distinct user task, SERP evidence, a real implemented capability, unique page value, a canonical/cluster decision and an explicit record.
4. Prefer shared technical quality, route integrity, discoverability, accessibility and product improvements that do not alter protected page copy.
5. Keep route, canonical, sitemap, robots/noindex, locale and task-cluster registries as single sources of truth. Never weaken a gate merely to make a build pass.
6. No arbitrary related links. A link must represent a genuine next step in the visitor's task. Explicit standalone tools in `src/seo/clusters.ts` have no genuine related-tool neighbours: keep their related-tools block absent rather than filling it with same-category suggestions; they remain discoverable through the tool catalogue and Sitemap.

## Locale and independent indexation

The verified current setup is English-default, single-URL delivery (`DEFAULT_LOCALE = 'en'`, `URL_LOCALIZED = false`). Chinese runtime strings and client-side language switching do not constitute a separate indexable Chinese page. Planned but disabled languages are not launch coverage.

Do not enable a locale URL scheme, add translated sitemap entries or emit reciprocal localized `hreflang` solely because translations exist. Before a separate locale can become an SEO landing-page set, require:

1. A genuinely distinct URL for each localized document, with unique translated page content that serves the same intent in that language.
2. Stable, self-referencing canonical URLs for each language; no multiple-language alternates pointing to identical HTML.
3. Complete reciprocal `hreflang` links including `x-default`, generated from a single locale/route registry.
4. The same localized URL set in prerendered output, crawlable internal links, sitemap and route validation.
5. Localized title/description/body, examples and product behavior tested in the target language; do not machine-translate protected copy or infer demand.
6. Locale-specific route, rendering, canonical, sitemap and mobile regression tests; verify with exact-head CI/Verify before release.

Until all gates pass and a separate implementation decision is recorded, keep the current single-URL English indexation boundary unchanged. An `og:locale:alternate` tag is not a substitute for localized canonical URLs or `hreflang`.

## Product claims and trust

- Never claim a feature, option, file format, browser compatibility, performance result or deployment state unless verified in source or a reproducible test.
- Describe local processing, privacy and data retention only after checking the complete data flow, including any relay, Worker, API provider or external request.
- Make unsupported-format and failure behavior explicit when it affects conversion correctness.
- Do not invent reviews, testimonials, usage counts, customer logos, backlinks, credentials, first-hand experience or competitor comparisons.
- Examples must be valid for the real implementation and should be covered by tests when material.
- A successful CI/build is not proof of production deployment, Google indexing, ranking, traffic or revenue.

## Research and measurement

- Continue from the archived research, operating model, skill, existing route/keyword registries and verified product behavior.
- Do not block useful construction work on repeated low-volume GSC/Bing/GA4 exports or repeated full-site audits. Reuse dated baselines; inspect metrics only when they answer a concrete regression or release question.
- Targeted SERP research is appropriate when a page/intent decision genuinely depends on current results. Record market, language, device, date and source.
- Do not claim search volume, keyword difficulty, CPC or traffic forecasts without an authorized source and dated evidence.
- Keep search metrics separate from task success, reuse and actual commercial outcomes.
- Never weaken analytics consent to increase measurement volume.

## Cost, external systems and publication

Prefer no-cost SEO implementation. Do not start paid SEO tools, subscriptions, paid search campaigns, bought links, paid placements, promotion or other spend. AdSense publisher revenue is distinct from paid advertising spend and remains subject to its own approval and policy gates.

The owner has explicitly delegated repository implementation and integration for this main-site SEO scope, effective 2026-12-09. This permits scoped code/documentation changes, PR creation and merging only under the repository verification rules below.

This delegation does **not** authorize:
- production deployment or publishing;
- DNS, Cloudflare, Worker, Pages or production environment changes;
- analytics/consent changes or weakening privacy controls;
- AdSense review requests or ad/account changes;
- spending money or changing another repository/site.

Those actions remain separately gated.

## All-free product and advertising boundary

- All DigDevBox products and user-facing capabilities remain free. Do not build subscriptions, Pro/Team/B2B tiers, paywalls, paid API quotas, paid downloads, paid templates, paid guides, checkout or paid entitlements.
- Google organic Search is the primary acquisition channel; it is not a publisher payment mechanism. AdSense is the intended revenue channel on properties that independently pass owner-side approval and applicable policies.
- Do not add ad inventory, Auto ads changes or consent/CMP behavior without a property-specific evidence and release gate. Ads must remain clearly separate from tool controls and results.
- Prior paid feature hypotheses in the main-site commercialization record, DigImg Pro plans, API Studio B2B plans, JSON Workspace continuity and Blueprint Atlas paid delivery are superseded by the 2026-12-13 owner decision. Keep legal/rights, security, privacy and release checks intact.
- Public About / FAQ / Privacy copy remains held by S1′ until explicit clearance and a complete active data-flow inventory.

[All-free Google Search / AdSense model](commercialization/free-first-google-search-adsense-model-2026-12-13.md)

## Repository integration rules

1. Work in cohesive batches; update relevant documentation and the existing Issue #64 progress record.
2. Run the repository's required CI and independent Verify workflows on the exact PR head.
3. Merge only when both exact-head workflows have completed successfully and GitHub reports the PR is mergeable.
4. Re-fetch the PR immediately before merge and use the exact expected head SHA. Prefer squash integration for a cohesive batch.
5. Do not force-push, force-merge, bypass validation or merge stale stacked branches. Reconcile a branch onto current main and re-run exact-head checks instead.
6. After merge, verify the resulting main commit and its push-triggered CI/Verify. Report pending checks as pending, not as success.
7. Production release readiness is a separate decision; do not deploy merely because CI and Verify are green.

## Completion standard

A task is complete only when its code/document changes, relevant tests, exact-head CI/Verify evidence, repository progress record and remaining risks are accurately recorded. A plan, passing unit test alone, merged PR without post-merge checks, or green build is not a substitute for the next required gate.
