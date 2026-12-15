# Acceptance — finite-result guard for ETA Calculator (2026-12-15)

## Objective

Prevent the existing `/eta-calculator/` route from treating an overflowed time estimate as a valid calculation when every user-entered input is individually finite.

## Source-confirmed defect

`calculateRemainingEta` validates that the total, completed amount, rate, interval and buffer are finite and in their allowed ranges. It previously returned the calculated values without checking the arithmetic outputs.

Finite inputs can still overflow:
- `Number.MAX_VALUE` total units at one unit per 86,400,000 ms produces an infinite base duration.
- A finite base duration of `1e308` with a 100% buffer produces a finite buffer duration of `1e308`, but their sum overflows to infinity.

The observed-pace path already guards its computed outputs. The known-rate path did not. The Vue component also only caught `RangeError` in observed mode, allowing a known-rate result overflow to propagate into duration formatting and `Intl.DateTimeFormat`.

## Implementation

- Validate the derived remaining units, completion percentage, base duration, buffer duration and total duration after calculating them. Throw a `RangeError` when any result is not finite.
- Use one estimate-state boundary for both rate and observed modes. Convert supported numeric-range errors into a visible, localized result message rather than allowing them to crash rendering.
- Include the sum of the estimate and additional planned pauses in the output-range check. Also reject a mathematically finite duration if its projected finish is outside the browser's supported Date range or the weekday scheduler's supported calendar horizon. Do not format, copy or show a finish time for an out-of-range result.
- Add matching English and Simplified Chinese result-range feedback.

## Acceptance tests

- Service tests cover both finite-input base-duration overflow and finite base-plus-buffer overflow.
- Existing normal-rate, observed-pace, deadline, weekday schedule, copy and responsive cases remain unchanged.
- Main Chromium tests cover a finite total that overflows arithmetic and a larger but still finite duration outside the browser Date range. Both verify the numeric-range alert, withheld finish output, no visible `Infinity` / `NaN` / `Invalid Date`, and no uncaught page error.

## SEO and release scope

This is correctness work on the existing canonical route only. No URL, title, H1, description, keyword map, canonical, robots, Sitemap membership, guide content, protected editorial copy or locale URL architecture changes.

No traffic, GSC, GA4, Bing performance, ranking, ad-performance or revenue data is used. CI/Preview success is not Production deployment or crawl evidence.

## Commercial boundary

All user-facing features remain free. AdSense remains BLOCKED / UNKNOWN pending owner-side Sites/ads.txt, Site details, Policy Center and certified CMP evidence. No review request, ad placement, Auto ads or consent change is part of this fix.
