# Acceptance — range-safe temperature conversion (2026-12-15)

## Objective

Preserve mathematically representable temperature conversions when finite inputs are close to JavaScript's numeric limit.

## Source-confirmed defect

The Fahrenheit-to-Celsius formula evaluated `((value - 32) * 5) / 9`. For `Number.MAX_VALUE`, the intermediate multiplication by 5 overflowed to `Infinity`, although the final mathematical result `(value - 32) * (5 / 9)` is finite.

The reverse formula evaluated `(value * 9) / 5 + 32`. It also overflowed at the intermediate multiplication for a finite Celsius value whose final Fahrenheit value is representable. In the temperature category, the Unit Converter then formatted these non-finite values as em dashes, losing an otherwise valid conversion.

## Implementation

- Reorder Fahrenheit-to-Celsius arithmetic to multiply by the finite ratio `5 / 9`.
- Reorder Celsius-to-Fahrenheit arithmetic to multiply by the finite ratio `9 / 5`.
- Keep the supported units, conversion constants, page text, route, copy behavior and precision policy unchanged.

## Acceptance tests

- Service regression uses `Number.MAX_VALUE` Fahrenheit and verifies the Celsius result is finite and equals the ratio-based calculation.
- The same service regression verifies that converting the value back to Fahrenheit returns the original `Number.MAX_VALUE`, and Kelvin remains finite.
- Main Chromium regression enters `Number.MAX_VALUE` on the existing Unit Converter page and verifies finite, correctly formatted Celsius, Fahrenheit and Kelvin rows.
- Existing normal-range temperature conversion and locale tests remain unchanged.

## SEO and release scope

This is a correctness repair on the existing `/unit-converter/` route. No URL, title, H1, description, keyword map, canonical, robots, Sitemap membership, guide content, protected editorial copy, analytics, ads, CMP/consent or locale URL architecture changes.

No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data is used. CI/Preview success is not Production deployment or crawl evidence.

## Commercial boundary

All user-facing features remain free. No AdSense review, ad placement, Auto ads, account, consent, DNS, Cloudflare, Pages, Worker or Production setting change is part of this fix.
