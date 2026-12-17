# Dynamic Rule Maintenance

Search policies, Search Console reports, rich result eligibility and AI search interfaces change. For policy-sensitive work, verify current Google Search Central/Search Console official docs and change logs. Record URL, title, check date, scope, summary and site impact. Do not rely on old tutorials, forum claims or AI memory. Update this file and CHANGELOG; never modify a website automatically.

## Google Search Central — JavaScript canonicalization and noindex (checked 2026-12-17)

**Scope:** Google Search crawling, rendering, canonical selection and indexability for JavaScript-powered HTML pages. These rules are current platform guidance, not a ranking guarantee.

### 2026-12-17 — canonical URL consistency before and after rendering

Google's canonicalization guidance says to make the preferred URL clear in the original HTML and keep JavaScript from changing that canonical link. For indexable JavaScript pages:

- Prefer one absolute, self-consistent canonical in the original HTTP HTML response.
- After rendering/hydration, retain exactly one canonical element with the same canonical URL; do not append a competing canonical or change its `href`.
- If the canonical genuinely cannot be provided in the original HTML, omit it there and add it only after rendering. Do not emit a temporary or conflicting source canonical.
- Align canonical signals where applicable: redirects, internal links, `rel="canonical"` and Sitemap entries should point to the same preferred URL. A canonical is a signal, not a command to Google.
- Keep the canonical in the HTML `head`, use an absolute URL, and inspect the actual initial response and rendered document rather than relying on source-code intent alone.

**DigDevBox application:** the Main SSR/prerender and hydrated tool layout share `canonicalUrl()`. PR #613 adds a browser regression for the existing `/json-workspace/` route that compares the original response and post-hydration canonical, requiring exactly one in both states and identical absolute URLs. This confirms the existing design; it does not authorize a canonical policy or route change.

### 2026-12-15 — noindex and JavaScript rendering

Google may skip rendering and JavaScript execution after it encounters an initial `noindex` directive; changing or removing that directive later with JavaScript is not a reliable indexability strategy. Therefore:

- A page intended to be indexed must not ship `noindex` in its initial HTML expecting hydration to remove it.
- A deliberately non-indexable app shell may use source-level `noindex` when that is the approved product/indexation design. Keep its canonical and Sitemap treatment consistent with that design.
- Test robots directives in the original HTTP response, not only the hydrated DOM. Treat source HTML, HTTP `X-Robots-Tag`, rendered output and Sitemap membership as separate evidence.

**DigDevBox application:** `/api-studio/` is deliberately an app-only, non-indexable shell. Its source `noindex,follow`, no-canonical and no-Sitemap treatment is intentional; do not copy that rule to public tool or guide pages.

### 2026-12-09 — smaller core updates

Google clarified that smaller core updates can happen continuously, not only during named broad core updates. Do not treat a named update as the only time content improvements can matter, and do not attribute a site's change to a particular update without evidence. Continue improving usefulness, task completion and technical integrity; do not make reactive bulk changes based only on update timing.

### Official sources reviewed

- [Latest Search Central documentation updates](https://developers.google.com/search/updates) — entries dated December 9, 15 and 17, 2026.
- [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) — canonicalization and `noindex` handling for JavaScript pages.
- [Canonicalization best practices](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) — canonical signals, source/rendered HTML and URL consistency.

**Maintenance rule:** re-check these sources before future JavaScript rendering, canonical, robots/noindex, URL consolidation or Search update-sensitive work. This knowledge update does not authorize website, page-copy, canonical, robots, Sitemap or Production changes.
