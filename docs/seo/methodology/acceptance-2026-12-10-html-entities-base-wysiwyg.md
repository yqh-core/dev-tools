# P1 browser acceptance — HTML Entities, Integer Base Converter and HTML WYSIWYG Editor

Date: 2026-12-10
Base Main: `09b7df0a5c4ec1b6490fa945ad1b27e37f7f70e6`
Branch: `test/seo-p1-html-entities-base-wysiwyg-current-main-2026-12-10`

## Scope: existing canonical routes only

- `/html-entities/`
- `/base-converter/`
- `/html-wysiwyg-editor/`

No page, guide, route or keyword-map record is added. The P1 label is internal sequencing metadata, not measured demand, traffic, ranking or commercial evidence.

## Source-verified product contracts

### HTML Entities

The page uses Lodash `escape` and `unescape`, plus a 38-entry reference table searchable by character, named entity and meaning. Escaping converts the five HTML-sensitive characters (`& < > " '`) to output-safe character references. An input string containing literal `&copy;` is escaped to `&amp;copy;`; the apostrophe escape emitted by Lodash is `&#39;`. This is output encoding, not input sanitization.

Acceptance covers the actual implementation, unescape behaviour, em-dash and copyright lookup, empty search state, internal horizontal table scroll and no document overflow at 320px/390px.

### Integer Base Converter

The model uses BigInt arithmetic and the alphabet `0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ+/` for integer radices 2–64. It does not implement negative/fractional numbers or general text Base64 encoding.

Acceptance covers standard binary/octal/decimal/hex/base64-alphabet outputs, custom base 64, precision beyond JavaScript's safe integer range, invalid digit feedback/recovery, visible result controls and mobile fit. Result labels use a compact 124px width; the custom-base row stacks below 480px so read-only output fields retain usable width.

### HTML WYSIWYG Editor

The editor uses Tiptap StarterKit and persists the HTML draft in browser localStorage under `html-wysiwyg-editor--html`. Its HTML output is Prettier-formatted and read-only. StarterKit does not add dedicated table, image or link extensions.

Acceptance covers real editor input, Bold formatting in the output, read-only output, persistence through reload, accessible names on icon-only toolbar controls and mobile document/toolbar geometry.

A small accessibility improvement adds `aria-label` to toolbar buttons from their existing title. No visible copy is changed. The mobile horizontal scrollport is the inner `.menu-bar` element, not the outer `.editor-header` attribute wrapper. Chromium measures the actual scroll owner, exercises its horizontal scroll offset to reach the final toolbar action, and checks that the page itself does not overflow.

## First exact-head browser run — correction record

- PR #500 first exact head `92d638e07bb8a8d557a8a5c814bf925c1c22b304`: CI #48539291587 SUCCESS; Verify #48539291575 reported **396 passed / 2 failed** (Chromium).
- WYSIWYG failure measured the `.editor-header` wrapper rather than the inner `.menu-bar` scroll owner; the assertion now verifies the actual scrollport and that the final action can be reached. The Base Converter failure exposed inadequate 320px width for read-only outputs with a fixed 170px label; the component now uses 124px labels and a stacked narrow-screen custom-base row, while the test checks the actual Hexadecimal output value.
- The first grouped artifact #16404230012 contained one valid 320×844 HTML Entities screenshot only. It is incomplete and is not final acceptance evidence.
- The follow-up run must pass the entire Main Chromium suite, artifact integrity gate, and produce three reviewed 320×844 screenshots before merge.

## Planned test coverage and evidence

Three Playwright specs are registered in the existing Main Chromium Verify lane:
- `src/tools/html-entities/html-entities.e2e.spec.ts`
- `src/tools/integer-base-converter/integer-base-converter.e2e.spec.ts`
- `src/tools/html-wysiwyg-editor/html-wysiwyg-editor.e2e.spec.ts`

One grouped artifact, `html-entities-base-wysiwyg-responsive`, captures one real 320px screenshot per route. The existing workflow-validation ownership guard is extended for all three specs and this artifact. The `actions/upload-artifact@v7.0.0` reference count changes from 33 to 34; no new workflow, job, runner, browser project or dependency is added.

Exact-head CI, independent Verify, Chromium tests, screenshot/artifact integrity and manual screenshot review remain required before merge. No test result is implied by this preparation record.

## S1′ editorial discrepancy — protected, do not edit

The existing HTML Entities guide says named and numeric entity references pass through unchanged. That wording is inconsistent with the implementation: because Lodash `escape` also encodes the ampersand, literal `&copy;` becomes `&amp;copy;`. Unicode `©` remains literal. The browser test must assert implementation behaviour; protected guide text must not be changed until authoritative editorial clearance is recorded.

## Guardrails

No new URL or guide, protected title/H1/description/body/FAQ/example rewrite, canonical/robots/Sitemap/locale change, analytics/consent weakening, DNS/Cloudflare change, AdSense action, paid spend or Production deployment. No traffic, GSC, GA4, ranking, search-volume or search-performance data is accessed. S1′ freeze remains active.
