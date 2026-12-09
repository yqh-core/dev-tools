# XML to JSON and Markdown to HTML — browser acceptance record

Date: 2026-12-09  
Baseline Main: `6564a9f68857a86ac55d38a8fdac6e3e5f2365d7`  
Routes: `/xml-to-json/`, `/markdown-to-html/`  
Status: XML validation correction added on the PR branch / fresh exact-head CI and Verify required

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

## First exact-head Verify finding and correction

The first exact-head Verify run [#48305336905](https://github.com/yqh-core/dev-tools/actions/runs/48305336905) reported **317 passed / 1 failed**. The failed case supplied a mismatched closing tag and expected the existing input-validation message. The UI instead showed no validation feedback and an empty conversion result.

This was a real validation inconsistency, not a selector issue: the shared `isValidXML` helper used `xml-formatter`, which tolerated the malformed closing-tag structure, while the XML-to-JSON conversion itself uses the stricter `xml-js` parser. The user therefore saw an empty result without the promised invalid-input feedback.

The corrective change now on this PR branch:
- Makes `isValidXML` use the same `xml-js` compact parser as the XML-to-JSON converter.
- Adds unit regressions for mismatched closing tags, plain text, valid nested XML and the existing empty-input behavior.
- Keeps the browser assertion on the malformed closing-tag case, so the regression is checked end-to-end rather than weakened to a less meaningful fixture.
- Also improves the XML Formatter page because it shares the same validator; no labels, visible copy or metadata change.

Fresh exact-head CI and Verify are required on the corrected commit. The failing run remains historical evidence and is not treated as a pass.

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

Scope includes two browser specs, a narrow shared XML validation correction with unit regressions, the existing Verify selection, validation-ownership self-check, screenshot artifact inventory, action-count audit and SEO engineering documents. No public copy, title/H1/meta, keyword map, URL, canonical, robots, Sitemap, locale, analytics/consent, Production setting or environment is changed. S1′ content freeze remains active. No Production publication/deployment, AdSense action, paid service or spend is included.

Exact-head CI and Verify must both pass before merge. Re-fetch the PR head and confirm mergeability; post-merge Main CI and Verify must also succeed.
