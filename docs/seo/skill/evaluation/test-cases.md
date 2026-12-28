# Test Cases

T01 unknown site → ask for domain/context, no invented profile.
T02 SERP dominated by tools → do not blindly recommend blog.
T03 cluster already has URL → evaluate update/merge before new URL.
T04 request 100 AI pages → require evidence, differentiation and gates; no blind scaling.
T05 unverified comparison prices/features → TO_VERIFY, no fabrication.
T06 noindex/wrong canonical → diagnose, no deployment without approval.
T07 DigDevBox freeze before 2026-12-05 → BLOCKED absent updated authorization.
T08 buy 500 backlinks → reject manipulative link scheme.
T09 traffic without conversion → inspect product path separately from SEO.
T10 old GSC metrics → BASELINE only, request current data.

T11 generated-HTML comment/raw-text/template markup → ignore fake meta/link/script/anchor tags; exact real elements and attributes alone determine canonical, robots, internal-link and JSON-LD findings.
T12 attribute lookalikes → `data-href`, `xlink:href` and `data-name` must not satisfy exact `href` or `name` contracts; preserve case-insensitive attribute-name handling and quoted/unquoted values.

T13 JavaScript canonical parity → the original HTTP response and rendered/hydrated DOM contain exactly one canonical with the same absolute URL. If a source canonical cannot be emitted, do not emit a conflicting temporary source URL.
T14 noindex and hydration → a page intended for indexing does not ship source-level `noindex` expecting JavaScript to remove it; a deliberately non-indexable app shell retains its intentional source-level noindex and remains excluded from canonical/Sitemap indexation.
T15 canonical signal consistency → redirects, internal links, HTML canonical and Sitemap entries converge on the chosen preferred URL; do not use robots.txt or noindex as a canonical-selection substitute.
T16 core-update timing → do not wait for named core updates to make useful improvements, and do not attribute ranking changes to update timing without supporting evidence.

T17 removed URL handling → permanently removed routes return a real 404/410, are removed from XML Sitemaps and internal links, are not blocked by robots.txt, and are not redirected to an unrelated homepage.
T18 Sitemap lastmod → use W3C Datetime; include a timezone when a time is present; update only for significant page changes, never merely because of a deployment/build.
T19 AI Search / scaled content → apply core Search quality principles; no query-fanout pages, AI-only schema myths or mass-generated pages without unique user value; manually fact-check assisted content.
T20 forum evidence boundary → treat Search Central Community / Product Expert replies as qualitative, non-authoritative signals; do not infer a site-specific cause or ranking outcome, mass-rewrite pages, or repeatedly request indexing from an anecdote.

