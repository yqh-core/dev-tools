# ULID Generator — browser acceptance record

Date: 2026-12-09  
Route: `/ulid-generator/`  
Baseline Main: `3cc3e0dde0cafd48f21c903b93c4ffa34a7e3855` (Prepare Deployment acceptance merged); merged Main: `4d3d34dadd6ab7482a1ce0a076765c80e39bfc98`  
Status: PASSED / MERGED — PR #469; production runtime unchanged

## Source behavior verified

The existing route is implemented by `src/tools/ulid-generator/ulid-generator.vue`:
- Quantity is stored locally and constrained by the UI to 1–100.
- Raw format returns one ULID per line.
- JSON format returns a JSON array of strings.
- Refresh regenerates the current batch.
- Copy exports the currently selected output.
- The existing browser spec only verified the page title and that Refresh returns a different 26-character uppercase/digit string.

The current route is already in the SEO registry and keyword map. Its P0 / low-competition / landed labels are sequencing hypotheses from the archived SERP review, not live demand, ranking or traffic evidence.

## Browser acceptance

The expanded existing spec verifies:

| Workflow | Assertion |
|---|---|
| Page identity | Existing title remains correct |
| Single output / refresh | One valid 26-character Crockford ULID; refresh produces a different value |
| Raw batch | Setting quantity to 3 and refreshing yields exactly three valid newline-separated IDs |
| JSON batch | Selecting JSON and requesting four yields a parseable array with four valid IDs |
| Clipboard | Copy writes the exact currently displayed JSON output |
| Mobile | 320px viewport has no horizontal document overflow; capture a responsive screenshot |

Crockford alphabet validation uses `^[0-9A-HJKMNP-TV-Z]{26}$`; this avoids accepting letters excluded from standard ULID encoding.

## First exact-head validation and correction

On head `93afb987fe270f54d0006f6e1b360885a7a0cc6e`:
- CI #48284627015: SUCCESS.
- Verify #48284626995: Main SEO gates, typecheck/build and ownership checks passed; Chromium reported three failures in the new ULID suite.
- The title assertion used an old title string. The actual generated title matches the existing locked SEO title `ULID Generator — Time-Ordered, Sortable IDs Online`, with the `- DigDevBox` site suffix.
- The JSON mode tests used `getByTestId('json')`, but the custom selector wrapper does not expose that ID as a DOM test attribute. The rendered control is a button named `JSON`. The corrected locator uses that accessible name. Two timeout/closed-page errors were downstream of this missing selector.
- No product runtime, public page content or locked metadata change is justified by these failures.

The spec was corrected to assert the real locked title and select JSON by visible button name. Fresh corrected-head CI and Verify passed; PR #469 was then squash-merged. The initial failing head remains documented above for audit history.

## Final validation and integration

- Corrected head: `c46ed5d034748273748513425c6574956bafb6c9`.
- Exact-head CI [#48286801255](https://github.com/yqh-core/dev-tools/actions/runs/48286801255): SUCCESS.
- Exact-head Verify [#48286801253](https://github.com/yqh-core/dev-tools/actions/runs/48286801253): SUCCESS, including Main build, SEO gates, the full selected Chromium suite, responsive screenshot uploads, build artifact validation/upload and aggregate gate.
- PR [#469](https://github.com/yqh-core/dev-tools/pull/469) squash-merged to Main as `4d3d34dadd6ab7482a1ce0a076765c80e39bfc98`.
- Post-merge Main CI [#48288383728](https://github.com/yqh-core/dev-tools/actions/runs/48288383728): workflow SUCCESS; the product CI job was skipped for this test/docs-only change.
- Post-merge Main Verify [#48288383727](https://github.com/yqh-core/dev-tools/actions/runs/48288383727): workflow SUCCESS; the Main/API product jobs were skipped under safe changed-path/tree-identical reuse and the aggregate validation passed.
- No production deployment/publication was performed.

## Integration and validation

- Reuse the existing Main Chromium Verify workflow and its existing screenshot artifact upload.
- Register the exact spec once in the Main spec selection and in the Main/API Studio validation ownership guard.
- Do not add a workflow job/lane or run the full Playwright suite separately.
- Require exact-head CI and Verify SUCCESS, mergeability and a final head-SHA re-fetch before squash merge.
- After merge, verify Main CI and Verify on the merge commit.

## Scope and limits

This is browser acceptance only. It does not modify the ULID component, published copy, guide, title/H1/meta description, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or production settings.

Successful tests prove the selected browser workflows, not ULID uniqueness guarantees beyond the library contract, search indexation, ranking, traffic or revenue. No new URL, paid research, AdSense action, Production publication/deployment or spend is authorized.
