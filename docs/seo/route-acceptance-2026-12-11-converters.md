# Existing-route acceptance batch — 2026-12-11

Repository scope: \`yqh-core/dev-tools\`
Baseline Main at preparation: \`8f35f01861355c65fac28dd29799627dba6d07b5\`
Work branch: \`test/seo-existing-converter-route-acceptance-2026-12-11\`

## Purpose

Close source-confirmed acceptance gaps in eight existing tool routes. The scope is current product behavior, test fidelity, and 320px responsive verification. It does not add search landing pages or claim search demand.

## Route decisions

| Existing route | Acceptance focus | Content/indexation decision |
|---|---|---|
| \`/color-converter/\` | Bidirectional format updates, invalid-format feedback/recovery, 320px fit | Correct test to protected title; no copy or URL change |
| \`/json-to-csv/\` | JSON5 input, object-array shape errors, RFC 4180 quote/comma/newline output, CSV download, 320px fit | Existing page and metadata only |
| \`/json-to-yaml-converter/\` | Nested YAML output, JSON5 syntax, invalid-input recovery, empty state, 320px fit | Existing page and metadata only |
| \`/list-converter/\` | Actual sort selection, preserve input order by default, expose the already-described reverse control, exclusive reverse/sort state, responsive option wrapping | Correct stale title assertion; no title/body changes |
| \`/text-to-binary/\` | Strict basic-ASCII 8-bit encoding/decoding, non-ASCII feedback, recovery, 320px fit | Enforce the locale's existing ASCII-only promise; preserve decoder separator/noise cleanup |
| \`/text-to-unicode/\` | Preserve UTF-16 HTML numeric references; exercise CJK/emoji scalar code points, custom/mixed separators, range handling, 320px fit | Preserve the two documented output contracts |
| \`/token-generator/\` | Verify protected title, configured length/character set, refresh output validity and 320px fit without asserting two random results must differ | Preserve the non-cryptographic warning; do not position it for secrets |

## Source-backed implementation notes

### List Converter

The conversion model already supported \`reverseList\`, but the UI had no switch to activate it. The locale description already promised reverse functionality. Add the missing control and make reverse/sort explicitly exclusive: turning reverse on clears sort; choosing a sort clears reverse. The previous \`disabled\` attribute was passed to a custom select component that has no disabled prop; event handlers now enforce the state transition. Wrap the settings groups at narrow widths.

### Text to Binary

The English locale states that this tool converts basic ASCII to 8-bit groups and is not a Unicode / UTF-8 byte encoder. The encoder could emit more than eight bits for non-ASCII UTF-16 code units, and the decoder accepted complete 8-bit values above 127. Reject these unsupported values and show visible input feedback. Keep the existing decoder cleanup behavior that strips non-bit separators/noise before checking the resulting bit length; a unit test explicitly relies on this compatibility contract.

### Text to Unicode

The locale distinguishes two workflows. HTML-reference mode is a legacy UTF-16 code-unit format; the scalar code-point workflow separately supports values such as emoji. Tests preserve that distinction. Do not replace the former with UTF-8 or scalar references.

### Token Generator content-integrity note

The service uses the shared `Math.random`-based shuffle utility, and both its locale description and guide notes explicitly warn that output is non-cryptographic. However, the same guide's FAQ currently claims it uses a browser cryptographic RNG and discusses security-strength recommendations. That conflicts with the implementation and the warning. This is a source-confirmed trust issue, not a claim about traffic or search performance. The guide is within the protected S1′ content freeze, so this batch does not rewrite it. Keep the route out of password/API-secret/session-token positioning and record the copy correction as blocked until an authoritative editorial clearance is added.


## Homepage initial-HTML discovery gate

The homepage already server-renders five task-oriented entry cards, category sample links, and a full `/tools/` directory link. The build injects this rendered component HTML into the initial document. The earlier architecture concern that only a six-link static footer existed is therefore not a confirmed missing-link defect.

A narrower regression gap remained: no dedicated build assertion guaranteed that these initial-HTML entry points survive a future component or SSR refactor. This branch adds `scripts/homepage-discovery.mjs`, runs it against the actual rendered `/` HTML in `scripts/build-seo.mjs`, and tests adversarial comments, raw-text, template descendants and attribute lookalikes in the existing CI Node test lane. The gate requires the home-featured and home-tasks sections, five task cards, representative task destinations, category tool anchors and the `/tools/` directory entry. It does not add navigation content or change any page copy or URL.
## Additional cross-locale content-integrity findings

The following issues are source-confirmed but are **not changed** in this branch because the protected S1′ content freeze covers editorial copy:

- **Text to Binary, Chinese FAQ:** it describes extended ASCII alongside UTF-8 and can be read as implying support for the full 0–255 byte range. The implementation now enforces the route's basic-ASCII promise (0–127) and the English guide states that non-ASCII UTF-8 is not produced. Keep the Chinese wording locked until editorial clearance, but avoid any new claim of extended-ASCII support.
- **Text to Unicode, Chinese FAQ:** it says the tool converts between U+ notation and `\\u` escapes. The service does not parse or emit either syntax; it handles decimal HTML numeric references in the legacy mode and decimal scalar code-point lists in the separate mode. The English guide correctly documents that boundary. Do not extend feature claims or add examples that imply hexadecimal notation is supported.
- **Token Generator, English and Chinese guide bodies:** the English and Chinese `about` text and FAQ claim cryptographic randomness / CSPRNG behavior, while the service uses `Math.random`. The locale descriptions and guide notes correctly label it non-cryptographic. Treat the contradictory paragraphs as a trust and safety copy blocker; the UI and page positioning must continue to exclude passwords, API credentials, session IDs and recovery codes.

These are documented editorial inconsistencies, not permission to modify protected page copy. No copy, H1, title, description, FAQ, canonical, sitemap or locale-indexation content is changed by this batch.

### Date Converter timezone stability

The old single test contained an exact JavaScript Date timezone-name assertion. The Playwright project already configures `Europe/Paris`; this route's acceptance test now scopes `locale: en-GB` and `timezoneId: Europe/Paris` explicitly and asserts the stable local clock/offset prefix (`GMT+0200`) rather than depending on ICU's long timezone-name suffix. All format expectations use a fixed ISO 8601 instant with an explicit offset. No runtime date conversion behavior or protected page copy is changed.

## Protected titles used by tests

Browser titles are generated from each protected tool title plus \` - DigDevBox\`:

- Color Converter — HEX, RGB, HSL, HWB, LCH and CMYK - DigDevBox
- List Converter — Sort & Deduplicate - DigDevBox
- Text to Binary Converter — ASCII 8-Bit Encoder & Decoder - DigDevBox
- Text to Unicode Converter — Decimal HTML References & Code Points - DigDevBox
- Random Token Generator — Custom Length & Character Sets - DigDevBox
- Date Converter — Formats, Time Zones and ISO 8601 - DigDevBox

The test assertions are corrected to match the source-of-truth registry. Protected page titles are not rewritten.

## Validation design

- Add all eight existing specs to the one existing Main Chromium Verify invocation.
- Reuse the existing responsive artifact upload approach and add exactly one grouped screenshot artifact.
- Extend the existing workflow-ownership spec list and artifact inventory.
- Update the audited \`actions/upload-artifact@v7.0.0\` count by one. No new workflow, job, runner, action dependency, or Playwright project.
- Exact-head CI, independent Main Verify, screenshot artifact inspection, and a green aggregate build are required before calling the batch verified.
- Production release is separate from PR Preview and CI. No merge or deployment is implied.

## Guardrails checked

S1′ editorial freeze; existing-route-only scope; English-first single-URL indexation; keyword-map and Sitemap freeze; canonical and robots policy; and privacy/consent boundaries remain unchanged. No new URL, Guide, keyword-map promotion, traffic, GSC, GA4, Bing, ranking, search-performance or analytics query is part of this work.
