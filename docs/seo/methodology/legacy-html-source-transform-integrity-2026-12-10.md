# Legacy HTML metadata and URL transform integrity — 2026-12-10

## Decision

Correct the existing build-time transforms for the retained legacy archive so canonical, Open Graph URL, robots and absolute-host changes operate on actual HTML elements rather than matching markup-like strings anywhere in a document.

This is a build-time technical SEO correction for existing legacy URLs only. It does not create or remove pages, change their canonical targets or indexation policy, or alter the new main-site route set.

## Verified source gap

Main's `scripts/legacy-canonical.mjs` used whole-document `replaceAll` and regular expressions to:
- rewrite every occurrence of the apex absolute host, including examples inside comments, scripts, styles and visible text;
- detect a legacy tool notice by the literal substring `dd-toolnotice` and extract its link with attribute-order-dependent regular expressions;
- find/replace canonical and OG URL markup without proving that the match was a real element in the document head.

Main's `scripts/legacy-noindex.mjs` used a whole-document robots-meta regular expression and a first-match `</head>` replacement. A sample or fake tag in a comment or raw-text element could be mistaken for live robots metadata.

The existing scanner on Main already models ordinary `text/html` parsing with scripting enabled, including `noscript` as raw text. This branch extends that scanner with exact source-offset start/end tag records while preserving that behavior.

## Change

- Add exact start-tag and end-tag records with UTF-16 source offsets; preserve the current comment, raw-text, `noscript` and inert-template exclusions.
- Add exact attribute value spans so a host rewrite changes the actual `href` value, not an `href=`-looking string inside another quoted attribute.
- Normalize real canonical and `og:url` elements in the unique real `head`; collapse duplicates, insert missing tags, preserve unrelated bytes and fail closed for missing/ambiguous head structures or unsafe canonical targets.
- Detect the actual `dd-toolnotice` element and its nested real anchor; verify the extracted route against the registered main-site route set before deriving the target.
- Normalize exactly one real `robots` meta to `noindex, follow`; preserve fake examples; fail closed for a missing or ambiguous head.
- Add adversarial tests for comments, scripts, styles, templates, `noscript`, attribute-order variations, lookalikes, duplicates, safe targets and idempotency.
- Update the SEO Growth Engineering Skill to require offset-based actual-element source transforms.

## Release and content boundaries

This branch changes build-time legacy HTML output when the existing scripts run. It is therefore **release-held** even after exact-head CI/Verify succeeds. Do not merge to Main or trigger a Production build/deploy without the separate Production publication decision in `docs/seo/CONSTRAINTS.md`.

No new URL, page/guide content, title, H1, description, keyword map, canonical target, robots/noindex policy, Sitemap membership, locale, analytics/consent, DNS/Cloudflare setting, AdSense action or paid spend is included. The intended canonical destinations and legacy noindex policy remain unchanged.

No traffic, Search Console, GA4, ranking or search-performance data was accessed.