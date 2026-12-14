# Mainline execution checkpoint — 2026-12-14

**Status:** current authoritative checkpoint after PRs #560–#569.

**Main:** c6293f164e4fb543e98d6a0dc16cbcf3fccf2903 (PR #569 squash merge).  
**Last Production application revision directly evidenced:** 603dc60f62bbbf345c85b2abb4daebd583386237.  
**Production deployment/crawl after #560–#569:** not established; no deployment or post-merge crawl is claimed.

## 1. Mainline delivery and validation

| PR | Merge commit | Scope | Exact-head validation |
|---|---|---|---|
| [#560](https://github.com/yqh-core/dev-tools/pull/560) | 72c2ec8e835dcfa5f22f46b7433f49c5de35065e | Four existing routes: accessibility, keyboard operation, responsive layout and task-flow acceptance. | CI #49297495934 SUCCESS; Verify #49297495821 SUCCESS. Post-merge CI #49300394947 and Verify #49300394849 SUCCESS. |
| [#561](https://github.com/yqh-core/dev-tools/pull/561) | fec74cc750e990282390ca722ee665b8d19f2cfa | Static prerender SEO footer inline style moved to an existing same-origin CSS file; generated output verifies the footer and rejects the style attribute. | CI #49300673227 SUCCESS; Verify #49300673168 SUCCESS; exact candidate Pages Preview confirmed. |
| [#562](https://github.com/yqh-core/dev-tools/pull/562) | 7b22e313e0a449e338f41df5f74c4199d7d03ed1 | Documentation-only checkpoint update. | Docs CI/Verify successful (run #49301298335 / #49301298095). |
| [#563](https://github.com/yqh-core/dev-tools/pull/563) | 787e21d0439ae6009ee8c3f4c93798cfcc8b7f32 | Public Actions logs now show aggregate guide/Sitemap novelty summaries rather than route-level slugs, ratios and exclusion reasons. Detailed diagnostics remain local in .build/guides-sitemap-policy.json. | Exact head cebcc41ab0bce43c94907d86e30bd3207b57335c: CI #49303738453 SUCCESS; Verify #49303738181 SUCCESS. |
| [#565](https://github.com/yqh-core/dev-tools/pull/565) | 263f78a124ca10c1158ffef7e19673cecb3b270b | Externalized 40 static inline styles + one fixed style binding in prerendered ToolSeoPage skeleton; added same-origin CSS, generated-output assertion and no-JavaScript desktop/320px acceptance. | Exact head 9a7f6ac29e43435a080dd1967ce21ac3f44d2b06: CI #49310100451 SUCCESS; Verify #49310100329 SUCCESS; exact-head CoderKit Pages Preview SUCCESS. |
| [#567](https://github.com/yqh-core/dev-tools/pull/567) | 1a85834a3123125ead2bcd0101b23c81b5a4c389 | Keeps global microphone deny; only Camera Recorder paths detach policy and allow same-origin microphone/camera. Adds source-contract assertions and explicit-user-action browser proof. CSP Preview workflow runs only when CSP directives change. | Exact head 7c0797b3e2eca0c9287bec8010f980534039d640: CI #49318850572 SUCCESS; Verify #49318850376 SUCCESS (Main build/typecheck and targeted Chromium acceptance); CSP workflow #49318850487 SUCCESS with CSP-only Preview skipped as expected. |
| [#568](https://github.com/yqh-core/dev-tools/pull/568) | 0519c498b24667e43888c826f0e8f71584633f2b | Guards unique featured homepage task IDs / primary destinations, alignment with first tool path, and all five rendered primary hrefs. API Studio remains explicit product-shell exception. | Exact head b88d9f71a78ef9702f6b48d597d310a492a918b8: CI #49326077149 SUCCESS; Verify #49326077026 SUCCESS including Main typecheck/build and Chromium E2E; exact-head CoderKit Preview SUCCESS. |
| [#569](https://github.com/yqh-core/dev-tools/pull/569) | c6293f164e4fb543e98d6a0dc16cbcf3fccf2903 | GuideArticle visible tool-summary paragraph now uses the existing active-locale tools.<path>.description key; same computed value is used for meta-description fallback. Adds Chinese saved-locale Playwright regression on the existing ETA guide. No public copy authored/changed. | Exact head 416d1df46014648ba317fbeda3bedf9bc856a742: CI [#49331010408](https://github.com/yqh-core/dev-tools/actions/runs/49331010408) SUCCESS; Verify [#49331010387](https://github.com/yqh-core/dev-tools/actions/runs/49331010387) SUCCESS, including Main typecheck/build and Chromium E2E. API Studio validation and CoderKit Pages Preview SUCCESS. |

Post-merge PR #565: Main CI #49315318579 SUCCESS and Verify #49315318592 SUCCESS; Main validation skipped via exact-tree/path reuse.  
Post-merge PR #567: Main CI #49325054324 and Verify #49325054416 SUCCESS via exact-tree/path reuse; full Main validation already passed on exact candidate head.  
Post-merge PR #569 docs/code Main CI [#49334444217](https://github.com/yqh-core/dev-tools/actions/runs/49334444217) and Verify [#49334444047](https://github.com/yqh-core/dev-tools/actions/runs/49334444047) were triggered after squash merge and were still in progress at the last status check. Exact-head validation above is fully green; the API Studio Pages preview is an independent product and not a Main-site gate.

### #568 / #569 acceptance boundaries

- #568 verifies unique task IDs and primary destinations, tool-backed primary-route alignment, and exactly five homepage primary anchors in the expected order: /api-studio/, /json-workspace/, /jwt-parser/, /percentage-calculator/, /http-status-checker/.
- #569 verifies saved Chinese locale on /guides/eta-calculator/: html lang is Chinese, H1 is localized and visible summary equals the existing Chinese translation. It reuses the current locale-aware key and changes no guide record.
- Neither PR changes URLs, route inventory, keyword ownership, title/H1/description text, canonical, robots, Sitemap, locale URL families, analytics, consent, or commercial configuration.
- Pages Preview and CI are not Production deployment or live edge-response evidence.

## 2. Main-site SEO operating baseline

- 121 tool routes.
- 121 EN/ZH guide records; 116 primary keyword records plus five intentional aliases.
- 121 generated guide pages and 121 tool-to-guide entry links.
- 547 resolving guide-to-guide links; zero orphan guides.
- Sitemap: 206 registry URLs = 7 static + 121 tool + 78 guide pages.
- 43 generated guide pages remain accessible and self-canonical but outside the Sitemap under existing novelty/shape gates. Do not lower the threshold or inflate content.
- English-first single-URL indexation model. No separate /zh/ canonical route family or hreflang URL expansion.
- Existing source of truth remains src/seo/keyword-map.ts, routes.ts, clusters.ts, guide registry/build gates, canonical/robots and current Sitemap pipeline. No parallel SEO system.

S1–S12 and S1′ public-copy freeze remain in effect. No title/H1/meta/FAQ/About/Privacy text, guide content, route, canonical, robots, Sitemap membership, keyword assignment or locale architecture changed in #560–#569. #569 only changed which already-existing localized description key the visible guide summary reads at runtime.

## 3. Bilingual guide data accuracy findings — Issue #64

A corrected source inventory confirms 121 EN and 121 ZH route records. Five records differ in step/note counts; count equality alone is not a valid translation-quality criterion. Source review against actual tool components found:

1. /json-to-get-params: the Chinese FAQ says not to encode square brackets, but current component applies encodeURIComponent to both keys and values (including brackets).
2. /otp-generator: Chinese intro/steps claim submitted-code verification, but the current component only generates previous/current/next TOTP values and an enrollment QR/URI. It has no submitted-code input or Verify action. English guide correctly states this limitation.
3. /htpasswd-generator: Chinese steps omit the current multi-user Add user / Remove workflow.
4. /pdf-signature-checker: Chinese notes omit supported signature subfilters. Current supported types are adbe.pkcs7.detached and ETSI.CAdES.detached.
5. /og-meta-generator: Chinese notes omit that the tool generates markup only and does not render/validate a live social card.

These are source-backed findings, not completed text fixes. Keep S1′ copy freeze. Do not add an OTP verification UI solely to match inaccurate prose, force equal step counts or manufacture text. Correct the affected EN/ZH records only after explicit coordinated copy clearance. Track current evidence and corrections in Issue #64.

## 4. Production and evidence boundary

The last completed technical crawl still measures application revision 603dc60f62bbbf345c85b2abb4daebd583386237: 260/260 sampled URLs returned HTTP 200, zero 404 and zero redirects; five representative Brotli probes succeeded. Later #560–#569 work is not covered by that crawl. Exact-head CoderKit Pages results are branch Previews, not main-site Production deployments or crawls. Documentation, CI, Verify and Preview are not substitutes for Production evidence. No direct Cloudflare Pages edge-header capture for the #567 Camera Recorder Permissions-Policy rule is available.

## 5. Commercialization state

- Every DigDevBox user-facing feature remains free.
- Organic Search remains acquisition. AdSense remains the intended publisher-revenue mechanism only after per-site approval and policy/consent readiness.
- AdSense is **BLOCKED / UNKNOWN** in [Issue #196](https://github.com/yqh-core/dev-tools/issues/196) until actual owner-side Sites approval + ads.txt state, site-detail issue text, Policy Center (including Regulatory/TCF), and Privacy & Messaging / certified CMP evidence are available.
- GA4 analytics consent is not an advertising CMP. Do not change the script, AdSense loader, ad placements, Auto ads, account, CMP, consent or payment settings from repository-only evidence.
- No subscriptions, paid tiers, paywalls, checkout, paid API quota/download, affiliate/sponsorship or hosted storage. No paid spend.

## 6. Next execution plan

### P1 — Production response-header and CSP evidence (#195)

- Continue only with exact Production response-origin/header evidence and full CSP consumer/browser compatibility evidence.
- Static Pages wildcard ACAO is not evidence about dynamic Pages Function headers. Do not make a site-wide CORS change.
- PR #565 externalizes only the prerendered ToolSeoPage skeleton's 40 static inline styles and one fixed binding; it does not prove runtime inline styles are gone or authorize changing style-src unsafe-inline. Do not introduce unsafe-eval. PR #567 scopes microphone permission to Camera Recorder, but effective Cloudflare edge header remains unverified until a deployed response can be captured.
- Do not repeat the known failed DNS resolver probe or change public/_headers / Cloudflare / DNS from inference.

### P1 — AdSense owner-side readiness (#196)

- Keep BLOCKED / UNKNOWN until the owner provides Sites status and ads.txt state, exact site-detail issue, Policy Center Regulatory/TCF evidence, and Privacy & Messaging / certified CMP evidence.
- Do not request review, enable Auto ads, add placements or change consent/CMP/account/payment/Production settings without the required evidence.

### Ongoing — existing-route SEO and task quality

- Continue DigDevBox Main only. Homepage task-destination guard (#568) and GuideArticle locale summary fix (#569) are complete.
- The next code batch must be selected from a reproduced existing-route task/reliability gap with source-backed browser acceptance. Avoid new thin pages or broad redesign.
- Keep the bilingual guide accuracy exceptions documented until S1′ copy clearance. Don't use field-count equality as a substitute for content review.
- Preserve 121 tool routes, 206 Sitemap URLs, 30% novelty/shape gate, English-first single-URL model and keyword-map/routes/clusters source of truth. No other site is in scope ahead of Main.

## 7. Measurement and authorization boundary

No GSC, GA4 event, Bing performance, rankings, traffic, ad-performance, earnings or revenue data accessed for #560–#569. No paid spend. No Production deployment/crawl after #560–#569 is claimed. No DNS, Cloudflare, consent/CMP, AdSense account or payment setting changed.
