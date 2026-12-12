# P1 browser acceptance — Bcrypt, JSON Query String and Git Commands

Date: 2026-12-10
Base Main: `9b8c9d42af80aa2237a6e560a7eb3eccd289cdd2`
Branch: `test/seo-p1-bcrypt-json-query-git-memo-main-9b8c9d4`

## Existing canonical scope

- `/bcrypt/` — Bcrypt Hash Generator & Checker (P1, landed title locked)
- `/json-to-get-params/` — JSON to Query String Converter (P1, landed title locked)
- `/git-memo/` — Git Commands Cheat Sheet (P1, landed title locked)

This is source-backed browser validation of existing routes, not new URL/guide/keyword-map work. P1 is the repository's qualitative implementation sequence; it is not a search-volume or traffic claim.

## Source-verified acceptance contracts

### Bcrypt Hash Generator & Checker

- The existing page runs `bcryptjs` directly in the browser: `hashSync` creates the bcrypt result and `compareSync` compares entered plaintext with an entered hash.
- A successful output is a 60-character bcrypt hash; acceptance verifies its version/rounds prefix, copy-to-clipboard output, matching and non-matching comparisons (including malformed hashes), and a newly salted result after input changes.
- The repository lock pins `bcryptjs@2.4.3`; its tagged source supports effective rounds 4–31 and defaults a zero/falsy rounds request to 10 ([upstream source](https://github.com/dcodeIO/bcrypt.js/blob/2.4.3/src/bcrypt.js#L74-L83)). The UI now configures `min=4` and `max=31` instead of the misleading 0–100 range. Browser acceptance verifies that a below-minimum request of 3 is normalized to 4 and that the produced hash uses the 4-round prefix; it deliberately does not benchmark the expensive upper bound.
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

The previous Salt count UI range (0–100) exceeded the pinned bcryptjs 2.4.3 effective range (4–31). This batch corrects the existing control to min=4/max=31 and verifies those bounds plus the minimum-cost hash. It does not run a high-cost rounds benchmark or change protected public copy.

## Guardrails

No protected Title/H1/description/body/FAQ/example edits, new URL/guide/keyword-map entry, canonical/robots/Sitemap/locale change, analytics/consent weakening, DNS/Cloudflare setting, AdSense action, paid spend or Production deployment. No traffic, GSC, GA4, ranking, search-volume or search-performance data accessed. S1′ freeze remains active.


## Exact-head verification correction — 2026-12-10

The first exact-head Verify run on code head `27574ead1a48b27dfbb69f386e03955ccf5812c1` failed in five new browser cases for two test-selector assumptions, not a demonstrated product regression:

- The Bcrypt test expected native HTML `min`/`max` attributes on Naive UI's text-backed number input. Those props are configured on the `n-input-number` component and are not forwarded as native input attributes. The test now checks the actual lower-bound interaction: entering `3`, leaving the field, and verifying that it normalizes to `4` before producing a 4-round hash. The source itself fixes both boundaries at 4 and 31.
- The JSON Query tests targeted `data-testid="to-json"`, but the shared `c-buttons-select` component renders its option as a normal accessible button and passes a non-ARIA `test-id` attribute. The tests now select the rendered button by its accessible name, `GET params → JSON`, without changing product markup or weakening the expected results.

These test-only corrections were committed as `3f44a0ef4d0a3294972ed333df68107b7806edfe`. The fresh exact-head CI/Verify result passed; final run IDs, Chromium count, responsive artifact and post-merge evidence are recorded in the closeout section below.


## Final verification and integration — 2026-12-10

- Final exact PR head: `e5157f2d6c84d0ad51a147b9173ff3857d2df8a7`.
- Exact-head CI [#48555591888](https://github.com/yqh-core/dev-tools/actions/runs/48555591888): SUCCESS. Independent exact-head Verify [#48555591884](https://github.com/yqh-core/dev-tools/actions/runs/48555591884): SUCCESS; **410 Chromium tests passed / 0 failed**. Main typecheck/build, SEO/example gates, responsive uploads, artifact validation and aggregate build gate all passed.
- Responsive artifact [#16409039795](https://github.com/yqh-core/dev-tools/actions/runs/48555591884/artifacts/16409039795): exactly three 320×844 PNGs; ZIP SHA-256 `925fdafad763c9bca51dcc6897cc35554247c2a0b4c0f345093fff3c6ebfbc55`. The screenshots were visually inspected; no document-wide horizontal overflow was observed.
- PR [#502](https://github.com/yqh-core/dev-tools/pull/502) was squash-merged as `fecb3f491c1dd5e50481b731df0bd1822322c769`.
- Post-merge Main CI [#48557894767](https://github.com/yqh-core/dev-tools/actions/runs/48557894767) and Verify [#48557894652](https://github.com/yqh-core/dev-tools/actions/runs/48557894652): workflow SUCCESS. The merge tree was identical to the tested PR tree; the reuse detector validated successful exact-head CI/Verify and the required aggregate build gate passed. Main product E2E was reused, not rerun unnecessarily.
- No manual Production deployment, DNS/Cloudflare/Pages/Worker change, consent/analytics change, paid spend or AdSense action was performed. No traffic, GSC, GA4, Bing, ranking or search-performance data was accessed.
