# Existing P1 tool browser acceptance — 2026-12-10

Scope: three existing routes only: /otp-generator/, /password-strength-analyser/ and /iban-validator-and-parser/.

## Source-backed checks
- TOTP: generated Base32 value format, known Base32-to-hex mapping, six-digit current code, selected value in the setup URI, QR image data URL rendering, and 320px layout.
- Password Strength: estimated duration updates as input changes, the dictionary-attack limitation remains visible, the synthetic mobile test verifies no `/api/apiproxy` relay request, and input/results fit at 320px.
- IBAN: lowercase/space/hyphen normalization, country and BBAN extraction, friendly formatting, empty-input cleanup, and 320px layout.

These are browser regression tests for implemented behavior. P1 is the repository execution priority only; no search-demand, ranking, indexation or revenue claim is made.

## Boundaries
No new route, Vue component/service behavior, page copy, title, H1, description, guide, keyword-map entry, canonical, robots, Sitemap, locale, privacy/consent setting or Production configuration changes. No traffic, Search Console, GA4 or search-performance data was accessed. No paid spend or Production release is included.

## Status
- Browser specs: implemented on the existing PR #496 branch; reconciled to current Main in this continuation.
- Main Chromium workflow selection and grouped screenshot artifact: connected in the existing Verify lane.
- Exact-head CI/Verify: pending on the reconciled PR #496 head.
- Production: not published.

## Final test refinements — 2026-12-10

The responsive TOTP case also verifies the rendered QR image uses an in-page `data:image/` source and that the `otpauth://` link carries the supplied Base32 secret. This checks the actual setup affordance rather than merely the presence of a QR container.

The Password Strength mobile case records browser requests to `/api/apiproxy` while calculating the estimate and asserts that no relay request occurs. This matches the source-computed, browser-local estimator. It does not broaden the privacy claim to unrelated tools or imply that all DigDevBox tasks are offline.
