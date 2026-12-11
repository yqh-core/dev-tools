# Existing-route acceptance batch — 2026-12-11

Repository scope: \`yqh-core/dev-tools\`
Baseline Main at preparation: \`8f35f01861355c65fac28dd29799627dba6d07b5\`
Work branch: \`test/seo-existing-converter-route-acceptance-2026-12-11\`

## Purpose

Close source-confirmed acceptance gaps in six existing tool routes. The scope is current product behavior, test fidelity, and 320px responsive verification. It does not add search landing pages or claim search demand.

## Route decisions

| Existing route | Acceptance focus | Content/indexation decision |
|---|---|---|
| \`/color-converter/\` | Bidirectional format updates, invalid-format feedback/recovery, 320px fit | Correct test to protected title; no copy or URL change |
| \`/json-to-csv/\` | JSON5 input, object-array shape errors, RFC 4180 quote/comma/newline output, CSV download, 320px fit | Existing page and metadata only |
| \`/json-to-yaml-converter/\` | Nested YAML output, JSON5 syntax, invalid-input recovery, empty state, 320px fit | Existing page and metadata only |
| \`/list-converter/\` | Actual sort selection, preserve input order by default, expose the already-described reverse control, exclusive reverse/sort state, responsive option wrapping | Correct stale title assertion; no title/body changes |
| \`/text-to-binary/\` | Strict basic-ASCII 8-bit encoding/decoding, non-ASCII feedback, recovery, 320px fit | Enforce the locale's existing ASCII-only promise; preserve decoder separator/noise cleanup |
| \`/text-to-unicode/\` | Preserve UTF-16 HTML numeric references; exercise CJK/emoji scalar code points, custom/mixed separators, range handling, 320px fit | Preserve the two documented output contracts |

## Source-backed implementation notes

### List Converter

The conversion model already supported \`reverseList\`, but the UI had no switch to activate it. The locale description already promised reverse functionality. Add the missing control and make reverse/sort explicitly exclusive: turning reverse on clears sort; choosing a sort clears reverse. The previous \`disabled\` attribute was passed to a custom select component that has no disabled prop; event handlers now enforce the state transition. Wrap the settings groups at narrow widths.

### Text to Binary

The English locale states that this tool converts basic ASCII to 8-bit groups and is not a Unicode / UTF-8 byte encoder. The encoder could emit more than eight bits for non-ASCII UTF-16 code units, and the decoder accepted complete 8-bit values above 127. Reject these unsupported values and show visible input feedback. Keep the existing decoder cleanup behavior that strips non-bit separators/noise before checking the resulting bit length; a unit test explicitly relies on this compatibility contract.

### Text to Unicode

The locale distinguishes two workflows. HTML-reference mode is a legacy UTF-16 code-unit format; the scalar code-point workflow separately supports values such as emoji. Tests preserve that distinction. Do not replace the former with UTF-8 or scalar references.

## Protected titles used by tests

Browser titles are generated from each protected tool title plus \` - DigDevBox\`:

- Color Converter — HEX, RGB, HSL, HWB, LCH and CMYK - DigDevBox
- List Converter — Sort & Deduplicate - DigDevBox
- Text to Binary Converter — ASCII 8-Bit Encoder & Decoder - DigDevBox
- Text to Unicode Converter — Decimal HTML References & Code Points - DigDevBox

The test assertions are corrected to match the source-of-truth registry. Protected page titles are not rewritten.

## Validation design

- Add all six existing specs to the one existing Main Chromium Verify invocation.
- Reuse the existing responsive artifact upload approach and add exactly one grouped screenshot artifact.
- Extend the existing workflow-ownership spec list and artifact inventory.
- Update the audited \`actions/upload-artifact@v7.0.0\` count by one. No new workflow, job, runner, action dependency, or Playwright project.
- Exact-head CI, independent Main Verify, screenshot artifact inspection, and a green aggregate build are required before calling the batch verified.
- Production release is separate from PR Preview and CI. No merge or deployment is implied.

## Guardrails checked

S1′ editorial freeze; existing-route-only scope; English-first single-URL indexation; keyword-map and Sitemap freeze; canonical and robots policy; and privacy/consent boundaries remain unchanged. No new URL, Guide, keyword-map promotion, traffic, GSC, GA4, Bing, ranking, search-performance or analytics query is part of this work.
