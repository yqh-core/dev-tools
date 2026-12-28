# DigDevBox Main SEO execution checkpoint — 2026-12-29 05:15 +08

## Scope and operating boundaries

- Repository: `yqh-core/dev-tools`; site: `https://www.digdevbox.com/`.
- Main site only. Sibling sites remain deferred until the Main quality loop is closed.
- No GSC, GA4, Bing performance, clicks, impressions, CTR, ranking, search-volume, ad-performance or revenue data was accessed.
- All user-facing tools remain free and local-first. Never sell, upload, or forward free-tool inputs, source code, JSON, tokens, files or other submitted content. Future third-party lead referrals must be separate, explicitly disclosed, optional, revocable and initiated by the user with clear recipient/purpose/fields.
- Preserve SEO S1–S12 and S1′ freeze. No speculative route creation, title/H1/meta churn, keyword-map churn, canonical or Sitemap changes.
- Do not rerun quota-blocked CI or dispatch duplicate workflows.

## Current Main and P0-H release status

- Current Main HEAD: `8f87ff86a1d410727ce64a23bfd9b7716f62875f` (documentation-only P0-I review / handoff update).
- P0-H application change: PR #712 merged at `97407954a1c931e4ce309a97db806a9943548a5e`, adding bounded whole-message Outlook Safe Links extraction to the existing `/safelink-decoder/` route.
- PR #712 exact-head CI #52380914317 and Verify #52380914389: SUCCESS.
- Merge-SHA Main CI #52383491665 and Verify #52383491678: SUCCESS.
- Post-deploy SEO smoke #52383576549: SUCCESS. The Production smoke log explicitly confirms the homepage serves build SHA `97407954a1c931e4ce309a97db806a9943548a5e`.
- Production homepage visual job: SUCCESS; screenshots/geometry were captured at 320px, 360px, 390px and 1440px. Existing Production browser journeys in the same job passed.
- SEO production crawl #52383576636: still IN_PROGRESS at this checkpoint. Deploy wait, Brotli negotiation, hashed-asset cache/revalidation and legacy archive noindex checks passed; the polite full-site crawl and artifact upload have not yet reached terminal success.
- Do not claim the SEO crawl complete, do not dispatch a duplicate crawl, and do not start the next product-code batch until the existing crawl reaches terminal SUCCESS and its evidence is reviewed.
- The accepted Production application marker for this release is `97407954a1c931e4ce309a97db806a9943548a5e`; this supersedes the prior marker `b682438a83d03ab97f7ee9c9743ce983a74689f6`.

## P0-I Percentage Calculator decision

- P0-I review is **KEEP**. The existing route already provides seven distinct percentage tasks, formula explanations, baseline/denominator guidance, percentage-point distinctions, batch CSV/TSV, sequential adjustments and extensive arithmetic tests.
- Current Main E2E already has a 320px keyboard acceptance test that navigates all seven modes, checks horizontal overflow, expands batch/sequential panels and captures a screenshot.
- A proposed duplicate test PR #718 was closed unmerged after the existing coverage was found. No code, title, H1, meta, public guide, canonical, keyword-map, locale or Sitemap change is justified.
- Review document: [P0-I Percentage Calculator review](p0-i-percentage-calculator-review-2026-12-29.md).

## Portfolio boundary correction

- PR #654 was closed unmerged because expanding weekly scheduled crawl defaults to all nine sites conflicts with the Main-first scope. Do not merge or transplant that behavior. Keep scheduled/default crawl Main-only; any manual portfolio-wide crawl remains explicitly opt-in.

## Next candidate after release gates: P0-F sticky `y` flag (#664)

- Current Regex Tester UI exposes `g/i/m/s/u/v`; source already explains `y`, but the UI state, computed flags and reactive watch do not expose it.
- MDN confirms sticky `y` is a standard, widely available JavaScript RegExp flag that matches only at the current `lastIndex` and does not scan ahead: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/sticky
- regex101's official flag guide includes JavaScript sticky mode: https://support.regex101.com/editor/pattern-and-flags/
- Current online regex testers including ExtendClass and ByteKiwi expose sticky mode: https://extendsclass.com/regex/ ; https://bytekiwi.com/regex-tester
- The bounded task is useful for tokenizers/parsers that must match exactly at the current cursor. Implementation and acceptance plan are recorded in Issue #664.
- Start only after crawl #52383576636 is terminal SUCCESS and marker parity is confirmed. Preserve Worker isolation, 300 ms timeout/recovery, zero-width global/sticky termination, Unicode code-point advancement, `u/v` exclusivity, keyboard/mobile behavior and S1–S12 / S1′ freeze. No new route, dependency, server API, upload, account, cloud save, analytics, ads or monetization.

## WSL environment

- The Main WSL2 validation runbook is available; it does not authorize runner registration or workflow rerouting.
- The separate open-source WSL repository is still not identifiable in the connected GitHub inventory. Exact repository URL is required before inspecting or using it.
- DigImg's private runner remains DigImg-only. No local WSL run, runner migration or quota bypass is claimed. Local exact-SHA validation can supplement, but cannot create GitHub required checks or bypass GitHub service/API quotas.

## Google Search guidance applied

- Preserve crawlable server/pre-rendered primary content; validate rendered HTML/resources and ensure original/rendered canonicals agree.
- Use real anchor links with `href`; keep sitemap URLs final and canonical. A sitemap is a weak canonical/discovery signal, not an indexing guarantee.
- Do not scale near-duplicate pages or copy competitor content. Expand only where a real task, distinct user benefit and accurate product behavior are demonstrated.
- Official references:
  - https://developers.google.com/search/docs/fundamentals/seo-starter-guide
  - https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
  - https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
  - https://developers.google.com/search/docs/essentials/spam-policies

## Next action

Recheck only the existing SEO production crawl #52383576636. If it reaches SUCCESS, inspect its artifact and findings, reconcile Production marker parity, then start Issue #664 as one coherent exact-Main code + unit + browser test batch. If the crawl fails, diagnose the exact failure before any new product-code work. Do not inspect traffic/performance data.
