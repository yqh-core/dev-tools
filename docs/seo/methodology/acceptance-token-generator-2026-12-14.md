# Existing-route acceptance: Token Generator — 2026-12-14

**Repository:** `yqh-core/dev-tools`  
**Original Main base:** `0396fc3458c5af08062641fb642c0481e49c7d49`  
**Merged Main:** `603dc60f62bbbf345c85b2abb4daebd583386237`  
**Branch:** `seo/token-generator-csprng-20261214`  
**Route:** `/token-generator/`  
**Status:** MERGED into Main via PR #549; exact PR CI/Verify and post-merge Main CI/Verify all successful.

## Source-confirmed defects

1. `buildTokenAlphabet` was inlined in `createToken` and used the strings `ABCDEFGHIJKLMOPQRSTUVWXYZ` and `abcdefghijklmopqrstuvwxyz`. The letter N/n were missing, even though the controls represent full uppercase/lowercase alphabets.
2. Token creation imported the generic `shuffleString` from `src/utils/random.ts`. That helper uses `Math.random()`, which is not a cryptographically secure source and is inappropriate for a security token generator.
3. The query-parameter-backed length could be read independently of the visible slider's 1–512 range. The service did not explicitly fail closed for invalid or over-limit values.

The Password Generator had already implemented Web Crypto + rejection sampling in a local helper, which made the security inconsistency concrete.

## Implementation

- Added a shared `src/utils/secureRandom.ts` unsigned 32-bit sampler using `globalThis.crypto.getRandomValues` and rejection sampling to remove modulo bias.
- Added deterministic tests for the sampler's accepted range, rejection of the biased upper tail, and invalid inputs.
- Updated Password Generator to consume the shared helper without changing its alphabet, shuffle behavior, length controls or route.
- Extracted Token Generator's built-in alphabet builder and restored the complete A–Z / a–z sequences.
- Token characters are sampled independently using the shared Web Crypto primitive. No `Math.random()` or generic non-security random helper is used in the token path.
- Custom alphabets are sampled as Unicode code points. Invalid, empty, non-integer, zero/negative or over-512 lengths return an empty string rather than allocating an unbounded repeated alphabet.
- The existing token route and UI are retained. No public SEO copy, title/H1/meta, guide, keyword map, canonical, robots, Sitemap, locale, internal-link or consent change.

## Acceptance coverage

Unit tests:
- exact complete upper/lowercase alphabets, including N/n;
- only enabled character classes;
- configured lengths through the existing 512 maximum;
- existing symbol alphabet;
- custom Unicode alphabets sampled by code point;
- invalid length and empty custom alphabet fail-closed behavior;
- explicit `crypto.getRandomValues` use and no `Math.random()` call;
- shared rejection-sampling edge case and invalid source values.

Existing Main browser suite:
- retains the current route title lock, token length/character sets, refresh, symbol set and 320px viewport assertions;
- adds an out-of-range `length=513` URL parameter assertion and confirms empty output.

No new Playwright project, workflow lane, runner or screenshot artifact is introduced; the existing token E2E spec is already part of Main Verify.

## SEO and commercialization boundaries

This is a task-correctness/security change on an existing route, not a content or URL expansion. S1′ public-copy freeze is preserved. All DigDevBox product features remain free. No payment, account, ad, AdSense, CMP, consent, DNS, Cloudflare, Production or remote-storage change is included.

AdSense remains BLOCKED / UNKNOWN pending current owner-side Sites/ads.txt, Policy Center (including Regulatory/TCF), and Privacy & Messaging / certified CMP evidence. No traffic, GSC, GA4, Bing performance, ranking, ad-report, earnings or revenue data was queried.

## Validation ledger

- Source findings: **VERIFIED** against Main `0396fc3`.
- Shared Web Crypto sampler, Token Generator fix and Password Generator refactor: **ADDED**.
- Unit and existing-route browser coverage: **ADDED**.
- PR CI [#49243803772](https://github.com/yqh-core/dev-tools/actions/runs/49243803772) and Verify [#49243803878](https://github.com/yqh-core/dev-tools/actions/runs/49243803878): **SUCCESS** on exact PR head `925cde1`.
- Squash merge commit: `603dc60f62bbbf345c85b2abb4daebd583386237`.
- Post-merge Main CI [#49245935104](https://github.com/yqh-core/dev-tools/actions/runs/49245935104) and Verify [#49245935083](https://github.com/yqh-core/dev-tools/actions/runs/49245935083): **SUCCESS** on exact Main `603dc60`, including post-merge API Studio validation and aggregate Build.
- No manual Production deployment, DNS, Cloudflare/Pages, consent/CMP or AdSense mutation was performed. CI/Verify are technical release evidence, not proof of a manually initiated Production release.
