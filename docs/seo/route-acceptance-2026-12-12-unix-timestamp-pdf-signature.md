# Existing-route browser acceptance — Unix Timestamp and PDF Signature Checker

**Date:** 2026-12-12  
**Repository:** `yqh-core/dev-tools`  
**Main base:** `d2da3244b58313d0c434fad83c9086c567de767a`  
**Candidate branch:** `test/seo-existing-tools-and-homepage-discovery-main-20261212`  
**Status:** safely reconciled onto current Main; exact-head CI/Verify and Preview pending.

## Why this batch

Both routes already exist and have documented user-facing tasks. The work closes concrete acceptance gaps: Unix milliseconds and narrow-screen control fit; PDF file-result state distinctions and honest certificate trust wording. No search-volume or ranking effect is inferred.

## Unix Timestamp Converter — `/unix-timestamp-converter/`

- Keep the implemented seconds, milliseconds, ISO 8601, RFC 3339 and UTC parsing behavior.
- Add a browser path for a 13-digit milliseconds value, asserting the corresponding epoch-seconds output and UTC date.
- Stack the input, Now button and format selector on narrow viewports, returning to a row at the `sm` breakpoint.
- Use a viewport-relative output label width so the converted 13-digit value has usable space at 320px.
- Browser acceptance captures the real converted values at 320px and checks that the value fits its input text area and the page has no horizontal overflow.

## PDF Signature Checker — `/pdf-signature-checker/`

- Use the existing repository fixtures for non-PDF, unsigned PDF, unsupported signature format, truncated PDF, signed-but-untrusted certificate and tampered document states.
- Assert that signature integrity, certificate trust and certificate validity remain separate signals. Technical verification is not a legal determination.
- Capture the actual unsigned alert and signed status card in a 320px viewport; check no horizontal overflow.

## Validation and release

- Add both existing-route E2E specs to the existing Main Chromium Verify invocation.
- Reuse the existing P0 responsive screenshot artifact pattern; no new workflow, job, runner, browser project or upload-artifact action is introduced.
- The previous PR #514 branch was based on `8f35f018` and had no exact-head check after its final `[skip ci]` correction. Those old results are not reused; this current-Main branch requires its own exact-head validation.
- S1′ protected titles, H1s, descriptions, body copy, FAQs and examples remain unchanged. No URL, guide, keyword-map entry, canonical, robots, Sitemap, locale, analytics/consent or account configuration changes.
- Production publication remains a separate release gate. CI/Preview are not production or indexation evidence.
- No traffic, Search Console, GA4, Bing performance, ranking, search-performance or analytics data was accessed.

## Evidence classification

- **SOURCE-VERIFIED:** existing route implementations and the prior exact PDF fixtures in the repository.
- **IMPLEMENTATION CANDIDATE:** the responsive Unix Timestamp control adjustment and the new browser acceptance.
- **PENDING:** exact current-head CI, Verify, screenshot artifact inspection and Preview checks.
- **NOT ESTABLISHED:** search uplift, indexation change, traffic, revenue or legal validity of a PDF signature.
