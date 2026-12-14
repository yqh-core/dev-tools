# Mainline execution checkpoint — 2026-12-14

**Status:** current authoritative checkpoint after PRs #560–#563.

**Main:** `787e21d0439ae6009ee8c3f4c93798cfcc8b7f32` (PR #563 squash merge).  
**Production application revision last directly evidenced:** `603dc60f62bbbf345c85b2abb4daebd583386237`.  
**Production deployment/crawl after #560–#563:** not established; no deployment or crawl is claimed from these repository changes.

## 1. Mainline delivery and validation

| PR | Merge commit | Scope | Exact-head validation |
|---|---|---|---|
| [#560](https://github.com/yqh-core/dev-tools/pull/560) | `72c2ec8e835dcfa5f22f46b7433f49c5de35065e` | Four existing tools: accessibility, keyboard operation, responsive layout and task-flow acceptance. | CI #49297495934 SUCCESS; Verify #49297495821 SUCCESS. Post-merge CI #49300394947 and Verify #49300394849 SUCCESS. |
| [#561](https://github.com/yqh-core/dev-tools/pull/561) | `fec74cc750e990282390ca722ee665b8d19f2cfa` | Static prerender SEO footer inline style moved to an existing same-origin CSS file; generated output verifies the footer and rejects the style attribute. | CI #49300673227 SUCCESS; Verify #49300673168 SUCCESS; exact candidate Pages Preview confirmed. |
| [#562](https://github.com/yqh-core/dev-tools/pull/562) | `7b22e313e0a449e338f41df5f74c4199d7d03ed1` | Documentation-only checkpoint update. | Docs CI/Verify successful (run #49301298335 / #49301298095). |
| [#563](https://github.com/yqh-core/dev-tools/pull/563) | `787e21d0439ae6009ee8c3f4c93798cfcc8b7f32` | Public Actions logs now show aggregate guide/Sitemap novelty summaries rather than route-level slugs, exact ratios and exclusion reasons. Detailed route diagnostics remain local in `.build/guides-sitemap-policy.json`. | Exact head `cebcc41ab0bce43c94907d86e30bd3207b57335c`: CI #49303738453 SUCCESS; Verify #49303738181 SUCCESS. |

Post-merge Verify for #563: [#49306333337](https://github.com/yqh-core/dev-tools/actions/runs/49306333337) **SUCCESS**. The aggregate Build passed; Main/API application lanes were skipped under exact-tree merge-check reuse. This is not Production deployment evidence.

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

S1–S12 and S1′ remain frozen. No protected title, H1, description, About/FAQ/Privacy copy, route, canonical, robots, Sitemap membership, keyword assignment or guide content was changed by #560–#563.

## 3. Production and evidence boundary

The last completed technical crawl still measures application revision `603dc60f62bbbf345c85b2abb4daebd583386237`: 260/260 sampled URLs returned HTTP 200, zero 404s and zero redirects. Five representative Brotli probes succeeded. The later #560–#563 Main changes are not covered by that crawl. Documentation, exact-head CI, Main Verify and Pages Preview are not substitutes for a Production deployment or a new Production crawl.

## 4. Commercialization state

- Every DigDevBox user-facing feature remains free; no subscription, paywall, paid API quota/download, checkout, affiliate or sponsorship offer is introduced.
- Organic Search remains the acquisition channel. AdSense remains the planned publisher-revenue mechanism only after property-specific approval and policy/consent readiness.
- AdSense remains **BLOCKED / UNKNOWN** in [Issue #196](https://github.com/yqh-core/dev-tools/issues/196) until the owner supplies current Sites approval and ads.txt status, site-detail issue text, Policy Center (including Regulatory/TCF) and Privacy & Messaging / Google-certified CMP evidence.
- The GA4 analytics consent prompt is not an advertising CMP. Do not alter the script, consent, AdSense loader, Auto Ads, placements, publisher account or payments to guess at approval.
- No protected public disclosure copy was changed; source-level Privacy/About/FAQ audits remain prepared pending formal coordinated EN/ZH content clearance.

## 5. Next execution plan

### P0 — existing SEO prerender skeleton styles

The next code batch is a source-backed externalization of the existing SSR SEO skeleton in `src/seo/ToolSeoPage.vue`:

1. Replace the 40 static `style` attributes and one fixed `:style` binding with semantic `.dd-tool-seo` descendant classes.
2. Add a dedicated `public/css/dd-tool-seo.css` and link it from `index.html` inside `<head>`. Keep the styles isolated from the cross-site shared `dd-shell.css` source; the stylesheet must load before the initial HTML paints.
3. Preserve the existing computed presentation: 800px max width, centered layout, 32px/16px padding, typography, margins, borders and opacity values. Do not change the text, headings, link targets/order or guide disclosures.
4. Extend the per-page `scripts/build-seo.mjs` output guard to require the SEO skeleton and stylesheet link and reject any inline `style` attribute in the skeleton block for every tool page.
5. Extend the existing static HTML discovery E2E spec to request a tool page with JavaScript disabled, check the linked CSS response, computed desktop and 320px styles, and zero horizontal overflow.

This is a presentation / initial-render maintainability improvement. It does not change search-engine content or claim a CSP policy can now be tightened.

### P1 — CSP/CORS compatibility (#195)

Continue with exact Production response-origin evidence, a route/consumer matrix, and Report-Only/Preview browser acceptance. Do not blanket-remove wildcard ACAO or inline allowances. PR #530 is not a deployable fix: its Worker-only `unsafe-eval` remains Preview-only and the capability-safe API Debugger runtime remains unresolved.

### P1 — AdSense owner evidence (#196)

Blocked until owner-side Sites, ads.txt, site detail, Policy Center / Regulatory-TCF and Privacy & Messaging / certified CMP evidence is available. Repository inspection cannot prove approval, ad serving, or earnings.

## 6. Measurement and authorization boundary

No GSC, GA4 event, Bing performance, rankings, traffic, ad metrics, earnings or revenue data was used for this checkpoint. No paid spend. No Production deploy, DNS, Cloudflare, consent/CMP, AdSense account or payment change is claimed or performed. No new website is in scope ahead of DigDevBox main-site work.
