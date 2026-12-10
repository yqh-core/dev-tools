# Changelog

## 1.0.3 — 2026-12-09
- Require offset-based actual-element parsing for source-HTML transformations, not only read-only generated-HTML validation.
- Require preservation of comments, raw-text examples and inert templates; exact-attribute matching; idempotency; and fail-closed handling of ambiguous head structure.
- Add DigDevBox implementation guidance for normalizing legacy robots, canonical and Open Graph metadata without rewriting code/documentation examples.
- Validation: exact-head CI/Verify and generated-HTML legacy noindex/canonical build gates required; no page copy, canonical target, robots policy, Sitemap membership or production deployment change is implied by this Skill revision.

## 1.0.2 — 2026-12-09
- Add generated-HTML assertion integrity requirements: actual start elements, exact attribute names, and exclusion of comments, raw-text and inert template content.
- Add adversarial cases for fake metadata/links and attribute lookalikes so false-positive fixtures cannot satisfy or trigger crawl/indexability gates.
- Record the reusable lesson from the DigDevBox route/link/Sitemap/structured-data gate review; no current page content, routes, metadata, or production behavior is changed by this Skill update.
- Validation: documentation-only diff; exact-head CI and Verify required; integration remains subject to repository docs-only classifier and Main post-merge checks.

## 1.0.1 — 2026-12-09
- Require the DigDevBox main-site `PROFILE.md` and `CONSTRAINTS.md` as mandatory entry points before planning or implementation.
- Clarify that authorization for repository work, integration, production release, paid services and protected content are distinct action scopes.
- Add an explicit site profile/source-of-truth map and a durable, repository-specific constraints register; no change to the six skill modules' research or evidence standards.
- Validation: exact-path documentation references reviewed; profile, constraints and Skill index links checked in the documentation PR. Exact-head CI and Verify tracked in PR #428.

## 1.0.0 — 2026-11-29
Initial portable master skill, six modules, templates, evidence rules, site isolation, DigDevBox constraints, adapters and acceptance tests.
