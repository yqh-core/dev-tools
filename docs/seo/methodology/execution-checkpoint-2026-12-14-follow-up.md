> **Historical checkpoint — superseded 2026-12-14.** This document preserves the earlier PR #551 / Production crawl-attribution snapshot. Its old “Next execution order” is historical and is not the active backlog. Use the [current Mainline execution checkpoint](./execution-checkpoint-2026-12-14-mainline-current.md) for the authoritative Main state after PRs #560–#563.

# Execution checkpoint — 2026-12-14 (PR #551 merged; crawl attribution reconciled)

**Main:** 956765ccc0fe04edf1b2d73804ffce534202202c (PR #551 squash merge).
**Application revision measured by the latest completed Production crawl:** 603dc60f62bbbf345c85b2abb4daebd583386237.

## Mainline close-out

- PR [#551](https://github.com/yqh-core/dev-tools/pull/551) merged as 956765c. It adds a five-route Brotli negotiation probe to the existing production crawler and extends verification of the intentional legacy noindex pages. It does not change application runtime, published copy, indexation policy, CSP/CORS, Cloudflare settings or Production configuration.
- Exact PR-head CI [#49249425497](https://github.com/yqh-core/dev-tools/actions/runs/49249425497) and Verify [#49249425447](https://github.com/yqh-core/dev-tools/actions/runs/49249425447) passed for 85b7c0343debf86a7e601efdc0de654cb44a3946. CoderKit Preview deployed successfully at that exact commit.
- Post-merge CI [#49252182790](https://github.com/yqh-core/dev-tools/actions/runs/49252182790) and Verify [#49252182729](https://github.com/yqh-core/dev-tools/actions/runs/49252182729) passed on Main 956765c. Verify classified the change as docs/operations-only, passed the aggregate Build, and correctly skipped Main/API application browser lanes. This is not a new Production deploy or post-merge crawl.

## Production crawl evidence and exact accessibility attribution

Source: Production technical crawl run [#49246300874](https://github.com/yqh-core/dev-tools/actions/runs/49246300874), report artifact [#16731527526](https://github.com/yqh-core/dev-tools/actions/runs/49246300874/artifacts/16731527526), application revision 603dc60.

- Crawl: 260/260 requested URLs returned HTTP 200; zero 404s and zero redirects. SiteOne score 9.0/10 is a technical crawler score only, not a search-performance measurement.
- **Missing form labels:** the detailed report identifies `/legacy/` (`input#q`) and `/legacy/formatcpp/` (`textarea#content`, `input#dd-q`). Both routes are intentionally noindex legacy surfaces. Do not reindex them or change the current product UI to improve this count.
- **Heading / H1 notices:** the skipped heading and missing H1 are confined to `/legacy/formatcpp/`; `/api-studio/` has no headings because it is an intentionally noindex application shell. Do not add these surfaces to the sitemap or edit them to optimize the crawler score.
- **Non-clickable phone examples:** the report identifies `/phone-parser-and-formatter/` and `/guides/phone-parser-and-formatter/` for the sample number `+16502530000`; the guide also lists `650-253-0000` and `+1 650-253-0000`. These are examples, not confirmed contact details. Blindly wrapping them in `tel:` could initiate an unintended call. Preserve the S1′ public-copy freeze; only change markup after the actual content source and user intent are confirmed.
- **Missing main landmark:** the summary reports three pages, but the report does not provide route-level detail and its analysis summary has inconsistent counts. No route can be safely attributed from this artifact. Do not add a blanket `<main>` or shared-layout patch from this aggregate signal.
- Post-PR #551 Production crawl [#49252245782](https://github.com/yqh-core/dev-tools/actions/runs/49252245782), artifact [#16734995561](https://github.com/yqh-core/dev-tools/actions/runs/49252245782/artifacts/16734995561), completed the exact deployment-wait, actual crawl and quality-gate jobs successfully on Main `956765c`. It again returned 260/260 HTTP 200, zero 404s and zero redirects (average request time 0.139s; maximum 0.438s). All five new edge probes — `/`, `/tools/`, `/api-debugger/`, `/json-workspace/` and `/guides/token-generator/` — returned HTTP 200 with `Accept-Encoding: br` and `Content-Encoding: br`. SiteOne still reports 251 HTML pages without Brotli. Therefore, Brotli is directly confirmed on the five sampled routes and the remaining discrepancy is in the crawler's aggregate detection; this does not justify changing Cloudflare compression or claiming every URL was independently probed.


### Latest post-PR #551 crawl — current accessibility and compression triage

Run [#49252245782](https://github.com/yqh-core/dev-tools/actions/runs/49252245782), artifact [#16734995561](https://github.com/yqh-core/dev-tools/actions/runs/49252245782/artifacts/16734995561), Main `956765c`. The exact deployment-wait gate, production crawl and quality gate all passed.

- 260/260 URLs returned HTTP 200; zero 404s and zero redirects. Average request time was 0.139s and the slowest non-media response was 0.438s.
- **Form labels:** latest detail rows map only to `/legacy/`, `/legacy/formatcs/`, `/legacy/formatjs/`, `/legacy/html2cj/` and `/legacy/htmloutjs/`. The latest SEO table marks all five routes `robotsIndex=0`. These are archived/noindex content, not the current product form components.
- **Headings:** the latest detail rows map to `/legacy/formatjs/`, `/legacy/html2cj/`, `/legacy/formatcs/` and `/legacy/htmloutjs/`, all with `robotsIndex=0`; `/api-studio/` is an intentional noindex application shell with no headings. Do not add headings or indexability to these surfaces merely to clear crawler warnings.
- **Phone values:** `/phone-parser-and-formatter/` and `/guides/phone-parser-and-formatter/` contain the example `+16502530000`; the guide also contains `650-253-0000` and `+1 650-253-0000`. The tool component uses a sample number as an input placeholder. It is not a verified contact number and should not become a `tel:` link.
- **Main landmark:** SiteOne summary reports six pages, while the detailed accessibility aggregate contains only one warning and one pass and supplies no affected URLs. Route attribution remains unknown; no shared layout patch is justified.
- **Brotli:** the five exact probes (`/`, `/tools/`, `/api-debugger/`, `/json-workspace/`, `/guides/token-generator/`) all returned HTTP 200, `Accept-Encoding: br` and `Content-Encoding: br`. SiteOne nevertheless reports 251 HTML URLs without Brotli. This confirms Brotli negotiation on the sampled routes while leaving a mismatch in the crawler aggregate; it does not prove every HTML URL was directly probed and does not justify Cloudflare changes.

### Current Production CSP/CORS response-header snapshot

The same post-#551 crawl artifact [#16734995561](https://github.com/yqh-core/dev-tools/actions/runs/49252245782/artifacts/16734995561) records `Access-Control-Allow-Origin: *` on all 260 responses and one `Content-Security-Policy` value on all 260. Its policy still includes `script-src 'unsafe-inline' 'wasm-unsafe-eval'` and `style-src 'unsafe-inline'`; SiteOne reported 502 security warnings, primarily from these broad-policy checks.

This is a fresh public Main HTML/static-resource snapshot, not a route-complete dynamic Pages Function/API consumer inventory and not proof of an exploitable issue. Continue Issue #195's source-led CSP/CORS review and Report-Only/Preview acceptance. Do not blanket-remove static Pages ACAO or inline allowances until dynamic consumers, inline hashes/nonces and third-party integrations are mapped and browser-tested. No header or Production setting changed.

## Stale P2 branch reconciliation

- The old branch `test/p2-hash-json-converters-mainline-20261213` is 8 commits ahead and 17 behind current Main and has diverged. Do not open a PR from it or re-run its older validation.
- Its Hash Text and JSON Minify E2E specs, JSON to XML UI and E2E spec have the same blob SHAs as current Main; Main Verify already includes those existing specs. The route behavior and acceptance batch were integrated through the later Mainline product/acceptance work. The branch-specific workflow/scripts are older than current Main and must not replace current validation wiring.
- Treat that branch as superseded, not as an outstanding implementation task. Preserve its historical notes; do not merge or rebase it.

## Commercialization and trust boundary

- All DigDevBox products and user-facing features remain free. Organic Search is the acquisition path; AdSense is the planned publisher revenue path only after site approval and policy/consent readiness. No subscription, paywall, paid API quota, paid download, account upsell, checkout, affiliate or sponsorship implementation is authorized.
- AdSense remains **BLOCKED / UNKNOWN** in [Issue #196](https://github.com/yqh-core/dev-tools/issues/196) until current owner-side Sites/ads.txt, Policy Center (including Regulatory/TCF) and Privacy & Messaging / certified CMP evidence is supplied. Analytics consent is not advertising consent. No review request, ad placement, CMP, consent, account or payment change was made.
- S1′ public-copy freeze remains active. About/FAQ/Privacy disclosure audits remain source-level/prepared only until complete data-flow inventory and coordinated EN/ZH clearance. No route/title/H1/meta/keyword-map/canonical/robots/Sitemap/locale change is included here.
- No GSC, GA4, Bing performance, ranking, traffic, ad-performance, earnings or revenue data was accessed. No paid spend.

## Next execution order

1. Keep the Brotli discrepancy evidence-led: five representative routes have direct successful Brotli negotiation, while SiteOne's aggregate detector still flags 251 HTML pages. Do not change Cloudflare settings or trigger another production crawl solely to chase this heuristic; revisit only if a later application release changes the edge behavior.
2. Continue Issue #259 from exact source-attributed findings. Legacy form/heading notices are intentionally noindex; phone examples and main-landmark rows need source-level/semantic review before any public change.
3. Continue Issue #195 only with a route-specific response-header and CSP consumer matrix; no broad wildcard/CSP changes.
4. Keep AdSense blocked pending owner-side evidence; keep all current features free and the S1′ content freeze active.

Use [Issue #64](https://github.com/yqh-core/dev-tools/issues/64) as the execution register.

## 2026-12-14 continuation — runtime boundaries, AdSense readiness and active accessibility batch

**Main baseline:** `45f434091f6fe36c3cd3b414a465dc2b936b11b1` (after PRs #557 and #558).

### Merged documentation and current evidence

- [PR #557](https://github.com/yqh-core/dev-tools/pull/557) merged to Main as `047a5a3a3e735d65659ceb7bc22c7406fd4a23ef`. It adds the first-party runtime / third-party data-boundary follow-up to the 121-route inventory: GA4 vs Plausible vs AdSense, PWA/service-worker scope, WHOIS / HTTP Status / Today in History / API Debugger request paths, and API-relay request content vs abuse-control metadata. Production tracker flags and Cloudflare/provider retention remain UNKNOWN; this is a targeted source review, not a full transitive dependency or platform-log audit.
- [PR #558](https://github.com/yqh-core/dev-tools/pull/558) merged to Main as `45f434091f6fe36c3cd3b414a465dc2b936b11b1`. The locked `plausible-tracker@0.3.8` is deprecated; upstream `plausible/plausible-tracker` is archived and directs users to `@plausible-analytics/tracker`. This is a maintenance finding, not proof that Production tracking is active or a known vulnerability. `VITE_TRACKER_ENABLED`, `VITE_PLAUSIBLE_DOMAIN` and `VITE_PLAUSIBLE_API_HOST` must be confirmed before any migrate/remove decision. No package, event, consent or Production change was made.
- Google AdSense requirements were rechecked against current official guidance: ownership verification / ads.txt are not equivalent to approval; a site must pass review and show **Ready** in Sites before serving ads. Google also expects sufficient unique value, original useful content, clear navigation and pages that deliver their promised service. For personalized ads to users in the EEA, UK and Switzerland, Google requires a Google-certified CMP integrated with IAB TCF. These are readiness requirements, not an assertion that DigDevBox is approved. Owner-side evidence remains outstanding in [Issue #196](https://github.com/yqh-core/dev-tools/issues/196).

### Existing-tool accessibility batch — merged to Main

- [PR #560](https://github.com/yqh-core/dev-tools/pull/560) merged by squash to Main as `72c2ec8e835dcfa5f22f46b7433f49c5de35065e`, based on current Main `3a8f101`.
- Exact candidate head: `2c08522d6a643c0f142ba6355bcb9da01ac9a549`.
- CI [#49297495934](https://github.com/yqh-core/dev-tools/actions/runs/49297495934) and independent Verify [#49297495821](https://github.com/yqh-core/dev-tools/actions/runs/49297495821): **SUCCESS**. Main type/build, SEO/example gates, broad Chromium E2E, responsive screenshot generation, artifact integrity and aggregate Build passed.
- Post-merge Main CI [#49300394947](https://github.com/yqh-core/dev-tools/actions/runs/49300394947) and Verify [#49300394849](https://github.com/yqh-core/dev-tools/actions/runs/49300394849): **SUCCESS**. Exact-tree reuse was verified by the repository's classifier; docs classifier and aggregate Build passed, while app-specific lanes were skipped as safe tree-identical reuse.
- Old PRs #448, #452 and #556 were closed unmerged as superseded; no unique needed changes were dropped. The existing Percentage Calculator mobile/keyboard test was already in Main and was not duplicated.

### Bounded CSP reduction — PR #561

- Candidate: [PR #561](https://github.com/yqh-core/dev-tools/pull/561), branch `seo/externalize-prerender-footer-style-mainline-2026-12-14`, based directly on Main `72c2ec8`.
- The static prerender footer in `scripts/build-seo.mjs` previously emitted a fixed inline style attribute. The PR moves those exact style declarations into the already-loaded same-origin `public/css/dd-shell.css`, preserving the footer's max-width, spacing, border, font-size and line-height.
- The normal per-page build output guard also requires the footer and rejects a footer opening tag with any inline style attribute.
- Exact-head generic CI #49300673227 and independent Verify #49300673168 are in progress at this checkpoint. Lint, API relay Worker lint/bundle, dependency install, SEO example/crawler prechecks have passed; no failure is reported. Merge only after both exact-head checks are terminal SUCCESS.
- This removes one deterministic inline-style consumer only. It does not prove all inline styles are gone, does not authorize removing `style-src 'unsafe-inline'`, and does not change `public/_headers`, any CSP/CORS directive or Production setting.

### Accessibility issue #259 close-out

- Issue [#259](https://github.com/yqh-core/dev-tools/issues/259) closed as completed after source/crawl reconciliation. API Studio's visually-hidden H1 was fixed in #358; the build pipeline guarantees exactly one `<main>` on every prerendered static/tool/guide page; remaining form/heading crawl rows map to intentional noindex legacy URLs; example phone numbers are not contact links.
- Unattributed/inconsistent SiteOne main-landmark aggregates do not justify changing the shared layout. Effective Production CSP/CORS and API Debugger sandbox work remain under #195.


### Current commercialization state

- **Product decision unchanged:** every DigDevBox product and user-facing feature remains free. No subscription, paid tier, paywall, metered paid usage, paid API quota, paid download, affiliate or sponsorship offer is being introduced.
- Organic Search remains the discovery path; AdSense remains the intended publisher-revenue route only for each independently approved property.
- AdSense remains **BLOCKED / UNKNOWN** until current owner-side Sites approval + ads.txt status, site-detail issue text, Policy Center (including Regulatory / TCF) and Privacy & Messaging / certified CMP evidence are recorded. The analytics-only GA4 prompt is not an advertising CMP.
- S1′ public About / FAQ / Privacy copy remains frozen. No protected public copy or metadata was changed. No ad placement, Auto ads, CMP, consent, account, Cloudflare, DNS or Production setting was changed.

### Next execution order

1. Complete the current exact-head Verify for PR #556 without manual duplicate dispatch or blind rerun.
2. Reconcile the PR #556 branch with the latest Main docs-only commits, preserving both the existing-tool checkpoint and the newly merged runtime / Plausible documentation; revalidate the final exact head.
3. Continue Issue #195 only with an exact Production response-origin and CSP consumer/compatibility matrix. Do not weaken CSP or remove Pages static CORS behavior by heuristic.
4. Continue Issue #259 only for current, route-attributed findings. The latest crawl’s form-label / heading findings map to intentional noindex legacy surfaces; missing-main aggregate attribution remains unresolved. Do not patch legacy markup or alter indexability to improve aggregate crawler scoring.
5. Keep AdSense at BLOCKED / UNKNOWN pending owner-side evidence. Confirm Plausible Production build variables before any decision about the archived package.
6. Keep the existing 121-route keyword / cluster / canonical / robots / Sitemap sources of truth, single-URL English-first model and 30% guide-novelty safeguard. No new pages or traffic refresh.

**Measurement boundary:** no GSC, GA4 event, Bing performance, ranking, traffic, ad-performance, earnings or revenue data was accessed for this continuation. This checkpoint records repository, source, exact-head CI/Verify and Preview evidence only; it makes no indexing, ranking, revenue or Production deployment claim.
