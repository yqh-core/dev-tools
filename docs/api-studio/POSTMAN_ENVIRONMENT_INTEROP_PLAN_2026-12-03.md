# API Studio — Postman Environment JSON interoperability plan

**Date:** 2026-12-03  
**Status:** implementation candidate prepared on `feat/api-studio-finalize-postman-environment-v5`; exact-head automation and Production acceptance pending  
**Owner product:** API Studio at https://apistudio.digdevbox.com  
**Tracking:** dev-tools issue #303

## 1. Why this is next

API Studio has shipped Collection / Folder / Request auth inheritance (#409), response assertion filters and local re-evaluation (#412), Collection Run History (#403/#405), and the response inspector (#385). Do not rebuild those features.

A source-level audit found that environments were browser-local strings with Environment → Collection → Global precedence. The custom “Export resolved variables” remains a separate flattened format. This closeout candidate adds per-scope variable metadata, Postman Environment JSON import/export and backup v5 without pretending that Collection `variable[]` is collection-isolated.

Postman documents collection and environment/global import/export as separate data operations:
- Exporting data: https://learning.postman.com/latest-v-12/docs/getting-started/importing-and-exporting/exporting-data
- Importing data: https://learning.postman.com/latest-v-12/docs/getting-started/importing-and-exporting/importing-data
- Managing environments: https://learning.postman.com/latest-v-12/docs/use/send-requests/variables/managing-environments

This is a workflow gap for users migrating a workspace between API clients. It is more valuable now than adding another protocol surface.

## 2. Scope for the first release

Implement **Postman Environment v2 JSON portability** for one selected environment:
- Import a local .postman_environment.json file.
- Validate and preview before writing.
- Export the selected environment to a Postman-compatible environment JSON file.
- Keep the current custom “Export variables” action as a separate, clearly named tool; do not silently change its schema.
- No network request, Relay call, credential probe, hosted sync or account connection is required.

Global-scope file support is a separate follow-up once Global import target and precedence behavior are explicit. Collection variable[] import is deferred until the internal Collection scope model is redesigned (see §7).

## 3. Input contract

Accept a JSON object with at least:
- **name**: non-empty environment name.
- **values**: array of entries with a non-empty **key** and a **value** that can be represented by the product's supported variable value type.

Recognize the standard Postman metadata where present:
- **_postman_variable_scope: "environment"**
- **_postman_exported_at**
- **_postman_exported_using**
- optional **id**

Per entry, inspect:
- **key**
- **value**
- **type** (known types such as **default**, **secret**, and **any**; validate exact supported semantics against fixtures before coding)
- **enabled** (default only when omitted; do not reinterpret explicit false as true)

Parser rules:
1. Validate JSON syntax, top-level object, scope marker when present, required name, values array, each entry shape, key and value types.
2. Reject duplicate keys within the file with a readable, actionable preview error. Never let “last duplicate wins” silently discard user data.
3. Retain disabled entries and their state. Do not quietly import them as active variables.
4. Retain empty-string values distinctly from missing values.
5. Unknown variable types or unsupported fields must appear in a warning list. Define whether the file is safely importable; do not claim full fidelity.
6. Never include secret values in logs, error copy, preview summaries, telemetry or test failure messages.

## 4. Preview and conflict decisions

The importer must not mutate storage until the user confirms a clear action.

Preview should show:
- file/environment name and recognized scope;
- number of variables to add, update, leave unchanged, keep disabled and warnings;
- secret count, with values always masked;
- duplicate and malformed-entry errors;
- existing-environment conflicts and affected keys.

Offer explicit actions:
- **Create new environment** — choose a non-conflicting name; never silently replace an existing environment.
- **Merge into existing** — show per-key add/update/conflict decisions. Preserve existing values unless the user explicitly chooses incoming values for a conflict.
- **Replace existing environment** — require a clear destructive confirmation and show the key count that will be replaced.

If the internal data model cannot represent one of the incoming fields (especially enabled or type), block the write or show a precise loss-of-fidelity warning and require an explicit choice. Never silently discard it.

## 5. Export contract

Export the selected environment with the Postman environment JSON structure:
- **name**
- **values[]** entries containing **key**, **value**, supported **type**, and **enabled**
- **_postman_variable_scope: "environment"**
- optional Postman exporter metadata only when valid and appropriate

**Safe export is the default.**
- Marked secret values are blanked in the exported file and keep a secret type marker.
- Show a clear notice that safe export omits literal secret values; it does not encrypt them.
- A separate, deliberate action may allow full-value export only after a confirmation that identifies the selected environment and warns that the resulting file contains credentials.
- No automatic clipboard write or download until the user chooses export.
- Exported content and download filenames must not leak values.

Keep the existing flattened “Export variables” output separate and explain that it is API Studio's resolved-variable format, not a Postman environment file.

## 6. Internal data-model work to assess before implementation

Current environment storage already distinguishes named environments, values, secret markers and precedence. Verify whether it stores enabled and Postman type semantics. If not, design a backwards-compatible schema migration before connecting the file UI.

Expected behavior to specify:
- disabled variable resolution at Environment, Collection and Global precedence;
- whether a disabled higher-scope value allows a lower-scope value with the same key to resolve or instead makes the name unresolved;
- empty string versus unset;
- secret marker preservation through edit, backup and restore;
- default/any types and unknown vendor-specific types.

Do not choose a resolution rule by intuition. Check Postman's documented behavior and lock it with fixtures plus resolver tests.

## 7. Explicitly deferred: Collection variables and Global files

The current application has one shared Collection variable scope rather than a variable store keyed by each Collection ID. Postman Collection variable[] semantics are collection-specific. Importing multiple Collections into the shared scope could overwrite or cross-contaminate variables.

Therefore:
- Do not map Collection variable[] into the shared Collection scope.
- Do not claim full Postman Collection v2.1 portability.
- Design collection-bound variable storage (or a deliberately named compatibility limitation) as a separate decision with migration and precedence tests.
- Global environment files can be added as a separate importer/exporter after explicit Global target, collision and precedence behavior are specified.

## 8. Security and privacy boundaries

- Browser localStorage is plaintext at rest. Masking values in the UI or blanking safe exports is not encryption and is not a vault.
- Import/export/preview is local-only and must produce zero Relay/network calls.
- Never send credentials in analytics, error telemetry, console logs, collection history or diagnostic artifacts.
- Only explicit Send or Run transmits a request using the active resolved environment variables.
- Do not add cloud sync, team sharing, OAuth, secret manager, or encrypted vault claims in this slice.

## 9. Acceptance tests

### Unit / parser / model
- valid minimal file; full metadata file; absent optional metadata;
- malformed JSON; wrong top-level shape; wrong/missing scope; empty name;
- non-array values; missing/empty key; invalid value type;
- duplicate keys; empty values; Unicode variable names;
- enabled true / false / omitted;
- secret/default/any/unknown variable types;
- import then export round-trip;
- safe export round-trip with secret values intentionally blank;
- conflict create/merge/replace with per-key decisions;
- old environment records migrate without changing existing resolution behavior;
- backup/restore preserves new fields;
- disabled variable resolution across precedence and sibling environments.

### Browser E2E
- 390×844 mobile and 1440×900 desktop;
- keyboard file selection, focus order, dialogs, accessible error announcement;
- preview masks every secret; merge/replace require explicit action;
- import/export leaves request history and saved collections unchanged;
- a mocked Relay counter remains zero throughout file selection, validation, preview, import and export;
- downloaded file parses as expected Postman Environment JSON and includes no literal secrets in safe mode.

### Release
Batch model, import/export, UI, concise inline guidance, tests and docs in one PR. Freeze a single SHA, run exact-head CI/Verify and API Studio Pages Preview, then test the independent product host in Production. Do not merge from Preview alone.

## 10. User-facing copy direction

Primary:
> Import a Postman environment to reuse its variable names and values in API Studio.

Supporting:
> Review the variables before importing. Secret values are masked in the preview, and safe export omits their literal values.

Security:
> Environments are stored in this browser. Browser storage is not encrypted at rest.

Use concise labels: **Import environment**, **Preview changes**, **Create new**, **Merge**, **Replace**, **Export Postman environment**, **Export with secret values**. Avoid “sync” because this is a local file operation.


## 11. Closeout candidate implementation notes — 2026-12-03

The candidate changes the environment contract as follows:
- Old environment records migrate with every existing value enabled and `default`; the legacy name-wide secret marker remains effective and is materialized into every matching scope/environment before a new scoped type edit.
- `enabled=false` returns an empty string while retaining the variable's precedence slot. A disabled Environment value therefore cannot reveal a broader Collection or Global fallback.
- Import rejects duplicate keys, invalid shapes, unsupported variable types and invalid enabled flags before any write. Unknown extra metadata appears in a warning list without exposing values.
- Import preview is read-only and offers create, merge and replace. Merge defaults to keeping existing keys and allows a per-key explicit incoming choice. Replace requires a destructive browser confirmation.
- Safe Postman export blanks only the scoped Secret values, retains `type: secret`, and preserves enabled/type state. Exporting literal secrets is a separate confirmed action.
- Backup v5 strictly validates scoped metadata and still reads v1-v4. Older data keeps its established values, scope precedence and legacy secret behavior.
- UI E2E verifies the full import-preview-conflict-export flow on desktop and mobile, reload persistence, safe/full export and zero Relay calls. Unit tests cover migration, disabled-shadowing, duplicates, unsupported fields, conflict modes, safe export and v5/legacy backup compatibility.

Release rule remains unchanged: this is not accepted until exact-head CI, Verify, both Pages Preview lanes and the independent Production-host acceptance pass for the same merged revision.
