# URL Parser — repeated query parameter acceptance record

Date: 2026-12-10  
Base Main: `2dcc633623cd6874a6b25881a327aea4ffc5dd12`  
Existing canonical route: `/url-parser/`

## Defect and correction

The URL Parser previously converted the ordered `URLSearchParams.entries()` sequence into an object with `Object.fromEntries()`. Object keys are unique, so a URL such as `?tag=alpha&tag=beta` lost one occurrence in the rendered parameter rows even though the platform URL API retained both.

The page now computes the ordered entry pairs directly and renders each pair separately. The stable Vue key includes the occurrence index, so repeated names remain distinct. The URL API, query decoding, visible copy, route and metadata remain unchanged.

## Browser acceptance

The existing Main Chromium Verify lane now includes the new URL Parser browser spec. It checks:

- protocol, username, password, hostname, port, path and raw query components;
- both values for a repeated query key, plus a percent-decoded value;
- invalid URL output clearing and successful recovery after valid input;
- 390px viewport fit without horizontal page overflow.

The workflow ownership self-check registers this spec as Main-only. No new job, runner, Playwright project or screenshot artifact is introduced.

## Scope and release boundary

This batch changes one existing tool component, one browser spec, existing workflow selection/ownership and SEO engineering records only. It adds no URL or guide and changes no title, H1, meta description, protected page copy, keyword map, canonical, robots, Sitemap, locale, analytics/consent or Production configuration.

Because it changes runtime output, keep the PR release-held. Require fresh exact-head CI and full independent Verify before a separate release decision. Preview validation is not Production publication or search outcome evidence.
