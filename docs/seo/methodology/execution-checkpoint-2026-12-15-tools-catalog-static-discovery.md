# SEO execution checkpoint — 2026-12-15: Tools Catalog initial HTML discovery

**Repository:** `yqh-core/dev-tools`  
**Base Main:** `763832d91dd8f341a3978a38de94e11674ad8769` (PR #570 merged)  
**Working branch:** `seo/tools-catalog-static-html-discovery-2026-12-15`  
**Scope:** existing `/tools/` catalog and the existing static-HTML discovery Playwright suite.

## Why this batch

The current SEO operating model treats crawlable internal discovery as a product-level requirement, not merely a sitemap concern. The existing `/tools/` page is already a static route backed by the single `toolStore.toolsByCategory` registry. Homepage tests previously proved that the homepage links to `/tools/`, but did not verify that the catalog's own tool-card destinations exist in the initial server-rendered HTML before JavaScript runs.

This batch closes that evidence gap without adding pages, changing page copy, creating a second route registry, or changing the indexation architecture.

## Changes on this branch

1. Extended `src/pages/static-html-discovery.e2e.spec.ts` to request `/tools/` as HTML and assert:
   - exactly 121 current tool cards are present;
   - every card has a root-relative href;
   - all 121 href paths are distinct;
   - all tool paths use the canonical trailing-slash shape;
   - the API Studio flagship link remains separate from the 121-tool route set.
2. Updated the historical comment in `src/pages/ToolsCatalog.vue` from the obsolete fixed count of 101 to “all registered tool links”. Runtime behavior is unchanged.

The 121 assertion is intentionally tied to the current source-backed route baseline. A future intentional route addition/removal must update the test with its route-registry change; the test must not be weakened to accept missing or duplicate cards.

## Validation and release status

- PR #570 was merged to Main at `763832d91dd8f341a3978a38de94e11674ad8769`. Its exact-head CI and Verify were both terminal SUCCESS before merge.
- This catalog batch is a new code candidate. The current branch has not been locally executed in this tool session; exact-head CI and Verify remain the required acceptance gates.
- Do not claim a Production deployment or live post-deploy crawl from source changes or PR checks alone.
- Do not rerun blocked/failed CI jobs merely to poll or manufacture evidence. Use the exact candidate-head results once they are available.

## Preserved constraints

- Keep the 121 tool routes, 121 EN/ZH guide records, 116 primary keyword mappings plus five intentional aliases, and 206-URL Sitemap architecture.
- Keep the 30% guide novelty + shape safeguards; do not lower thresholds, pad content, or add thin pages.
- Keep the English-first single-URL indexation architecture; do not create a separate `/zh/` canonical family or hreflang route expansion.
- Preserve S1–S12 and S1′ public-copy freeze. This batch changes no title, H1, meta description, FAQ, About, Privacy, guide copy, canonical, robots, sitemap membership or keyword assignment.
- Continue using the existing keyword map, route registry, guide registry, canonical/robots/sitemap generation and internal-link sources of truth.
- Do not access GSC, GA4 events, Bing performance, rankings, traffic, ad metrics, earnings or revenue data as part of this work.

## Commercialization status

DigDevBox remains an all-free product portfolio. Organic Search is the acquisition path; AdSense is the intended publisher-revenue mechanism only after this property independently meets owner-side approval and policy/consent requirements. AdSense remains BLOCKED / UNKNOWN under Issue #196 pending actual Sites approval, current ads.txt state, site-specific Policy Center / Regulatory-TCF status, and Privacy & Messaging / certified-CMP evidence. No account, consent, CMP, ad placement, Cloudflare, DNS or Production configuration was changed.

## Next acceptance gate

Run the ordinary exact-head CI and Verify once for this branch. Merge only if both finish SUCCESS and the static catalog assertion passes. Then continue source-led optimization of existing Main routes; do not move to another site while Main still has this active SEO build queue.
