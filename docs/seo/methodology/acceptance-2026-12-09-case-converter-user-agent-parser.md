# Case Converter + User Agent Parser — browser acceptance record

Date: 2026-12-09  
Baseline Main: `5f025be1aa865ab97cc515f78cf6806b8c16210c`  
Routes: `/case-converter/`, `/user-agent-parser/`  
Status: CORRECTIVE E2E ASSERTION UPDATE / FRESH EXACT-HEAD CI AND VERIFY REQUIRED

## Why these routes

Both routes already exist in the canonical tool registry and keyword map, and both are mapped to P1 project sequencing. This is a qualitative backlog label, not measured search volume, ranking probability or traffic forecast. Neither route has a dedicated browser E2E spec in the Main inventory. The batch adds real browser verification without creating URLs or changing editorial content.

## Case Converter — source contract

Current implementation: `src/tools/case-converter/case-converter.vue`.
- One input drives fourteen derived outputs: lower/upper, camel, capital, constant, dot, header, no, param, pascal, path, sentence, snake and alternating-case formats.
- Output fields update reactively from the source string and use the shared copyable input component.
- The transform configuration strips non-Latin punctuation and separator characters according to the source's `stripRegexp`; tests avoid claiming full Unicode case-folding or preserve-every-symbol semantics.

Browser acceptance:
1. Verify exact values for common lowercase, uppercase, camel, constant, dot, param, Pascal and snake outputs.
2. Verify derived fields recompute when the source string changes.
3. Verify usable source/output fields and no document-level horizontal overflow at 320px; capture a screenshot.

## User Agent Parser — source contract

Current implementation: `src/tools/user-agent-parser/user-agent-parser.vue`.
- Uses the bundled `ua-parser-js` package to parse the supplied user-agent string locally in the browser.
- Displays browser, engine, operating system, device and CPU fields when available.
- Empty input is deliberately mapped to an empty result object rather than returning the browser's built-in user agent; this prevents device-default values appearing when the field is blank.
- Missing fields display explicit fallback text. Parsed values depend on the supplied string and parser version; this is parsing, not device attestation.

Browser acceptance:
1. Verify a representative iPhone Safari string yields Mobile Safari, WebKit, iOS, Apple, iPhone and mobile details. The pinned ua-parser-js 1.0.35 distinguishes the iPhone browser label as Mobile Safari; it must not be asserted as the desktop Safari label.
2. Verify changing to a Windows Chrome string updates results; clearing input removes stale values and shows empty-field fallbacks.
3. Verify usable input/result cards and no document-level horizontal overflow at 320px; capture a screenshot.

The tests do not claim that a user-agent string proves the actual device, that all clients can be identified, or that CPU/device fields will always be present.

## First Verify failure and correction

The first exact-head Verify run exposed a test expectation mismatch in the new User Agent Parser browser check: the iPhone fixture was checked for an exact `Safari` text node, but the parser reports the mobile browser label separately. The product component already renders the parser-provided browser name. The spec now expects the explicit `Mobile Safari` label while retaining strict WebKit, iOS, Apple vendor, iPhone model, mobile type, Windows Chrome, update/empty-state and 320px checks. No application runtime, parser version or editorial content is changed; a fresh exact-head CI and Verify run is required.

## Workflow integration

- Add both specs to the existing Main Chromium Verify command.
- Register both exact paths and the combined screenshot artifact in the Main/API Studio validation-ownership self-check. API Studio remains separate and must be skipped for this Main-only scope.
- Add one combined responsive screenshot artifact to the existing Main lane.
- Update the audited `actions/upload-artifact@v7.0.0` inventory from 26 to 27; keep action versions, permissions, runners and topology unchanged.
- Do not add an independent Playwright lane, job or workflow.

## Boundaries

Only two browser specs, the existing Verify command/ownership guard, one existing-lane screenshot artifact, action-count audit and SEO engineering records. No app runtime code, public copy, title/H1/meta, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or Production settings change. S1′ editorial freeze remains active. No Production publication/deployment, AdSense action, paid service or spend.

Require exact-head CI and Verify success, re-fetch the exact PR head and confirm mergeability before squash. Then check post-merge Main CI and Verify. Technical acceptance is not evidence of indexation, rankings, traffic or revenue.
