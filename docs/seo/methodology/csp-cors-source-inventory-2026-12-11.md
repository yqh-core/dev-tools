# CSP / CORS source inventory — 2026-12-11

**Repository:** `yqh-core/dev-tools`  
**Main source baseline:** `8f35f01861355c65fac28dd29799627dba6d07b5`  
**Purpose:** reconcile existing response-header evidence and stop repeating already-resolved legacy-source work.  
**Status labels:** VERIFIED means the stated repository source/artifact supports the claim; UNKNOWN means the evidence is insufficient; RECOMMENDATION is a safe next decision, not a production change.

## Executive disposition

- **VERIFIED — legacy HTTP polyfill cleanup is complete in current Main source.** The five old noindex archive pages reviewed under Issue #195/#259 no longer contain the named HTTP html5shiv/respond.js dependencies. The existing `X-Robots-Tag: noindex, follow` policy remains. Do not reopen these removals or add legacy headings/reindex routes just to improve aggregate crawler scores.
- **VERIFIED — wildcard ACAO on public static Pages assets is explained by Cloudflare Pages' documented default.** Cloudflare documents `Access-Control-Allow-Origin: *` on static assets by default; the Pages `_headers` file can override static-asset headers but does not govern Pages Function responses. Prior crawl artifact #15403950352 covers static HTML/CSS/JS/image resources, not the dynamic `/api/apiproxy` Function. No global ACAO removal is recommended.
- **VERIFIED — the first-party API Debugger uses a same-origin relay path.** Its browser caller uses relative `/api/apiproxy`; the Function source does not add ACAO. No external-origin CORS requirement has been established.
- **UNKNOWN — current Production response headers for the dynamic Pages Function and any account/zone edge transforms.** The repository does not define ACAO in `public/_headers`, middleware, or the inspected Function source. A live read-only HEAD attempt in this execution could not resolve `www.digdevbox.com` (DNS resolution failure in the execution environment); this is not evidence of a site outage.
- **VERIFIED — CSP remains unchanged.** Current `public/_headers` includes `script-src 'unsafe-inline' 'wasm-unsafe-eval'` and `style-src 'unsafe-inline'`. Historical Preview Report-Only evidence is useful for risk analysis, but is not current Production enforcement evidence and does not justify a header change.

## Source evidence at the Main baseline

| Source | Blob / revision | Verified observation | Boundary |
|---|---|---|---|
| `public/_headers` | `8fd2dc560f541323a04776e56353ae2894c96cf3` | Global CSP allows inline scripts/styles plus `wasm-unsafe-eval`; no explicit ACAO directive. Legacy archive receives `X-Robots-Tag: noindex, follow`. | Repository Pages static-asset rules only; not proof of effective Function/edge headers. |
| `index.html` | `3d7d2585704ffc3e99608ef7734d9069e6dc98f1` | Site template contains inline JSON-LD, a third-party AdSense bootstrap script, same-origin `/analytics-consent.js`, and the Vue module entry. | Template source, not a complete inventory of runtime script/style consumers. Do not edit protected page SEO copy as part of this header task. |
| `src/main.ts` | `19d28bf2ee841a8e6ee02f5ee81c5aafb7fb1421` | Initializes the Vue application and registers the service worker. | Source path only; no policy mutation. |
| `functions/api/apiproxy.js` | `6912ada1c827d449304bda97cf2a05cfeea4e665` | First-party relay endpoint; source does not set ACAO. | Function's current Production headers remain UNKNOWN. |
| `functions/_middleware.ts` | `8245448dfd7a994a03be1089e191bd461a2f478d` | Canonical-host/HTTPS redirect middleware; no ACAO mutation in reviewed source. | Does not rule out an account/zone-level response transform. |
| `scripts/build-seo.mjs` | `445fa423c45147a1b90d4b9e45d94ca716d79303` | Generates crawl-facing HTML from route registries; no alternative response-header policy is defined here. | Build transformation does not establish production edge headers. |

## Legacy source cleanup — resolved at source level

Issue #195 originally identified `/legacy/htmlfromcsv/`, `/legacy/textflip/`, and `/legacy/formatruby/`. Coordinated review under #195/#259 also covered `/legacy/htmltable/` and `/legacy/useragent/`.

Current Main source evidence in Issue #195 comments #7589056867 and #7590812784 records that these pages no longer contain `http://apps.bdimg.com`, `html5shiv`, `respond.js`, or active HTTP script references. Existing archive noindex policy remains.

**Disposition:** mark the legacy polyfill source-removal subtask complete. This is not a fresh uncached Production fetch or deployment verification. No legacy route should be reindexed or given an H1 solely for this historical finding.

## CORS source interpretation

Cloudflare Pages documents a default wildcard ACAO header on static asset responses. Its documentation also states that `_headers` customizations apply to static assets, not Pages Function-generated responses:

- [Cloudflare Pages — Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- [Cloudflare Pages — Headers](https://developers.cloudflare.com/pages/configuration/headers/)

The previous crawl artifact #15403950352 showed wildcard ACAO across static resources; it did not exercise the dynamic relay Function. The first-party API Debugger uses a relative same-origin endpoint. Therefore:
- Do not remove the Pages static default across public HTML/assets simply to suppress a generic crawl warning.
- Do not add ACAO to `/api/apiproxy` without an identified cross-origin consumer.
- Keep current Function response headers marked UNKNOWN until a real response capture is available.
- Do not modify Cloudflare Response Header Transform Rules, Workers, DNS or Pages configuration based on inference.

## CSP compatibility boundary

The current policy in `public/_headers` is unchanged. The reviewed `index.html` has inline structured data and loads an AdSense bootstrap; the app also starts a same-origin module graph and service worker. Runtime tools may use browser-local media, workers, Blob URLs, generated styles, and supported third-party integrations. The header must be evaluated against actual consumers, not tightened globally by deleting `unsafe-inline` or adding broader wildcard/unsafe allowances.

Historical evidence:
- Dedicated Preview-only Report-Only experiment #369 / run #46559545404 / artifact #15444902562 exercised the homepage, JSON Workspace, JWT Parser and real TOML→JSON conversion at 390px and 1440px.
- The artifact recorded existing enforcing-policy events and candidate Report-Only events. It showed useful evidence for a script-policy candidate, but it remains historical Preview-only observation, not current Production response proof or permission to enforce a new CSP.
- The current Main policy also has a distinct `wasm-unsafe-eval` allowance; it must not be conflated with ordinary `unsafe-eval`.

**Recommendation:** no CSP change until a route/feature inventory covers the representative app families (home/bootstrap/consent/ads; JSON and TOML conversion; PDF; image/Blob/worker tools; API relay; fonts/media), with an exact generated Preview policy and browser console/network evidence. Preserve analytics consent and AdSense behavior. No unsafe-eval or wildcard expansion as a shortcut.

## Current execution result

- No source code or header configuration changed.
- No CI, browser tests, build, Preview, production crawl, traffic/analytics query or deployment was triggered.
- One current read-only response-header attempt for the canonical homepage and `/api/apiproxy` could not resolve `www.digdevbox.com` from this execution environment. This is an environment limitation, not a website availability verdict.
- Noindex archive disposition, canonical policy, Sitemap, S1′ editorial freeze, DNS, Cloudflare account settings, consent and AdSense settings remain unchanged.

## Single current decision

Close the legacy-source-removal subtask and static-asset ACAO source explanation as documented. Keep Issue #195 open only for the still-unverified effective Production header boundary and a future complete CSP compatibility/release decision. Do not repeat old source scans, old Report-Only runs, or zero-value crawl/traffic checks.


## Latest Main Production crawl evidence — 2026-12-14

**Application revision:** `603dc60f62bbbf345c85b2abb4daebd583386237`  
**Run:** [Production SEO crawl #49246300874](https://github.com/yqh-core/dev-tools/actions/runs/49246300874) — SUCCESS; artifact ID `16731527526`.

- The crawl covered 260 responses (252 HTML documents, 8 static assets); all were HTTP 200, with zero 404s and zero redirects. This is a static Main-origin crawl, not an exercise of the dynamic Pages Function response path.
- Wildcard `Access-Control-Allow-Origin: *` was observed on static Pages responses, alongside the existing CSP containing script/style `unsafe-inline` and `wasm-unsafe-eval`. This is consistent with the previously documented Cloudflare Pages static-resource default; it is not evidence that the dynamic `/api/apiproxy` Function exposes private responses. The Function's effective Production headers remain UNKNOWN until directly captured.
- The direct homepage probe returned HTTP 200 with `Content-Encoding: br`; SiteOne's generic analyzer simultaneously reported Brotli unsupported on 252 HTML pages. This discrepancy is unresolved. This production-crawl follow-up PR adds five representative route probes; their per-route results await the next post-merge crawl. Do not change edge compression from the heuristic alone.
- The crawler reported one legacy heading-structure defect at `/legacy/formatcpp/`, an intentionally noindex page. The API Studio shell and legacy archive also remain noindex. Do not reindex or change protected content to clear this warning.
- Aggregate accessibility warnings (forms, main landmarks and phone links) are not fully route-attributed in the exported report; follow Issue #259 and perform source-level attribution before any shared-component change.
- No production CORS/CSP header, Cloudflare, DNS, worker, consent/CMP or AdSense configuration changed.

The full crawl interpretation is recorded in `production-technical-crawl-2026-12-14.md`. This adds evidence; it does not close Issues #195 or #259.
