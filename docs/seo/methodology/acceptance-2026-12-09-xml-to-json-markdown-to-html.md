# XML to JSON and Markdown to HTML — browser acceptance record

Date: 2026-12-09  
Baseline Main: `6564a9f68857a86ac55d38a8fdac6e3e5f2365d7`  
Routes: `/xml-to-json/`, `/markdown-to-html/`  
Status: IMPLEMENTED ON A TEST-ONLY BRANCH / EXACT-HEAD CI AND VERIFY REQUIRED

## Why these routes

Both routes already exist in the current canonical route and keyword registries. Each is mapped to an existing P1 conversion intent; this is a qualitative project sequencing label, not search volume, ranking probability or traffic forecast. Neither route has a dedicated browser E2E spec in Main's current inventory. This batch adds functional browser evidence without creating URLs or changing editorial content.

## XML to JSON — verified source contract

Current implementation: `src/tools/xml-to-json/xml-to-json.vue`.
- Uses `xml-js` in compact mode to convert validated XML into JSON.
- XML attributes are represented under `_attributes`; text nodes are represented under `_text`; repeated child names are represented as arrays.
- `FormatTransformer` provides the input control and output surface; the page enables JSON download with the filename base `converted`.
- Invalid XML triggers the explicit validation message `Provided XML is not valid.`; the transformer output is empty until the input is valid.

Browser acceptance:
1. Verify the exact JSON structure for an element with an attribute and text child.
2. Verify repeated child elements are represented as an array, without dropping multiplicity.
3. Verify malformed XML feedback, empty invalid output and recovery after valid input.
4. Verify the downloaded filename is `converted.json`.
5. Verify usable input/output and no document-level horizontal overflow at 320px; capture a screenshot.

The tests do not claim schema validation, XML canonicalization, namespace normalization, or lossless round-trip conversion.

## Markdown to HTML — verified source contract

Current implementation: `src/tools/markdown-to-html/markdown-to-html.vue`.
- Uses `markdown-it` to render the current Markdown input reactively into HTML.
- A `TextareaCopyable` output presents the HTML source.
- The Print as PDF action opens a new document populated with the rendered HTML and invokes the browser print dialog.

Browser acceptance:
1. Verify rendered heading, emphasis, list and hyperlink markup from a real Markdown input.
2. Verify output changes when the input changes.
3. Verify Print as PDF opens a populated document containing the rendered heading and strong text.
4. Verify input/output remain usable without document-level horizontal overflow at 320px; capture a screenshot.

The tests do not assert unsupported Markdown extensions or claim a server-side conversion service.

## Workflow integration

- Add both specs to the existing Main Chromium Verify command; do not create a new workflow, validation job or independent Playwright lane.
- Add both exact paths to the Main/API Studio validation-ownership self-check; API Studio remains independent and must be safely skipped for this Main-only test scope.
- Upload the two 320px screenshots together in one artifact in the existing Main lane.
- Update the audited `actions/upload-artifact@v7.0.0` reference count from 25 to 26; action versions and permissions remain unchanged.

## Boundaries

Only two browser specs, the existing Verify selection, validation-ownership self-check, screenshot artifact inventory, action-count audit and SEO engineering documents. No app/runtime code, public copy, title/H1/meta, keyword map, URL, canonical, robots, Sitemap, locale, analytics/consent, Production setting or environment is changed. S1′ content freeze remains active. No Production publication/deployment, AdSense action, paid service or spend is included.

Exact-head CI and Verify must both pass before merge. Re-fetch the PR head and confirm mergeability; post-merge Main CI and Verify must also succeed.
