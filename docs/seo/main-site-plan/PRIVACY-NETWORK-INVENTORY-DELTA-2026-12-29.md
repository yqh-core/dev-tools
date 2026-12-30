# DigDevBox Main — privacy, analytics and network-path inventory delta

**Date:** 2026-12-29  
**Scope:** DigDevBox Main only — `yqh-core/dev-tools`  
**Source baseline:** Main after documentation PR #793 merge (`2cc4ac005eb1f962bfe24f599a0ce76382f401c4`)  
**Type:** read-only source inspection; no analytics records or traffic reports accessed  
**Status:** Issue #787 remains OPEN. This is an additional source inventory, not a completed privacy review or implementation authorization.

## 1. Why this delta exists

The previous inventory covered all 134 Main tool Vue components, 20 shared store/module/composable/plugin TypeScript files, both privacy policy files and the in-repo API Studio page. A further pass found relevant behavior in `src/lib`, `public`, and Cloudflare Pages Functions that must be reconciled before the privacy inventory is called complete.

## 2. Analytics paths are separate and must not be conflated

### GA4 consent gate

- `public/analytics-consent.js` stores the choice under `digdevbox.analytics-consent.v1`.
- It loads Google Tag Manager / GA4 only after explicit acceptance; rejection prevents GA requests and clears GA cookies.
- The GA4 configuration sends page views only and does not read tool inputs, files or form values.
- Its point-of-use message currently describes optional analytics as page-view-only.

### Image Compress funnel measurement

- `src/lib/analytics.ts` defines `FunnelTracker` and `beaconTransport()`. The transport sends queued events with `navigator.sendBeacon()`.
- `src/tools/image-compress/image-compress.vue` configures `https://metrics.digdevbox.com/collect` and queues `visit`, `tool_start`, `tool_success`, and `download`; it flushes when the component unmounts.
- The queued payload contains tool ID, event name, timestamp, random session ID and sequence number. The caller passes `outBytes` and `ratio` as extra data, but `FunnelTracker.track()` currently does not add `extra` to the queued event; those values are not sent by this implementation.
- This code path does not consult the GA4 consent key. It is separate from the GA4 consent gate. Therefore, the current “page views only” consent message does not describe every analytics event path. A user rejecting GA4 may still reach the Image Compress funnel code path when using the tool and navigating away.
- Source configuration alone does not prove that the metrics collector is currently deployed, receiving requests, or retaining records. Those facts remain UNKNOWN until the endpoint and its infrastructure settings are verified.

### Plausible

- `src/config.ts` defaults `VITE_TRACKER_ENABLED` to false but allows a build-time environment override.
- `src/plugins/plausible.plugin.ts` initializes Plausible when that flag is true.
- The production environment value is not visible in the repository. Active production state remains UNKNOWN; do not infer it from the default.

## 3. User-initiated network paths

| Tool / path | Browser input | Server / recipient path | What must be disclosed |
|---|---|---|---|
| WHOIS Lookup | Domain | `/api/whois` → `rdap.org`; fallback may use IANA RDAP bootstrap and the authoritative RDAP server | The queried domain is sent to external RDAP infrastructure to retrieve registration data. |
| HTTP Status Checker | URL | `/api/webstatus` → Cloudflare edge makes HEAD or GET fallback requests to the entered target and follows validated redirects | The target website receives a request from the edge and may record it under its own policies. Response body is not downloaded by this function. |
| API Debugger / API Studio | Method, URL, headers, body, optional auth | User-initiated `/api/apiproxy` → user-selected target | Request fields are transiently relayed through DigDevBox's Cloudflare edge. Credentials/body are sent only when the user explicitly sends/runs. Source code has no explicit application logging or body storage, but platform-level metadata retention is not established here. |

Additional source observations:

- `functions/api/whois.js` sends the normalized domain to `https://rdap.org/domain/{domain}`; if the primary response fails (other than 404), it can fetch `https://data.iana.org/rdap/dns.json` and contact the authoritative RDAP endpoint.
- `functions/api/webstatus.js` uses the shared SSRF guard on every hop, requests HEAD first and falls back to GET if needed, and returns status/header/hop/timing information without reading the response body.
- `functions/api/apiproxy.js` bounds request and response sizes, filters `set-cookie`, and contains no explicit application-level logging of request or response bodies. This is not proof that Cloudflare's platform does not retain request metadata.
- `functions/_middleware.ts` handles canonical host/HTTPS redirects and contains no analytics or input persistence logic.

## 4. Local persistence remains a separate category

The existing Issue #787 inventory identifies localStorage persistence across multiple tools, including JSON Formatter, JSON Workspace, API Debugger, CSV to JSON, Fullwidth Converter, HTML WYSIWYG Editor, HTTP Status Checker, IPv4 utilities, JSON converters, Morse Code, PX to REM, RMB Uppercase, Regex Tester, Text Replacer, WHOIS Lookup, YAML Viewer and Percentage Calculator history, plus UI preferences.

Do not collapse these into “data is transmitted” or “data is never stored.” For every key, record:
- exact key and stored fields;
- browser origin and persistence duration;
- whether credentials or user-entered content may be present;
- clear/reset behavior and whether clearing is complete;
- whether a user action separately sends any value to a DigDevBox endpoint or external recipient.

## 5. Required closure work for Issue #787

1. Complete the remaining non-Vue helper and backend review, including `src/lib`, all Pages Functions, the metrics collector and its deployment/configuration, and all call sites of tracker/relay functions.
2. Verify Cloudflare Pages/Worker request metadata, logging, retention, access and deletion settings through owner-authorized configuration. Absence of application `console.log` calls is not proof of no platform logs.
3. Decide whether Image Compress funnel measurement is still authorized and needed. If retained, make the consent state explicit and align the actual behavior and EN/ZH disclosures with the event types and recipient. If not retained, remove it in a separately approved implementation.
4. Confirm the production Plausible flag without opening or exporting analytics reports.
5. Add point-of-use disclosures for browser-local persistence, RDAP lookup, edge-originated URL checks, and explicit API relay requests.
6. Add usable clear/reset behavior and regression tests for documented persistence keys and consent/network behavior.
7. Complete formal EN/ZH public-policy review under the existing S1–S12 / S1′ freeze before changing published policy wording.

## 6. Release and commercial boundaries

- Issue #730 remains OPEN / fail-closed. Do not start a product-code batch or sister-site SEO before qualifying deployment-transition evidence closes that gate.
- This research changes no application source, public policy, environment setting, analytics configuration, collector, deployment, Cloudflare, DNS, ads, consent, billing or runner configuration.
- All tools remain free/local-first.
- Never sell or transfer tool inputs, files, credentials, API payloads, browser storage, saved workspaces or API histories.
- Any later affiliate/qualified-lead referral must be separate, optional, user-initiated, minimal, disclosed, revocable and owner-approved. Partner outreach remains NOT SENT until the privacy and policy gates are satisfied.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data was accessed.

## 7. Source files inspected

- `public/analytics-consent.js`
- `src/lib/analytics.ts`
- `src/config.ts`
- `src/plugins/plausible.plugin.ts`
- `src/modules/tracker/tracker.services.ts`
- `src/tools/image-compress/image-compress.vue`
- `src/tools/whois-lookup/whois-lookup.vue`
- `src/tools/http-status-checker/http-status-checker.vue`
- `src/tools/api-debugger/store.ts`
- `src/tools/api-debugger/engine.ts`
- `src/pages/ApiStudio.page.vue`
- `functions/_middleware.ts`
- `functions/api/apiproxy.js`
- `functions/api/whois.js`
- `functions/api/webstatus.js`
- `functions/api/_ssrf.js`
- `functions/api/today.js`

**Evidence boundary:** this document records source-defined behavior only. It does not prove the production environment flags, metrics collector deployment, Cloudflare platform retention settings, actual request delivery, or any data collection volume.


---

## 8. Main-source persistence and control addendum — 2026-12-30

**Source baseline:** Main commit `f6ab111bf582e20dfcdc7b2ee55a2fc54aa0dd6b`. These are source-level findings recorded in Issue #787; they do not authorize application or public-policy changes.

### Additional browser-local preferences

| Source | Key | Stored purpose | Clear/reset finding |
|---|---|---|---|
| `src/layouts/tool.layout.vue` | `digdevbox:guide-seen` | Whether the visitor has expanded a tool guide | No explicit clear/reset control in the component |
| `src/components/CollapsibleToolMenu.vue` | `menu-tool-option:collapsed-categories` | JSON map of tool-category collapsed/expanded preferences | No reset-all control in the component |
| `src/stores/style.store.ts` + locked VueUse 10.3.0 | `vueuse-color-scheme` | Dark/light theme preference via `useDark()` default storage | No explicit in-app clear/reset action in the style store |

These are interface preferences, not tool inputs or evidence of server-side storage. The theme key was verified against the exact `@vueuse/core@10.3.0` source resolved by `pnpm-lock.yaml`.

### JSON tool data: distinguish reset from erasure

- `src/tools/json-viewer/json-viewer.vue` persists `json-prettify:raw-json`, `json-prettify:indent-size`, and `json-prettify:sort-keys` using VueUse `useStorage`. The inspected component has no explicit clear/reset action for the saved raw JSON.
- `src/tools/json-workspace/json-workspace.vue` persists `json-workspace:pipeline-v1` and discloses browser-local, unencrypted persistence. Its **Reset** action calls `resetAll()` and restores `defaultPipeline()`; it does not remove the active storage key or constitute an explicit erase-saved-data action. Share fragments are reversible Base64URL, not encryption.
- The eventual UI acceptance must distinguish **Reset to defaults** from **Clear saved local data**, explain the scope of each action, and test the persisted key after the action.

### Image Compress event path and API relay state boundary

- Image Compress's `FunnelTracker` path to `metrics.digdevbox.com/collect` does not consult `digdevbox.analytics-consent.v1`; this remains distinct from the GA4 consent gate. Collector deployment, receipt, retention, access and deletion remain UNKNOWN without owner/provider evidence.
- API relay local rate-limit mode uses bounded isolate-memory state; optional shared mode derives an HMAC-SHA256 IP identity and stores short-lived timestamps/lease identifiers in the Durable Object. Source inspection found no tool request/response body in the limiter's stored state. Whether shared mode and the binding/secret are active in Production remains UNKNOWN; Cloudflare platform-level request metadata retention is also UNKNOWN.
- Do not describe limiter state as an analytics or lead database, and do not infer provider logging/retention from application source.

### Closure sequencing

1. Carry these keys, purpose and reset gaps into the whole-site persistence/clear-reset matrix.
2. Finish the remaining source inventory and owner-only deployment/retention checks before calling the inventory complete.
3. Implement clear/reset controls, point-of-use disclosures and EN/ZH policy reconciliation as one reviewed batch, with regression tests for exact storage keys and post-clear state.
4. Preserve the #730 Production marker gate and formal S1–S12 / S1′ public-copy review. No partial public-policy edit, consent change, analytics export, Production mutation or tool-input transfer is authorized.

Evidence is also recorded in [Issue #787](https://github.com/yqh-core/dev-tools/issues/787), comments dated 2026-12-30. No GSC, GA4 reports, traffic, ranking, search-volume, ad-performance or revenue data was accessed.
