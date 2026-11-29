# API Studio — by DigDevBox

Independent product site for API Studio, the tenth product in the DigDevBox portfolio.

**Owner-selected product identity:** API Studio — by DigDevBox  
**Selected public host:** https://apistudio.digdevbox.com  
**Transition / fallback route:** https://www.digdevbox.com/api-studio/

The selected host is a subdomain of the existing DigDevBox domain zone. A separately registrable domain is not required and must not be treated as a launch prerequisite. The Pages project, DNS/custom-domain association, TLS and production deployment are still account-side release tasks; the chosen hostname does not mean the site is already live.

The source and request engine remain in this monorepo so the existing DigDevBox Main route and independent product build do not fork request or security logic.

## Routes

- `/` — public product homepage; indexable on the selected production origin.
- `/app/` — real API Studio workspace; `noindex,nofollow`.
- `/docs/` — public task-guide index.
- `/docs/first-request/` — Guide 01: Send your first request.
- `/docs/collections/` — Guide 02: Organize collections and environments.
- `/docs/scripts-and-assertions/` — Guide 03: Test a response.
- `/docs/privacy/` — Guide 04: Understand data handling.
- `/docs/authorization/` — Guide 05: Configure request authorization.

## Build and verify

Run from the **repository root**:

```sh
pnpm install --frozen-lockfile
pnpm run build:api-studio
pnpm run test:e2e:api-studio
```

The dedicated build writes to `dist-api-studio/`. It does not replace or write DigDevBox Main's normal `dist/` output. The product build configures its Vite root internally, disables the parent site's PWA manifest/service-worker identity, and reuses the existing API Studio page, stores, theme tokens and first-party `/api/apiproxy` Pages Function.

For production-origin output-contract verification, run the product build with:

```sh
API_STUDIO_SITE_URL=https://apistudio.digdevbox.com pnpm run build:api-studio
```

This emits route-specific canonical URLs, OpenGraph URLs, JSON-LD, `sitemap.xml` for public routes only, and a robots Sitemap directive. `/app/` remains `noindex,nofollow` with no canonical and is excluded from the sitemap. The post-build validator checks the full route and output contract.

## Cloudflare branch Preview

The existing Git-connected Cloudflare project uses `pnpm run build`. For API Studio feature branches beginning `feat/api-studio-`, Cloudflare's documented `CF_PAGES=1` and `CF_PAGES_BRANCH` variables route the build to the API Studio product build and use `dist/` as the Preview output. Unrelated branches and `main` continue using the DigDevBox Main build.

API Studio branch Preview is a rendered product preview only. It forces `noindex,nofollow`, disallows the whole Preview in `robots.txt`, and emits no production canonical URLs or sitemap. It does not create or verify the separate independent Production Pages project, custom hostname, DNS, TLS or production Relay bindings.

## Independent Cloudflare Pages Production project

The owner-selected Production host is `apistudio.digdevbox.com`. When an authorized Cloudflare account operator provisions the independent Pages project, use:

| Setting | Value |
|---|---|
| GitHub repository | `yqh-core/dev-tools` |
| Project root directory | Repository root (blank/default) |
| Production branch | `main` |
| Build command | `pnpm run build:api-studio` |
| Build output directory | `dist-api-studio` |
| Product origin variable | `API_STUDIO_SITE_URL=https://apistudio.digdevbox.com` |

**Do not set the Pages project root to `product-api-studio` or `dist-api-studio`.** The Pages Function lives at repository-root `functions/api/apiproxy.js`; narrowing the project root would remove the function from the project's scope. The Vite app root is configured internally by the build script.

Cloudflare supports multiple Pages projects from one repository, subject to its current five-project-per-repository limit. Before project creation, count existing projects connected to this repository. By default, repository changes trigger builds for every connected Pages project; keep watch paths broad until all shared dependencies are mapped.

For the selected subdomain, associate `apistudio.digdevbox.com` through the Pages project's **Custom domains** workflow first, then verify the CNAME points to that project's `pages.dev` hostname and confirm TLS. A standalone CNAME before Pages hostname association can fail.

The independent host must pass direct navigation and refresh for `/`, `/app/`, `/docs/` and every guide; selected-host canonical/robots/sitemap/OG/JSON-LD; assets and functions; CORS/CSP/SSRF/Relay; 1440×900 and 390×844 visuals; data migration, rollback and production smoke. Keep the Main route as fallback until acceptance passes.

This repository/documentation does not authorize DNS, Cloudflare project creation, billing, secret, WAF or Production mutations. Use an authorized account-side operator path and record exact deployed settings and evidence. See the operator runbook:
`ops/runbooks/API_STUDIO_CLOUDFLARE_RELEASE_RUNBOOK_2026-11-29.md`.

## Release gates

- Issue #221 — shared Relay Production abuse protection. SQLite-backed Durable Object limiter code and spend-cap regression tests are in source, but Production Worker deployment, Production DO binding, HMAC secret, WAF/capacity/spend review and deployed cross-isolate/restart/fail-closed evidence are still required. Keep `API_RELAY_RATE_LIMIT_MODE=local` until all account-side checks pass.
- Issue #214 — independent Pages project and selected host; routes, metadata, Functions, TLS, origin migration, rollback and Production smoke.
- Issue #219 — preliminary product-name collision screen and manual official register/counsel review. This does not reopen the owner-selected product name or host and is not legal clearance.

## Data and trust boundaries

Collections and environment values remain in origin-scoped browser storage. API requests pass through the first-party relay. Secret masking is not encryption at rest. See `/docs/privacy/` and `/docs/authorization/` for user-facing explanations.
