## Current Main coverage reconciliation — 2026-12-13 (post PR #535)

**Current Main:** `1becd75c34bcbbc935b31dc924233bbc4f1894e2`. This section supersedes the historical 92-spec snapshot below.

A recursive Git tree check against this exact SHA found **121 tool entry directories** and **95 local tool Playwright specs**. The complete 95-file spec set appears exactly once in both the existing Main Verify Chromium command and `scripts/workflow-validation-ownership.check.mjs`; the comparison found no missing or extra entries in either list.

The four existing-route specs added across PR #534 and PR #535 are:
- `src/tools/hash-text/hash-text.e2e.spec.ts`
- `src/tools/json-minify/json-minify.e2e.spec.ts`
- `src/tools/json-to-xml/json-to-xml.e2e.spec.ts`
- `src/tools/json-to-code/json-to-code.e2e.spec.ts`

PR #535's exact candidate Verify completed **522/522 Chromium tests passed**; its generated-code route coverage includes standalone JSON-to-Code and JSON Workspace Generate Types, plus a 320px responsive screenshot. All screenshot artifact groups and artifact integrity validation passed. The 522 count is the full selected Main browser cohort for that exact Verify run, not the count of local spec files.

There are **26 tool directories without a same-folder E2E file**. Three PDF siblings (`pdf-split`, `pdf-compress`, `pdf-watermark`) are already exercised by the shared `src/tools/pdf-merge/pdf-tools.e2e.spec.ts` suite. The remaining 23 directories listed in the historical candidate section are source-review targets only; lack of a same-folder spec does not prove absence of coverage, a defect or commercial priority. Review existing shared coverage and real behavior before adding tests.

No new workflow, runner or Playwright project was added for either PR #534 or #535. Do not create duplicate coverage for the merged routes.

---

# Existing-tool E2E coverage reconciliation — 2026-12-13

**Repository:** `yqh-core/dev-tools`  
**Current Main:** `44fba1895b0e6733d677ddafac74fdbf82b0c171` (PR #532 documentation-only child of `f426e0796ec62eec104bea11f0bebc962ec5248d`)  
**Application-code baseline at PR #531 merge:** `18d33b95a851f132f9f243170ff2de72704fa21c`  
**Method:** recursive Git tree inventory and read-only inspection of Main's workflow/spec files. The 92-file count describes Main at this snapshot. A separate unmerged P2 WIP branch adds three more specs; its status is recorded below. No test execution or Production change is claimed.

## Verified coverage wiring

The current source tree contains **121 tool directories** with an `index.ts` entry. **92 tool directories have a local Playwright E2E spec**, and the 92 corresponding spec files are all present in the existing Main `verify.yml` Chromium command and the `workflow-validation-ownership.check.mjs` contract. There are **zero local E2E spec files missing from either list**.

This was checked on the PR #527 exact candidate tree `55a4e0abb12cf08f0c501557b83ce6dd2916f118`, which contains the same 92-spec inventory and wiring. Its exact Verify run [#48989992975](https://github.com/yqh-core/dev-tools/actions/runs/48989992975) completed SUCCESS; both the `main-validation` job and the full targeted Chromium E2E step completed SUCCESS. The exact-head CI run [#48989992984](https://github.com/yqh-core/dev-tools/actions/runs/48989992984) also completed SUCCESS.

PR #527 subsequently merged as `f11f7fa1c98e738797ece80626696c16b51d154a`; PR #529 merged as `18d33b95a851f132f9f243170ff2de72704fa21c`; PR #531 then added documentation only as `f426e0796ec62eec104bea11f0bebc962ec5248d`. The PR #531 tree comparison confirms its changes are limited to three SEO documentation files. The six-route acceptance inventory below is therefore not a pending implementation queue and should not be duplicated.

## Six-route queue reconciled as complete

All six pre-existing route specs are present, wired into Verify and the ownership guard, and were included in the successful PR #527 exact-head Chromium cohort:

| Existing route | Source-backed browser assertions |
|---|---|
| `/color-converter/` | Protected title; CSS-name conversion to HEX/RGB/HSL/HWB/CMYK/LCH; edits propagate between formats; invalid-input feedback/recovery; 320px overflow. |
| `/json-to-csv/` | JSON5 object-array conversion; malformed/root/item-shape errors; RFC 4180 quoting/newlines; CSV download; 320px overflow. |
| `/json-to-yaml-converter/` | Nested JSON and JSON5 conversion; invalid-input recovery; clearing output; 320px overflow. |
| `/list-converter/` | Default ordering; ascending/descending controls; reverse/sort interaction; trim/dedupe/wrappers/line breaks; 320px control fit. |
| `/text-to-binary/` | ASCII round trip; rejects non-ASCII input; rejects out-of-range and incomplete byte groups; recovery; 320px overflow. |
| `/text-to-unicode/` | Legacy UTF-16 HTML numeric-reference behavior; Unicode scalar code points for CJK/emoji; mixed/custom separators; out-of-range handling; 320px overflow. |

The former backlog wording that calls these six routes “next” or “pending” is superseded. Do not create a duplicate cohort, additional workflow, job, runner or Playwright project for them.

## Remaining source-inventory candidates — not yet confirmed coverage gaps

A directory-level inventory finds 29 tool folders without their own same-folder E2E spec. Three PDF siblings are exercised from the shared `src/tools/pdf-merge/pdf-tools.e2e.spec.ts` suite (`/pdf-split/`, `/pdf-compress/`, `/pdf-watermark/`). The other 26 folders below are **candidate audit targets only**. Their absence of a same-folder spec does not prove they are untested elsewhere, defective or commercially important.

- `ascii-table`, `ascii-text-drawer`, `benchmark-builder`, `bip39-generator`, `camera-recorder`, `chronometer`, `device-information`, `email-normalizer`, `emoji-picker`, `encryption`, `fullwidth-converter`, `hash-text`, `json-minify`, `json-to-code`, `json-to-xml`, `keycode-info`, `linux-commands`, `lorem-ipsum-generator`, `mac-address-lookup`, `morse-code-converter`, `random-port-generator`, `reaction-time-test`, `roman-numeral-converter`, `string-obfuscator`, `text-to-nato-alphabet`, `today-in-history`.

### Next small acceptance cohort prepared on a working branch

1. **Hash Text** — branch `test/p2-hash-json-converters-mainline-20261213` adds four tests for MD5/SHA-256 reference vectors, Hex/Base64/Base64url/Binary encoding, Hex-only case/MD5 (16) behavior and 320px fit. Stable output test IDs were added to the existing inputs only.
2. **JSON Minify** — branch adds four tests for JSON5 syntax, strict compact JSON output, malformed-input recovery, clear state, `minified.json` download and 320px fit.
3. **JSON to XML** — branch now adds fourteen tests for nested objects, root-element override, multi-key root wrapping, top-level array wrapping, combined root + single-array-property naming, array-item renaming, sibling-array entry preservation, Unicode root names, invalid/reserved/whitespace XML-name feedback and recovery, attributes/text escaping, default repeated array items, malformed JSON recovery, `converted.xml` download and 320px fit.

**Working branch:** `test/p2-hash-json-converters-mainline-20261213`, initial test-wiring commit `fcf63d8221c53f3fdd5a4a20374a0674e9ad2a53`, with subsequent product, E2E and documentation commits, based on Main `3a052e4112a25a618e6054203cc86f748bdcb3f6`. Each new spec is present exactly once in Verify and the validation-ownership list; the grouped responsive artifact and three screenshot paths are wired. This is a source-reviewed WIP, not merged or validated. The branch adds three E2E spec files and 22 proposed cases in total (Hash Text 4, JSON Minify 4, JSON to XML 14). No tests or build ran. Keep the changes outside an open PR until billing is confirmed unblocked; then run one exact-head validation cohort. No protected copy, route, keyword map, indexation or monetization behavior changed.

### Source-to-description discrepancy — product side addressed on the WIP branch

- The prior source-only audit found that the English description in `locales/en.yml` promised root-element and array-item naming controls while the component exposed neither.
- The working branch now adds both optional controls, preserves the prior conversion behavior when they are blank, validates XML element names and covers the new behavior/recovery in Playwright source.
- The existing output area remains the live preview. No protected metadata or page copy was edited; the S1′ freeze remains in force.
- This is a **source implementation candidate**, not yet tested, merged or deployed. Do not claim the feature is available in Production.
- The implementation explicitly wraps a top-level array under a custom root as repeated item elements, converts primitive array values to XML text nodes, and rejects compact-mode reserved names / surrounding whitespace. The library's compact representation limitation is recorded in the batch note; same-named sibling arrays flatten into the selected repeated tag group.

### Next source-backed candidate — JSON to Code (queued after the current batch)

- The existing `/json-to-code/` route generates TypeScript, C#, Java and Go models; its current component-level unit suite contains eight tests, while no same-folder `json-to-code.e2e.spec.ts` was found in this source review.
- Source review found a correctness boundary worth testing before any copy/keyword work: `src/tools/json-to-code/json-to-code.models.ts` interpolates input JSON property names directly into C# `JsonPropertyName("...")` string literals and Go raw struct-tag literals. Valid JSON keys containing quotes, backslashes, newlines or backticks can therefore produce malformed target-language source. Identifier normalization may also create reserved-word or collision cases for Java/C#/Go.
- **This is a queued source-review candidate, not a confirmed Production defect or a new active workstream.** After the current Hash Text / JSON Minify / JSON to XML batch is validated and closed, design one focused unit + browser acceptance slice for escaped C#/Go metadata, reserved identifiers, normalized-name collisions, nested models, invalid JSON recovery and all four language outputs. Keep the route and protected copy unchanged; do not claim compiler validation unless an actual compiler is run.


## Validation and operating boundaries


- The inventory source check and the P2 branch wiring check are read-only GitHub source inspections. **No test was run during the 2026-12-13 audit or for the new P2 branch.**
- Current Main `3a052e4112a25a618e6054203cc86f748bdcb3f6` is a documentation-only child of `f426e079...`; docs-only Verify skipped Main product validation by design. Do not describe that run as a fresh 92-spec execution or as validation of the three new specs.
- The P2 branch is not merged; do not count its three specs in Main's 92-file baseline until merge.
- The last owner-reported Actions Billing Overview showed included compute usage at **$12.00 / $12.00**, five budget caps at **$0 / “Usage blocked”** (Actions AI Credit SKUs, Codespaces, Packages, Actions and Git LFS), and an earlier job-start message about failed recent account payment or a required spending-limit change. The snapshot projected the included-usage reset near **2027-01-01**. This is owner-reported historical state, not a newly fetched live account reading.
- Do not manually re-dispatch, re-run or poll blocked CI/Verify jobs to see whether billing has changed. Read-only inspection of existing run results is allowed. Resume one consolidated exact-head validation only after the owner confirms the billing/account block is resolved.
- No traffic, GSC, GA4, Bing, rank tracking, search-performance or analytics data was accessed. No Production deployment, AdSense action, consent mutation, payment/storage implementation, DNS/Cloudflare setting change or S1′ copy/route/indexation change was made.


## Commercialization-relevant generator correctness — 2026-12-13

The `/json-to-code/` route shares its inference/renderer module with JSON Workspace's existing Generate Types pipeline operation. A source-only audit identified three P1 correctness classes: unescaped source-language strings/tags, lossy identifier collisions/reserved names, and heterogeneous arrays inferred from only the first item. This is now a queued reliability candidate after the active Hash Text / JSON Minify / JSON to XML batch, not a confirmed Production defect or separate code WIP. See [the detailed audit](../commercialization/json-to-code-generation-reliability-audit-2026-12-13.md). The eight existing component tests were inspected but not run; compiler/browser validation remains outstanding.
