# P1 browser acceptance — Bcrypt, JSON Query String and Git Commands

Date: 2026-12-10
Base Main: `09b7df0a5c4ec1b6490fa945ad1b27e37f7f70e6`
Branch: `test/seo-p1-bcrypt-json-query-git-memo-current-main-2026-12-10c`

## Existing canonical scope

- `/bcrypt/` — Bcrypt Hash Generator & Checker (P1, landed title locked)
- `/json-to-get-params/` — JSON to Query String Converter (P1, landed title locked)
- `/git-memo/` — Git Commands Cheat Sheet (P1, landed title locked)

This is source-backed browser validation of existing routes, not new URL/guide/keyword-map work. P1 is the repository's qualitative implementation sequence; it is not a search-volume or traffic claim.

## Source-verified acceptance contracts

### Bcrypt Hash Generator & Checker

- The existing page runs `bcryptjs` directly in the browser: `hashSync` creates the bcrypt result and `compareSync` compares entered plaintext with an entered hash.
- A successful output is a 60-character bcrypt hash; acceptance verifies its version/rounds prefix, copy-to-clipboard output, matching and non-matching comparisons (including malformed hashes), and a newly salted result after input changes.
- The current UI declares Salt count min 0 / max 100. The repository lock pins `bcryptjs@2.4.3`; its tagged source defaults a zero/falsy rounds request to 10, clamps non-zero values below 4 to 4, and clamps values above 31 to 31 ([upstream source](https://github.com/dcodeIO/bcrypt.js/blob/2.4.3/src/bcrypt.js#L74-L83)). The E2E checks the inexpensive lower-bound normalization (3 → 04); it does not exercise high rounds. The upper clamp is documented from source rather than timed in a browser.
- This is hash generation and comparison, not hash decryption, an account store or a server login integration. No plaintext/password is sent to an external API by this component.

### JSON to Query String Converter

- JSON → GET parameters recursively flattens nested objects and arrays into bracket paths and URI-encodes key/value pairs.
- Query string → JSON accepts a leading query string or a full URL, decodes plus as space, and reconstructs indexed bracket paths.
- Invalid JSON and invalid percent-escapes expose distinct feedback states.
- Repeated simple keys are not promised to become arrays: the current assignment logic writes each pair to the same object property. Arrays are represented with explicit indexed bracket paths such as `tags[0]` / `tags[1]`.
- Reverse parsing now rejects `__proto__`, `prototype` and `constructor` path segments before assigning decoded values into objects. The E2E includes a prototype-pollution regression and verifies `Object.prototype` remains unchanged.

### Git Commands Cheat Sheet

- This is a static reference, not an interactive Git client. Tests cover the existing configuration, setup, commit/amend and undo sections and representative commands; multi-line command examples are asserted against their containing `pre` blocks rather than requiring the whole block to equal one command.
- The visible warning that `git reset --hard` discards uncommitted working-tree and index changes is a required safety contract.
- Responsive coverage confirms code samples remain internally scrollable without document-wide horizontal overflow at 320px.

## Validation design

Three Playwright specs join the existing Main Chromium Verify command and the existing workflow ownership guard:
- `src/tools/bcrypt/bcrypt.e2e.spec.ts`
- `src/tools/json-to-get-params/json-to-get-params.e2e.spec.ts`
- `src/tools/git-memo/git-memo.e2e.spec.ts`

One grouped artifact, `bcrypt-json-query-git-memo-responsive`, captures one genuine top-of-page 320×844 screenshot per route. The browser context rejects the optional analytics-consent choice and collapses the navigation drawer only inside each isolated test context. Scroll position is reset before capture. No Production consent setting changes.

No additional workflow/job/runner/Playwright project is created. The existing action runtime inventory increases the pinned `actions/upload-artifact@v7.0.0` count by one; the exact action reference is otherwise unchanged.

## Known product boundary and follow-up

The Salt count control's 0–100 UI declaration exceeds the bcryptjs 2.4.3 effective rounds range (4–31). This batch records that discrepancy and tests only the inexpensive lower-bound normalization. Any UI-range correction is a separate rendered runtime change and remains release-held; do not rewrite protected public copy or imply upper-bound E2E timing evidence here.

## Guardrails

No protected Title/H1/description/body/FAQ/example edits, new URL/guide/keyword-map entry, canonical/robots/Sitemap/locale change, analytics/consent weakening, DNS/Cloudflare setting, AdSense action, paid spend or Production deployment. No traffic, GSC, GA4, ranking, search-volume or search-performance data accessed. S1′ freeze remains active.
