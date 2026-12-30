# Main-site tool and data-flow inventory — 2026-12-14

> **Status: 121-ROUTE COMPONENT REVIEW + SELECTED RUNTIME-HELPER AND FIRST-PARTY INTEGRATION BOUNDARY REVIEW COMPLETE; FULL TRANSITIVE DEPENDENCY AND PRODUCTION-PLATFORM RETENTION NOT FULLY VERIFIED; PUBLIC COPY RELEASE HELD.** This is an engineering inventory, not a legal opinion, live network capture, account attestation or authorization to change public copy.

**Repository:** yqh-core/dev-tools  
**Main baseline inspected:** 3f0d9f8b93426020c15bb35f73e2e851f32490b0  
**SEO scope:** the 121 main-site tool routes recorded in the current SEO profile. The component scan found 134 Vue files under src/tools; that is a component-file count, not a route count.

## 1. Executive result

The existing About / FAQ / Privacy wording cannot safely make a blanket "nothing is stored" or "all tools are local-only" promise.

The source review identified:

- **30 of the 121 tool routes** persist at least one input, workflow, history item or setting in browser localStorage.
- Additional site-wide local persistence stores language choice, favourites, recently used tool paths, collapsed navigation state and whether a tool guide was opened.
- Four request families are present in the main-site product code: WHOIS/RDAP lookup, HTTP Status checking, Today in History data loading and the API Debugger relay. The first three use the common first-party tool-fetch helper; API Debugger has its own explicit POST relay. The relay also processes the client IP for abuse prevention; its effective Production limiter mode is UNKNOWN.
- Several other tools use browser capabilities locally: FileReader / ArrayBuffer, Blob object URLs, clipboard, dedicated Web Workers and camera / microphone recording. These are not, by themselves, evidence of an upload to DigDevBox.
- Optional GA4 analytics code, a build-time optional Plausible tracker and an AdSense loader are separate from tool processing. The current production values for the Plausible build flag, live AdSense approval / serving and CMP configuration cannot be established from repository source alone.

**Decision:** keep S1′ public-copy freeze. Do not edit About, FAQ, Privacy Policy, legal metadata, titles, H1s, descriptions, routes, canonicals, robots or Sitemap from this inventory alone.

## 2. Scope and method

This read-only pass inspected the current Main source tree, including:

- All 134 Vue component files under src/tools (including nested tool subcomponents).
- 105 runtime TypeScript helper files selected by likely data-boundary paths (service / engine / store / worker / API / request / file / media / parser / sandbox / pipeline). This is a targeted path-based pass, not every runtime TypeScript module in the repository.
- Shared app and layout components that own language, navigation, recent-use and guide state.
- src/tools/tools.store.ts, src/stores/style.store.ts, src/composable/toolFetch.ts and src/composable/copy.ts.
- The known main-site request-bearing tool components and their corresponding Pages Functions.
- API Debugger request assembly, isolated script Worker and relay implementation.
- Global analytics / advertising entry points in src/config.ts, src/plugins/plausible.plugin.ts, public/analytics-consent.js and index.html.

The scan looked for localStorage / useStorage, session persistence, direct fetch / request clients, Workers / postMessage, file APIs / object URLs, clipboard and media-device APIs. This is source inspection, not runtime instrumentation. It does not inspect every transitive dependency, Cloudflare account setting, Pages environment variable, infrastructure access log, third-party retention policy or live AdSense account panel.

## 3. Browser-local persistence found in tool routes

VueUse useStorage / useLocalStorage and direct localStorage calls persist the following values. Browser localStorage is browser-profile storage, not cloud sync, but it is still storage and is not encrypted by this application.

| Tool route | Persisted value or setting |
|---|---|
| API Debugger | Request method, URL, headers, body, environments, saved requests, history, assertions and collection scripts. Stored credentials are not encrypted at rest; masking them in the editor is not encryption. |
| ASCII Text Drawer | Font and output-width preferences. |
| Base64 String Converter | URL-safe encode / decode preferences. |
| Benchmark Builder | Benchmark suites and unit preference. |
| Color Contrast Checker | Foreground and background colours. |
| CSV to JSON | Input text. |
| Fullwidth Converter | Input text. |
| HTML WYSIWYG Editor | HTML content. |
| HTTP Status Checker | User-entered URL. |
| IPv4 Address Converter | IP-address input. |
| IPv4 Range Expander | Start and end addresses. |
| IPv4 Subnet Calculator | CIDR / IP input. |
| JSON to Code | JSON input and root type name. |
| JSON to GET Params | JSON input. |
| JSON Viewer | Raw JSON and formatting / sorting options. |
| JSON Workspace | Pipeline nodes, input overrides and operation parameters. The UI explicitly says this data stays in browser localStorage, is not cloud-synced and is not encrypted. |
| List Converter | Conversion configuration. |
| MAC Address Generator | Quantity, prefix and separator. |
| MIME Types | Show-all-rows preference. |
| Morse Code Converter | Input text. |
| Nano ID Generator | Length, quantity, preset and custom alphabet. |
| Percentage Calculator | Batch calculation history. |
| PX to REM Converter | Input value. |
| RMB Uppercase | Input value. |
| Text Replacer | Source text. |
| ULID Generator | Quantity and output format. |
| UUID Generator | Version and quantity. |
| WHOIS Lookup | Domain input. |
| XML Formatter | Indentation, collapse-content and formatting-mode preferences. |
| YAML Viewer | Raw YAML and formatting / sorting options. |

The 30-route count above is a source classification, not a user count or an estimate of how many visitors have saved data. The browser may retain these values until the user clears site data or the feature removes / replaces them; no uniform expiry policy was established in this pass.

## 4. Site-wide browser-local state

The main site also stores interface and navigation state outside individual tool pages:

| Source | Stored state |
|---|---|
| src/App.vue | Selected interface locale. |
| src/tools/tools.store.ts | Favourite tool identifiers and recently used tool paths. The recent list is capped at 12 paths; it does not need an account. |
| src/components/CollapsibleToolMenu.vue | Collapsed / expanded category state. |
| src/stores/style.store.ts | Small-screen / navigation menu collapsed preference. |
| src/layouts/tool.layout.vue | Whether the tool-guide panel was previously opened. |

These values are browser preferences / navigation history, not proof that the corresponding tool input was sent to a server.

A generic query-parameter-or-storage helper also exists in src/composable/queryParams.ts; this pass did not establish an additional active route consumer beyond the explicitly listed components. Do not count a helper's theoretical capability as an active data flow without locating its call site.

## 5. Main-site network request paths

### 5.1 WHOIS / RDAP Lookup

**Browser → DigDevBox:** the user submits a normalized domain to the first-party GET endpoint /api/whois. The domain field itself is also persisted locally.

**DigDevBox Pages Function → external services:** the function queries rdap.org for domain-registration data. Its fallback path reads the IANA RDAP bootstrap file at data.iana.org/rdap/dns.json and then queries the selected authoritative RDAP service.

**Disclosure implication:** this is not merely a browser-to-third-party request. The entered domain reaches a DigDevBox first-party endpoint and the function then makes external RDAP requests.

### 5.2 HTTP Status Checker

**Browser → DigDevBox:** the user submits a URL to the first-party GET endpoint /api/webstatus. The URL input is also persisted locally.

**DigDevBox Pages Function → DNS / destination:** the function resolves the target through DNS-over-HTTPS providers at cloudflare-dns.com and dns.google, then makes a server-side HEAD request (falling back to GET when the HEAD attempt throws). Redirects are revalidated before a hop is followed. The function returns response status, selected headers and hop information; it does not download and return the target response body.

**Disclosure implication:** the entered URL is processed by the first-party function; DNS providers receive the hostname lookup, and the target website receives a request from the DigDevBox edge. It is not accurate to describe this as browser-only processing.

### 5.3 Today in History

**Browser → DigDevBox:** the page automatically requests the first-party GET endpoint /api/today when it mounts. There is no user-entered query value.

**DigDevBox Pages Function:** it returns a curated dataset bundled in the function. The inspected function does not call a third-party history API.

**Disclosure implication:** this is an automatic first-party data request, not a user-submitted value being forwarded to a third party.

### 5.4 API Debugger

**Browser → DigDevBox:** only after the user explicitly presses Send / Run, the page posts a request description to /api/apiproxy. The payload may include the target URL, method, headers, body and resolved credentials. Those values are also stored in the API Debugger's browser localStorage stores, including plaintext credential-bearing values.

**DigDevBox Pages Function → target:** the relay validates the request and destination, enforces bounded request / response sizes, and performs the outbound request. Cross-origin and HTTPS-to-HTTP redirects are not automatically followed with credentials / request body; the user must explicitly decide whether to send to the redirect destination. Destination DNS checks use the shared SSRF guard and DNS-over-HTTPS providers.

**Script execution:** the user script runs in an isolated Worker. Direct Worker network access and direct persistence / child Worker escape routes are blocked; pm.sendRequest uses the host page's relay bridge. This does not mean an explicitly sent request is local-only: its request configuration and response necessarily pass through the first-party relay and the selected target.

**Disclosure implication:** this workflow should be described as browser-local configuration with explicit first-party relay and user-selected outbound requests. The API Debugger's localStorage is not an encrypted secrets vault.

### 5.4.1 Stored request, export and report paths — source review at Main application baseline 63719cfc0c1caad17798a47f0c0edf954ee92c13

This bounded review distinguishes persistence from deliberate export and from report redaction; these are different user-controlled paths.

- **History and saved collections:** after Send / Run, \`recordHistory()\` snapshots the request method, URL, headers and body into \`api-debugger:history\`, including on relay errors. Saving a request stores the request snapshot, assertions and optional pre-request/test script text in \`api-debugger:saved\`. The 50-history / 100-saved limits are item-count caps, not expiry periods. The nine \`api-debugger:*\` stores have no configured TTL in the inspected route.
- **Current-request export:** the explicit \`Export cURL\` action exports the full current request, including authentication headers and body verbatim; the UI warns that the file is a secret.
- **Sanitized share/export:** \`Share cURL\`, saved-request cURL export and Postman collection export use \`sanitizeForShare()\`, which strips the recognized authentication headers and URL userinfo. It does **not** sanitize request bodies; the UI explicitly warns users to review the body before sharing. Postman export also includes saved script-event text. Treat these as user-initiated exports, not automatic partner transfers.
- **Variable export:** \`Export variables\` replaces values marked secret with empty strings. Unmarked environment / collection / global values remain in the exported JSON; the UI says secret values are stripped. A user must mark sensitive values as secret for this behavior to apply.
- **Runner JSON / JUnit reports:** the structured report builder excludes request/response bodies, header values, environment values and data-row values as fields. It still includes request URLs, method/name/status, and diagnostic/assertion/script messages. Text redaction scans only values explicitly marked secret and longer than three characters; it is not a general detector for arbitrary sensitive strings or unmarked variables. Do not describe reports as universally secret-free.
- **Clear semantics:** section-level clear/delete actions update the relevant persisted arrays or environment object; they do not prove removal of all \`api-debugger:*\` keys. The reviewed component has no single all-data purge. Do not describe a per-section clear as complete browser-profile erasure.

**Disclosure implication:** explain the difference between browser-local persistence, explicit user-triggered request transmission, and explicit exports. Warn that sanitized cURL / Postman exports still include request bodies and scripts, while full cURL export includes credentials. Keep credentials and production payloads out of untrusted exports. These are source-level findings; no export, network or browser runtime was executed in this review.


**Rate-limit identity and metadata (separate from request content):**
- The relay reads the Cloudflare-provided cf-connecting-ip value to apply per-IP abuse limits. In the default local mode (API_RELAY_RATE_LIMIT_MODE absent or local), the Pages Function uses an in-isolate Map keyed by the raw IP and stores request timestamps. It prunes timestamps older than the 60-second rate window when that IP is seen again and evicts oldest Map entries when the bucket count exceeds 5,000 (down to 4,000); it is in-memory state, not a durable application database. An idle IP key can remain in that isolate until eviction or isolate disposal, so do not describe this as a guaranteed 60-second deletion.
- If the environment selects shared mode, the function HMAC-SHA256s the IP using API_RELAY_RATE_LIMIT_HMAC_KEY and derives the Durable Object identity from that digest. The Durable Object stores only rate-window timestamps and short concurrency leases (20-second TTL); its cleanup alarm removes expired timestamps/leases. The limiter request itself carries a lease ID, not the user's API URL, headers or body. The HMAC-derived identity is pseudonymous rather than the raw IP, but the effective Worker/Pages binding and secret remain external configuration.
- functions/api/apiproxy.js defaults the mode to local when no mode variable is set. The repository does not establish the effective Production mode, whether the shared binding/secret are configured, or the platform-level retention of edge request metadata. workers/api-relay-limiter/wrangler.toml sets observability.enabled=false for that Worker configuration; this does not establish all Pages/Cloudflare edge logging settings.

## 6. Browser-local operations that are not equivalent to uploads

The component / helper review found these local browser processing patterns:

- File-based tools read selected files through FileReader, File.arrayBuffer or browser file APIs, process them in the page, then use Blob / object URLs for preview or download. No matching file-upload endpoint was found in the reviewed tool components.
- Camera Recorder requests camera / microphone permission only after the user action, records through MediaRecorder and exposes a local Blob URL for playback / download. No upload path was found in the inspected recorder component and helper.
- JSON Diff and Regex Tester use dedicated Web Workers with postMessage for local processing. These messages are not HTTP requests.
- Clipboard helpers write the selected output to the browser clipboard. A clipboard operation is local device interaction, not a DigDevBox server upload.
- MAC Address Lookup lazily imports a bundled vendor/OUI dataset; the inspected component does not send the entered MAC address to a remote vendor lookup endpoint.

These are findings from the inspected source paths, not a universal guarantee about every third-party dependency or browser extension. Do not convert them into an unqualified "nothing ever leaves the browser" statement.

## 7. Analytics and advertising are separate systems

| System | Source evidence | What remains unknown |
|---|---|---|
| GA4 analytics | public/analytics-consent.js stores the analytics choice under digdevbox.analytics-consent.v1. After explicit analytics acceptance it loads the Google tag and sends path-only page_view events; reject / revoke paths are implemented. | This source does not establish any visitor's choice or actual event volume. |
| Plausible tracker | src/config.ts defaults VITE_TRACKER_ENABLED to false; src/plugins/plausible.plugin.ts enables automatic pageviews when the flag is true. | The effective Production Pages build environment value is not visible in this repository review. Do not claim the live tracker is either active or inactive without the deployment configuration evidence. |
| AdSense | index.html contains the publisher meta and adsbygoogle.js loader; public/ads.txt contains a seller declaration. | These do not prove site approval, ad-unit placement, active ad serving, policy clearance or a certified CMP. Issue #196 remains BLOCKED / UNKNOWN pending current owner-side evidence. |

GA4 analytics consent is not advertising consent. Do not treat the analytics script as a substitute for the Google-certified CMP / IAB TCF requirements that may apply to AdSense ad serving in relevant regions. No ad placement, Auto ads, CMP, consent, account setting or AdSense review request was changed by this work.

## 7A. Separate API Studio CLI distribution boundary (not one of the 121 browser routes)

The repository also contains an API Studio CLI execution entry. It is not registered in src/tools/index.ts, is not a browser page and is excluded from both the 121-route main-site inventory and the 30-route browser-localStorage count.

Source evidence: package.json declares the api-studio bin as dist-cli/api-studio-cli.mjs, provides build:cli / cli scripts, and build:main builds the CLI. docs/api-cli/README.md documents local build/run. These facts establish repository build and packaging configuration only; they do not establish that a package has been published to npm or that an end-user downloaded it.

**CLI local filesystem path:**
- The operator supplies a Postman v2.1 collection JSON file or directory, an optional environment file, and optional CSV/JSON iteration-data file.
- The CLI reads these files on the user's machine. The CLI host writes requested JSON/JUnit reports to selected local paths and prints progress to stdout/stderr.
- The CLI itself does not use the browser's localStorage and does not send its request payload to DigDevBox's first-party /api/apiproxy relay.

**CLI network path:**
- src/tools/api-cli/run.ts implements buildCliSend() using Node's direct fetch(payload.url, ...). The request method, headers and body are sent from the CLI host to the operator-selected target. The transport follows redirects (redirect: follow).
- This differs from the browser API Debugger, which sends the explicit request via DigDevBox's first-party relay and its SSRF / redirect controls before the relay contacts the target.
- The selected API destination sees the CLI host's request. Its own access logs / retention are outside this repository's control. The CLI does not make DigDevBox an intermediary for this transport.

**CLI script sandbox boundary:**
- User scripts run in a child-process sandbox with a cleaned minimal environment, isolated temporary working directory, process-group termination, wall-clock limit and RSS soft limit.
- The project documentation explicitly records that this is not a complete malicious-code security boundary: a same-account filesystem and direct-network residual remains reachable through a sufficiently obfuscated constructor-chain escape. Treat scripts and collections as executable input; only run trusted material, and use a low-privilege identity / environment for CI.
- Reports are redacted by default for known secrets and sensitive request/response fields, but redaction is not a reason to put real credentials or production secrets into an untrusted collection or script.

**Disclosure / scope decision:** if this CLI is promoted or distributed outside repository contributors, its local-file and direct-network behavior needs a separate CLI-specific product disclosure and security review. Do not fold its behavior into the browser tool's local-processing or first-party-relay statements. No paid tier, fee, npm publication, account or checkout status is inferred here.
## 8. Retention and trust boundaries

- Browser-local storage is not cloud storage, but it is still persistence. The API Debugger stores request data and credential-bearing values in localStorage without encryption at rest; the UI's masking / safe-export behaviour does not encrypt the underlying browser value.
- The reviewed main-site Pages Function source did not show explicit application-level persistence of WHOIS, HTTP Status or API Debugger request bodies. The API Debugger relay does process the client IP for per-IP abuse control: raw IP in the default in-memory isolate Map, or HMAC-derived Durable Object identity plus rate timestamps / short leases in optional shared mode. Effective Production mode is UNKNOWN. This is not evidence that Cloudflare infrastructure logs, operational telemetry or provider-side logs do not exist.
- Retention / access practices for Cloudflare Pages and DNS providers, RDAP providers, user-selected target services, Google Analytics, Plausible (if enabled) and AdSense were not established from the source tree.
- Do not claim a zero-retention guarantee or "we collect nothing" until the infrastructure and third-party retention boundaries are verified.
- The API Studio app shell and its independent product deployment have additional local environment / collection / run-history state in src/pages/ApiStudio.page.vue. The noindex /api-studio/ app shell is not one of the 121 main-site tool routes; keep its separate property and disclosure review out of this main-site route count.

## 9. Commercial and SEO decisions

- The product model remains all-free. Do not implement subscriptions, paid tiers, paywalls, paid API quotas, accounts, paid downloads, checkout or hosted-storage upsells.
- Google organic Search remains the acquisition path. AdSense is the intended publisher-revenue path only after the property independently passes account approval, policy and consent requirements.
- AdSense remains BLOCKED / UNKNOWN under Issue #196 pending current Sites / ads.txt, Policy Center (including Regulatory / TCF issues) and Privacy & Messaging / certified CMP evidence.
- S1′ remains frozen. This inventory does not authorize public About / FAQ / Privacy edits, titles, H1s, metadata, route additions, locale expansion, Sitemap changes, consent changes or ad placement.
- Preserve the existing route / keyword / cluster / canonical / robots / Sitemap sources of truth. Do not add pages to explain the audit findings.

## 9A. First-party runtime and third-party boundary follow-up — 2026-12-14

A targeted follow-up inspected the main HTML integration points, runtime tracker gate, PWA registration / Workbox configuration, request-bearing Pages Functions, API relay Durable Object implementation, API Debugger script Worker and the declared/locked dependency manifests.

The exact findings, source paths and limits are documented in [Runtime and third-party boundary review](./runtime-third-party-boundary-review-2026-12-14.md). Key additions:
- Distinguishes explicit GA4 opt-in, the environment-gated Plausible tracker, and the base-HTML AdSense loader. Production tracker values, publisher approval, CMP and actual ad serving remain unknown.
- Confirms that WHOIS, HTTP Status and API Debugger carry user-entered values through first-party Pages Functions to external RDAP / DNS / selected targets, while Today in History returns a bundled dataset.
- Separates API relay request/response content from rate-limit metadata: local mode uses an isolate Map keyed by raw IP; optional shared mode stores HMAC-keyed rate timestamps and 20-second leases in a SQLite-backed Durable Object, with cleanup logic. Effective Production mode and platform log retention remain unknown.
- Documents the generated PWA service-worker configuration and the CSP source allowlist without treating either as proof of active third-party requests or of complete cache behavior.

This is a targeted first-party source review, not a full direct/transitive dependency audit, runtime network capture, legal review, or Cloudflare account attestation. It does not change the existing S1′ copy hold or Issue #196 AdSense evidence gate.

## 10. Remaining evidence gaps and next steps

1. **Remaining transitive boundary review:** the 134 Vue component pass and 105 selected runtime TypeScript helper pass found the known browser sinks and no additional browser-route request family. Still trace imported third-party runtime behavior where material; this is not a full dependency audit or a universal claim about every dependency.
2. **Production configuration and retention:** obtain evidence for VITE_TRACKER_ENABLED, API_RELAY_RATE_LIMIT_MODE, the shared limiter binding/secret (if enabled), Cloudflare Pages / Functions / Worker edge logging-retention settings, and relevant third-party provider retention boundaries. Source defaults are not production proof.
3. **Publisher evidence:** keep Issue #196 blocked until owner-side Sites / ads.txt, Policy Center Regulatory / TCF and Privacy & Messaging / CMP evidence is available for this exact property.
4. **Coordinated bilingual copy:** only after the remaining inventory, platform evidence and formal S1′ copy clearance are complete, prepare one source-backed EN/ZH About / FAQ / Privacy change with regression tests. Do not publish piecemeal wording.

## Evidence references

- Main-site constraints: ../CONSTRAINTS.md
- Main-site profile and 121-route / 206-Sitemap baseline: ../PROFILE.md
- Privacy / storage / request-path audit: ./privacy-data-handling-disclosure-audit-2026-12-13.md
- AdSense public-disclosure audit: ./adsense-public-disclosure-audit-2026-12-13.md
- Free-first Search / AdSense decision: ./free-first-google-search-adsense-model-2026-12-13.md
- Current execution checkpoint: ../methodology/execution-checkpoint-2026-12-14-follow-up.md
- Execution register: GitHub Issue #64


## 9B. Exact browser-persistence key reconciliation — 2026-12-30

This addendum records the bounded source review of the existing 30 routes already classified as browser-persistent. It is not a new 121-route scan. The reviewed application-source baseline is `63719cfc0c1caad17798a47f0c0edf954ee92c13`; later Main changes through the documentation-only SEO commits do not change that application baseline.

### Route-to-key map

| Existing route | Confirmed browser-persistence keys |
|---|---|
| API Debugger | `api-debugger:method`, `:url`, `:headers`, `:body`, `:env`, `:history`, `:saved`, `:assertions`, `:collection-scripts` |
| ASCII Text Drawer | `ascii-text-drawer:font`, `:width` |
| Base64 String Converter | `base64-string-converter--encode-url-safe`, `base64-string-converter--decode-url-safe` |
| Benchmark Builder | `benchmark-builder:suites`, `:unit` |
| Color Contrast Checker | `color-contrast-checker-fg`, `color-contrast-checker-bg` |
| CSV to JSON | `csv-to-json:input` |
| Fullwidth Converter | `fullwidth-converter:input` |
| HTML WYSIWYG Editor | `html-wysiwyg-editor--html` |
| HTTP Status Checker | `http-status-checker:url` |
| IPv4 Address Converter | `ipv4-converter:ip` |
| IPv4 Range Expander | `ipv4-range-expander:startAddress`, `:endAddress` |
| IPv4 Subnet Calculator | `ipv4-subnet-calculator:ip` |
| JSON to Code | `json-to-code:input`, `:rootName` |
| JSON to GET Params | `json-to-get-params:input` |
| JSON Viewer / Formatter | `json-prettify:raw-json`, `:indent-size`, `:sort-keys` |
| JSON Workspace | `json-workspace:pipeline-v1`; separately, one-time `digdevbox:ws-handoff` |
| List Converter | `list-converter:conversionConfig` |
| MAC Address Generator | `mac-address-generator-amount`, `mac-address-generator-prefix`, `mac-address-generator-separator` |
| MIME Types | `mime-types-show-all-rows` |
| Morse Code Converter | `morse-code-converter:input` |
| Nano ID Generator | `nanoid-generator-size`, `nanoid-generator-count`, `nanoid-generator-preset`, `nanoid-generator-custom` |
| Percentage Calculator | `digdevbox.percentage-calculator.batch-history.v1` |
| PX to REM Converter | `px-rem-converter:input` |
| RMB Uppercase | `rmb-uppercase:input` |
| Text Replacer | `text-replacer:source` |
| ULID Generator | `ulid-generator-amount`, `ulid-generator-format` |
| UUID Generator | `uuid-generator:version`, `uuid-generator:quantity` |
| WHOIS Lookup | `whois-lookup:domain` |
| XML Formatter | `xml-formatter:indent-size`, `:collapse-content`, `:mode` |
| YAML Viewer | `yaml-prettify:raw-yaml`, `:indent-size`, `:sort-keys` |

### Confirmed clear/reset semantics and priority

- The shared text-input `clearable` control empties the bound value; it does not itself call `localStorage.removeItem`. For storage-backed inputs, clearing the visible field is not proof that the storage key is deleted.
- API Debugger persists request headers, body, environment, history and saved requests in localStorage; some values may contain credentials or sensitive payloads and are stored in plaintext. Existing clear actions are fragmented; no single all-persistence clear action was found in the inspected route component.
- JSON Formatter persists the raw JSON input. The reviewed Production page disclosure does not explain this local persistence.
- JSON Workspace's Reset replaces the saved pipeline with defaults; it does not remove `json-workspace:pipeline-v1`. The one-time `digdevbox:ws-handoff` response-body handoff is removed on consumption.
- WHOIS result Clear resets fetch state; it does not remove the persisted `whois-lookup:domain` value. The field's clearable affordance empties the field but does not prove key deletion.
- Percentage Calculator's `clearPercentageBatchHistory()` explicitly removes `digdevbox.percentage-calculator.batch-history.v1`.
- Benchmark Builder's Reset suites replaces the stored suites with defaults; this is not storage-key deletion.

### Scope and evidence limits

- The 30/121 figure is a route classification, not a visitor metric. This reconciliation records confirmed persistence keys, not uniform retention, expiry, encryption or deletion behavior.
- The route-component spot checks do not establish every transitive shared-component or dependency behavior. Any unverified write/remove/expiry path remains UNKNOWN.
- Owner-side Cloudflare Pages/Functions/Worker logging and retention, collector configuration, Plausible effective Production configuration, and external provider retention/deletion remain UNKNOWN without account/provider evidence.
- Do not edit EN/ZH public privacy copy, legal pages, tool UX, analytics, consent or Production piecemeal. Preserve the #730 release gate and formal S1–S12 / S1′ review before one coordinated source + UX + bilingual policy + regression-test batch.
- Never transmit tool inputs, code/JSON, credentials, files, API payloads or browser storage to advertisers or lead partners. Future referrals must be separate, optional, user-initiated, minimal, recipient/purpose/field-specific and revocable.

This addendum is source-research documentation only. It does not claim local WSL execution, live network instrumentation, provider retention attestation, Production acceptance or Google indexing. No GSC, GA4, traffic, ranking, search-volume, ad-performance or revenue data was accessed.
