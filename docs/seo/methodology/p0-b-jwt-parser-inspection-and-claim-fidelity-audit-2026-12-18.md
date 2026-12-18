# P0-B — JWT Parser inspection, security-boundary and claim-fidelity audit

> Date: 2026-12-18  
> Route: https://www.digdevbox.com/jwt-parser/  
> Status: **source / competitor pre-screen complete; narrow claim-display regression identified; implementation deferred until Batch 0 Production acceptance**  
> Scope: current three-segment compact JWS decoder only. No verification, signing, JWE decryption, new route or key handling.

## 1. Executive decision

KEEP `/jwt-parser/` as a browser-local, decode-only inspection tool. The most important differentiator is its explicit separation between decoding and trusting a token, not feature parity with full verification / signing workbenches.

A source-backed claim-fidelity issue was identified: primitive JSON claim values are stringified through Lodash `toString()`. Lodash returns an empty string for `null`, which means a valid claim such as `"optional": null` is rendered as an empty value. This loses the distinction between JSON `null` and an empty string. The current tests do not cover null claim values. Record this as a narrow product fix candidate; reproduce with a unit / browser regression before implementation.

Do not add online signature verification, JWKS fetching, signing, key entry or JWE decryption as part of this route. These require a separate security model, key-handling and algorithm-validation review. A decode-only page must never imply that the token is valid or trusted.

## 2. Verified current implementation

Inspected current application source on Main app commit `9f46e24f8bb0743f5719798ac7989d18e27dfa5d`:

- [Route registration](https://github.com/yqh-core/dev-tools/blob/main/src/tools/jwt-parser/index.ts) registers the existing `/jwt-parser` route.
- [Decode service](https://github.com/yqh-core/dev-tools/blob/main/src/tools/jwt-parser/jwt-parser.service.ts) accepts only a three-part compact JWS string. It rejects empty input, whitespace, wrong segment count, invalid Base64URL alphabet and non-JSON / non-object Header or Payload. It decodes the JOSE Header and Claims Set Payload and returns the third signature segment unchanged.
- The service does **not** verify a signature, validate an issuer / audience / expiry as a trust decision, sign tokens, fetch JWKS or decrypt five-part compact JWE.
- [UI component](https://github.com/yqh-core/dev-tools/blob/main/src/tools/jwt-parser/jwt-parser.vue) shows the JOSE Header, Claims Set Payload and opaque signature segment, with a visible not-verified warning. Input is held in a Vue ref, not `useStorage`.
- [Service tests](https://github.com/yqh-core/dev-tools/blob/main/src/tools/jwt-parser/jwt-parser.service.test.ts) cover valid decode-only behavior, signature-segment preservation, empty signature segment, malformed compact strings, Base64URL failures and non-object Header / Payload.
- [Browser E2E](https://github.com/yqh-core/dev-tools/blob/main/src/tools/jwt-parser/jwt-parser.e2e.spec.ts) covers not-verified messaging, exact signature display, malformed-token recovery, English / Chinese localization, 390px / 1440px layout and a request observer proving the pasted sample token does not appear in any request URL or request body.
- [English and Chinese usage guides](https://github.com/yqh-core/dev-tools/blob/main/src/tools/guides.en.ts) describe decoding only, the third segment remaining encoded, NumericDate display-only, JWE unsupported, no trust decision and advice to use sanitized tokens. No guide rewrite is currently authorized.

## 3. Claim value fidelity finding

In `jwt-parser.service.ts`, `parseClaims()` formats objects / arrays using `JSON.stringify(value, null, 3)` but routes other primitive values to Lodash `toString(value)`. Lodash's official documentation states that `_.toString(null)` returns an empty string: [Lodash `toString`](https://lodash.com/docs#toString).

For a valid Claims Set such as:

```json
{
  "sub": "123",
  "optional": null,
  "active": false,
  "empty": ""
}
```

the null value is therefore transformed to `""` before it reaches the claim table. `false` remains `false`, and numeric zero remains `0`; but `null` becomes visually indistinguishable from an empty string. This is a display fidelity problem, not a signature-verification result.

### Narrow regression / fix candidate

1. Add a unit fixture containing `null`, empty string, `false`, zero, nested object and array claims; assert that each value is represented without collapsing distinct JSON types.
2. Add a browser E2E case for a valid three-segment sample with a null claim and an empty-string claim; assert their displayed values are distinguishable.
3. The smallest likely correction is to preserve JSON `null` as the literal string `null` in the display model while leaving other primitive presentation unchanged. Confirm the actual rendered output before choosing final UI wording.
4. Preserve the current not-verified warning, no-network-token assertion, 320/390 mobile coverage and existing error recovery.

Do not expand this fix into broader JSON claim formatting, server-side validation, claim trust decisions or algorithm policy.

## 4. Security boundary and standards context

- [JWT.io Introduction](https://www.jwt.io/introduction) explains that decoding reads Base64URL-encoded Header / Payload, whereas verification checks signature integrity and application trust context. A successful decode alone is not proof of validity.
- [RFC 8725 — JSON Web Token Best Current Practices](https://www.rfc-editor.org/rfc/rfc8725.html) requires verification implementations to constrain acceptable algorithms and not trust the token's `alg` header as the sole policy input. It also addresses issuer / subject validation and UTF-8 handling.
- [RFC 7519 — JSON Web Token](https://www.rfc-editor.org/rfc/rfc7519.html) defines JWT claims and the compact serialization model. NumericDate claims such as `exp`, `nbf` and `iat` are seconds since the Unix epoch; this page only formats them for display.
- [Auth0 JWT validation guidance](https://auth0.com/docs/secure/tokens/json-web-tokens/validate-json-web-tokens) recommends trusted application middleware / libraries for validation rather than treating an online decoder as an authentication authority.

Security-sensitive competitor features are not a request to duplicate them. Verification would need pinned algorithms, key provenance, issuer / audience policy, JWK/JWKS trust handling, failure semantics and rigorous browser tests. No such scope is authorized here.

## 5. Direct competitor product inspection — 2026-12-18

This is a product-page feature comparison, **not a claim about Google ranking positions**:

| Product / source | Observed product scope | Relevance to DigDevBox |
|---|---|---|
| [JWT.io Debugger](https://www.jwt.io/) and [Introduction](https://www.jwt.io/introduction) | Decode Header / Payload; optional signature verification with a supplied secret; generate / sign tokens. | Broad, established decoder + verifier + generator workbench. DigDevBox should differentiate through a clean, honest decode-only inspection and privacy boundary rather than casually handling user secrets. |
| [TokenPrism](https://tokenprism.dev/) | Claims browser decoding, signature verification against keys / JWKS, RFC 8725 linting, key generation, JWE encrypt / decrypt and JWT diff. | A broad security workbench; not an appropriate feature scope for the current simple decoder without a distinct security architecture. Privacy statements are vendor claims, not independent verification. |
| [jwtdev](https://jwtdev.com/about) | Describes a browser JWT debugger with decoder, verifier, encoder and JWE decrypter; states it has no backend and does not send input. | Supports the distinction between basic inspection and separate signing / verification / decryption workflows. Treat privacy statements as product claims. |
| [iamops JWT tool](https://iamops.dev/tools/jwt/) | Decode and verify using HMAC secret, PEM public key, JWK / JWKS; optionally check issuer / audience and time claims; describes client-only processing and warns against production secrets. | Demonstrates the extra trust and secret-management decisions required for a verifier. The current DigDevBox tool does not ask for keys and should stay that way in this work batch. |
| [Duende JWT Decoder](https://duendesoftware.com/blog/20251120-inspect-and-validate-json-web-tokens-with-the-duende-jwt-decoder) | Describes decoded claim inspection, inline claim descriptions and optional public JWK retrieval for validation. | Useful reference for claim comprehension and the distinction between inspecting data and validating trust; no need to copy automatic key retrieval. |

Competitor statements about browser-only or no-backend behavior have not been independently audited. DigDevBox's own no-token-in-request guarantee is grounded in the current E2E source, not competitor marketing claims.

## 6. SEO intent and page differentiation

Source-of-truth [keyword map](https://github.com/yqh-core/dev-tools/blob/main/src/seo/keyword-map.ts) assigns `jwt decoder` as the primary query, with `jwt parser online`, `jwt debugger`, `alg: none` and `JWKS/JWK` as related research terms. The current locked title is `JWT Decoder & Parser — Claims & Expiration`.

Keep the current route as a readable three-segment token inspection tool. Distinguish:
- **Decode / inspect:** Base64URL-decode Header and Payload; no key required; no trust decision.
- **Verify / validate:** cryptographic signature verification plus expected key / algorithm / issuer / audience / time policy; must occur in a trusted application context.
- **Decrypt JWE:** five-part encrypted token; requires appropriate key material and a separate workflow.

Do not create a second JWT decoder route for `parser` vs `decoder`; the current route already covers both terms. Do not treat `alg: none` as an algorithm validation result; only display the decoded header and maintain the not-verified warning.

## 7. Decision and status

| Area | Decision |
|---|---|
| Existing route / main intent | **KEEP** |
| Decode-only behavior | **KEEP** |
| Signature / issuer / audience verification | **DO NOT BUILD in this batch** |
| JWE decryption / signing / JWKS fetch | **DO NOT BUILD in this batch** |
| Null claim rendering | **FIX candidate; add regression before implementation** |
| Local processing / no token in request | **KEEP + preserve tests** |
| New route / title / public-copy edits | **DO NOT BUILD / frozen pending S1′ clearance** |

**Status:** discovery pre-screen complete; no product code, tests, page copy, metadata, route, canonical, Sitemap, analytics, AdSense, CMP, consent, DNS, Cloudflare, Pages, Worker or Production setting changed.

## 8. Source references

- RFC 8725: https://www.rfc-editor.org/rfc/rfc8725.html
- RFC 7519: https://www.rfc-editor.org/rfc/rfc7519.html
- JWT.io: https://www.jwt.io/
- JWT.io Introduction: https://www.jwt.io/introduction
- Lodash `toString`: https://lodash.com/docs#toString
- Auth0 validation guidance: https://auth0.com/docs/secure/tokens/json-web-tokens/validate-json-web-tokens