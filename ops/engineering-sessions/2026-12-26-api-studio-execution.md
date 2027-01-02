# 2026-12-26 API Studio execution checkpoint

## Live repository state

Inspection date: 2026-12-26 (America/Chicago).

- Main remains `5f116302848f15eaf2b25c00e9c0f8a58203365b`; repository commit search returned it as the newest commit.
- Exact Main push CI #50490985136 and Verify #50490985194 are terminal SUCCESS for that SHA.
- The only product-code WIP remains [PR #650](https://github.com/yqh-core/dev-tools/pull/650), head `4a7e24d546bde6dd5256026c9f9df0042f989364`. Exact-head CI #50496860146 and Verify #50496860149 are terminal SUCCESS. PR has no submitted review and no review threads; it remains open. Do not merge without authorized review.
- PR #655 is a docs-only Draft QA record. Its current recorded head is `62de0f219ba5b17b202a81fa064951bf78efeb7f`; exact-head CI #51852383749 and Verify #51852383750 are terminal SUCCESS. These runs validate that docs head only, not API Studio product behavior. The CoderKit Preview comment #8010420798 is a Preview deployment, not Production acceptance.
- Main's operating-document top snapshots remain stale (START_HERE begins with 2026-12-11 / old Main 8f35...); do not quote those embedded snapshots as live state.

## Current API Studio source contract

Main source blobs re-read:

- `docs/api-studio/PM_SUPPORT_MATRIX.md`: blob `1d5d4bf6e65a3e42c85547be62d261b1f8f060da`. `pm.collectionVariables` is supported through the existing scoped write/resolver contract. Unsupported `pm.*` APIs remain fail-closed. The documented resolver precedence is local > iterationData > environment > collection > globals; do not silently alter it.
- `docs/api-studio/IMPORT_FIELD_MATRIX.md`: blob `72eec0f511cd03394ce4ea25ad351178ffacad00`. Postman v2.1 Collection `variable[]` remains UNSUPPORTED pending per-Collection identity. Preserve the separate tree-standard and flat-legacy import/export contracts.
- `src/tools/api-debugger/environments.ts`: blob `2a349f53572c46e039e52aac5242e2546f7cf54f`. Collection values and metadata remain workspace-wide name-keyed maps (`collection?: Record<string, string>` and matching metadata map).
- `src/tools/api-debugger/collection.ts`: blob `c639cdda89f9de10ab451331f8947f2fffd69989`. Stable-ID nested Collection/Folder/Request tree and separate flat compatibility path already exist. Preserve them.

## Product decision and acceptance

The next API Studio slice remains Collection identity + Collection-scoped variables. Required evidence:

1. Two Collections may hold the same variable name with different values and resolve independently.
2. Nested Folder/Request and Runner use the owning Collection context.
3. Existing resolver precedence and disabled-variable shadowing semantics remain unchanged.
4. Postman v2.1 Collection `variable[]` import/export round-trips with explicit conflict handling; no silent merge into a workspace-wide map.
5. Backup v1–v5 restore compatibility and disabled/secret/type metadata remain intact.
6. Passive preview/import/edit/navigation causes zero Relay calls; only explicit Send/Run may perform network work.
7. `pm.collectionVariables` is bound to the active Collection; unsupported `pm.*` stays fail-closed.

No implementation or test was attempted because this execution has GitHub API access but no mounted repository checkout/local browser runtime. No local test, new API Studio Preview, or Production user journey is claimed.

## Fresh competitor research — 2026-12-26

- [Postman variable scopes (v12)](https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/variables): broad-to-narrow precedence is global, collection, environment, data, local; narrower matching scope wins.
- [Postman script variable APIs](https://learning.postman.com/latest-v-12/docs/tests-and-scripts/write-scripts/postman-sandbox-reference/pm-variables): documents `pm.collectionVariables` and scope-aware script access.
- [Hoppscotch variables](https://docs.hoppscotch.io/documentation/features/variables): collection scope covers an individual Collection and child folders; its precedence is request > collection > predefined > environment > global.
- [Hoppscotch collection properties](https://docs.hoppscotch.io/documentation/features/collections): collection properties inherit to subfolders and requests, with child overrides.
- [Bruno variable overview](https://docs.usebruno.com/variables/overview): local collection/folder/request storage and explicit precedence hierarchy.

These are workflow references, not instructions to copy competitor precedence. API Studio must preserve its established resolver semantics unless a separately tested migration decision proves necessary.

## Production boundary

A fresh web-reader attempt to open both `https://apistudio.digdevbox.com/` and `https://www.digdevbox.com/api-studio/` failed with an internal page-access error on 2026-12-26. This does not establish an outage. Production first-request behavior remains UNKNOWN; no interactive browser, viewport test, Send/Run, or Relay request was performed.

## Automation reconciliation

- Current task `last_run.id=1b64dde7-5c38-8333-a168-36198d934b4d`, `recorded_status=in_progress`.
- `latest_result.run_id=f2fa2372-86a8-832d-a580-51f515e32895` is the prior completed run. IDs differ; its narrative is not attributed to this execution.
- Automation ID, title, schedule, timezone, recurrence, timing mode and enabled state were not changed.

## Next action

Complete authorized review/closure of PR #650. Once the single product-code WIP slot is released and a runnable Main checkout is available, implement the Collection identity/scoped-variable slice as one code + tests + guide + methodology batch. Keep Relay/account/Cloudflare/DNS/secrets gates unchanged.
