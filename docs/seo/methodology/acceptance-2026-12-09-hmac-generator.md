# HMAC Generator — browser acceptance record

Date: 2026-12-09  
Prepared against PR #464 head: `8809f9bc8c0ba1faa57f70c219eb3628ee0a0a7d`  
Scope: existing DigDevBox main-site route only

## Source evidence

- `src/tools/hmac-generator/hmac-generator.vue` defines the algorithm selector and maps MD5, RIPEMD160, SHA1, SHA3, SHA224, SHA256, SHA384 and SHA512 to CryptoJS HMAC functions.
- Output selector uses Binary, Hexadecimal, Base64 and Base64url.
- Message, secret, algorithm and encoding are reactive inputs; the digest is recomputed from those values.
- The existing keyword-map entry for `/hmac-generator` is P1 / landed. This is repository priority metadata only; it is not measured demand, ranking or indexation.
- There is no dedicated HMAC Generator browser spec in the current Main source tree.

## Proposed browser acceptance

| Workflow | Assertion |
|---|---|
| SHA-256 | Standard HMAC-SHA256 vector for message `The quick brown fox jumps over the lazy dog` and key `key` |
| SHA-1 | Switch algorithm and match the corresponding standard HMAC-SHA1 vector |
| Base64url | Switch output encoding and verify URL-safe Base64 digest representation |
| Recalculation | Change the secret and confirm the digest changes; confirm copy action remains available |
| Mobile | 320px viewport has no horizontal document overflow |

The new spec is assigned to the existing Main Chromium Verify suite and existing Main/API Studio ownership test. No new job/lane is proposed.

## Scope and limits

This is test-only work plus Verify ownership and SEO documentation. No HMAC component, visible copy, guide, metadata, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent, DNS/Cloudflare production setting, AdSense or spend is changed.

This batch is prepared on top of the Nano ID / Chmod work branch and must not be opened for PR validation until that parent batch has terminal exact-head CI/Verify results. If the parent branch changes, reconcile against its final merged Main commit before opening. A passing CI/Verify is not Production publication authorization.
