# API Studio authentication: Collection, Folder and Request

Set a profile once at the level where it belongs. Requests inherit the nearest configured parent profile and can override it when an endpoint needs different credentials.

## Where to configure authentication

**Collection**  
Select the collection root and choose an authentication type in the Authorization panel. Requests without a closer Folder profile or Request override use this profile.

**Folder**  
Select a folder to define an authentication profile for its descendants. The nearest configured Folder takes precedence over the Collection profile. Choose **Inherit from parent** to remove that folder's own profile.

**Request**  
Select a request to see its current source:
- **Inherited from Collection** or **Inherited from Folder** means the request uses the nearest parent profile.
- Choose **Override for this request** to give this endpoint its own profile.
- Choose **Use inherited auth** to remove the request override.
- Choose **No Auth** to send this request without a profile, even when a parent has one.

Use **Edit parent** to open the Collection or Folder that currently supplies the inherited profile.

## Supported authentication types

| Type | Applied request value |
|---|---|
| No Auth | No generated authentication field |
| Bearer Token | `Authorization: Bearer <token>` |
| Basic Auth | HTTP Basic authentication |
| API Key · Header | A named HTTP header |
| API Key · Query | A named URL query parameter |

Use environment variables such as `{{ACCESS_TOKEN}}` for credentials that vary by environment. The effective destination preview masks literal values. Variable references remain visible so you can verify which variable is being used.

## Importing Postman collections

Collection, Folder and Request authentication from Postman Collection v2.1 are retained when supported. If a request omits `auth`, it inherits the nearest parent profile. A declared `noauth` explicitly disables authentication.

OAuth and other unsupported declared schemes are marked **Blocked**. API Studio will not silently replace them with a parent Bearer token or API key. Replace the blocked profile with a supported type or choose No Auth before sending.

## Sending and privacy

Opening a collection, selecting a request, editing fields, viewing readiness or reading History does not send an API request. Only **Send** and **Run** contact the API relay. Inherited credentials are resolved for that explicit execution and are not copied into the saved child request or request history.

Authentication profiles are stored in this browser's local storage. **Browser localStorage is not encrypted at rest and is not a hosted secret vault.** Use secret environment variables where appropriate, limit access to the browser profile, and do not treat local storage as encrypted credential storage.

## Portable backups

New backups use format v5 to preserve Collection/Folder profiles, request inheritance intent, blocked imports and per-variable environment metadata. Older v1–v4 backups remain restorable; values without metadata migrate as enabled/default and legacy secret markers remain secret. Safe backups remove literal credentials while preserving variable references; full-secret export remains an explicit opt-in.


## Competitor behavior and safe local-first adaptation

Postman v12 shows inherited auth in a dedicated section, offers **Edit in Parent**, and explains which part of the outgoing request will receive the generated credentials. It also says generated auth headers and query parameters are not saved as ordinary request values. API Studio follows the same source/preview principle while keeping the profile in its browser-local collection tree.

Bruno v4.4.0 (2026-11-24) specifically improved nested-folder auth inheritance and No Auth behavior. Keep No Auth as an explicit break in the chain and test the nearest configured Folder, not just the Collection root.

Official references:
- Postman v12: https://learning.postman.com/latest-v-12/docs/use/send-requests/authorization/specifying-authorization-details
- Bruno changelog: https://www.usebruno.com/changelog
- Hoppscotch v2026.11.1 reliability patch: https://github.com/hoppscotch/hoppscotch/releases


## Postman Environment files

The Environment manager can import a local `.postman_environment.json` file and export the selected environment in Postman's Environment JSON shape. Import validates and previews the file before changing storage. Choose **Create new**, **Merge** (existing values are kept unless you select the incoming value per key), or **Replace** (requires confirmation). Duplicate keys and unsupported variable types are rejected; unsupported extra metadata is listed as a warning.

Variables preserve `enabled` plus the supported `default`, `secret` and `any` types. A disabled value resolves as an empty string and still overrides a broader-scope value with the same name. Resolution remains Environment → Collection → Global. The old **Export resolved variables** action remains a separate API Studio-specific flattened format.

**Export Postman environment** is safe by default: secret values are blanked and remain marked `secret`. **Export with secrets…** asks for confirmation and writes literal credentials to the downloaded file. Keep that file private.

Portability boundary: this release handles Environment-scope files only. Postman Collection `variable[]` and Global-scope files are not imported because the current Collection scope is shared by the workspace, not isolated by Collection ID. Browser storage is plaintext at rest; these import/export controls do not encrypt or sync data.
