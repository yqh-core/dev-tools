# P0-C — Password Generator, UUID Generator and ULID Generator audit

> Date: 2026-12-18  
> Repository: `yqh-core/dev-tools`  
> Scope: existing Main routes `/password-generator/`, `/uuid-generator/`, `/ulid-generator/` only  
> Main reviewed: `e29347322690e61011455b7fa41f6c5a0e41ea6b` (the product source is unchanged from the read-only pre-screen at `4411a83`)  
> Status: **product implementation is in PR #641; exact-head verification is being refreshed after responsive-artifact review**

## 1. Executive decisions

| Route | Decision | Rationale |
|---|---|---|
| `/password-generator/` | **FIX** | Character generation is a shuffled bounded multiset followed by truncation, not independent sampling with replacement. It imposes an artificial maximum frequency per glyph; the symbol alphabet also includes duplicate glyphs and therefore unequal weights. |
| `/uuid-generator/` | **FIX v1 initialization** | UI supplies custom `node`, `clockseq`, `msecs` and `nsecs`; node bytes and nsecs use `Math.random`. This bypasses the library’s browser Web Crypto defaults and omits the random-node bit required by RFC 9562 §6.10. |
| `/ulid-generator/` | **KEEP** | Locked `ulid@2.3.0` default factory detects browser cryptography / Node crypto and does not use insecure Math.random unless explicitly allowed. Current EN/ZH guide correctly distinguishes standard ULID from the separate monotonic factory. |

No new URLs, aliases, locales, paid tiers, cloud processing or keyword-map records. No public titles, H1, descriptions, guides, FAQ, About or Privacy wording changes; any copy brief remains subject to S1–S12 / S1′ freeze.

## 2. Password Generator — current source and correction

### Verified current behavior

- UI controls length 8–128 (default 20), uppercase, lowercase, digits, symbols and ambiguous glyphs. Uppercase / lowercase / numbers default on; symbols and ambiguous characters default off. All classes can be disabled, in which case output is empty. Refresh and Copy are local.
- `buildPasswordAlphabet()` builds the selected glyph pool. The current symbol literal contains duplicate punctuation (including repeated period and slash), so those glyphs receive extra weight.
- `createPassword()` repeats the alphabet to a bounded multiset, shuffles it, and truncates. The shuffle uses the existing `secureRandomInt()` helper from `src/utils/secureRandom.ts`, which uses Web Crypto and rejection sampling. The random source is strong, but the sampling design is not equivalent to independent draws with replacement.
- With the current doubled multiset, any one character is artificially capped at two appearances when output length is within that multiset. This changes the output distribution and prevents legitimate repeated runs of the same glyph.

### Narrow fix

1. Deduplicate the final selected alphabet (for example, `[...new Set(alphabet)]`) so every enabled glyph has one equal slot.
2. Generate exactly `length` characters by independently selecting `alphabet[secureRandomInt(alphabet.length)]` for each position. Reuse the existing rejection-sampled Web Crypto helper; do not use modulo or Math.random.
3. Keep current class-toggle semantics, length range, ambiguous-character behavior, local-only generation, Copy and Refresh UI. Do not add minimum-per-class quotas, passphrase mode or new routes.
4. Add deterministic tests using a controlled Web Crypto word source to prove repeated characters are possible without a statistical/flaky assertion; assert the final alphabet contains no duplicate glyphs and symbol characters have one equal slot.
5. Preserve tests for 8 / 128 length boundaries, selected character classes, empty alphabet, no-network behavior and 320px layout.

### Password policy / copy boundary

NIST SP 800-63B-4 gives requirements for password verifiers, not a universal generator UI formula: 15 characters is the minimum for single-factor verifier use, 8 may be allowed when MFA is part of the authentication process, verifiers SHOULD support at least 64 characters, and composition rules should not be imposed. These requirements must not be rewritten as a universal “passwords under 16 are unsafe” claim or as a requirement that this generator enforce every composition class.

The current EN/ZH guide includes absolute claims about 16-character passwords being outside practical brute-force range. Record this as a future copy-accuracy brief only; do not alter protected public copy without formal S1′ clearance.

Competitor product checks (feature comparison, **not Google ranking claims**):
- [Bitwarden Generator](https://bitwarden.com/help/generator/): configurable password / passphrase / PIN workflows, character-class and ambiguous-character controls, and guidance against over-constraining class quotas.
- [1Password Password Generator](https://1password.com/password-generator): Random, Memorable and PIN generation modes.
- NIST [SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html): verifier requirements and composition-rule guidance.

## 3. UUID Generator — current source and correction

### Verified current behavior

- UI offers NIL, v1, v3, v4 and v5; v4 is the default; batches are 1–50. v3 / v5 take a namespace and name; output is plain text with Copy / Refresh.
- `uuid@9.0.0` is the resolved dependency in `pnpm-lock.yaml`.
- The current v1 wrapper passes `node`, `clockseq`, `msecs` and `nsecs` explicitly. The node bytes and nsecs are built with `Math.random`. Because node and clock sequence are supplied, the library’s default random initialization branch is bypassed.
- The upstream uuid@9 v1 implementation uses its default browser RNG (Web Crypto) when node / clock sequence are not supplied and sets the low-order bit of the first random node octet. RFC 9562 §6.9 says a CSPRNG SHOULD be used for random values; §6.10 specifies setting the least significant bit of the first octet when a random 48-bit node identifier is used.

### Narrow fix

1. Replace the custom v1 options callback with the library’s default `generateUuidV1()` call. Do not pass Math.random-derived node, nsecs or clock-sequence options.
2. Add browser acceptance for UUID v1 format / version / variant and assert that the least significant bit of the first node octet is set.
3. Keep the existing v4 default, versions, namespace/name behavior, batch range, local output and Copy / Refresh controls.
4. Do not add algorithm verification, server lookup, network requests or new routes.

### UUIDv7 is a separate capability decision

RFC 9562 defines UUIDv7 as Unix-epoch-time-based and sortable. Current `uuid@9.0.0` does not expose v7. Do not upgrade the UUID dependency or alter titles / guide claims in this narrow v1 correction. A later UUIDv7 capability decision must inspect package compatibility, type support, browser build size, standards tests and existing v1/v3/v4/v5 output contracts before any upgrade.

Competitor product checks (feature comparison, **not Google ranking claims**):
- [uuid.tools](https://uuid.tools/): UUID v4 / v7, ULID and Nano ID tools, browser-oriented generation and bulk workflows.
- [uuidgen.net](https://uuidgen.net/en): version-focused UUID generation and bulk workflows.
- [uuidgenerator.net API](https://uuidgenerator.net/api): API-oriented UUID generation endpoint; a server API is a different task boundary from DigDevBox’s local generator.
- [RFC 9562](https://www.rfc-editor.org/rfc/rfc9562.html): UUIDv7, CSPRNG and random-node requirements.
- Upstream [uuid@9.0.0 v1 implementation](https://raw.githubusercontent.com/uuidjs/uuid/v9.0.0/src/v1.js) and [browser RNG](https://raw.githubusercontent.com/uuidjs/uuid/v9.0.0/src/rng-browser.js).

## 4. ULID Generator — KEEP

- Lockfile resolves `ulid@2.3.0`.
- UI generates 1–100 ULIDs per refresh in Raw or JSON mode and provides Copy / Refresh.
- The v2.3.0 implementation’s default factory runs `detectPrng()`: it selects browser `crypto.getRandomValues` where available, otherwise Node crypto; insecure `Math.random` fallback is only selected when explicitly allowing insecure randomness.
- Standard `ulid()` uses a fresh random component each call. `monotonicFactory()` is a distinct opt-in generator that increments the random component for repeated / earlier timestamps.
- Existing EN/ZH guides already say that independently created ULIDs in the same millisecond are not guaranteed to sort in generation order and point users requiring strict same-millisecond order to a monotonic factory. This is accurate; keep it.
- Do not add a monotonic toggle solely to match competitor feature lists.

Sources: [ULID JavaScript v2.3.0 implementation](https://github.com/ulid/javascript/tree/v2.3.0), [ULID specification](https://github.com/ulid/spec).

## 5. P0-C execution / acceptance sequence

1. PR #641 remains the only product-code WIP. Its exact head f7e689e6fcaadac1cfc76d79a11addc6eadcaea9 passed CI, Main Verify (53/53 steps), Build and both configured Cloudflare Pages Preview checks. The Verify artifact set was downloaded for manual review.
2. Manual inspection of artifact #17230642159 found that the Password Generator 320px screenshot was captured with the sidebar still visibly occupying / covering the content's left edge. The related test had loaded the page at Desktop Chrome's default viewport and only resized afterward; this did not reliably wait for responsive state to settle and was not a strong first-load mobile assertion.
3. The Password Generator E2E case is now hardened: it simulates a stored expanded desktop preference, sets the viewport to 320px, reloads at that viewport, waits for the sider width to reach zero and the overlay to hide, verifies the H1 and password input are visible and fully inside the viewport, and only then captures the screenshot.
4. The code/test update is committed on the PR #641 branch. A fresh exact-head CI / Verify / Build / Preview result is required for that updated head; the earlier green result remains valid only for its earlier SHA. Until the new run and artifact review finish, keep PR #641 Draft and do not merge.
5. After the product PR is merged, separately verify merge-SHA Main CI / Verify, the exact Production application marker, Production browser smoke and the Main-only crawl / quality gate. Preview or PR merge alone is not Production acceptance.
6. P0-D remains next, not parallel: negative epoch recognition and Date-primary workflow correction while retaining JWT related links. UUIDv7 remains a separate dependency decision; no upgrade in P0-C.

## 6. Implementation handoff — PR #641 (2026-12-18)

The single active P0-C product batch is [PR #641](https://github.com/yqh-core/dev-tools/pull/641), branch feat/p0-c-password-uuid-csprng-20261218.

- Password Generator: the selected alphabet is deduplicated both at construction and at the final sampling boundary (including a supplied test alphabet). Each output position independently calls the existing secureRandomInt(alphabet.length); no shuffle / repeated multiset / truncation remains. The helper still uses Web Crypto and rejection sampling.
- Password unit coverage: a deterministic Web Crypto test source proves that a duplicate alphabet aab is reduced to ab and that four independent draws may legitimately repeat the same glyph; another test proves duplicate symbol glyphs receive only one alphabet slot.
- UUID Generator: v1 calls generateUuidV1() without custom node, clock sequence, timestamp or nsecs options. This delegates initialization to locked uuid@9.0.0 browser crypto behavior and its random node-bit rule. v4 default, v3/v5/NIL, quantity, Copy and Refresh remain unchanged.
- UUID browser coverage: fails the task if Math.random is called, checks UUID v1 version / variant shape and asserts bit 0 of the first node octet is set.
- ULID remains KEEP. No dependency update, URL, public title, H1, meta, guide, FAQ, privacy wording, route or network feature is included.

**Validation state at this document update:** the responsive E2E test has been strengthened on the PR #641 branch; exact-head CI / Verify / Build / Preview and review of the refreshed Password Generator screenshot are pending. Earlier head f7e689e passed all configured checks, but its old screenshot is not used as final responsive acceptance. Keep Draft until the revised head is green. Post-merge Production acceptance remains a separate gate.
