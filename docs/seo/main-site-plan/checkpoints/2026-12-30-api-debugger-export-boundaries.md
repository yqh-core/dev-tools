# API Debugger persistence, export and report boundary review — 2026-12-30

## Scope
A bounded, read-only source review at the frozen Main application baseline \`63719cfc0c1caad17798a47f0c0edf954ee92c13\`, continuing Issue #787 without repeating the 121-route or 30-route inventory.

## New source-backed distinctions
- Send / Run snapshots request method, URL, headers and body into browser-local history; Save stores the request snapshot, assertions and optional script text. 50 / 100 caps are count limits, not TTLs.
- Full cURL export deliberately includes authentication headers and body verbatim.
- Share cURL, saved-request cURL and Postman collection export strip recognized auth headers and URL userinfo, but leave request bodies unsanitized; Postman also includes saved scripts. UI warnings are present.
- Variable export strips only values explicitly marked secret; unmarked values remain.
- Structured JSON / JUnit runner reports omit request/response bodies, header values, environment values and data-row values as fields, but retain URLs and diagnostic/assertion/script messages. Text redaction only replaces explicitly marked secret values longer than three characters; it is not universal secret detection.
- Clear/delete actions are section-level updates. The reviewed component has no single all-key purge; do not equate emptying an array with deleting the localStorage key or erasing the browser profile.

## Decision
Add these distinctions to the existing tool data-flow inventory. They support accurate point-of-use disclosure and the future coordinated privacy/UX/regression batch. Do not change application code or public EN/ZH legal copy before Issue #730's release gate and formal S1–S12 / S1′ clearance.

## Evidence boundary
Source inspection only; no browser execution, export generation, network capture, local WSL execution, policy change or Production change. No GSC, GA4, traffic, ranking, search-volume, ad-performance or revenue data accessed. Tool inputs, credentials, files, API payloads and browser storage must never be transferred to affiliates or lead partners.
