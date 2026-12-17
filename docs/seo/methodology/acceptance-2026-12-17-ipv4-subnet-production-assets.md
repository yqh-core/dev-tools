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

## Artifact comparison — verified build vs. failed Production crawl

The two original GitHub Actions artifacts were downloaded and inspected; their provenance was checked against Git commit/tree identities.

| Evidence | Exact result |
|---|---|
| Failed Production crawl report | Run #50068905671, artifact #17124855503: the single 404 row is `/assets/index-5ff49051.js`, with `Found at URL` `/ipv4-subnet-calculator/`. The HTML page itself returned HTTP 200. |
| PR #615 Main Verify build | Run #50065301468, artifact #17122947223 (`dist`): `dist/ipv4-subnet-calculator/index.html` references `/assets/index-bd483786.js`; that file exists in the same archive (1,145,587 bytes). `/assets/index-5ff49051.js` is absent from that archive. |
| Source/build identity | PR head `de27a7e22ad9d52218454fd29d53e8f2c5b7f87e` and Main squash merge `9afef01cb8bcc0803a428f81919ef2ff628c07ed` have the same Git tree SHA `3d0e3f26777104ea3f5093dde94e6e359ded4bd8`. Main's Cloudflare Pages `coderkit` check for `9afef01` completed SUCCESS. |

**What this establishes:** the verified PR #615 build output is internally consistent for this route, and the 404 hash seen by SiteOne does not belong to that verified `dist` archive. The Production crawler therefore received an IPv4 route document referencing a different entry bundle from the verified deployment artifact. This narrows the issue to a live HTML/build-version mismatch (or an equivalent edge/deployment response inconsistency) rather than a demonstrated missing file in the verified Vite build.

**What it does not establish:** the artifacts do not include the exact response headers or full served Production HTML body for the failed request. They do not prove Cloudflare cache staleness, a Pages race, or the precise layer that served the mismatched HTML. Keep the root cause UNKNOWN until live Production evidence attributes it. No cache purge, cache-rule change, asset allowlist or Pages configuration change is justified by this comparison alone.

The Verify `dist` artifact was built outside the Cloudflare Pages build environment and does not carry the production `CF_PAGES_COMMIT_SHA` marker. The current PR adds a stronger **live Production** check instead: every priority page must return the same Cloudflare build marker as the already accepted homepage for both Googlebot and browser requests. Since the Vite marker plugin injects the Pages commit SHA before `build-seo.mjs` copies the base template to prerendered pages, that comparison detects route-level HTML from another build before relying on the asset request result.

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


## Production closeout — 2026-12-17 (verified on current Main)

The acceptance boundary above has now been satisfied by the merged PR #619 and fresh Production evidence:

- [PR #619](https://github.com/yqh-core/dev-tools/pull/619) merged as Main `7c1a3a69b5b1d745d2f22cff33f371d7d4d12d94`.
- Post-merge Main CI #50081958241, Verify #50081960214 and aggregate Build: **SUCCESS**.
- [Post-deploy Production Smoke #50085908665](https://github.com/yqh-core/dev-tools/actions/runs/50085908665): **SUCCESS**. The live application marker was accepted as `9afef01cb8bcc0803a428f81919ef2ff628c07ed`; homepage and priority-page Googlebot/browser build markers matched, including `/ipv4-subnet-calculator/`.
- Production browser lane: **SUCCESS**. The existing IPv4 E2E test passed first-party JavaScript/CSS loading, tool readiness, calculations, block navigation and 320px layout. Homepage responsive visuals and other included Production journeys passed.
- Fresh Main-only SiteOne crawl #50085909772 attempt 2 and downstream quality gate: both **SUCCESS**. Exact artifact #17132905836 (168,794 bytes) contains 260 results; 255 HTTP 200; empty 404 table; empty redirects table; 0 accepted false positives; 26 out-of-scope links skipped.
- Five crawler transport warnings (`-2:TIMEOUT`) occurred on guide documents only: `/guides/json-to-yaml-converter/`, `/guides/api-debugger/`, `/guides/yaml-to-json-converter/`, `/guides/text-statistics/`, `/guides/password-generator/`. They are not HTTP 404 responses and were surfaced separately by the quality gate, which passed. Check for recurrence on the next deployed-site crawl.
- Issue #617 was closed as **COMPLETED** after these current-state production checks. The original serving-layer cause remains UNKNOWN because the failed historical crawl lacks raw served HTML and response headers. No cache purge, asset allowlist or Cloudflare/Pages/Production configuration change was made.

This closeout establishes current Production acceptance; it does not assert that the precise historical mismatch mechanism was identified.
