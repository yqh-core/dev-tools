# Existing P1 browser acceptance — HTML Entities, Bcrypt, JSON Query Params and Git Memo (2026-12-10)

## Scope

Extend browser verification for four existing canonical routes:
- `/html-entities/`
- `/bcrypt/`
- `/json-to-get-params/`
- `/git-memo/`

Their P1 state in `src/seo/keyword-map.ts` is a repository execution-priority designation only. This acceptance work is not search-volume, ranking, indexation, conversion or revenue evidence.

## Source-backed behaviors

### HTML Entity Encoder & Decoder
- Uses Lodash `escape` / `unescape` for the five HTML-sensitive characters and common references.
- Offers a searchable reference table containing named, decimal and hexadecimal entity forms.
- Escaping is output encoding, not HTML sanitization. The test only asserts encoding/decoding and reference lookup.

### Bcrypt Hash Generator & Checker
- Generates bcrypt hashes locally using `bcryptjs` and a configurable 0–100 salt-round value (default 10).
- Compares supplied plaintext against an existing hash.
- Hashes are one-way; this UI does not decrypt hashes or integrate with an account/login store.
- Tests verify output shape and matching/non-matching comparison, without asserting deterministic salts or a specific generated hash.

### JSON to Query String Converter
- Converts nested JSON objects/arrays into percent-encoded bracket paths and query values.
- Reconstructs nested JSON from a query string or full URL.
- Surfaces invalid JSON and invalid percent-escape feedback.
- Tests use exact expected path/value fragments and do not claim preservation of JSON type information after query-string serialization.

### Git Commands Cheat Sheet
- Static Markdown reference for configuration, init/clone, commits, amend, reset and branch rename.
- The page is not an interactive Git client.
- The dangerous `reset --hard` examples carry a warning that uncommitted work is discarded; tests preserve this safety information and verify example discoverability.

## Planned browser acceptance

- Real input/output assertions for HTML escape/unescape and entity-table search.
- Bcrypt hash-format and round-prefix assertions; verify the generated hash against matching plaintext and reject a different plaintext; no randomized hash equality assumptions.
- Nested JSON/array → query serialization, full-URL → nested JSON reconstruction, invalid-input feedback.
- Static Git section/command discovery and the hard-reset warning.
- Responsive 320px checks and one grouped screenshot artifact across the four existing routes.

All checks are intended for the repository's existing Main Chromium Verify lane. No new workflow, job, runner, browser project or parallel lane is needed.

## Boundaries

No new routes/guides, Vue component/service behavior, protected copy/title/H1/description, keyword-map edits, canonical/robots/Sitemap/locale changes, consent/analytics changes, DNS/Cloudflare settings, AdSense action, paid spend or Production publication. No traffic, Search Console, GA4, ranking or search-performance data is used.

## Source review on current Main — 2026-12-10

- HTML Entity Encoder & Decoder imports Lodash `escape` / `unescape`. Lodash emits the apostrophe as decimal `&#39;`, not hexadecimal `&#x27;`; the prepared test assertion was corrected before activation. The entity-reference table exposes the named, decimal and hexadecimal values independently.
- The JSON-to-GET-params component renders conversion output through `TextareaCopyable`, whose stable `data-test-id="area-content"` is recognized by the repository Playwright config (`testIdAttribute: 'data-test-id'`). The expected bracket-path encoding and invalid-percent-escape feedback match the current component source.
- Bcrypt uses `bcryptjs.hashSync` and `compareSync`, default salt rounds 10; tests assert format and verify behavior rather than expecting a deterministic salt/hash. Comparison is one-way; no decryption is claimed.
- Git Memo is a static Markdown command reference, not an interactive Git client. Its current content explicitly warns that `reset --hard` discards uncommitted working-tree/index changes, matching the safety assertion.
- Route titles and canonical paths were checked against the current English locale and tool registry. No protected page copy or metadata was changed.

## Status

- E2E specs: prepared on `test/seo-p1-html-entities-bcrypt-query-git-reference-2026-12-10`.
- Verify lane and ownership wiring: still pending. PR #496 is merged; rebase and wire this cohort only after current-Main PR #499 (Favicon / QR / WiFi QR) finishes, avoiding concurrent changes to the shared Verify workflow and ownership guard.
- This branch is not based on current Main `82c4a10`; do not treat its present head as merge-ready or reuse earlier test results. Reconcile the four specs and this evidence note onto the then-current Main, rerun exact-head CI/Verify and inspect responsive screenshots.
- Exact-head CI/Verify: pending.
- Production: not published.
