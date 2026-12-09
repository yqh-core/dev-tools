# URL query tools — browser acceptance record

Date: 2026-12-10  
Reconciled base Main: `32f5a099375c815d3a41cdd8fa07836331d43c93`  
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

Current-main continuation: PR #463's original branch was superseded and will not be merged directly. This replay is based on Main `32f5a099375c815d3a41cdd8fa07836331d43c93`. Exact-head CI/Verify are required; no previous branch checks are reused. Merge approval applies only to this reviewed code change, not to Production publication. No search volume, ranking, indexation, traffic or revenue outcome is claimed.
