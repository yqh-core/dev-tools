# Acceptance — Tools Catalog initial-HTML discovery (2026-12-15)

## Objective

Protect the existing `/tools/` directory as a server-rendered discovery surface for the 121 registered canonical tool routes. The check must inspect the original HTTP HTML response, not links inserted later by client-side hydration.

## Source review

- `src/pages/ToolsCatalog.vue` renders `.catalog-card` RouterLinks from `toolStore.toolsByCategory`.
- The tool list is derived from the existing shared registry/store. No duplicate SEO route list should be introduced.
- `src/pages/static-html-discovery.e2e.spec.ts` already provides `fetchStaticDocument()`, which fetches the response and parses it with JSDOM without running scripts or loading resources.
- The directory has a separate API Studio flagship link. API Studio is not part of the 121 canonical tool-route inventory.

## Acceptance

- Request `/tools/` using the static-document helper.
- Exactly 121 `.catalog-card` elements exist in the initial HTML, including any element whose href is missing.
- Every card has a non-empty, single-slash root-relative href; protocol-relative and external destinations are rejected.
- All 121 normalized destination paths are unique and use the canonical trailing-slash shape.
- Representative canonical tool routes are present: `/json-workspace/`, `/jwt-parser/`, `/percentage-calculator/` and `/http-status-codes/`.
- The API Studio flagship link exists separately and does not appear among the tool-card paths.

The 121 count is pinned to the current accepted route inventory and should be changed only with a corresponding, reviewed canonical tool-registry change.

## Scope and exclusions

This batch changes only the existing static HTML discovery E2E spec and its SEO acceptance documentation. It does not change runtime components, labels, public copy, titles, H1s, metadata, routes, canonical URLs, robots, Sitemap membership, keyword assignments, guide content, locale URL architecture, analytics, ads, consent, DNS, Cloudflare or Production configuration.

The test is a regression guard, not evidence that the current live directory is broken. A failure must be traced to the rendered initial HTML and the existing registry/SSG path. Fix only a reproduced source defect; never reduce the expected route inventory to make the test pass.

## Verification

Run exact-head CI and independent Verify. Review the Main Chromium cohort and preserve the tested commit SHA. A successful build or Preview is not a Production deployment/crawl claim.
