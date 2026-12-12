# DigDevBox SEO build acceptance — 2026-12-09

## Change integrated

PR [#434](https://github.com/yqh-core/dev-tools/pull/434) merged on 2026-12-09 at 01:20:32 UTC. Merge commit: `a9d062b92bf265cbb23c1991585c8e089bd15b15`.

The PR added:

- `scripts/seo-build-inventory.mjs`: source-derived validation for canonical route ownership, site origin, exact Sitemap URL membership, allowed guide subset, and noindex app-shell exclusion.
- `scripts/seo-build-inventory.test.mjs`: eight regression tests covering duplicate paths/URLs, missing/unexpected Sitemap entries, cross-origin URLs, invalid paths/origins and guide/app-shell exclusion.
- `scripts/build-seo.mjs`: the report at `.build/seo-build-inventory.json` is generated privately outside `dist/` and written only after registered route HTML and app-shell outputs complete successfully.

## Exact PR-head validation

Validated head: `90ba22d15c7d8dd86de75771a43acc6d12295588`.

- CI run [#48202814612](https://github.com/yqh-core/dev-tools/actions/runs/48202814612): SUCCESS. 153 test files and 1,715 unit tests passed; Lint, API relay/Worker lint and dry bundle, and typecheck passed.
- Verify run [#48202813386](https://github.com/yqh-core/dev-tools/actions/runs/48202813386): SUCCESS. Example coverage, SEO crawl-gate self-tests, production typecheck/build, targeted Chromium suite (216 tests), responsive screenshot uploads, and build-artifact validation all passed.
- The `api-studio-validation` lane was skipped by the workflow's changed-scope classifier; this PR did not change API Studio product runtime.

## Production-build output evidence

The exact-head Verify build log reported:

| Output | Verified count |
|---|---:|
| Static prerendered pages | 7 |
| Tool prerendered pages | 121 |
| Generated guide pages | 121 |
| **Total prerendered pages** | **249** |
| Separately generated `/api-studio` app shell | 1 |
| **Total registered route HTML (including app shell)** | **250** |
| Guides passing the existing Sitemap inclusion gate | 78 |
| Generated guides not included in Sitemap | 43 |
| **Sitemap URLs** | **206** |

Sitemap composition is 7 static + 121 tool + 78 eligible guide URLs = 206. The 43 guides excluded by the current local shape/novelty quality gate remain generated and publicly accessible; this acceptance does not propose deleting them, unlinking them, adding noindex, or changing the inclusion threshold.

The existing output-parity check reported all 206 entries map to generated, self-canonical, indexable HTML. The internal-link graph reported 206 Sitemap routes and zero orphaned routes: 21 with 1–2 inlinks, 68 with 3–6, and 117 with 7+.

These are build/output and internal-discovery measurements. They are not Google/Bing crawl, indexation, ranking, clicks, traffic or revenue counts. The local 30% sentence-novelty threshold is a project heuristic, not a search-engine quality threshold or indexing rule.

## Post-merge validation

For merge commit `a9d062b92bf265cbb23c1991585c8e089bd15b15`:

- Main CI run #48204006756: SUCCESS.
- Main Verify run #48204006802: SUCCESS.

The repository's documented tree-identical validation reuse applied after merge because the merged tree was identical to the fully tested PR tree. The exact PR-head runs above contain the full Main CI and Verify execution.

## Warning and limitations

The production build emitted a non-blocking Vue warning: a `component` prop expected an Object but received a Function. It did not fail build, SEO output-parity validation, unit tests, or E2E. The warning has not yet been traced to a specific call site and remains a separate technical triage item.

PR #434 did not change page copy, Titles/H1s, descriptions, keyword mappings, canonical/robots output, locale/hreflang, public Sitemap membership, analytics/consent, production settings, DNS/Cloudflare configuration or S1′-protected content. No production deployment, AdSense review, paid service or spend occurred.

## Next safe work

1. Continue shared technical SEO and accessibility checks on actual generated HTML and browser-rendered behavior.
2. Keep the existing guide quality gate and existing one-URL English-first indexation model.
3. Trace the non-blocking Vue prop warning separately.
4. Prepare page-quality review briefs only; do not edit S1′-protected page copy until authoritative clearance is recorded.
5. Do not infer indexing or traffic growth from output counts or green CI.