# API Studio — by DigDevBox

Independent product site for API Studio, the tenth product in the DigDevBox portfolio.

**Owner-selected product identity:** API Studio — by DigDevBox  
**Selected public host:** https://apistudio.digdevbox.com  
**Transition / fallback route:** https://www.digdevbox.com/api-studio/

The selected host is a subdomain of the existing DigDevBox domain zone. A separately registrable domain is not required and must not be treated as a launch prerequisite. **Production is live as of 2026-11-29:** the independent Pages project, custom hostname and DNS were read back from Cloudflare; the deployment stage reported success; all public routes and `/app/` passed direct-navigation/browser checks at 1440×900 and 390×844. The measured evidence and remaining limitations are recorded in [the production release evidence](../ops/engineering-sessions/2026-11-29-api-studio-production-evidence.md) and [Issue #214](https://github.com/yqh-core/dev-tools/issues/214).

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

The independent Production project is already provisioned and serving the selected host. The following values were read back from the Cloudflare account on 2026-11-29:

| Setting | Verified Production value |
|---|---|
| Pages project | `apistudio` |
| Custom hostname | `apistudio.digdevbox.com` (active and verified) |
| Pages hostname | `apistudio-7a6.pages.dev` |
| GitHub repository / branch | `yqh-core/dev-tools` / `main` |
| Project root directory | Repository root (blank/default) |
| Build command | `pnpm run build:api-studio` |
| Build output directory | `dist-api-studio` |
| Product origin variable | `API_STUDIO_SITE_URL=https://apistudio.digdevbox.com` |
| Recorded successful deployment | `f75fb49a-1205-4bc7-8894-da7032bdcb02` |

**Do not set the Pages project root to `product-api-studio` or `dist-api-studio`.** The Pages Function lives at repository-root `functions/api/apiproxy.js`; narrowing the project root would remove the Function from the project's scope. The Vite app root is configured internally by the build script.

### Production acceptance evidence

The following paths were reported HTTP 200 on direct navigation/hard refresh: `/`, `/app/`, `/docs/`, all five task guides, `/robots.txt` and `/sitemap.xml`. Public canonical/OG URLs use the independent origin; `/app/` is `noindex,nofollow` and absent from the sitemap. The sitemap lists seven public routes. Ten headless Chromium page loads across 1440×900 and 390×844 reported no horizontal overflow, console errors or page errors.

The relay was exercised on the independent host: a valid public HTTPS target returned 200, a loopback target returned 403 before upstream access, and a browser workspace request returned a rendered 200 response. The old `https://www.digdevbox.com/api-studio/` route was rechecked at 200 and remains the fallback.

These facts are the operator-reported measurements linked from [Issue #214](https://github.com/yqh-core/dev-tools/issues/214#issuecomment-7256670464). They are not a guarantee of traffic capacity, Google indexing or trademark clearance.

For all Production settings, rollback and remaining release limitations, see [the dated evidence record](../ops/engineering-sessions/2026-11-29-api-studio-production-evidence.md). Do not treat a branch Preview as Production evidence.

## Data and trust boundaries

Collections and environment values remain in origin-scoped browser storage. API requests pass through the first-party relay. Secret masking is not encryption at rest. See `/docs/privacy/` and `/docs/authorization/` for user-facing explanations.## Release gates

- **Issue #214 — Production host:** the separate Pages project and selected hostname are deployed and have passed the route, metadata, responsive-browser and basic relay checks recorded above. Keep the old main-site route available while migration/rollback is still supported; a production walkthrough video is a post-release enhancement, not a deployment blocker.
- **Issue #221 — Relay protection:** the SQLite-backed Durable Object Worker, Pages binding and HMAC secret are deployed; `API_RELAY_RATE_LIMIT_MODE=shared` is enabled on the independent `apistudio` project. The issue remains open for second-network/two-isolate proof, bounded multi-IP capacity, explicit lease-cap/expiry tests, and account spend/alert/storage/CPU review. The `coderkit` main project remains unchanged and in its existing local mode pending a separate release decision. Do not enable shared mode on main based on the API Studio result alone.
- **Issue #219 — product name:** preliminary USPTO/WIPO/EUIPO searches are recorded, but there is no legal clearance. IBM's official “IBM API Studio” product-name use is a relevant adjacent-category prior-use risk; the `IBM API CONNECT` registration is not itself a registration for `API STUDIO`. CNIPA remains UNKNOWN and qualified counsel review is outstanding. Keep the owner-selected label, lead with DigDevBox, and make no availability/clearance claim.

## Data and trust boundaries

Collections and environment values remain in origin-scoped browser storage. API requests pass through the first-party relay. Secret masking is not encryption at rest. See `/docs/privacy/` and `/docs/authorization/` for user-facing explanations.
