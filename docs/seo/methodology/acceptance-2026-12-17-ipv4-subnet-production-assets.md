# Production asset acceptance — IPv4 Subnet Calculator (2026-12-17)

**Scope:** existing DigDevBox Main route `/ipv4-subnet-calculator/` only.  
**Investigation baseline:** Main `9afef01cb8bcc0803a428f81919ef2ff628c07ed`.  
**Tracking:** [Issue #617](https://github.com/yqh-core/dev-tools/issues/617).

## Observed production defect

The exact Main Production crawl [#50068905671](https://github.com/yqh-core/dev-tools/actions/runs/50068905671) completed the SiteOne crawl but its downstream quality gate failed on one first-party JavaScript resource:

- 260 URLs visited; 259 HTTP 200 and one referenced-resource HTTP 404.
- Missing asset: `/assets/index-5ff49051.js`.
- Referring document: `/ipv4-subnet-calculator/`, which itself returned HTTP 200; the page and its guide are not page-level 404s.
- The crawler's selected deployment identity and Crawl Main job succeeded. The failure was isolated to the enforced asset-status gate.

The source route is a standard Vite page whose tool component is lazy-loaded. The failed URL is named `index-5ff49051.js`; without the exact served HTML and asset graph, do not infer whether that resource is the initial app entry or a route-specific chunk. The existing route E2E suite already verifies subnet calculations, custom CIDR input, invalid-prefix handling, Next/Previous block navigation and the 320px viewport. The prior Production browser suite did not execute this route, so it did not observe the failed first-party script request.

## Bounded regression change

1. Install Playwright response and request-failure listeners before route navigation.
2. Track every same-origin browser resource whose Playwright resource type is `script` or `stylesheet`; fail on any non-2xx response or request failure.
3. Add a focused assertion that waits for the IPv4 calculator's live input and default network result, ensuring the lazy component has loaded.
4. Add the existing IPv4 E2E spec to the post-deploy Production browser suite. That workflow has already passed the exact deployment-identity gate before it starts browser checks, and the same spec also exercises subnet calculation, navigation and 320px responsiveness.
5. Keep the Production site SHA and test-harness SHA distinct: `production-smoke` proves the exact deployable `deploy_sha`; the browser job checks out `current_main_sha` so test-only E2E/workflow changes are actually present even when they are excluded from the site build. The existing CI/Verify ownership check now asserts this split.
6. Classify changes to `.github/workflows/post-deploy-seo-smoke.yml` as a **Main-only crawl-control change**. This makes the subsequent Main Verify completion trigger a real read-only Main Production crawl even when the PR contains only test/workflow files; it does not wait for a new app deployment or fan out to child sites. The classifier has a dedicated regression test for this path.
7. Compare the Cloudflare Pages build marker on every priority route's Googlebot and browser HTML to the already accepted homepage build marker. The marker plugin injects the exact `CF_PAGES_COMMIT_SHA` into the built HTML template; `build-seo.mjs` copies that template into every prerendered route. This catches per-route stale HTML / deployment-version drift before the asset crawl, while allowing docs/control-only and manual smoke to establish the correct live marker first.

## Acceptance boundary

- The crawl gate remains unchanged. No asset is whitelisted, ignored or redirected.
- No route, title, H1, description, canonical, robots, sitemap, language, keyword-map record, internal link or protected S1–S12 / S1′ copy is changed.
- No cache purge, DNS, Cloudflare, Pages, Worker or Production configuration change is made.
- No traffic, Search Console, GA4, Bing performance, ranking, advertisement or revenue data is queried.
- A successful PR CI / Verify or Pages Preview is not Production acceptance. Close Issue #617 only after the exact deployed Main SHA passes the new Production browser check and a fresh Main Production crawl plus its downstream quality gate both complete successfully with no untriaged first-party asset failures.
- The underlying cause of the historical missing hash remains UNKNOWN until a live HTML/asset-graph/deployment trace proves it. This change adds detection and regression coverage; it does not claim to have repaired or attributed the already-observed missing file.
