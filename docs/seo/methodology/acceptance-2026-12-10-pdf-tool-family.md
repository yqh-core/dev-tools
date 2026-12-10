# PDF tool family — P1 browser acceptance

Date: 2026-12-10  
Existing routes only: `/pdf-merge/`, `/pdf-split/`, `/pdf-compress/`, `/pdf-watermark/`  
Source of priority: the existing `src/seo/keyword-map.ts` P1 entries. This batch adds no URLs and makes no search-demand or ranking claim.

## Scope and source contracts

Four existing local-browser PDF tools share `src/tools/pdf-merge/pdf-lib.service.ts` and the vendored `pdf-lib` engine:
- **Merge:** select at least two PDFs, preserve file selection order and create one combined file.
- **Split:** inspect page count; produce one single-page PDF per page or extract an inclusive page range with deterministic filenames.
- **Compress:** process an existing document in the browser, show a result and never return a larger file; the current product caps input at 80 MB and may report that a text/vector PDF is already optimal.
- **Watermark:** reject blank watermark text, then create a valid output PDF for the selected document.

The shared service already has Node unit coverage. This batch adds user-visible browser coverage for upload controls, real UI actions, result links/downloads, PDF validity/page structure and responsive layout. Tests generate deterministic PDF fixtures with the repository's vendored `pdf-lib`; no remote fixture or third-party upload is required.

## Browser acceptance added

One grouped Main Chromium spec, `src/tools/pdf-merge/pdf-tools.e2e.spec.ts`, covers:
1. two-file merge order by verifying output page dimensions in the selected order, plus a one-file disabled-state guard;
2. one-file-per-page split with deterministic filenames and actual downloaded PDF parsing;
3. inclusive range extraction and preserved selected pages;
4. compression output validity, page count and the product's never-larger-than-input guarantee;
5. blank watermark validation followed by a valid watermarked PDF download;
6. all four existing tool layouts at 320px and 390px, with four 320px screenshot captures.

The same spec is added once to the existing Main Chromium Verify command and validation-ownership self-check. One grouped screenshot artifact, `pdf-tools-responsive`, is added to the existing Main artifact collection. No new workflow, job, runner, Playwright project, parallel browser lane or production deployment was created. The PDF fixture adapter uses a `.fixture.mjs` filename so Vitest does not mistake it for a unit-test suite. Both the fixture and type declaration are explicitly marked non-deployable by the shared classifier and regression-tested, so this batch does not accidentally trigger a Production release wait.

## Privacy, content and release boundary

PDF processing is performed in the browser by the existing product implementation. The tests use generated local fixtures and do not use live user documents.

This is a P1 product-acceptance batch, not an editorial expansion. No new route/guide, title, H1, description, page copy, keyword-map priority, canonical, robots, Sitemap, locale or indexation change is included. Existing tool explanations and SEO freeze remain unchanged.

No site traffic, analytics, Search Console, GA4, ranking or search-performance data was accessed. No DNS, Cloudflare account setting, secret, consent/analytics behavior, AdSense action, paid spend or Production deployment was changed. CI/Preview success is not evidence of indexing, rankings or traffic.


## Exact-head validation and Main integration closeout — 2026-12-10

- Final exact PR head: `821fee89df1be98ef89502bbbde0f00c2367179d`; reconciled against current Main before validation (0 commits behind).
- CI [#48497144038](https://github.com/yqh-core/dev-tools/actions/runs/48497144038): SUCCESS.
- Independent Verify [#48497143928](https://github.com/yqh-core/dev-tools/actions/runs/48497143928): SUCCESS; **368 Chromium tests passed / 0 failed** in 7.4 minutes. Typecheck/build, all screenshot uploads, artifact validation and aggregate build succeeded.
- `pdf-tools-responsive` artifact ID `16380430105` contains four actual 320px Chromium screenshots (Merge, Split, Compress, Watermark); downloaded ZIP was inspected.
- PR [#494](https://github.com/yqh-core/dev-tools/pull/494) squash-merged as Main `60556407b23bf92cd81319fb3c81e4ab96f42221`.
- Post-merge Main CI #48499132139 and Verify #48499132300 succeeded. Application validation lanes were skipped by the exact test/docs/control-plane classifier; the aggregate Build gate succeeded.
- Post-merge read-only Main smoke #48499202860 succeeded with `waitForDeploy=false`; no new site deployment was awaited. Main SEO crawl wait/crawl/quality gates and API Studio production smoke were skipped. The separate Main `Cloudflare Pages: apistudio` check was still in progress when this checkpoint was written and is not claimed as successful or as a Production release.
- No runtime product source, public page copy, title/H1/description, route, canonical, robots, Sitemap, locale, consent/analytics or production configuration changed. No traffic, Search Console, GA4, rankings or search-performance data was accessed.
