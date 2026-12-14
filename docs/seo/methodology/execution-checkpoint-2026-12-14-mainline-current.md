# Mainline execution checkpoint — 2026-12-14

**Status:** current authoritative checkpoint after PRs #560–#567.

**Main:** `1a85834a3123125ead2bcd0101b23c81b5a4c389` (PR #567 squash merge).  
**Production application revision last directly evidenced:** `603dc60f62bbbf345c85b2abb4daebd583386237`.  
**Production deployment/crawl after #560–#563:** not established; no deployment or crawl is claimed from these repository changes.

## 1. Mainline delivery and validation

| PR | Merge commit | Scope | Exact-head validation |
|---|---|---|---|
| [#560](https://github.com/yqh-core/dev-tools/pull/560) | `72c2ec8e835dcfa5f22f46b7433f49c5de35065e` | Four existing tools: accessibility, keyboard operation, responsive layout and task-flow acceptance. | CI #49297495934 SUCCESS; Verify #49297495821 SUCCESS. Post-merge CI #49300394947 and Verify #49300394849 SUCCESS. |
| [#561](https://github.com/yqh-core/dev-tools/pull/561) | `fec74cc750e990282390ca722ee665b8d19f2cfa` | Static prerender SEO footer inline style moved to an existing same-origin CSS file; generated output verifies the footer and rejects the style attribute. | CI #49300673227 SUCCESS; Verify #49300673168 SUCCESS; exact candidate Pages Preview confirmed. |
| [#562](https://github.com/yqh-core/dev-tools/pull/562) | `7b22e313e0a449e338f41df5f74c4199d7d03ed1` | Documentation-only checkpoint update. | Docs CI/Verify successful (run #49301298335 / #49301298095). |
| [#563](https://github.com/yqh-core/dev-tools/pull/563) | `787e21d0439ae6009ee8c3f4c93798cfcc8b7f32` | Public Actions logs now show aggregate guide/Sitemap novelty summaries rather than route-level slugs, exact ratios and exclusion reasons. Detailed route diagnostics remain local in `.build/guides-sitemap-policy.json`. | Exact head `cebcc41ab0bce43c94907d86e30bd3207b57335c`: CI #49303738453 SUCCESS; Verify #49303738181 SUCCESS. |
| [#565](https://github.com/yqh-core/dev-tools/pull/565) | `263f78a124ca10c1158ffef7e19673cecb3b270b` | Externalized 40 static inline styles + one fixed :style binding in the prerendered ToolSeoPage SEO skeleton; added dedicated same-origin CSS, generated-output assertion and no-JavaScript 1440px/320px browser acceptance. | Exact head `9a7f6ac29e43435a080dd1967ce21ac3f44d2b06`: CI #49310100451 SUCCESS; Verify #49310100329 SUCCESS; exact-head CoderKit Pages Preview SUCCESS. |
| [#567](https://github.com/yqh-core/dev-tools/pull/567) | `1a85834a3123125ead2bcd0101b23c81b5a4c389` | Keeps global `microphone=()`; only Camera Recorder paths detach the policy and allow same-origin microphone/camera. Adds source-contract assertions and browser proof that media access is requested only after explicit user action. CSP Preview workflow runs only when CSP directives change. | Exact head `7c0797b3e2eca0c9287bec8010f980534039d640`: CI #49318850572 SUCCESS; Verify #49318850376 SUCCESS (Main validation + targeted Chromium E2E passed); CSP workflow #49318850487 SUCCESS with CSP-only Preview steps skipped as expected. Post-merge CI #49325054324 / Verify #49325054416 SUCCESS via exact-tree/path reuse; product validation was not rerun on merge SHA. |

Post-merge Verify for #563: [#49306333337](https://github.com/yqh-core/dev-tools/actions/runs/49306333337) **SUCCESS**. The aggregate Build passed; Main/API application lanes were skipped under exact-tree merge-check reuse. This is not Production deployment evidence.

Post-merge PR #565 validation: Main CI [#49315318579](https://github.com/yqh-core/dev-tools/actions/runs/49315318579) **SUCCESS**. Independent Verify [#49315318592](https://github.com/yqh-core/dev-tools/actions/runs/49315318592) later completed **SUCCESS**; Main validation was skipped and API Studio validation completed, under the exact-tree/path classifier. This is not Production deployment evidence.

Post-merge PR #567 validation: Main CI [#49325054324](https://github.com/yqh-core/dev-tools/actions/runs/49325054324) and Verify [#49325054416](https://github.com/yqh-core/dev-tools/actions/runs/49325054416) completed successfully. CI's product job was skipped through exact-tree merge-check reuse; Verify's aggregate Build passed while Main and API Studio lanes were skipped. The full Main validation had already passed on exact candidate head #49318850376, including targeted Chromium E2E. This is not a Production deploy or live edge-header capture.

### #560 acceptance scope

- Math Evaluator: visible/programmatic input name and accessible-name browser acceptance.
- Numeronym Generator: localized input/table names, scoped column headers, bounded table scrolling, keyboard and 390px/320px checks.
- Text Statistics: native text-field label, named/scoped term table, bounded scrolling and long-token/Unicode keyboard/mobile behavior.
- ETA Calculator: full-width optional pause input and 320px observed-pace + weekday schedule + deadline workflow.

### #561 security boundary

Only one deterministic inline style on the static SEO footer was externalized. The same visual declarations are served by the already-loaded stylesheet. It does not establish that all runtime inline styles have been eliminated and does not justify removing `style-src 'unsafe-inline'` or changing CSP.

### #563 public build-log boundary

The old global min/median/max novelty values and per-guide slug/ratio/reason list are no longer printed in public Actions logs. Public console output contains generated/included/excluded and exclusion-category counts plus the configured threshold. Per-route detail remains in local `.build`; `.build` must not be uploaded as a workflow artifact. The 30% novelty threshold and every existing shape/indexation/Sitemap decision are unchanged.

## 2. Main-site SEO operating baseline

- 121 tool routes.
- 121 EN/ZH guide records; 116 primary keyword records plus five intentional aliases.
- 121 generated guide pages and 121 tool-to-guide entry links.
- 547 resolving guide-to-guide links; zero orphan guides.
- Sitemap: 206 registry URLs = 7 static + 121 tool + 78 guide pages.
- 43 generated guide pages remain accessible and self-canonical but outside the Sitemap under existing novelty/shape gates. Never lower the threshold or inflate text to reach a page count.
- English-first single-URL indexation model. No separate `/zh/` canonical route family or hreflang URL expansion.
- Existing source of truth remains `src/seo/keyword-map.ts`, `routes.ts`, `clusters.ts`, registry/build gates and the current Sitemap pipeline. Do not create a competing SEO system.

S1–S12 and S1′ remain frozen. No protected title, H1, description, About/FAQ/Privacy copy, route, canonical, robots, Sitemap membership, keyword assignment or guide content was changed by #560–#567.

## 3. Production and evidence boundary

The last completed technical crawl still measures application revision `603dc60f62bbbf345c85b2abb4daebd583386237`: 260/260 sampled URLs returned HTTP 200, zero 404s and zero redirects. Five representative Brotli probes succeeded. The later #560–#567 Main changes are not covered by that crawl. Documentation, exact-head CI, Main Verify and Pages Preview are not substitutes for a Production deployment or a new Production crawl. No direct Cloudflare Pages edge-header capture for the new Camera Recorder Permissions-Policy rule is available yet.

## 4. Commercialization state

- Every DigDevBox user-facing feature remains free; no subscription, paywall, paid API quota/download, checkout, affiliate or sponsorship offer is introduced.
- Organic Search remains the acquisition channel. AdSense remains the planned publisher-revenue mechanism only after property-specific approval and policy/consent readiness.
- AdSense remains **BLOCKED / UNKNOWN** in [Issue #196](https://github.com/yqh-core/dev-tools/issues/196) until the owner supplies current Sites approval and ads.txt status, site-detail issue text, Policy Center (including Regulatory/TCF) and Privacy & Messaging / Google-certified CMP evidence.
- The GA4 analytics consent prompt is not an advertising CMP. Do not alter the script, consent, AdSense loader, Auto Ads, placements, publisher account or payments to guess at approval.
- No protected public disclosure copy was changed; source-level Privacy/About/FAQ audits remain prepared pending formal coordinated EN/ZH content clearance.

## 5. Next execution plan

### P1 — Production response-header and CSP evidence (#195)

- Continue only with exact Production response-origin/header evidence and a complete route/resource/CSP-consumer compatibility matrix.
- Static-resource wildcard ACAO interpretation is not evidence about dynamic Pages Function headers. Do not apply a site-wide CORS change.
- PR #565 externalizes only the prerendered tool-page SEO skeleton's 40 static inline styles and one fixed binding. It does not prove all runtime inline styles are gone or authorize changing `style-src 'unsafe-inline'`; it does not authorize `unsafe-eval`. PR #567 scopes microphone permission to Camera Recorder only; the source-level rule is merged, while the effective Cloudflare edge header remains unverified until a deployed response can be captured.
- Do not repeat the known failed DNS resolver probe. Do not change `public/_headers`, Cloudflare, DNS or Production response policy from inference. Any future policy change must preserve app bootstrap, JSON-LD, analytics consent, ads/third-party tags, worker/blob workflows and the existing supported product journeys.

### P1 — AdSense owner-side readiness (#196)

- Keep BLOCKED / UNKNOWN until the owner supplies current AdSense Sites approval + ads.txt state, exact site-detail issue text, Policy Center (including Regulatory/TCF) and Privacy & Messaging / Google-certified CMP evidence.
- Public `ads.txt`, the repository loader, GA4 analytics consent and empty reporting results cannot prove site approval or advertising consent.
- Do not request review, add placements, enable Auto ads, alter consent/CMP, or change account/payment/Production settings from repository-only evidence.

### Ongoing — existing-route SEO and product quality

- Continue source-backed task-quality, accessibility, keyboard and mobile improvements on existing canonical routes only, with current exact-head acceptance.
- Preserve the 121-route inventory, 30% guide novelty/shape safeguard, English-first single-URL architecture, keyword-map/routes/clusters source of truth and S1–S12/S1′ copy freeze.
- Keep the all-free product decision. Do not introduce paywalls, accounts, paid quotas, subscriptions, hosted storage or payment flows without a separately evidenced owner decision and the required product/privacy/security/operational design.

## 6. Measurement and authorization boundary

No GSC, GA4 event, Bing performance, rankings, traffic, ad metrics, earnings or revenue data was used for this checkpoint. No paid spend. No Production deploy, DNS, Cloudflare, consent/CMP, AdSense account or payment change is claimed or performed. No new website is in scope ahead of DigDevBox main-site work.
