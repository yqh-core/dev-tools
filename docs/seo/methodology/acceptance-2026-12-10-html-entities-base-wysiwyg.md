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

## Exact-head correction and final verification — 2026-12-10

- First exact code head `92d638e07bb8a8d557a8a5c814bf925c1c22b304`: CI #48539291587 SUCCESS; Verify #48539291575 reported **396 passed / 2 failed**. The WYSIWYG test measured the outer `.editor-header` instead of the actual `.menu-bar` scroll owner; the Base Converter test expected visibility from a hidden readonly input.
- Correction head `68d751b3944e5f624f5898a67103cfa910d446bc`: CI #48542411338 SUCCESS; Verify #48542411432 SUCCESS, **398/398 Chromium tests passed**. Review of artifact #16403859468 found one evidence-framing issue: the Base Converter screenshot was captured after scrolling to the Hexadecimal result.
- Final code head `29730d11ab5362251c47e01b4d3dcd4ca4aca089`: CI #48545151015 SUCCESS; independent Verify #48545151022 SUCCESS, **398/398 Chromium tests passed**. Main build/typecheck, full Chromium suite, all screenshot uploads, artifact integrity, output checks and aggregate gate passed; Cloudflare Pages `coderkit` and `apistudio` PR Previews also passed.
- Final responsive artifact #16407525394 (`html-entities-base-wysiwyg-responsive-ac5b994a2fde86d0c23e8c638e83a6d9c7ea040d`) contains exactly three 320×844 PNGs. ZIP SHA-256: `e5b3bf5db20f6d30480cf4553c4e914e8a9e3b5e042116d7c9113ecb2adcdc35`; `unzip -t` passed.
- Manual screenshot review: HTML Entities shows its heading and input area; Base Converter now starts at the page top with its heading, description and input; WYSIWYG starts at the top with the editor and formatting toolbar. All captures have the mobile navigation collapsed, no consent-choice overlay and no page-wide horizontal overflow.
- The 68d751 artifact was superseded for final visual sign-off by the corrected 29730 artifact. The earlier failed/partial artifacts remain historical evidence only.

## Planned test coverage and evidence

Three Playwright specs are registered in the existing Main Chromium Verify lane:
- `src/tools/html-entities/html-entities.e2e.spec.ts`
- `src/tools/integer-base-converter/integer-base-converter.e2e.spec.ts`
- `src/tools/html-wysiwyg-editor/html-wysiwyg-editor.e2e.spec.ts`

One grouped artifact, `html-entities-base-wysiwyg-responsive`, captures one real 320px screenshot per route. The existing workflow-validation ownership guard is extended for all three specs and this artifact. The `actions/upload-artifact@v7.0.0` reference count changes from 33 to 34; no new workflow, job, runner, browser project or dependency is added.

Exact-head CI, independent Verify, Chromium tests, screenshot/artifact integrity and manual screenshot review are complete on head `29730d11`. The PR remains separate from Production publication.

## S1′ editorial discrepancy — protected, do not edit

The existing HTML Entities guide says named and numeric entity references pass through unchanged. That wording is inconsistent with the implementation: because Lodash `escape` also encodes the ampersand, literal `&copy;` becomes `&amp;copy;`. Unicode `©` remains literal. The browser test must assert implementation behaviour; protected guide text must not be changed until authoritative editorial clearance is recorded.

## Guardrails

No new URL or guide, protected title/H1/description/body/FAQ/example rewrite, canonical/robots/Sitemap/locale change, analytics/consent weakening, DNS/Cloudflare change, AdSense action, paid spend or Production deployment. No traffic, GSC, GA4, ranking, search-volume or search-performance data is accessed. S1′ freeze remains active.
