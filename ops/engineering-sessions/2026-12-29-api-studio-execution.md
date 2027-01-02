# API Studio execution — 2026-12-29

## Live repository reconciliation

- Inspection date: 2026-12-29 (America/Chicago).
- Current Main: `a4d48baf9ab5113200b9534926879fc1afcae8f2` (latest commit `docs(seo): sync Dec 29 22:03 Main checkpoint (#848)`; parent `bbf151b0f5a4d183e8488e2a5d4118b8d78fd18b`).
- Exact Main push workflows for this SHA: CI #52537521780 SUCCESS; Verify #52537521796 SUCCESS. These are docs/Main checks, not API Studio Production acceptance.
- Main's latest application-source baseline is recorded in the 2026-12-29 Main checkpoint as `63719cfc0c1caad17798a47f0c0edf954ee92c13`; this is not the current Main commit SHA.
- PR #650 is now MERGED (2026-12-28 15:10:44Z), merge SHA `6c43250d7fca1d8e32fd69d7a08ab0ea3e3fc64f`. This supersedes every prior note saying #650 is still open or awaiting review. The previous product-code WIP slot is therefore clear.
- PR #655 remains OPEN / DRAFT at head `d0a5929ac7cb74bf7615330854a5ab4867b8a712`. It is a docs-only first-request evidence PR and is behind current Main; do not treat it as code WIP or as API Studio acceptance. Its body still contains stale Main/#650 status and should not be merged without reconciliation.
- Other open PRs observed are documentation/QA PRs (#653, #651, #646, #628, #591, #523, #427, #417); no open product-code PR was present in the returned open-PR inventory. Do not infer more than that inventory establishes.

## Source and contract audit

Read the eight required governance files from current Main. Their latest visible top continuation remains dated 2026-12-11 or earlier in several files, so those snapshots are stale relative to today's Main and current owner instruction. Issue #325 still contains an older 2026-12-04 status saying API Studio is FROZEN; the current explicit owner instruction and the newer Issue #303 all-free product direction supersede that sequencing note. Do not revive any other held/frozen product.

Current Main source files re-read:
- `docs/api-studio/PM_SUPPORT_MATRIX.md` blob `1d5d4bf6e65a3e42c85547be62d261b1f8f060da`.
- `docs/api-studio/IMPORT_FIELD_MATRIX.md` blob `72eec0f511cd03394ce4ea25ad351178ffacad00`.
- `src/tools/api-debugger/environments.ts` blob `2a349f53572c46e039e52aac5242e2546f7cf54f`.
- `src/tools/api-debugger/collection.ts` blob `c639cdda89f9de10ab451331f8947f2fffd69989`.

The source contract is unchanged: `EnvStore.collection` values and metadata are workspace-wide name-keyed maps; the standard tree path has stable Collection/Folder/Request IDs, while the flat legacy import/export path must remain intact. Postman Collection `variable[]` remains explicitly UNSUPPORTED. `pm.collectionVariables` is supported but must remain bound to the active Collection execution context; every unlisted `pm.*` API remains fail-closed. Backup v1–v5 compatibility, disabled shadowing and secret metadata must be preserved. Do not silently import colliding Collection variables into the shared map.

## Product decision and acceptance

The next product slice remains Collection-ID-scoped variables, now eligible to start because PR #650 is merged and the product-code WIP slot is clear. Acceptance:
1. Two Collections can define the same variable name with different values and never cross-resolve.
2. Nested Folder, Request, explicit Send and ordered Runner carry the correct stable Collection context.
3. Preserve existing resolver precedence and disabled-variable shadowing; do not copy competitor precedence.
4. Implement Postman v2.1 Collection `variable[]` import/export with explicit create/merge/replace conflict preview and visible warnings.
5. Preserve type/secret/enabled metadata and safe export redaction.
6. Add a new backup format only if needed; keep v1–v5 restore compatibility.
7. Passive import/preview/edit/navigation/readiness make zero Relay calls; only explicit Send/Run can make requests.
8. Add unit/contract tests, focused Playwright journeys, user help and reusable method notes.
9. Re-read and honor `PM_SUPPORT_MATRIX.md` before any scripting changes; unsupported APIs continue to throw.

Competitor research checked 2026-12-29:
- Postman variable scopes: https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/variables
- Hoppscotch variables and Collection inheritance: https://docs.hoppscotch.io/documentation/features/variables and https://docs.hoppscotch.io/documentation/features/collections
- Bruno variable scopes / local storage: https://github.com/usebruno/bruno-docs/blob/main/v2/variables/overview.mdx and https://docs.usebruno.com/testing/script/javascript-reference

These sources confirm the value of Collection scope, child inheritance and local portability, but do not authorize changing API Studio's existing precedence or claiming secure-at-rest storage.

## Execution boundary

This run had GitHub repository/API access and web research, but no runnable checkout or local browser runtime. Therefore no source implementation, local tests, typecheck/build, Playwright, new Pages Preview, interactive Production journey, Send/Run or Relay request was performed. Main CI/Verify success above does not substitute for these checks. API Studio Production first-use remains UNKNOWN unless independently tested.

Issue #221 remains owner-gated for account usage/spend/alerts/cost ceilings, independent real-IP path, bounded multi-IP, four-lease/20-second expiry, quota semantics and canary/rollback. No Cloudflare, Worker, DO, WAF, billing, DNS, secrets, account settings, load tests or cross-product Relay activation were changed.

## One next action

Obtain a runnable checkout at current Main `a4d48baf9ab5113200b9534926879fc1afcae8f2` (or its verified application-source baseline), then implement and test the complete Collection-ID-scoped variables vertical slice as the sole product-code WIP. Do not start a second code PR and do not merge stale docs PR #655 as-is.


## Exact checkpoint after the session commit

- Session commit `b03ea6064ab7c0acc0655fe044fbca36116690d0` is the current PR #655 head at the follow-up check.
- PR #655 compare against Main: **diverged**, 7 commits ahead / 175 behind; merge base remains `5f116302848f15eaf2b25c00e9c0f8a58203365b`, while current Main is `a4d48baf9ab5113200b9534926879fc1afcae8f2`. Do not merge this stale docs branch as-is; it requires a fresh Main-based reconciliation, not a blind merge.
- Exact commit checks observed: two `classify-docs-only` check runs queued (IDs `162548363899`, `162548363506`); Cloudflare Pages `apistudio` check run `162548326099` in progress; commit status pending. No terminal CI/Verify/Preview success is claimed for this new commit.
- The source code WIP slot is clear because #650 merged, but this run cannot execute implementation: GitHub API/source retrieval is available; a runnable repository checkout and local Node/browser runtime are not exposed in this execution environment.
