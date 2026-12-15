# Acceptance — strict calendar validation in date converters (2026-12-15)

## Objective

Reject calendar-invalid RFC 3339 / RFC 7231 inputs instead of silently normalizing them to a different date in the existing `/date-converter/` and `/unix-timestamp-converter/` routes.

## Source-confirmed defects

Both route components used native `new Date(value)` for RFC 3339 parsing. The JavaScript runtime accepted an impossible date such as `2023-02-31T12:00:00Z` and normalized it to March 3, 2023. The Date object was still valid, so the UI could show a plausible but incorrect converted value.

The components also used native Date parsing for RFC 7231 / UTC date strings. Native parsing may ignore a mismatched weekday, so a value such as `Mon, 06 Nov 1994 08:49:37 GMT` could be accepted even though November 6, 1994 was Sunday. The existing `isUTCDateString` predicate already enforced exact `toUTCString()` round-tripping for auto-detection, but manually selecting a UTC format bypassed that check in the parser.

## Implementation

- Use date-fns `parseISO` for RFC 3339 input in both existing route components. This preserves timezone-aware ISO parsing while rejecting impossible calendar dates.
- Add shared `parseStrictUTCDateString`: accept only inputs whose `toUTCString()` output equals the original canonical RFC 7231 string; return Invalid Date otherwise.
- Use the strict UTC parser for RFC 7231 and UTC format choices in both tools.
- Keep general JS locale date input behavior unchanged.

## Acceptance tests

- Unit tests accept a canonical RFC 7231 date whose weekday is correct.
- Unit tests reject a mismatched weekday and an impossible calendar day.
- Date Converter Chromium tests reject `2023-02-31T12:00:00Z` under the manually selected RFC 3339 format, accept the valid leap day `2024-02-29`, reject a mismatched RFC 7231 weekday, and accept the canonical counterpart.
- Unix Timestamp Converter Chromium tests cover the same RFC 3339 and UTC boundary conditions.
- Existing timezone conversion, epoch output, mobile 320px layout and date-format acceptance continue to pass.

## SEO and release scope

This is correctness work on two existing canonical routes. No URL, title, H1, description, keyword map, canonical, robots, Sitemap membership, guide content, protected editorial copy, language URL architecture, analytics, advertising, CMP/consent, DNS, Cloudflare, Pages, Worker or Production setting changes.

No traffic, GSC, GA4 event, Bing performance, ranking, ad-performance or revenue data is used. CI/Preview success is not Production deployment or crawl evidence.

## Commercial boundary

All features remain free. AdSense remains BLOCKED / UNKNOWN pending owner-side Sites/ads.txt, Site details, Policy Center and certified CMP evidence. No review request, ad placement, Auto ads or consent change is part of this fix.