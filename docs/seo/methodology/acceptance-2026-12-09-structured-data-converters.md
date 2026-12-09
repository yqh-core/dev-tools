# JSON, TOML and YAML converters — browser acceptance record

Date: 2026-12-09  
Baseline Main: `d1bf588694b59a88704976b0568435b17e860536`  
Canonical routes: `/json-to-toml/`, `/toml-to-json/`, `/yaml-to-json-converter/`  
Status: IMPLEMENTED ON BRANCH / CORRECTIVE TEST ASSERTION COMMITTED / FRESH EXACT-HEAD CI AND VERIFY REQUIRED

## Why this batch

The three existing directional converters belong to the existing JSON-conversion task cluster and are mapped in `src/seo/keyword-map.ts` as P1 landed routes. P1 is repository sequencing metadata, not measured search volume, rank or traffic.

Each route already had a basic Chromium spec, but none was selected by the Main Verify browser suite or listed in the exact Main/API Studio validation-ownership guard. The specs also carried title expectations that no longer matched the current source-locked English page titles.

## Verified product behavior

- JSON to TOML accepts JSON5 input, parses it and serializes supported data values as TOML. Invalid JSON input is surfaced as `Provided JSON is not valid.`.
- TOML to JSON parses TOML into JSON; TOML tables become nested JSON objects. The page validates malformed TOML with `Provided TOML is not valid.`.
- YAML to JSON parses YAML with merge-key support and serializes the resulting data model as JSON. Comments and original formatting are not represented in JSON output; malformed YAML is surfaced as `Provided YAML is not valid.`.
- The three pages use the shared `FormatTransformer` input/output surface. The tests assert the real input, validation feedback and rendered output rather than source-string snippets.

## Browser acceptance added

For each existing canonical page:
1. Assert the current locked English title including the shared site suffix; do not change the public title.
2. Keep a representative conversion assertion for nested structured data.
3. Verify malformed-input feedback and recovery after corrected input.
4. Verify that the page remains usable at 320px with no document-level horizontal overflow and capture a responsive screenshot.

YAML to JSON also explicitly checks merge-key resolution into the resulting JSON object. No new route or guide is proposed.

## Workflow integration

- Add the three existing specs to the existing Main Chromium Verify command.
- Add the exact three paths to the existing Main/API Studio ownership self-check.
- Add one grouped screenshot artifact in the existing Main validation job.
- Increase the audited `actions/upload-artifact@v7.0.0` inventory from 28 to 29.
- No new workflow, job, runner, or Playwright lane.

## Scope and boundaries

This is a test/workflow/SEO-evidence-only change. No product runtime, public copy, title/H1/meta, keyword-map record, route, canonical, robots, Sitemap, locale, analytics/consent, DNS/Cloudflare/Pages/Worker or Production configuration is changed. S1′ editorial freeze remains active. No Production publishing/deployment, AdSense action, paid service or spend is included.

Fresh exact-head CI and independent Verify must both succeed before merge. Post-merge Main CI and Verify remain required. Technical acceptance does not establish search indexation, rankings, traffic or revenue.


## First Verify result and correction (2026-12-09)

Exact-head CI #48324507607 succeeded. Exact-head Verify #48324507516 failed the aggregate gate because the Chromium suite reported **344 passed / 1 failed**. The sole failure was the JSON-to-TOML invalid-input recovery test's post-recovery expectation: the actual serializer output contains `port = 8_080`, while the test expected `port = 8080`. The real TOML serializer groups long numeric literals with an underscore; the page converted the corrected JSON successfully and cleared validation feedback. This is an E2E expected-output mismatch, not a demonstrated product/runtime defect.

Correction: align that one assertion with the observed serializer output (`port = 8_080`). No runtime or public content change is warranted. A new exact-head CI and independent Verify must pass before merge; the failed head remains unmergeable under the project gate. The next IPv4 acceptance batch remains queued until this PR integrates.
