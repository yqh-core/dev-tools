# Phone Parser CSV export safety — 2026-12-17

**Scope:** existing DigDevBox Main route `/phone-parser-and-formatter/` only.  
**Tracking:** PR for spreadsheet-formula-safe batch CSV export.  
**SEO boundary:** no new route, guide, keyword record, title, H1, description, canonical, robots, Sitemap or protected S1–S12 / S1′ copy changes.

## Finding

The batch Phone Parser preserves invalid input lines in the CSV `Input` column. Its previous serializer quoted cells and doubled embedded quotes, but quoting alone does not prevent spreadsheet software from interpreting formula-like values as formulas. A user-provided row such as `=HYPERLINK(...)` can therefore be risky when the downloaded CSV is opened in spreadsheet software. Legitimate international phone numbers beginning with `+` may also be interpreted or coerced by spreadsheet software.

## Bounded change

- Add an explicitly labeled **spreadsheet-safe CSV** option that prefixes a tab to cells beginning (after optional whitespace/BOM) with common formula markers: `=`, `+`, `-`, `@` and full-width equivalents.
- Keep a separately labeled **raw CSV** option that preserves the original values for downstream tools and byte-sensitive workflows.
- Keep CSV quoting and embedded-quote escaping in both modes.
- Explain in the UI that the leading tab remains part of the exported cell value; the spreadsheet-safe format is a compatibility/safety trade-off, not a universal sanitizer for every spreadsheet product or downstream importer.
- Add unit and browser coverage for formula markers, leading whitespace/BOM, quoted payloads, ordinary values, international `+` phone numbers and raw-value preservation.
- Retain the existing 200-row / 100-character input bounds, local-only parsing model, existing route and responsive browser acceptance.

## Verification boundary

- Unit tests, lint, typecheck/build, Main Verify browser coverage and applicable Cloudflare previews must pass on the exact PR head.
- This is a product data-integrity improvement, not a change to SEO metadata or public editorial copy.
- No input data is sent to a server by this feature. No account, cloud storage, paid tier, analytics, AdSense, CMP, consent or Production setting is changed.
- No traffic, Search Console, GA4, rankings, ad-performance or revenue data is queried.

## Security reference

OWASP's CSV Injection guidance describes spreadsheet formula execution from untrusted cells and notes that quoting alone is insufficient. A leading tab inside a quoted cell is a mitigation observed to work for Excel, but it changes the underlying cell value and is not a universal strategy for every spreadsheet program or data consumer. Preserve raw export separately and tell users which format they are choosing.
