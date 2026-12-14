# Main-site runtime and third-party boundary review — 2026-12-14

**Repository:** `yqh-core/dev-tools`  
**Source baseline:** `0b5bbcdbae5d9d7e8433ceb024f4bcdffeaacef6`  
**Purpose:** continue Issue #64's targeted source review of runtime integrations and data boundaries that matter to accurate disclosures, CSP compatibility and eventual AdSense readiness.

> This is a source-level engineering review, not a legal opinion, software-composition analysis, production configuration attestation, network capture or provider-retention audit. It does not claim that every direct or transitive package was exhaustively audited.

## 1. Executive result

The review found no basis for changing production CSP/CORS, enabling or disabling trackers, changing ad behavior, or editing protected public copy.

It narrows several important boundaries:

1. The page has three distinct analytics/advertising integrations: consent-gated GA4, environment-gated Plausible, and an AdSense loader included in the base HTML. They must not be treated as one consent system or as proof of current ad serving.
2. User-initiated network tools send their inputs to first-party Pages Functions before the functions contact RDAP, DNS-over-HTTPS providers or user-selected destinations. Today in History is different: its first-party function returns a bundled dataset.
3. API Debugger's relay request content and its abuse-control metadata are different data classes. The relay source contains no explicit application-level persistence of the submitted request/response body, while IP rate-limit state is held in memory in local mode or in the optional HMAC-keyed Durable Object state in shared mode. Effective Production mode and platform logging retention remain unknown.
4. The generated PWA service worker is part of the local application shell. The inspected Workbox config does not define a custom runtime API-cache rule; this is not proof of the entire generated worker's cache behavior or of platform retention.

**Disposition:** preserve S1′ copy freeze; keep AdSense BLOCKED / UNKNOWN; continue the targeted CSP/CORS issue only with runtime consumer and effective Production-header evidence.

## 2. Analytics and advertising integrations

| Integration | Direct source evidence | Boundary / unresolved evidence |
|---|---|---|
| GA4 | `public/analytics-consent.js` stores a user choice under `digdevbox.analytics-consent.v1`. It dynamically loads `https://www.googletagmanager.com/gtag/js` only after an explicit analytics acceptance. The page-view event uses origin + pathname, document title and referrer origin; the code states it does not read tool inputs, files, query strings or DOM text. The reject path denies analytics storage and clears matching GA cookies. | Source does not establish the choice made by a visitor, live event delivery or Google's retention. The initial consent defaults include denied analytics/ad storage signals, but this home-grown analytics choice is not a certified AdSense CMP and does not attest to the publisher's Privacy & Messaging configuration. |
| Plausible | `package.json` / `pnpm-lock.yaml` include `plausible-tracker`. `src/plugins/plausible.plugin.ts` constructs the real tracker only when `config.plausible.isTrackerEnabled` is true; otherwise it injects a no-op instance. `src/config.ts` defaults `VITE_TRACKER_ENABLED` to false and reads the build environment. | The effective Cloudflare Pages Production build value, `VITE_PLAUSIBLE_DOMAIN` and `VITE_PLAUSIBLE_API_HOST` are not in this source snapshot. Do not state that Production Plausible is active or inactive without deployment-environment evidence. |
| AdSense | `index.html` includes the publisher meta tag and the asynchronous `adsbygoogle.js` loader from `pagead2.googlesyndication.com`. The same base HTML contains JSON-LD, the same-origin analytics consent script and the Vite app entry. | A loader and public ads.txt declaration do not prove that the site is approved, that ad units are placed, that Auto ads is enabled, or that ads are served. The publisher's Sites, Policy Center (including Regulatory/TCF) and Privacy & Messaging / CMP state are owner-side evidence and remain UNKNOWN under Issue #196. |

**Important:** analytics consent, advertising consent, AdSense approval, and actual ad serving are separate states. No tracker environment variable, consent state, AdSense account setting, CMP, ad unit or Auto ads configuration was changed.

## 3. Browser shell and service-worker boundary

- `src/main.ts` calls `registerSW()` from `virtual:pwa-register`.
- `vite.config.ts` configures `VitePWA` with `strategies: 'generateSW'` and `registerType: 'autoUpdate'`. The inspected Workbox block has explicit legacy / FAQ / guide navigation fallback exclusions and does not declare a custom `runtimeCaching` rule.
- This is a generated same-origin PWA/service-worker path. It is not evidence that tool input is uploaded or that API responses are stored in a remote service.
- The source snapshot alone does not attest to every generated service-worker cache entry, browser cache lifetime, Cloudflare cache rule or user/device cache state. Do not make a universal no-cache/no-retention promise from the Vite config.

## 4. Network paths and external endpoints

### 4.1 First-party Pages Functions

| User workflow | First-party endpoint | External request / processing after receipt |
|---|---|---|
| WHOIS / RDAP Lookup | `GET /api/whois?domain=...` | The function queries `rdap.org`; its fallback reads the IANA RDAP bootstrap at `data.iana.org/rdap/dns.json` and then queries the selected RDAP service. The submitted domain therefore reaches the first-party function and an RDAP provider. |
| HTTP Status Checker | `GET /api/webstatus?url=...` | The function validates the URL, resolves the target using the shared DNS-over-HTTPS guard, and sends a HEAD request (with its implemented fallback behavior) to the destination. The hostname is queried through Cloudflare DNS-over-HTTPS and/or Google DNS-over-HTTPS. |
| Today in History | `GET /api/today` | No user-entered query is sent. The function returns the date's record from a bundled in-function dataset; the inspected handler has no third-party history API call. |
| API Debugger | Explicit user action posts request configuration to `POST /api/apiproxy` | The relay sends the selected URL, method, headers and body to the user-selected destination after the shared SSRF checks. The same guard uses `https://cloudflare-dns.com/dns-query` and `https://dns.google/resolve` for hostname resolution. The relay returns the bounded response to the browser. |

For API Debugger, direct user script network APIs are guarded inside the dedicated Worker. The supported `pm.sendRequest` path is an outbox/message bridge to the host, and the host sends it via `/api/apiproxy`. This constrains the intended path but must not be described as local-only processing or as an unbreakable security boundary; the source itself documents static-guard limitations and Worker/CSP compatibility considerations.

## 5. API relay: request content versus abuse-control metadata

### Request / response content

- `functions/api/apiproxy.js` parses the submitted request envelope, bounds inbound JSON, outbound request body, headers, target redirects and returned response body, then streams the request to the selected destination.
- In the reviewed relay handler, there is no explicit application-level write of the submitted API URL, headers, body or returned response body to a database or log.
- This statement is limited to the inspected application source. It does not prove that Cloudflare platform logs, edge telemetry, host-level diagnostics or the destination service do not retain metadata or content.

### Rate-limit identity and short-lived state

| Mode | Source behavior | Exact retention boundary we can state |
|---|---|---|
| Local (default when `API_RELAY_RATE_LIMIT_MODE` is unset) | `functions/api/apiproxy.js` reads `cf-connecting-ip` and keys an isolate-local `Map` by the raw IP. It keeps request timestamps in a 60-second rate window. Old timestamps are pruned when that IP is seen again; oldest map entries are evicted only when the map exceeds its configured bucket threshold. | In-memory, not a durable application database. An idle IP key may remain until that isolate is evicted/disposed or the map's bucket-eviction path runs; do not promise deterministic deletion exactly after 60 seconds. |
| Shared (only when the Production environment selects it and bindings/secrets exist) | The Pages Function HMAC-SHA256s the IP with `API_RELAY_RATE_LIMIT_HMAC_KEY`, uses the digest as the Durable Object identity, and sends only a lease ID to the limiter. The SQLite-backed Durable Object state contains rate timestamps and concurrency lease IDs / expiry timestamps, not the API URL, headers or body. | Rate timestamps are filtered to the 60-second window; concurrency leases have a 20-second TTL. Cleanup alarms remove expired timestamps and leases, and delete the state when both are empty. The HMAC identity is pseudonymous and linkable within the same configured key, not a claim of zero personal-data processing. |

Additional evidence:
- `workers/api-relay-limiter/wrangler.toml` defines a SQLite-backed Durable Object migration and sets `observability.enabled = false` for this Worker configuration.
- That Worker setting does not establish all Cloudflare Pages / Functions / zone-level logging, analytics or retention settings.
- The effective Production value of `API_RELAY_RATE_LIMIT_MODE`, binding presence, HMAC secret and Pages/edge log retention remain UNKNOWN from repository source.

## 6. CSP source allowlist is not proof of active use

The source `public/_headers` CSP allows a broad set of resource origins, including Google Tag Manager, Cloudflare Insights, AdSense / Google advertising hosts, Google/Gstatic and Amplitude; `connect-src` also permits generic HTTPS and WSS destinations. This file is a policy allowlist, not a runtime request inventory. A listed origin does not prove the app currently contacts it, and a missing request in one test does not prove the integration is unused.

The base HTML includes an inline JSON-LD data block and a module bootstrap; the analytics consent script is same-origin. The API Debugger uses a module Worker and a first-party relay. The product also contains browser-local Workers, Blob URLs and camera/microphone functionality. These consumers require route- and feature-specific compatibility evidence before any CSP directive is tightened.

**Do not** blanket-remove `unsafe-inline`, `wasm-unsafe-eval`, generic HTTPS/WSS allowances or wildcard/static-resource CORS behavior from a crawler warning. Issue #195 remains open for the actual Production dynamic-function response headers and a compatibility-tested CSP decision. No CSP/CORS header was changed in this review.

## 7. Dependency-review scope and limitations

- `package.json` and `pnpm-lock.yaml` identify the declared and locked dependency graph. This pass followed the code paths that connect the main browser entry point, Plausible, PWA registration, clipboard helper, request-bearing Pages Functions and API Debugger Worker bridge.
- `@vueuse/core` is used for browser-local utilities including storage and clipboard helpers; importing the library does not itself demonstrate a remote request.
- The presence of a package in the lockfile is not proof that it runs on every page, makes network calls, or stores user data.
- The review did **not** perform a complete transitive package call-graph audit, a software-composition vulnerability scan, vendor source audit, runtime network recording, generated-worker bundle inspection or deployment-environment inspection. No universal claim about all dependencies is made.

## 7A. Plausible tracker package maintenance status — 2026-12-14

The Main dependency manifests declare `plausible-tracker: ^0.3.8`; the committed pnpm lock resolves it to **0.3.8**. The upstream `plausible/plausible-tracker` repository is archived / read-only (archived 2025-08-12), and its own README says the package is no longer maintained and points users to `@plausible-analytics/tracker`. npm also marks the unscoped `plausible-tracker` package deprecated. Plausible's current official npm-package documentation identifies `@plausible-analytics/tracker` as the maintained package, with the current API centered on `init()` and a versioned lockfile.

**What this does and does not establish:**
- It establishes a dependency-maintenance concern: the locked package line is on an upstream-archived / deprecated package.
- It does not establish a known exploitable vulnerability, an operational failure, or that Production currently sends Plausible events.
- `src/config.ts` defaults `VITE_TRACKER_ENABLED` to false, and `src/plugins/plausible.plugin.ts` uses a no-op tracker when that flag is false. The effective Cloudflare Pages Production flag, `VITE_PLAUSIBLE_DOMAIN` and `VITE_PLAUSIBLE_API_HOST` remain unavailable in this repository snapshot. Their values must not be inferred from defaults.
- The current upstream package has a different import / initialization API; it is not a drop-in version bump. A migration could change page-view timing, routing behavior, event payloads, domain/API host configuration, consent expectations and CSP/network requirements.

**Disposition:** do not blindly upgrade, remove or enable the tracker in this docs-only continuation. First obtain the Production environment values and confirm whether the integration is intended to be active. If enabled, create a separate, narrowly scoped migration with an explicit configuration mapping, preserve the existing analytics/advertising consent separation, test SPA pageviews and blocked/disabled behavior, inspect the exact outbound request path, update the lockfile, and validate Preview before any Production release. If the flag is false and the project intends to keep it false, document that decision and consider a separate safe dependency-removal proposal rather than carrying an unused archived package indefinitely. No tracker configuration, dependency manifest, lockfile, analytics event collection or consent behavior changed here.

**Upstream references checked on 2026-12-14:**
- [Archived upstream repository](https://github.com/plausible/plausible-tracker): read-only since 2025-08-12.
- [Archived repository README](https://github.com/plausible/plausible-tracker/blob/master/README.md): explicitly says no longer maintained and links to the replacement package.
- [Current official Plausible npm package guide](https://plausible.io/docs/npm-package): current package name, initialization flow, browser-only execution, pageview behavior, and recommendation to review and commit lockfile changes.
- [Official tracker changelog](https://github.com/plausible/analytics/blob/master/tracker/npm_package/CHANGELOG.md): current scoped package release history.
- [Deprecated unscoped npm package](https://www.npmjs.com/package/plausible-tracker): deprecated status.

## 8. Decisions and remaining evidence

1. Keep the 121-route data-flow inventory as the source-backed boundary for product and disclosure work; this addendum supplements it rather than creating a second registry.
2. Keep S1′ About / FAQ / Privacy copy frozen. The source findings are not a legal clearance or permission to publish new wording.
3. Keep all DigDevBox products and user-facing features free. Google organic Search is the discovery channel; AdSense is only the intended publisher-revenue path after property-specific approval and consent readiness.
4. Keep AdSense **BLOCKED / UNKNOWN** under [Issue #196](https://github.com/yqh-core/dev-tools/issues/196) until current owner-side Sites / ads.txt, Policy Center including Regulatory/TCF, and Privacy & Messaging / certified CMP evidence is captured.
5. Keep Issue #195 open for effective Production Function/edge headers and CSP runtime compatibility. Do not change Cloudflare or DNS settings from source inspection alone.
6. Close the remaining environment / platform evidence gaps only from owner-side Cloudflare Pages / Worker configuration and provider retention documentation. Do not infer these from source defaults.
7. Continue main-site SEO implementation on existing routes and task flows; do not add pages, lower the 30% guide-novelty threshold, alter route/keyword ownership, or refresh traffic analytics as a prerequisite.

## Source paths reviewed

`index.html`; `public/analytics-consent.js`; `public/_headers`; `src/main.ts`; `src/config.ts`; `src/plugins/plausible.plugin.ts`; `vite.config.ts`; `src/composable/toolFetch.ts`; `src/composable/copy.ts`; `functions/api/whois.js`; `functions/api/webstatus.js`; `functions/api/today.js`; `functions/api/_ssrf.js`; `functions/api/apiproxy.js`; `src/tools/api-debugger/script-worker.ts`; `src/tools/api-debugger/script-runtime.ts`; `src/tools/api-debugger/script-sandbox.ts`; `workers/api-relay-limiter/src/index.js`; `workers/api-relay-limiter/src/limiter.js`; `workers/api-relay-limiter/wrangler.toml`; `package.json`; `pnpm-lock.yaml`.

**No code, public copy, SEO metadata, tracking flag, consent, AdSense/CMP, DNS, Cloudflare/Pages/Worker configuration, Production deployment or paid setting changed. No traffic, GSC, GA4 event data, Bing performance, ranking, ad metric or revenue data was accessed.**
