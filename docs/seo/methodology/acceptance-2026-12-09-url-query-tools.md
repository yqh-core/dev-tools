# URL query tools — browser acceptance record

Date: 2026-12-09  
Reconciled base Main: `675450ca6d7d87ed9470cd180897c3e5052ed739`  
Scope: existing DigDevBox main-site routes only

## Source evidence

- `src/tools/url-parser/url-parser.vue` uses the platform `URL` and `URLSearchParams` APIs.
- The previous display projection used `Object.fromEntries(searchParams.entries())`. That collapses repeated names into one object property; for example, `tag=alpha&tag=beta` could display only the later value.
- The correction iterates the ordered entry pairs directly and uses the entry index in each row key, preserving each occurrence without changing the platform URL parsing semantics.
- `src/tools/json-to-get-params/json-to-get-params.vue` supports nested object/array flattening and reverse bracket-path assignment, with visible feedback for malformed percent escapes.

## Browser acceptance

| Existing tool | Checks |
|---|---|
| URL Parser | Protocol, username, password, hostname, port, path and query fields; repeated query values; invalid URL clears parsed output; valid-input recovery; 390px horizontal overflow |
| JSON to GET Params | Nested object/array encoding; full URL with bracket-path decoding; malformed escape feedback and recovery; 390px horizontal overflow |

Both tests run in the existing Main Chromium Verify job and are explicitly owned by Main, not API Studio. No additional workflow lane is introduced. The direction control is selected through its accessible button name, `GET params → JSON`, rather than a non-existent test ID.

## Scope and limits

This batch includes a narrowly scoped URL Parser rendering fix, two E2E specs, the existing Verify selection, workflow ownership assertions and SEO continuity docs. It does not change title, H1, meta description, visible explanatory copy, guide content, keyword map, route registry, canonical, robots, Sitemap, locale policy, analytics/consent or production settings.

PR #463 remains Draft / release-held because the URL Parser correction changes runtime output. Exact-head CI/Verify and preview are validation only. Do not merge or publish this correction to Production without separate Production publication authorization. No search volume, ranking, indexation, traffic or revenue outcome is claimed.
