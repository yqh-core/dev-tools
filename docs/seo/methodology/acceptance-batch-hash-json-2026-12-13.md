## Historical P2 batch closeout — PR #534 merged 2026-12-13

- PR #534 squash-merged to Main as `ffe88ccc54aeda6ba86d1077028b63f9a7242a85` from exact branch head `b44b3533555ff1e8a426f1a96c1ece504d36d9bb`.
- Exact PR CI #49071153515: **SUCCESS**. Exact PR Verify #49071153520: **SUCCESS**; full Chromium **520 passed / 0 failed**, responsive screenshot uploads, artifact-integrity checks and aggregate Build all passed.
- The grouped `hash-json-converters-responsive` artifact and `dist` artifact were uploaded and non-expired at the time of verification. Cloudflare CoderKit Preview for `b44b353` deployed successfully at `https://6658718b.coderkit.pages.dev`.
- Both preview hosts could not be opened by the current execution environment because external DNS/network access was unavailable. This is not a manual preview-route smoke pass; the PR body records the limitation. The release decision used exact-head full Chromium tests, the exact-sha Pages deployment and all available CI/Verify/artifact gates.
- Post-merge Main CI #49072669587: docs/tree-identical classifier **SUCCESS**, application CI safely skipped. Main Verify #49072669643: classifier **SUCCESS**, Main and API Studio browser lanes safely skipped by exact-tree validation reuse, aggregate Build **SUCCESS**.
- Post-merge Cloudflare CoderKit Pages deployment for merge SHA `ffe88ccc`: **SUCCESS**, immutable Preview `https://1dc8c490.coderkit.pages.dev`.
- Post-merge Main production smoke #49072695844: **SUCCESS**. Exact Cloudflare Git deployment identity was observed; crawler-facing pages, Unit Converter EN/IEC contract, Crontab five-field contract and Production enforcing-only CSP header assertion passed.
- Production homepage visual capture and Main SEO crawl were still in progress at this checkpoint. Their workflows do not read search-performance/analytics dashboards and are not to be described as terminal until their jobs finish.
- PR #534 covered 4 Hash Text, 4 JSON Minify and 15 JSON-to-XML route cases (23 total proposed focused cases), included XML root/item naming controls and serializer-compatible escaping, and did not change public copy, URLs, metadata, canonical, robots, Sitemap, locale or consent.

---

# P2 existing-route browser acceptance batch — 2026-12-13

**Repository:** `yqh-core/dev-tools`  
**Main base:** `44fba1895b0e6733d677ddafac74fdbf82b0c171`  
**Working branch:** `test/p2-hash-json-converters-mainline-20261213`  
**Original branch state:** the initial candidate was created from current Main before PR #534 was opened; see the merged closeout and final verification above.  
**Historical status at branch start:** this candidate has since merged as PR #534; see the closeout section above. That batch was an existing-route validation and XML runtime-correction task, not a page expansion or Production copy release.

## Scope

Add a cohesive acceptance batch for three existing canonical tools only:

- `/hash-text/`
- `/json-minify/`
- `/json-to-xml/`

No route, page, guide, keyword-map record, title, description, H1, example copy, canonical, robots, Sitemap, locale-indexation or consent change is included.

## Changes staged on the branch

### Hash Text

- Added stable `data-test-id` selectors to the existing per-algorithm digest fields (`hash-text-md5`, `hash-text-sha256`, etc.). The existing MD5 (16) selector remains unchanged.
- Added four browser tests: known MD5/SHA-256 vectors for `abc`; Hex case switching and the established MD5 (16) slice; Base64/Base64url output and hiding Hex-only controls; 128-bit Binary output and 320px no-overflow screenshot.
- The test uses only the fixed public reference string `abc`; the responsive screenshot can display that fixture and its deterministic digest. No user-provided content or personal data is captured or uploaded.

### JSON Minify

- Added four browser tests: JSON5 syntax to compact strict JSON; malformed-input feedback and recovery; empty-input output cleanup; registered `minified.json` download; and 320px fit.
- The existing parser and UI are unchanged.

### JSON to XML

- The prior source audit found a mismatch: the protected English description promised root-element and array-item naming controls that the component did not expose. The copy remains frozen; the implementation now closes the product-side gap rather than weakening or rewriting the description.
- Added optional **Root element name** and **Array item name** controls to the existing route. Empty fields preserve the previous conversion behavior. A supplied root name replaces the single source root key, or wraps multi-key/array/scalar top-level data in one document element. A supplied array item name renames repeated array-valued property elements recursively; when multiple arrays at one level share the configured name, their item sequences are combined without dropping values.
- Both settings validate XML element names using a conservative Unicode-aware subset before output is generated; suffixes accept Unicode decimal digits (`Nd`) rather than the broader Unicode Number category (`N`), which includes symbols such as superscript two that XML `NameChar` does not permit. Values with surrounding whitespace and the converter's reserved compact keys (`_text`, `_attributes`, `_cdata`, `_comment`, `_declaration`, `_doctype`, `_instruction`) are rejected; invalid names show field-level feedback and clear the XML output until corrected. A browser regression rejects `valid²` while retaining ordinary decimal digits. Reference: [W3C XML 1.0 NameChar production](https://www.w3.org/TR/xml/#NT-NameChar). The generic transformer still renders the live output preview and existing copy/download path.
- Expanded JSON to XML browser coverage to **fifteen** cases: nested conversion, root-name override, array-item-name override, Unicode root-name support, single-root wrapping for top-level arrays, multi-property root wrapping, combined single-array-property root + item-name behavior, preservation of entries when arrays share a custom item name, invalid/reserved XML-name feedback/recovery, XML attribute/text escaping, default array naming, malformed JSON feedback/recovery, download filename and 320px fit.
- No locale metadata, title, H1, description, examples, URL, keyword map, canonical, robots or Sitemap was changed.

**XML representation note:** the converter uses `xml-js` compact mode. When a custom array item name maps multiple sibling arrays to the same XML tag, their entries become one repeated-tag sequence; compact form cannot preserve the separate source property names or all interleaved mixed-element ordering. With a custom root name, top-level arrays are wrapped in that single root and primitive entries become text nodes. See the [xml-js compact vs non-compact notes](https://github.com/nashwaan/xml-js#compact-vs-non-compact).

### Existing validation integration

- Added all three spec paths exactly once to the existing Main Verify Chromium command.
- Added all three paths exactly once to `mainSpecs` in `scripts/workflow-validation-ownership.check.mjs`, so the current validation-ownership contract checks that these tests stay in the Main lane and execute once.
- Added one grouped responsive artifact `hash-json-converters-responsive` and its three named screenshot paths; registered the artifact in `mainArtifacts` and the ownership checks.
- No workflow, job, runner, Playwright project or validation lane was added.

## Static source reconciliation

A read-only branch fetch confirmed:

- Each new spec path appears exactly once in `.github/workflows/verify.yml`.
- Each new spec path appears exactly once in `mainSpecs`.
- The grouped artifact name appears in both Verify and `mainArtifacts`.
- All three expected screenshot paths are present in the Verify upload block.
- The branch contains no edits to SEO route inventory, keyword map, public localization copy, canonical/robots/Sitemap or CSP/consent settings.

These are source-level wiring checks, **not** test execution or validation success.

## Historical validation and billing boundary

- Exact-head CI #49069953664 on `3cee762` **SUCCESS** (lint, Worker lint/bundle, unit tests and typecheck). Verify #49069953663 passed typecheck/build and 519 of 520 Chromium tests; the sole failure correctly exposed missing XML attribute escaping for ampersands (and adjacent `<`, `>` and quote cases), rather than an empty conversion. All responsive screenshot upload steps completed; artifact-integrity/aggregate Build was skipped after that one E2E failure.
- The earlier owner-reported Actions billing snapshot is retained only as historical context, not as a current gate. Exact-head CI/Verify later ran successfully on the corrected final candidate.
- Final corrected PR head `b44b3533555ff1e8a426f1a96c1ece504d36d9bb`: CI #49071153515 **SUCCESS**; Verify #49071153520 **SUCCESS** with 520 Chromium tests passed / 0 failed, responsive screenshot uploads, artifact integrity and aggregate Build all successful.
- PR #534 squash-merged to Main as `ffe88ccc54aeda6ba86d1077028b63f9a7242a85`. Post-merge docs/tree-identical CI/Verify classifiers and aggregate Build passed; exact SHA CoderKit Pages deploy and post-deploy Main smoke passed. Production visual capture and SEO crawl are tracked separately and must be read from their workflow results.

## Commercialization decision

No monetization behavior changes in this batch. JSON Workspace remains entirely free, local-first and no-account; API Studio team packaging is still deferred; AdSense remains BLOCKED/UNKNOWN pending owner-side Sites, ads.txt, Policy Center and Privacy & Messaging / certified TCF CMP evidence. No price, paywall, account, remote storage, payment, partner or revenue claim is introduced.


## Latest exact-head failure diagnosis and correction — 2026-12-13

- PR #534 exact head `6e8d26998c8b8e57a6c3ce5af87cc96e86a8466e`; CI #49068131821 **SUCCESS**; Verify #49068131810 **FAILURE** at Main Chromium E2E. The 13 failures clustered in JSON-to-XML output assertions (empty output) rather than independent expected-value mismatches. Hash Text / JSON Minify responsive-artifact upload completed; grouped output validation and aggregate Build were skipped after the browser failure.
- Root cause: `renameArrayItems()` rebuilt JSON objects with `Object.create(null)`. The locked `xml-js@1.6.11` compact serializer invokes `hasOwnProperty()` on each element; a null-prototype node therefore throws, while `withDefaultOnError()` hides the exception and returns an empty string. This affected default conversion too because objects were recursively cloned even when the optional rename was blank.
- Correction in the active PR: construct normal objects so the serializer's expected method exists, but install every input-derived key with `Object.defineProperty` (enumerable/configurable/writable) so `__proto__` remains an own data property rather than mutating the prototype. Added a browser regression for a JSON `__proto__` key combined with nested array-item renaming. This preserves arbitrary JSON keys and avoids weakening the serializer or the regression.
- The candidate remains Draft/unmerged. The corrected exact head must pass a fresh CI and full Verify including every JSON-to-XML case, responsive artifacts, artifact integrity and aggregate Build. No tests on the corrected head are claimed until those runs finish. The failed exact-head run is not reusable as validation evidence.
- Do not start the queued JSON-to-Code P1 implementation until this P2 batch is closed; keep one active product-code WIP. Keep S1′ copy, route/metadata/indexation, commercialization boundaries and no-traffic policy unchanged.


## Second exact-head failure and fix — 2026-12-13

- Corrective head `3cee762f92d04e3b6b2e639b2bbb17701e8c73ce`: CI #49069953664 **SUCCESS**. Verify #49069953663: typecheck/build **SUCCESS**; Chromium reported **519 passed / 1 failed**. The only failure was the existing XML attribute/text escaping case: `<value>` text was correctly escaped, but the attribute `A & B` was emitted as raw `&` by `xml-js@1.6.11`. The failure was in the library's compact attribute serializer, which replaces quotes but does not escape ampersands or angle brackets. Responsive screenshot upload steps completed; artifact integrity and aggregate Build were skipped after the E2E failure.
- Fix in the same PR: pre-escape only string values inside compact `_attributes` objects (`&`, `<`, `>`) before serialization; the library itself continues escaping the double-quote delimiter and escaping `_text` normally. The source JSON is parsed into fresh data and not mutated. A regression fixture asserts ampersand, less-than, greater-than and quotes all produce valid XML attribute entities while preserving text-node escaping.
- Current candidate is the next commit on the same PR branch; prior Verify evidence is diagnostic only. Require fresh exact-head CI + full Verify (all 520+ Chromium tests, screenshot artifact validation, aggregate Build) and the exact CoderKit Preview. No merge until all pass.
- The one remaining failure is fixed at the conversion boundary, not by weakening expected XML assertions. Keep JSON-to-Code P1 queued until this P2 batch is terminally closed.
