# SEO-04 Technical SEO

Release gate: HTTP/status and server stability; robots access; correct meta robots/noindex; canonical consistency with links/sitemap/redirects; sitemap contains canonical indexable URLs; important pages discoverable through links; JS/rendered core content; mobile completeness; Core Web Vitals/user experience; valid structured data; GSC Page indexing/Sitemaps/URL Inspection/Performance. Combine GSC with live HTML, logs and canonical/noindex checks.

Sitemap submission does not guarantee indexing. robots.txt is not a deindexing method. URL Inspection API is not a bulk submission API. Google Indexing API has narrow eligible use cases, not ordinary webpages. Crawl budget is not a fixed quota; ordinary sites should first fix quality, duplication, server response, links and discovery. Technical pass does not guarantee crawl, index or rank. No code change or deployment without specific approval.


## Generated-HTML assertion integrity

When validating prerendered HTML, test the parsed document structure rather than matching arbitrary text across the whole source. Canonical links, robots directives, anchors, hreflang and JSON-LD must be read from real start elements and exact attribute names.

A check must not be satisfied or triggered by:
- Markup-looking strings inside HTML comments.
- Markup examples inside script, style or other raw-text content.
- Elements inside inert template contents when the check is about the active document.
- Attribute lookalikes such as `data-href`, `xlink:href` or `data-name` when the contract requires `href` or `name`.

Reuse one tested element/attribute extractor across gates where possible. Add adversarial fixtures for both directions: fake markup must not trigger a finding, and fake markup must not satisfy a required canonical, indexability or noindex directive. Keep all existing fail-closed thresholds. Sitemap XML parsing is a separate XML concern and should not be conflated with HTML parsing.


## Source-HTML transformation integrity

When a build script rewrites existing HTML files (for example, normalizing robots, canonical or Open Graph metadata), use the shared actual-element scanner and source offsets. Do not use whole-document regular expressions that can match text inside comments, script/style/textarea/title raw text, or inert template contents.

- Locate the unique real `head` start/end elements before inserting metadata; fail closed when the head is missing, duplicated or malformed.
- Match exact attributes (`name`, `property`, `rel`, `href`, `content`) independent of attribute order and quoting. Never treat `data-*` or namespaced lookalikes as the requested attribute.
- Apply edits only to the source ranges of real elements. Preserve code samples, CSS, comments, templates, visible body copy and unrelated attributes byte-for-byte.
- Make transformations idempotent: a second run over the normalized HTML must produce no changes.
- Add adversarial fixtures with fake tags in comments/raw-text/templates and real tags using attribute-order variations. Test duplicate metadata, absent metadata, invalid head structure and exact href host rewrites.
- For existing archive pages, keep the established canonical target, noindex/follow policy and sitemap exclusions unchanged unless a separately authorized route/indexation decision exists.


## Scripting-enabled `noscript` parsing

Keep `noscript` in the raw-text element set when scanning a normal scripting-enabled `text/html` document. Markup-looking fallback examples inside `noscript` must not satisfy or trigger link, robots, canonical or structured-data checks. Preserve negative fixtures for this behavior whenever the shared scanner changes.
