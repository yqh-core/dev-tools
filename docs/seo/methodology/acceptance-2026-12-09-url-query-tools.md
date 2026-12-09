# URL query tools — browser acceptance record

Date: 2026-12-09  
Base Main: `0c22afcbf91be3d37e2b482c88406010932b79cb`  
Scope: existing DigDevBox main-site routes only

## Source evidence

- `src/tools/url-parser/url-parser.vue` uses the platform `URL` / `URLSearchParams` APIs for parsing.
- The previous display projection used `Object.fromEntries(searchParams.entries())`. This changes an ordered pair sequence into an object and therefore collapses repeated keys; for example, `tag=alpha&tag=beta` displayed only one `tag` value.
- The correction iterates the entry pairs directly and keys each displayed row by parameter name plus occurrence index. It does not introduce a new parsing algorithm.
- `src/tools/json-to-get-params/json-to-get-params.vue` supports nested object/array flattening and reverse bracket-path assignment; decoding errors are surfaced as a conversion warning.

## Browser acceptance added

| Existing tool | Checks |
|---|---|
| URL Parser | Protocol, username, password, hostname, port, path and query fields; repeated query values; invalid URL clears parsed output; valid-input recovery; 390px horizontal overflow |
| JSON to GET Params | Nested object/array encoding; URL/query decoding into nested JSON; malformed percent escape feedback and recovery; 390px horizontal overflow |

Both specs are added to the existing Main Chromium Verify step and its exact Main/API Studio ownership check. No additional workflow lane is introduced.

## Scope and limits

This is a narrow runtime rendering correction plus E2E tests and SEO continuity documentation. It does not change title, H1, meta description, visible explanatory copy, guide content, keyword map, routes, canonical, robots, Sitemap, locale policy, analytics/consent, production settings or Cloudflare/DNS configuration.

The PR is release-held because it changes the runtime output of an existing page. A passing CI, Verify or branch Preview does not authorize merge to Main or Production publication. No search volume, ranking, indexation, traffic or revenue outcome is claimed.
