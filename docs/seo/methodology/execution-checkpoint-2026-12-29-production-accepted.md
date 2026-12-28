# DigDevBox Main SEO Production acceptance — 2026-12-29

## Scope

- DigDevBox Main only: `yqh-core/dev-tools`.
- No GSC, GA4, traffic, clicks, impressions, rankings, search volume, ad performance or revenue data accessed or used.
- No new URL, public SEO copy, title/H1/meta, keyword map, canonical, sitemap, locale, DNS, Cloudflare, Worker, Runner, billing, AdSense, consent or analytics change.

## Exact application release

- P0-H / Issue #698 was implemented and merged by PR #712 at `97407954a1c931e4ce309a97db806a9943548a5e`.
- Exact-head CI #52380914317 and Verify #52380914389: SUCCESS.
- Post-merge Main CI #52383491665 and Verify #52383491678: SUCCESS.
- Production Smoke #52383576549: SUCCESS.
  - Cloudflare Pages deployed the exact application commit `97407954a1c931e4ce309a97db806a9943548a5e`.
  - Live homepage build marker matched that exact SHA and expected H1.
  - Homepage visual capture completed at 320px, 360px, 390px and 1440px.
  - Six route-specific social-card checks, Unit Converter, Crontab Generator, IPv4 Subnet, Phone Parser, CSP, canonical host, robots.txt, sitemap and selected search landing routes passed.
- SEO Production Crawl #52383576636: SUCCESS, including `Enforce production SEO crawl quality gates`.
  - 260 URLs visited; all 260 returned HTTP 200.
  - No redirects and no 404 URLs.
  - All indexable pages have a title, meta description and canonical.
  - Title and description uniqueness checks passed.
  - Legacy archive URLs remained HTTP 200 with `X-Robots-Tag: noindex, follow`.
  - The crawl artifact exit code is `0`: [run artifact](https://github.com/yqh-core/dev-tools/actions/runs/52383576636/artifacts/18087223093).

## Crawl warnings — evidence-based disposition

- **Brotli:** the dedicated Cloudflare edge probe confirmed `Content-Encoding: br` for five representative routes: homepage, `/tools/`, `/api-debugger/`, `/json-workspace/` and `/guides/token-generator/`. SiteOne still reported 251 HTML pages without Brotli. The crawler warning conflicts with the direct edge probes and is treated as an analyzer false positive; do not change Cloudflare compression policy on this evidence.
- **Missing form label:** the one reported page is `/legacy/`, which is explicitly noindex. It is not an indexable landing page.
- **Non-clickable phone numbers:** the reported numbers occur as example values in `/guides/phone-parser-and-formatter/`, not as business contact information. Do not wrap example payloads in telephone links.
- **Missing main landmark:** the report counted two pages but did not provide affected URLs in the exported accessibility table. No source edit is justified without page-level evidence.
- **Title/description length:** SiteOne's recommended character bands are heuristics, not Google ranking requirements. Preserve the frozen S1–S12 / S1′ title and copy decisions.
- **WebP/AVIF:** the site has no image requirement on the affected pages; do not add decorative images just to satisfy a generic crawler suggestion.
- **Security warnings:** SiteOne flagged wildcard CORS and `unsafe-inline` CSP heuristics. Existing enforcing CSP checks passed. These are not SEO changes and require a separate security review before any header modification.

## P0-I disposition

- Percentage Calculator review remains **KEEP**.
- Existing seven-mode workflow, worked formulas, baseline and percentage-point guidance, batch CSV/TSV, sequential adjustments, browser-local history and 320px keyboard tests already address the reviewed user problems.
- No product code, public copy, metadata, route, canonical, sitemap or keyword-map change was justified.
- Review: [P0-I Percentage Calculator](p0-i-percentage-calculator-review-2026-12-29.md).

## Next bounded batch

- Issue #664 / PR #722: expose JavaScript sticky `y` in the existing Regex Tester route.
- PR #722 head at checkpoint: `c1411d10c3f423bd90bf3b9deeac6f47e73ebb3f`; Draft; CI #52385342080 and Verify #52385342055 were in progress.
- Preserve the existing 300 ms Worker timeout/recovery, `u/v` mutual exclusion, zero-width global/sticky termination, responsive keyboard behavior and S1–S12 / S1′ freeze.
- Do not start another product-code batch until PR #722 exact-head checks are terminal-success.

## WSL and commercialization boundaries

- The connected GitHub inventory contains 18 `yqh-core` repositories; owner-scoped search did not identify the separate open-source WSL repository. Require its exact URL before inspecting or using it.
- `yqh-core/digimg` and its private runner remain DigImg-only. No runner migration or workflow rerouting.
- All user-facing tools remain free/local-first. Never sell or forward free-tool inputs. Future affiliate or qualified-lead partnerships must be relevant, disclosed and separate, with explicit optional user submission, named recipient, purpose, fields and revocation/deletion controls.
