# Existing-route browser acceptance — 2026-12-11

Repository: `yqh-core/dev-tools`  
Scope: DigDevBox main site only  
Base revision reviewed: `8f35f01861355c65fac28dd29799627dba6d07b5`  
Status at creation: implementation candidate; exact-head CI/Verify pending

## Why these routes

The existing-route inventory identified ten tool E2E specs that were present in the repository but not called by Main's explicit Verify Chromium command. This batch selects two existing P0-relevant task flows with substantial implementation already in place. It does not infer search volume or promise ranking gains.

## Unix Timestamp Converter

- Existing canonical route: `/unix-timestamp-converter/`.
- Existing source detects Unix seconds, Unix milliseconds, ISO 8601, RFC 3339 and UTC inputs.
- Existing browser acceptance proved the seconds path, but did not explicitly assert the milliseconds path or narrow-screen controls.
- This batch adds a milliseconds-to-seconds conversion assertion and a 320px responsive check/screenshot. The viewport screenshot scrolls the actual converted epoch and UTC outputs into view rather than relying on a full-page capture of the introductory fold.
- The three input controls change from one inflexible row to a narrow-first stacked layout. Desktop keeps the horizontal row from the `sm` breakpoint upward.
- No title, H1, description, body copy, URL, keyword map, canonical or indexation rule is changed.

## PDF Signature Checker

- Existing canonical route: `/pdf-signature-checker/`.
- Existing implementation and fixture/unit tests distinguish non-PDF, unsigned, unsupported signature format, truncated PDF, signed-but-untrusted certificate and tampered signature states.
- The previous browser spec checked the title only. This batch adds browser-level file upload acceptance using the repository's existing real PDF fixtures.
- Mobile screenshots scroll the actual unsigned alert and the three-axis signed-but-untrusted status card into the 320px viewport; each target is asserted visible and the page is checked for horizontal overflow. These are viewport captures, not just the page's introductory fold.
- Tests explicitly preserve the product's trust boundary: cryptographic integrity, certificate trust and certificate validity are separate signals; technical output is not a legal-validity determination.

## Test and release controls

- Both specs are added to the existing Verify Chromium invocation.
- New screenshots use the existing `p0-seo-*.png` pattern and existing P0 screenshot artifact step. No new Actions artifact step or action-version count is required.
- This is route quality/functional acceptance, not new content or route creation.
- S1′ protected titles/H1s/descriptions/body/FAQs/examples, URL registry, keyword map, canonical, robots, Sitemap and locale policy remain unchanged.
- No GSC, GA4, traffic, rank or analytics data is used.
- CI/Verify must pass on the exact PR head before this batch can be called verified. Production publication remains separately gated.
