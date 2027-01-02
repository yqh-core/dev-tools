# Main browser-persistence key matrix — 2026-12-31

**Status:** SOURCE-INVENTORY / DOCUMENTATION BASELINE — NOT RUNTIME-VERIFIED  
**Repository:** `yqh-core/dev-tools`  
**Application source baseline (initial 58-key inventory):** `63719cfc0c1caad17798a47f0c0edf954ee92c13`  
**Tracking issue:** [#787](https://github.com/yqh-core/dev-tools/issues/787)

## Purpose and boundaries

This matrix converts the 2026-12-31 source inventory into a key-by-key remediation aid. It is intended to prevent inaccurate privacy claims and to scope one integrated future implementation: storage inventory, clear/reset UX, point-of-use disclosure, EN/ZH policy alignment and regression coverage.

It is not proof of browser-runtime behavior, production deployment, server-side receipt, or data exfiltration. A browser-local key does not by itself mean data is transmitted to DigDevBox. Network-backed operations and user-initiated exports/shares are recorded separately.

The 58 tool keys below were reconciled against the source baseline, across 31 tool modules. The inventory is not a count of every shared application/API Studio/consent key. Shared paths and the one-time handoff are listed separately.

## Storage semantics used in this inventory

- The VueUse `useStorage` / `useLocalStorage` calls listed below use browser localStorage by default. The inspected call sites do not configure a general expiry/TTL.
- The Regex Tester uses `useQueryParamOrStorage`: the URL query parameter takes precedence; localStorage key `regex-tester:regex` is the fallback/persisted value.
- Percentage Calculator batch history writes directly to localStorage and retains at most 8 entries.
- API Debugger request history is capped at 50 entries and saved requests at 100 entries. The storage serializer validates/parses these structures; it does not encrypt them.
- JSON Workspace has an explicit Reset action. Its share link encodes current inputs/steps in a reversible Base64URL URL fragment, not encryption; exported state files also include inputs and step settings. The one-time large-response handoff is removed after Workspace consumes it.
- API Debugger stores raw request headers and environment values in plaintext localStorage. Secret masking is presentation only, not encryption.
- A tool's result-clearing action is not necessarily a persisted-key deletion. The acceptance batch must test the persisted value after each clear/reset action.

## 58 tool persistence keys

| # | Module / source | Exact key | Stored shape / purpose | Sensitivity class | Current clear/reset evidence |
|---:|---|---|---|---|---|
| 1 | ASCII Text Drawer — `src/tools/ascii-text-drawer/ascii-text-drawer.vue` | `ascii-text-drawer:font` | Font preset string | Preference | No module-wide clear action verified |
| 2 | ASCII Text Drawer | `ascii-text-drawer:width` | Width number | Preference | No module-wide clear action verified |
| 3 | Base64 String Converter — `src/tools/base64-string-converter/base64-string-converter.vue` | `base64-string-converter--encode-url-safe` | Encode URL-safe boolean | Preference | No module-wide clear action verified |
| 4 | Base64 String Converter | `base64-string-converter--decode-url-safe` | Decode URL-safe boolean | Preference | No module-wide clear action verified |
| 5 | Benchmark Builder — `src/tools/benchmark-builder/benchmark-builder.vue` | `benchmark-builder:suites` | Suite array / benchmark configuration | User-created configuration | UI exposes “Reset suites”; verify it clears the persisted key |
| 6 | Benchmark Builder | `benchmark-builder:unit` | Unit string | Preference | Reset-suites behavior for this separate key requires verification |
| 7 | Color Contrast Checker — `src/tools/color-contrast-checker/color-contrast-checker.vue` | `color-contrast-checker-fg` | Foreground color string | Preference | No module-wide clear action verified |
| 8 | Color Contrast Checker | `color-contrast-checker-bg` | Background color string | Preference | No module-wide clear action verified |
| 9 | CSV to JSON — `src/tools/csv-to-json/csv-to-json.vue` | `csv-to-json:input` | Raw CSV input string | User content | Input is persisted; a reliable persisted-key clear action is not verified |
| 10 | Fullwidth Converter — `src/tools/fullwidth-converter/fullwidth-converter.vue` | `fullwidth-converter:input` | Raw text input string | User content | Input is persisted; a reliable persisted-key clear action is not verified |
| 11 | HTML WYSIWYG Editor — `src/tools/html-wysiwyg-editor/html-wysiwyg-editor.vue` | `html-wysiwyg-editor--html` | HTML document/content string | User content; may contain private markup | No module-wide clear action verified |
| 12 | HTTP Status Checker — `src/tools/http-status-checker/http-status-checker.vue` | `http-status-checker:url` | URL/host target string | User-supplied target | UI `clear()` clears fetched result/error state; it is not evidence that the stored URL key is deleted |
| 13 | IPv4 Address Converter — `src/tools/ipv4-address-converter/ipv4-address-converter.vue` | `ipv4-converter:ip` | IP address string | User-supplied network target | No module-wide clear action verified |
| 14 | IPv4 Range Expander — `src/tools/ipv4-range-expander/ipv4-range-expander.vue` | `ipv4-range-expander:startAddress` | Start IP address string | User-supplied network target | Input clearability is not proof of key deletion |
| 15 | IPv4 Range Expander | `ipv4-range-expander:endAddress` | End IP address string | User-supplied network target | Input clearability is not proof of key deletion |
| 16 | IPv4 Subnet Calculator — `src/tools/ipv4-subnet-calculator/ipv4-subnet-calculator.vue` | `ipv4-subnet-calculator:ip` | IP/CIDR string | User-supplied network target | No module-wide clear action verified |
| 17 | JSON to Code — `src/tools/json-to-code/json-to-code.vue` | `json-to-code:input` | Raw JSON input string | User content | No module-wide clear action verified |
| 18 | JSON to Code | `json-to-code:rootName` | Generated root/type name string | Preference / output configuration | No module-wide clear action verified |
| 19 | JSON to GET Params — `src/tools/json-to-get-params/json-to-get-params.vue` | `json-to-get-params:input` | Raw JSON input string | User content | No module-wide clear action verified |
| 20 | JSON Formatter — `src/tools/json-viewer/json-viewer.vue` | `json-prettify:raw-json` | Raw JSON input string | User content | No module-wide clear-all action verified |
| 21 | JSON Formatter | `json-prettify:indent-size` | Indentation number | Preference | No module-wide clear-all action verified |
| 22 | JSON Formatter | `json-prettify:sort-keys` | Sort-keys boolean | Preference | No module-wide clear-all action verified |
| 23 | JSON Workspace — `src/tools/json-workspace/json-workspace.vue` | `json-workspace:pipeline-v1` | Pipeline nodes, pinned inputs and workflow settings | User content / workflow state | Explicit Reset action exists; verify it clears the stored key and all dependent state |
| 24 | List Converter — `src/tools/list-converter/list-converter.vue` | `list-converter:conversionConfig` | Conversion options object | Preference / workflow configuration | No module-wide clear action verified |
| 25 | MAC Address Generator — `src/tools/mac-address-generator/mac-address-generator.vue` | `mac-address-generator-amount` | Quantity number | Preference | No module-wide clear action verified |
| 26 | MAC Address Generator | `mac-address-generator-prefix` | MAC prefix string | User-supplied network/device value | No module-wide clear action verified |
| 27 | MAC Address Generator | `mac-address-generator-separator` | Separator enum/string | Preference | No module-wide clear action verified |
| 28 | MIME Types — `src/tools/mime-types/mime-types.vue` | `mime-types-show-all-rows` | Show-all-rows boolean | Preference | No module-wide clear action verified |
| 29 | Morse Code Converter — `src/tools/morse-code-converter/morse-code-converter.vue` | `morse-code-converter:input` | Raw text input string | User content | No module-wide clear action verified |
| 30 | Nano ID Generator — `src/tools/nanoid-generator/nanoid-generator.vue` | `nanoid-generator-size` | ID length number | Preference | No module-wide clear action verified |
| 31 | Nano ID Generator | `nanoid-generator-count` | Quantity number | Preference | No module-wide clear action verified |
| 32 | Nano ID Generator | `nanoid-generator-preset` | Alphabet preset string | Preference | No module-wide clear action verified |
| 33 | Nano ID Generator | `nanoid-generator-custom` | Custom alphabet string | User-supplied configuration | No module-wide clear action verified |
| 34 | Percentage Calculator — `src/tools/percentage-calculator/percentage-calculator.vue` | `digdevbox.percentage-calculator.batch-history.v1` | Batch history array (max 8 entries) | User content / calculation history | Explicit Clear history action removes the key; per-item removal also exists |
| 35 | PX/REM Converter — `src/tools/px-rem-converter/px-rem-converter.vue` | `px-rem-converter:input` | Raw numeric/text input string | User content | No module-wide clear action verified |
| 36 | RMB Uppercase — `src/tools/rmb-uppercase/rmb-uppercase.vue` | `rmb-uppercase:input` | Amount input string | User content | Input is clearable; verify whether clearing writes an empty value or removes the key |
| 37 | Text Replacer — `src/tools/text-replacer/text-replacer.vue` | `text-replacer:source` | Source text string | User content | No module-wide clear action verified |
| 38 | ULID Generator — `src/tools/ulid-generator/ulid-generator.vue` | `ulid-generator-amount` | Quantity number | Preference | No module-wide clear action verified |
| 39 | ULID Generator | `ulid-generator-format` | Format enum/string | Preference | No module-wide clear action verified |
| 40 | UUID Generator — `src/tools/uuid-generator/uuid-generator.vue` | `uuid-generator:version` | UUID version enum/string | Preference | No module-wide clear action verified |
| 41 | UUID Generator | `uuid-generator:quantity` | Quantity number | Preference | No module-wide clear action verified |
| 42 | WHOIS Lookup — `src/tools/whois-lookup/whois-lookup.vue` | `whois-lookup:domain` | Domain lookup target string | User-supplied target | UI `clear()` clears lookup result/error state; it is not evidence that the stored domain key is deleted |
| 43 | XML Formatter — `src/tools/xml-formatter/xml-formatter.vue` | `xml-formatter:indent-size` | Indentation number | Preference | No module-wide clear action verified |
| 44 | XML Formatter | `xml-formatter:collapse-content` | Collapse-content boolean | Preference | No module-wide clear action verified |
| 45 | XML Formatter | `xml-formatter:mode` | Format mode enum/string | Preference | No module-wide clear action verified |
| 46 | YAML Formatter — `src/tools/yaml-viewer/yaml-viewer.vue` | `yaml-prettify:raw-yaml` | Raw YAML input string | User content | No module-wide clear-all action verified |
| 47 | YAML Formatter | `yaml-prettify:indent-size` | Indentation number | Preference | No module-wide clear-all action verified |
| 48 | YAML Formatter | `yaml-prettify:sort-keys` | Sort-keys boolean | Preference | No module-wide clear-all action verified |
| 49 | Regex Tester — `src/tools/regex-tester/regex-tester.vue` | `regex-tester:regex` | Regex pattern string; query parameter takes precedence | User content / potentially sensitive expression | No module-wide clear action verified; inspect URL parameter and storage fallback together |
| 50 | API Debugger — `src/tools/api-debugger/api-debugger.vue` | `api-debugger:method` | HTTP method string/enum | Request configuration | No global clear-all action verified |
| 51 | API Debugger | `api-debugger:url` | Request URL string | User-supplied target; may contain identifiers | No global clear-all action verified |
| 52 | API Debugger | `api-debugger:headers` | Header key/value array | Potential credentials / personal or private request metadata | Raw header values persist in plaintext; no global clear-all action verified |
| 53 | API Debugger | `api-debugger:body` | Request body string | User content; may contain private data | No global clear-all action verified |
| 54 | API Debugger | `api-debugger:env` | Environment map with active environment and key/value variables | May contain credentials/secrets | Raw values persist in plaintext; masking is not encryption; no global clear-all action verified |
| 55 | API Debugger | `api-debugger:history` | Request history array (max 50 entries) | Request URLs, headers/body snapshots and result metadata | Clear-history action exists; verify it removes persisted key |
| 56 | API Debugger | `api-debugger:saved` | Saved request/collection array (max 100 entries) | Request URLs, headers, bodies, assertions and optional scripts | Individual saved items can be removed; no global clear-all action verified |
| 57 | API Debugger | `api-debugger:assertions` | Assertion definitions array | May contain target paths and expected values | Clear-assertions action exists; verify persisted key deletion |
| 58 | API Debugger | `api-debugger:collection-scripts` | Pre-request/test script object | User-authored executable script text | No global clear-all action verified |

## Shared application, API Studio and consent paths — outside the 58-key count

The following source paths were checked directly against the current Main source. They are separate from the 58 tool keys above; shared API Debugger keys already counted in the 58-key list are not double-counted.

| Key / path | Exact owner | Stored shape / purpose | Retention / deletion evidence |
|---|---|---|---|
| `locale` | `src/App.vue` — VueUse `useStorage<string | null>` | Selected locale code; restores a valid saved choice or writes the detected/user-selected locale. | No time-based expiry or dedicated clear action identified. |
| `menu-tool-option:collapsed-categories` | `src/components/CollapsibleToolMenu.vue` — deep VueUse storage | JSON object mapping category names to collapsed booleans. | No time-based expiry or module-wide clear action identified. Unknown categories default collapsed. |
| `isMenuCollapsed` | `src/stores/style.store.ts` — VueUse storage | Boolean for the main navigation/sidebar collapsed state. | No time-based expiry or dedicated clear action identified. On small screens the immediate watcher writes `true`; desktop retains the saved preference. |
| `vueuse-color-scheme` | `src/stores/style.store.ts` — VueUse `useDark()` default key, resolved from locked `@vueuse/core@10.3.0` (`useColorMode` default) | Main site light/dark theme preference. The application does not pass an explicit key at the call site. | Key is source-resolved; runtime persistence and clear/reset behavior still require regression verification. No app-authored expiry identified. |
| `favoriteToolsName` | `src/tools/tools.store.ts` — VueUse storage | Array of favorite tool names/paths. | Individual favorite removal and reorder/update exist; no time-based expiry or clear-all control identified. |
| `recentToolsName` | `src/tools/tools.store.ts` — VueUse storage | Array of recently used tool paths. | Capped at 12; individual removal and `clearRecentTools()` exist. This is a count cap, not a time-based expiry. |
| `digdevbox:guide-seen` | `src/layouts/tool.layout.vue` — direct `localStorage.getItem/setItem` | Marker `'1'` after the user expands a tool guide, used to keep future guides expanded. | No time-based expiry or visible clear action identified. Storage failure is caught and does not block the tool. |
| `api-studio:theme` | `src/layouts/api-studio.layout.vue` (Main `/api-studio` legacy/discovery route) and `src/api-studio-product/WorkspaceShell.vue` (independent API Studio product shell) — VueUse storage in both shells | `'light'` / `'dark'` preference for each API Studio shell. The same key name is used in two separately built app contexts; localStorage remains origin-scoped, so do not treat this as one shared cross-domain record. | No time-based expiry or dedicated clear action identified in either shell. Verify the Main-route and independent-host behaviors separately. This is outside the 58 Main tool keys. |
| `api-studio:tree` | `src/pages/ApiStudio.page.vue` (`TREE_KEY`) and `src/tools/api-debugger/collection-tree.ts` | Serialized collection tree containing folders and request configuration; may include URLs, headers/auth configuration, bodies and scripts. | Persisted on tree changes; no time-based expiry or complete clear-all path established by this source pass. |
| `api-studio:selected-environment` | `src/pages/ApiStudio.page.vue` (`STUDIO_SELECTED_ENV_KEY`) | Selected environment name for the API Studio shell; the underlying environment values remain in shared `api-debugger:env` (already counted above). | No time-based expiry or dedicated clear action identified. |
| `api-studio:request-history` | `src/tools/api-debugger/request-history.ts` and `src/pages/ApiStudio.page.vue` | Versioned list of request snapshots with status and elapsed time. Credential-like values are sanitized by source heuristics; this is not a guarantee that all sensitive values are detected. | Maximum 50 entries and 30-day age retention; these are parser/serialization rules, not proof of a visible clear-all action. |
| `api-studio:collection-run-history` | `src/tools/api-debugger/collection-run-history.ts` and `src/pages/ApiStudio.page.vue` | Versioned allow-listed run summaries. Source intentionally excludes request URLs, headers, bodies, response data, raw errors, scripts and environment values. | Maximum 25 runs, 30-day age retention, up to 100 result summaries per run and 512 KiB serialized storage ceiling. |
| `digdevbox:ws-handoff` | `src/tools/api-debugger/engine.ts`; consumed by `src/tools/json-workspace/json-workspace.vue` | One-time large-response handoff from API Debugger to JSON Workspace. | Workspace removes the key after consumption. This is transient-by-contract; test failed/abandoned consumption and cleanup paths. |
| `digdevbox.analytics-consent.v1` | `public/analytics-consent.js` | Visitor's optional analytics choice (`accepted` / `rejected`); GA4 loads only after explicit analytics opt-in. | Rejecting analytics updates the analytics consent signal and clears matching `_ga*` cookies. This is analytics consent only—not advertising consent and not proof of a Google-certified IAB TCF CMP. |

### API Studio migration and network boundary

- `src/pages/ApiStudio.page.vue` reads legacy `api-debugger:saved` and `api-debugger:collection-scripts` while migrating older saved requests into `api-studio:tree`. Those legacy keys are already included in the 58-key inventory; they are not additional API Studio keys.
- API Studio reads the shared `api-debugger:env` store. The active environment selection in API Studio is separately stored as `api-studio:selected-environment`.
- Request history has a 50-entry / 30-day bound and uses credential-like redaction heuristics. Collection-run history has a 25-run / 30-day bound and an allow-listed summary shape; do not describe it as storing full requests.
- API Studio's explicit Send/Run actions use the first-party relay. Passive editing, persistence, import preview and export preview are separate from sending; no source change in this review alters that boundary.
- Browser storage availability failures are caught in several API Studio paths and surfaced as in-memory-only notices. The integrated acceptance must still verify reload behavior and quota/read-only failures.

### Source-map disposition

This completes owner-path mapping for the shared keys previously listed without exact owners. It does **not** prove browser-runtime behavior, key deletion, absence of other persistence mechanisms, or Production data flows. The integrated clear/reset, point-of-use disclosure, bilingual policy and source-driven regression batch remains gated by #730 and formal S1–S12 / S1′ clearance.
 
## Network, URL, export and retention boundaries

1. Browser-local persistence is distinct from network transmission. Do not state that every stored value is uploaded to DigDevBox.
2. HTTP Status Checker and WHOIS are network-backed tasks. The persisted URL/domain target alone is not evidence of a request; separately verify the explicit lookup action and upstream destination.
3. API Debugger request URLs, headers and bodies cross the first-party relay only on explicit Send/Run paths. Passive editing/storage must not trigger Relay. Keep this separate from localStorage retention.
4. JSON Workspace share links include current input and step settings in a reversible Base64URL URL fragment. Exported state files include current input and step settings. Anyone receiving the link/file may read the included data; this is not encryption.
5. API Debugger saved-request export sanitizes request data; Collection export strips auth headers by the inspected source notice. Verify every export format and import path separately; do not infer all exports are equally redacted.
6. The generic `useStorage` calls have no explicit expiry in their call sites. Treat retention as “until overwritten, cleared by the tool/browser, or browser site data is removed” unless a specific cap/cleanup is verified. Percentage batch history (8), API Debugger history (50) and saved requests (100) are bounded counts, not time-based expiry.

## Required integrated acceptance work (not yet implemented)

- Build a source-linked inventory that covers every browser storage API and wrapper, including keys, serialized data shape, owning module, writes, reads, deletes, migration, caps/retention and clear/reset affordances.
- Add one understandable per-tool clear/reset path where persisted user content or credentials can remain. For API Debugger, provide an explicit clear-all that separately confirms the scope (request editor, environments, history, saved requests, assertions and scripts) and makes the result clear without accidentally sending requests.
- Keep result clearing distinct from deleting persisted input/target data. Verify behavior after reload, including storage-blocked/quota-failure behavior.
- Make API Debugger plaintext credential/environment retention warning adjacent to the affected fields; do not call masking encryption.
- Reconcile URL query parameters, fragments, exported files, imports and one-time handoffs. Ensure clear/reset also removes sensitive URL fragments or handoff state where appropriate without breaking intentional sharing.
- Preserve the explicit Send/Run boundary. Passive edit, reset, import preview and export preview must not invoke the API relay.
- Add source-driven regression tests that detect newly introduced or renamed storage keys and require each to have a declared data class, retention rule, user disclosure and clear/reset test.
- Only after #730's release gate and formal S1–S12 / S1′ clearance, update the English and Chinese privacy policy and point-of-use copy as one coordinated change.
- Keep analytics consent separate from advertising/CMP consent. No CMP or AdSense account changes are part of this source batch.

## Evidence limitations and next action

- The matrix is source-derived from application baseline `63719cfc0c1caad17798a47f0c0edf954ee92c13`, not from browser profile inspection or production request capture.
- Several “clear” controls currently clear only result state or an individual list; they must not be counted as persisted-key deletion until a reload/storage assertion proves it.
- This matrix intentionally records “not verified” rather than inventing delete paths or retention periods.
- Next action: review this matrix against the current Main source before implementation planning; then keep the integrated code + UX + regression + EN/ZH policy batch behind the existing #730 and formal copy-clearance gates.


## Source-confirmed active network request paths — 2026-12-31

**Status:** source-level flow map only; no live request capture, browser runtime test, provider retention evidence or Production verification is claimed.  
**Application source baseline:** `63719cfc0c1caad17798a47f0c0edf954ee92c13`.

| User-facing task | Browser → DigDevBox | DigDevBox / edge → destination | User action and data boundary |
|---|---|---|---|
| WHOIS Lookup | `GET /api/whois?domain=...` via `src/tools/whois-lookup/whois-lookup.vue` and `src/composable/toolFetch.ts` | `functions/api/whois.js` calls `https://rdap.org/domain/{domain}`; fallback reads `https://data.iana.org/rdap/dns.json` and then calls the TLD's authoritative RDAP base when available. | Explicit Query/Enter action. The domain is sent to the site's Pages Function and the function makes outbound RDAP requests. Do not describe the complete path as first-party-only. The domain is also browser-persisted under `whois-lookup:domain`; persistence is separate from transmission. |
| HTTP Status Checker | `GET /api/webstatus?url=...` via `src/tools/http-status-checker/http-status-checker.vue` and `src/composable/toolFetch.ts` | `functions/api/webstatus.js` makes server-side requests to the user-supplied target (HEAD, with GET fallback on a thrown HEAD request); redirects are handled manually and each next hop is revalidated through `functions/api/_ssrf.js`. | Explicit Check/Enter action. The submitted URL reaches DigDevBox's function and the target host receives a request from the edge. The tool returns status, selected response headers, redirect-hop diagnostics and timing; `set-cookie` is excluded. The URL is also browser-persisted under `http-status-checker:url`. |
| On This Day | `GET /api/today` via `src/tools/today-in-history/today-in-history.vue` and `src/composable/toolFetch.ts` | `functions/api/today.js` reads its bundled static dataset; source states it has no external dependency. | Automatically requested on page mount and can be reloaded. No user-entered lookup value and no external data-provider fetch are present in this handler. |
| API Debugger | Explicit `POST /api/apiproxy` from `src/tools/api-debugger/api-debugger.vue`; collection Runner also posts to this endpoint. JSON payload includes target URL, method, headers and body. | `functions/api/apiproxy.js` validates the target with `functions/api/_ssrf.js`, then forwards the request to the user-selected public target. Redirects are manual; cross-origin and HTTPS→HTTP redirects are not automatically followed. | Only explicit Send/Run transmits the request through the relay; passive editing, local persistence and import preview are separate. Source comments specify transient forwarding without logging/storing request/response bodies, but that statement is not independently runtime- or provider-verified here. |
| API Studio | `src/pages/ApiStudio.page.vue` shares the API Debugger request engine and relay contract. | Same `POST /api/apiproxy` relay and SSRF guard. | Explicit Send/Run only. Do not imply that editing, saving a collection or previewing an import sends requests. |

### Cross-cutting distinctions

- The API relay and HTTP Status Checker share the SSRF validation module. Its source describes protocol/host/IP checks, DNS-over-HTTPS resolution, per-hop redirect checks and a 12-second timeout; this is source evidence, not a fresh security penetration test.
- The API relay source sets request/response size limits and a local in-memory per-IP rate limiter by default; shared Durable Object rate limiting is conditional on deployment configuration. Do not claim which mode is live without owner-side Cloudflare configuration evidence.
- The API Debugger's source-level “no logs / no request or response body storage” comment does not establish Cloudflare platform logs, provider retention or every deployed configuration. Keep those questions explicitly unknown until owner-side evidence exists.
- API Debugger browser storage is a separate path: request URL, headers, body, environments, saved requests, history, assertions and scripts can persist locally. “Secret” masking is not encryption. A relay request is a deliberate network action; localStorage retention is not.
- JSON Workspace share links and state exports are separate user-initiated disclosure paths. The URL fragment is reversible Base64URL, not encryption; the exported state file includes workflow inputs/settings. API Debugger export variants differ: the current-request cURL export includes full request/auth/body, saved-request cURL strips auth headers and URL userinfo but does not sanitize the body, and the Postman collection export strips auth headers.
- `public/analytics-consent.js` loads GA4 only after explicit analytics opt-in and source-limits it to page views; it does not read tool inputs, file names, query strings or DOM text. This analytics choice is not AdSense advertising consent and is not proof of an IAB TCF CMP.

### SEO / trust-copy impact (copy remains frozen)

The current source-backed FAQ and EN/ZH Privacy Policy still contain broader statements than the request paths and persistence inventory support. In particular, the FAQ says the three query tools call only the site's own service, but the WHOIS function calls RDAP/IANA/authoritative RDAP endpoints and HTTP Status Checker makes an outbound request to the URL supplied by the visitor; it also does not explain the separate API Debugger/API Studio relay. The privacy policy's blanket no-storage and one-preference statements do not describe the 58 tool keys plus shared/API Studio paths, and its “services not currently deployed” list must be reconciled with the deployed analytics-consent script.

This is a source-confirmed accuracy gap affecting trust and conversion, not permission to publish a partial fix. Keep the shared footer, About, FAQ, tool-level disclosures and EN/ZH Privacy Policy as one coordinated surface under Issue #787, the #730 release gate and formal S1–S12 / S1′ clearance. Do not edit public/legal copy piecemeal.

### Evidence source files

- `src/tools/whois-lookup/whois-lookup.vue`; `src/tools/http-status-checker/http-status-checker.vue`; `src/tools/today-in-history/today-in-history.vue`; `src/composable/toolFetch.ts`
- `functions/api/whois.js`; `functions/api/webstatus.js`; `functions/api/today.js`; `functions/api/apiproxy.js`; `functions/api/_ssrf.js`
- `src/tools/api-debugger/api-debugger.vue`; `src/tools/api-debugger/engine.ts`; `src/pages/ApiStudio.page.vue`
- `src/seo/site-faqs.ts`; `src/layouts/base.layout.vue`; `src/content/legal/privacy.en.md`; `src/content/legal/privacy.zh.md`; `public/analytics-consent.js`

**Next:** retain this source map as the basis for one integrated disclosure + clear/reset + source-driven regression batch after #730 and formal copy clearance. Do not claim runtime behavior from source inspection alone.


## Current-source reconciliation — 2027-01-02 (bounded shared helper tranche)

**Current Main source baseline:** `e68de85b60677051aefa6d084e2d2c2e652b7473`  
**Scope:** 13 shared/helper/store/API-history source files read from this exact commit. This is not a completion claim for the 566-file production-source content scan.

### Confirmed additions and distinctions

| Source | Finding | Privacy / retention interpretation |
|---|---|---|
| `src/tools/tools.store.ts` | Persists `favoriteToolsName` and `recentToolsName` with VueUse storage. Recent paths are capped at 12; favorite entries have add/remove/reorder operations. | The count cap on recent tools is not a time-based TTL. No dedicated clear-all for favorites was found in this bounded source read. |
| `src/composable/queryParams.ts` | `useQueryParamOrStorage` writes the selected value both to a route query parameter and to the supplied localStorage key; query value takes precedence when present. | This is a dual URL + local-storage disclosure path. Callers must be mapped individually; do not assume all query values are harmless preferences. |
| `src/stores/style.store.ts` | Confirms `isMenuCollapsed` uses localStorage; the small-screen watcher may immediately write `true`. | Existing shared-key row remains valid. |
| `src/composable/toolFetch.ts` | Performs caller-directed browser `fetch(resolved.url)`; it does not itself persist the input or result. It drops stale responses by request sequence but does not abort an already in-flight request. | Network behavior depends on each caller's `resolveUrl`; inventory caller and destination separately. Do not label this helper as a storage mechanism. |
| `src/tools/api-debugger/store.ts` | Source comments and implementation confirm browser-local request/history/collection helpers, explicit sanitization for share/export paths, and that raw credential headers in the API Debugger editor state are plaintext localStorage rather than encryption-protected. | Existing API Debugger keys remain high-sensitivity local data. Masking is presentation only. Share/export sanitization is format-specific and not a blanket guarantee for request bodies or arbitrary free text. |
| `src/tools/api-debugger/request-history.ts`, `collection-run-history.ts` | API Studio request history applies credential-like heuristics; collection-run history uses an allow-listed summary shape. | Heuristic redaction is not a guarantee of detecting every secret. Preserve the separate caps/age bounds already documented above; verify clear behavior at runtime. |
| `src/lib/analytics.ts` | Defines `FunnelTracker` and `beaconTransport(endpoint)`, which can send tool/event/session/time/sequence records through `navigator.sendBeacon`. | The file comment claims a limited production integration, but a complete import/callsite traversal and configured endpoint resolution are not established. Treat activation, destination, retention and runtime behavior as **UNRESOLVED**; do not claim active or inactive transmission. |
| `src/modules/tracker/tracker.services.ts` and `src/plugins/plausible.plugin.ts` | The shared Plausible service forwards only an event name; instance creation is conditional on the build-time tracker flag. | Source default is disabled, but effective Production build-time configuration is not established by this source read. |
| `public/analytics-consent.js` and `index.html` | The analytics choice is stored under `digdevbox.analytics-consent.v1`; GA4 is source-gated on explicit analytics opt-in. The AdSense loader is a separate script surface and appears before the deferred analytics-consent script in the HTML source. | Analytics consent is not advertising consent and does not prove a certified CMP, AdSense approval, or actual ad serving. Keep #196 owner-side evidence gate unchanged. |

### Source-scan and verification discipline

- The recursive tree at the current baseline contains 566 production-code candidate paths and 253 test/spec paths under `src/` for the selected extensions; the tree response is not truncated.
- Connected GitHub code search returned zero matches for known persistence/tracker terms and is not a reliable negative proof. Use the recursive tree plus exact-blob content reads; do not report “no usage” from a zero-result code-search query.
- This tranche read 13 selected files. It does not close the 566-file content scan, prove transitive callsites, resolve every `useQueryParamOrStorage` caller, or establish runtime behavior.
- No Cloudflare account settings, deployed bindings, secrets, request logs, provider retention settings, browser profile, live request capture, consent configuration, production deployment or public copy were changed.
- No GSC, GA4, traffic, ranking, search-volume, ad-performance or revenue reports were accessed.

**Disposition:** update the source baseline and shared-key interpretation only. Keep #787 OPEN / NOT RUNTIME-VERIFIED; continue exact-SHA source traversal and map the custom beacon call graph/endpoint before any policy conclusion. Preserve #730 fail-closed, #196 owner-side AdSense/CMP evidence, and S1–S12 / S1′ copy freeze. No commercial activation or user-data transfer.
