# Token Generator secure randomness and browser acceptance — 2026-12-10

## Decision

Improve the existing P1 `/token-generator/` product rather than create another route or edit frozen SEO copy. The output is commonly used as a token/secret, so generation must use the browser's cryptographically secure random source rather than a general-purpose PRNG.

## Verified source gap

At the Main baseline reviewed for this work, `src/tools/token-generator/token-generator.service.ts` delegated to `shuffleString()` in `src/utils/random.ts`. That helper uses `Math.random()`. This is not an appropriate random source for security-sensitive token generation.

The default character strings also omitted `N` and `n` accidentally, and the symbol set contained duplicate entries. Those details biased/limited the selectable character set independently of the PRNG issue.

## Change

- Generate candidate values with `crypto.getRandomValues()` using `Uint32Array`.
- Use rejection sampling before mapping values into the configured alphabet; this avoids modulo bias.
- Build the default alphabet with all 26 uppercase and lowercase letters, digits and the configured symbols; deduplicate repeated characters.
- Validate that requested lengths are non-negative safe integers. An empty alphabet or zero length still returns an empty string.
- Fail closed with a clear runtime error when Web Crypto is unavailable; do not fall back to `Math.random()`.
- Keep the existing UI controls, defaults, route and copy unchanged.

## Acceptance added

- Unit regression asserts the token path does not call `Math.random()`, checks length/empty behavior and rejects invalid lengths.
- Existing alphabet-specific unit coverage remains in place.
- The existing browser spec verifies token refresh, the default 64-character output and a 320px viewport with no horizontal overflow.
- The token browser spec is included in the existing Main Chromium Verify lane; a grouped responsive screenshot artifact is uploaded. No new runner, workflow or Playwright project is introduced.

## SEO and release boundaries

- Existing P1 keyword-map ownership for `/token-generator/` is unchanged; this is not a search-volume, ranking or revenue claim.
- No new URL, keyword mapping, page copy, title, H1, description, guide, canonical, robots directive, Sitemap entry, locale or internal link is changed.
- No traffic, Search Console, GA4, ranking or search-performance data is consulted.
- Exact-head CI, Verify, responsive artifact validation and Cloudflare PR Preview checks must pass before this branch is considered accepted.
- This branch is not a Production publication. Main merge / Cloudflare Production deployment remains separately gated.

## Status

- Source change and tests: implemented on branch `seo/p1-token-generator-crypto-rng-2026-12-10`.
- Exact-head CI/Verify: pending PR creation and execution.
- Production: not published.
