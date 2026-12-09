# YAML Prettify — browser acceptance record

Date: 2026-12-09  
Baseline Main: `5f025be1aa865ab97cc515f78cf6806b8c16210c`  
Canonical route: `/yaml-prettify/`  
Status: PREPARED on a parked branch; PR #475 was closed without merge to avoid conflicting with PR #474

## Why this route

The existing YAML Formatter / Prettify route is already in the route and keyword registries as a P1 candidate. This is a repository sequencing label, not measured search volume, ranking probability or traffic. The page has real parsing/formatting behavior, but Main had no dedicated Playwright browser acceptance for the route.

The neighboring JSON Prettify page already has real-browser coverage for formatting, invalid-input recovery, sort/indent controls, copy behavior and narrow viewports. This batch brings the existing YAML route to the same practical quality-evidence standard without creating a URL or changing protected page content.

## Verified implementation contract

Source inspected on Main `5f025be`:
- `src/tools/yaml-viewer/index.ts` registers the existing route `/yaml-prettify`.
- `src/tools/yaml-viewer/yaml-viewer.vue` parses input with the `yaml` package and presents a live formatted result through `TextareaCopyable`.
- The sort-key switch defaults to off; indentation defaults to 2 and is bounded in the UI from 1 to 10.
- Invalid YAML is surfaced as `Provided YAML is not valid.`; the output formatter safely returns an empty result while parsing fails.
- `src/tools/yaml-viewer/yaml-models.ts` serializes parsed YAML using the chosen sort and indentation settings.

## Browser acceptance

1. Format a nested YAML document and verify representative keys/list values remain present.
2. Submit an unterminated flow sequence, verify the validation feedback, then correct the document and verify recovery.
3. Enable key sorting and verify output order; change indentation and verify the selected nesting width.
4. Copy the formatted result and verify clipboard content.
5. At 390px and 320px, verify input/output visibility and no document-level horizontal overflow; capture screenshots.

The tests do not claim schema validation, Kubernetes manifest policy validation, YAML-to-JSON conversion, or lossless preservation of comments/formatting beyond the current parser/stringifier implementation.

## Workflow integration

- Register the new spec in the existing Main Chromium Verify suite and the exact Main/API Studio validation ownership self-check.
- Upload the 390px/320px screenshots using one artifact step in the existing Main validation job.
- In the parked branch based on Main 5f025be, one grouped screenshot artifact moves the audited actions/upload-artifact@v7.0.0 inventory from 26 to 27. After PR #474 integrates its separate artifact, reapply this batch to the updated Main and increment 27 to 28. Do not merge this stale branch directly.
- Keep CI unit/type/build and Verify's Main browser suite as separate existing gates.

## Scope and boundaries

The change is limited to one Playwright spec, existing Verify test selection, existing validation-ownership inventory, action-reference count and SEO evidence documents. No app runtime component, public copy, title/H1/meta, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or production configuration changes. S1′ editorial freeze remains active. No Production publishing/deployment, Cloudflare/DNS change, AdSense action, paid service or spend is included.

The parked branch has not been validated. After PR #474 is integrated, reapply these changes onto the new Main, run exact-head CI and Verify, re-fetch the PR head and confirm mergeability before squash merge; post-merge Main CI and Verify remain required.
