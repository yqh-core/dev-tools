# Changelog

## 1.0.6 knowledge addendum — 2026-12-31
- Add the 2026-11-24 Search Central ranking-principles documentation and 2026-12-01 page revision to the dynamic rules.
- Clarify that Google describes usefulness across classic Search and generative AI result experiences without a preferred result type; this is not a deterministic ranking formula or a new technical requirement.
- Translate the principle into existing-route product acceptance: correct task completion, edge cases, actionable errors, recovery, accessibility and truthful data-flow disclosure. Reject invented E-E-A-T scores, word-count targets, AI-only SEO layers and route/query fan-out.
- Knowledge/documentation-only update. No traffic/Search Console data, app source, page copy, route, metadata, indexability, Production or partner settings changed.


## 1.0.6 — 2026-12-29
- Recheck the Google Search Central December 2026 changelog through Dec 11 and record applicability: Dec 7 Sitemap lastmod timezone/valid XML is relevant; Dec 11 forum/Q&A UGC eligibility and Dec 9 explicit-video-file guidance do not apply to the current DigDevBox product; Dec 2 AI documentation consolidation reinforces ordinary people-first SEO.
- Add Dec 25–27 Search Central Community examples about sitemap discovery, referring-page links, live-test vs stored-inspection differences and crawled-not-indexed selection, explicitly classifying them as anecdotal rather than Google policy or site-specific diagnosis.
- Preserve the six-video integrated methodology, evidence hierarchy, Main-only scope, no-thin-page rule, existing route/keyword/cluster architecture and no-traffic-inspection constraint.
- Documentation/knowledge-only revision. No GSC, analytics, traffic, rankings or revenue reports accessed; no site route, page copy, canonical, robots, Sitemap output, app code or Production setting changed.

## 1.0.5 — 2026-12-28
- Recheck Google Search Central updates through December 28 and add current guidance on Sitemap lastmod W3C Datetime/timezone and significant-change semantics, 404/410 handling, removed URLs, and AI Search documentation consolidation.
- Add a dated Search Central Community field-signal section, clearly labeling Product Expert/forum comments as qualitative and non-authoritative; do not repeat user traffic counts or treat anecdotes as policy.
- Add DigDevBox-specific rules: preserve truthful generated Sitemap timestamps, keep removed URLs as real 404/410 without homepage redirects or robots blocking, and improve existing tool-page task value rather than query-fanout or scaled page expansion.
- Add evaluation cases T17–T20 for 404/410, Sitemap lastmod, AI Search/scaled-content guidance and forum-evidence boundaries.
- Documentation/knowledge-only revision. No GSC, analytics, traffic, rankings or revenue reports accessed; no site route, page copy, canonical, robots, Sitemap output, app code or Production setting changed.

## 1.0.4 — 2026-12-17
- Add Google Search Central's December 15 JavaScript/noindex clarification: an indexable page must not rely on JavaScript to remove a source-level `noindex`; preserve intentional app-shell noindex as a separate indexation decision.
- Add the December 17 JavaScript canonical rule: keep source and rendered canonical URLs identical, or omit the source canonical when it genuinely cannot be supplied before rendering; align redirects, internal links and Sitemap signals.
- Record Google's 2025-12-09 clarification that smaller core updates can occur continuously; do not wait for named updates or attribute changes to update timing without evidence.
- Add test cases for source/rendered canonical parity, exactly-one canonical, noindex source behavior and cross-signal consistency. Link the DigDevBox regression added in PR #613.
- Validation scope: knowledge/evaluation documentation only. No site route, page copy, canonical, robots, Sitemap, app code, account, consent or Production setting is changed by this Skill revision.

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
Initial portable master Skill: six modules, templates, evidence rules, site isolation, adapters and acceptance tests.
