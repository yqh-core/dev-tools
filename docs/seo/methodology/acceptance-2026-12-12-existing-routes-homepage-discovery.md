# Existing-route product acceptance and homepage discovery guard — 2026-12-12

**Repository:** `yqh-core/dev-tools`  
**Main baseline:** `d2da3244b58313d0c434fad83c9086c567de767a`  
**Candidate branch:** `test/seo-existing-tools-and-homepage-discovery-main-20261212`  
**Candidate head before metadata reconciliation:** `de83b47761ed134c5924c6de1c6153b33b2c28e6`  
**Status:** reconciled onto current Main; exact-head CI, Verify and both relevant Preview checks pending.

## Scope

This batch strengthens eight existing canonical routes and adds a build-time contract for the already-existing homepage task navigation. It adds no routes, guide pages, keyword-map entries or sitemap entries.

## Existing browser-acceptance inventory

A static comparison of the current Main tree and the existing Main Verify command found **89** Playwright E2E specs in `src/tools`, `src/pages` and `src/components`; **79** were wired into the Main Chromium lane. The ten not yet selected were exactly the two P0 specs and the eight existing-route specs in this candidate. This batch therefore closes the current source-inventory gap (89/89) without introducing a new browser project or duplicate lane. This is repository test-ownership coverage, not a claim that 89 tools or routes are fully production-accepted.

## Existing routes

| Route | Acceptance focus |
|---|---|
| `/color-converter/` | CSS name → HEX/RGB/HSL/HWB/LCH/CMYK, bidirectional edits, invalid input and recovery, 320px fit |
| `/date-converter/` (registered tool path `/date-converter/`) | ISO 8601 offset parsing, stable output under a pinned `en-GB` / `Europe/Paris` browser context, 320px fit |
| `/json-to-csv/` | JSON5 object-array input, shape errors, RFC 4180 escaping, download filename and 320px fit |
| `/json-to-yaml-converter/` | Nested conversion, supported JSON5 input, validation/recovery, empty state and 320px fit |
| `/list-converter/` | Sort ascending/descending, reverse/sort mutual exclusion, preservation of input order when no sort is chosen, wrappers and 320px control layout |
| `/text-to-binary/` | Explicit basic ASCII (0–127) boundary, validation feedback for non-ASCII and out-of-range bytes, cleanup compatibility, valid-input recovery |
| `/text-to-unicode/` | Preserve the legacy UTF-16 HTML numeric-reference contract separately from scalar code points, CJK/emoji, configurable separators and out-of-range values |
| `/token-generator/` | Configured output length/alphabet, symbol-only alphabet, no flaky assumption that random refresh must produce a different string, 320px fit |

Runtime changes are limited to List Converter's reverse/sort state coordination and narrow-screen option layout, plus Text-to-Binary's explicit basic-ASCII encoder/decoder boundary and visible validation. The Text-to-Unicode and Token Generator changes in this batch are acceptance coverage only.

The Date Converter browser context is explicitly pinned to `en-GB` and `Europe/Paris`; its expected ISO offset strings are deterministic rather than dependent on the CI runner's default timezone.

## Homepage initial-HTML discovery

The build now inspects the actual prerendered `/` HTML before deployment and asserts:
- exactly one `#home-featured` and one `#home-tasks` section;
- at least five featured task cards;
- at least twenty existing category tool links;
- the five existing initial-HTML navigation destinations: JSON Workspace, JWT Parser, Percentage Calculator, HTTP Status Checker and `/tools/`.

The parser ignores comments, raw-text elements and inert template descendants, and requires a real `href` attribute. This is a build guard over existing navigation, not a new indexable page or an instruction to expand the directory.

## CI and release boundaries

- Reuse the existing Main Chromium Verify lane and workflow ownership guard; no new workflow, job, runner or Playwright project.
- One grouped `eight-existing-routes-responsive` screenshot artifact is added. The action-version inventory is updated from 38 to 39 `actions/upload-artifact@v7.0.0` references; all action versions remain pinned.
- Unix Timestamp and PDF Signature Checker P0 browser coverage is already part of the same candidate branch from the separate 2026-12-12 acceptance record.
- S1′ protected titles, H1s, descriptions, body copy, FAQs, examples and locale copy remain unchanged. No title, H1, meta, canonical, robots, Sitemap, locale, consent or analytics setting is changed.
- Exact-head CI, Verify, artifact integrity and both relevant Pages previews are required. Preview and CI are not Production evidence; the exact Main Production deployment and smoke remain a separate release stage.
- No traffic, GSC, GA4, Bing performance, rankings, search-performance or analytics data was accessed.

## Evidence classification

- **SOURCE-VERIFIED:** existing route implementations, page registry and homepage SSR output contract.
- **IMPLEMENTATION CANDIDATE:** narrow runtime fixes on List Converter and Text-to-Binary; no public SEO copy edits.
- **PENDING:** current-Main exact-head CI/Verify, screenshot artifact inspection and Preview terminal outcomes.
- **NOT ESTABLISHED:** indexing, ranking, traffic, revenue, search lift or paid demand.


## Additional P1 route acceptance — six existing workflows (2026-12-12)

A follow-up source-only registry/test audit identified six additional existing P1 routes with no module-local browser spec and no direct module E2E entry in the Main Verify list. Their new focused tests are now added to the existing Chromium lane and the validation-ownership inventory; no new Playwright project or runner is introduced.

| Existing route | Browser acceptance added | Boundary preserved |
|---|---|---|
| `/image-compress/` | deterministic local image fixture; JPEG output magic and filename; target-KB search path respects its requested ceiling | local canvas encoding; optional telemetry beacon blocked in test; never uploads the selected image |
| `/image-to-pdf/` | two distinct images in selection order; PDF header and parsed page count; margin control; real download | browser-local image decode/PDF generation |
| `/text-diff/` | both Monaco diff panes are editable; original and revised content remain distinct; compact viewport fit | uses the shared Monaco diff editor; no new comparison engine or page copy |
| `/rsa-key-pair-generator/` | generated public/private PEM is parsed and modulus/exponent equality is verified | synthetic test key only; no screenshot, log or upload of private-key material |
| `/whois-lookup/` | pasted full-URL host normalization; explicit same-origin `/api/whois` request; mocked RDAP response and clear action | test uses a mocked Pages Function; no live registry dependency; accurately remains a server-mediated lookup |
| `/og-meta-generator/` | title/description/URL/image input produces Open Graph and Twitter markup with valid `content=` attributes | validates generated HTML only; does not claim live social-card preview or platform validation |

The six specs are included in Main Verify and in `workflow-validation-ownership.check.mjs`. One screenshot artifact group records only non-secret, representative 320px task results (RSA is deliberately excluded because its page contains a generated private key). The artifact inventory is pinned in the workflow ownership gate; the audited upload-artifact reference count is updated from 39 to 40 to match the new single group.

These are browser acceptance additions and regression checks, not evidence of search volume, ranking, demand, revenue or user research. No protected title/H1/description/body/FAQ/example/locale copy, route, canonical, robots or Sitemap was changed.
