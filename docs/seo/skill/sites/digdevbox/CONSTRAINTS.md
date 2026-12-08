# DigDevBox Constraints

## Owner operating direction — effective 2026-12-08

- Build-first SEO is the current priority while the site is under construction. Comprehensive implementation takes precedence over repeated low-volume GSC/Bing/GA4 reporting.
- Do not ask the owner to export Bing Search Performance, Bing AI Performance or other traffic reports as a prerequisite to SEO work. Existing and future data are supporting diagnostics only.
- Do not repeatedly ask the owner to reconfirm this priority. The decision is recorded in yqh-core/dev-tools Issue #64.
- Prefer no-cost implementation using the existing repository, GitHub and Cloudflare Pages workflow. No paid SEO tools, paid tracking, ads, purchased links, promotion or other spend without separate explicit cost approval.
- Do not weaken analytics consent or add measurement infrastructure merely to increase reported traffic.

## Scope and change controls

- SEO S1′ freeze was recorded through 2026-12-05; treat frozen page content as protected until an authoritative project record confirms release/clearance.
- No bulk Guides expansion, internationalization rollout or frozen-page edits without explicit approval. Continue safe shared-architecture and non-frozen technical work.
- No AdSense review request without explicit approval.
- Cloudflare Pages Git integration is selected; do not use qw-pages hosting.
- Do not run git add -A in dev-tools-main due known WIP risk.
- Do not confuse yqh-core/digimg with yqh-core/dev-tools.
- Default to read-only for unrelated scope. SEO implementation authorization does not imply permission to merge, deploy, change DNS, alter analytics consent or request AdSense review.
- Avoid repetitive full-site audits and repeated CI runs; reuse the latest verified baseline and inspect only changed scope unless a specific regression warrants broader checks.
- Report concrete source, test, preview and production evidence separately. A build/crawl pass is not evidence of indexing, rankings, traffic or revenue.
