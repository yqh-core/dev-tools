# Temperature Converter + PX to REM Converter — browser acceptance record

Date: 2026-12-09
Baseline Main: `d1bf588694b59a88704976b0568435b17e860536`
Routes: `/temperature-converter/`, `/px-rem-converter/`
Status: REAPPLIED TO CURRENT MAINLINE / FRESH EXACT-HEAD CI AND VERIFY REQUIRED

## Why these routes

Both canonical tool routes already exist and are mapped to P1 in the keyword registry. That priority is project sequencing only; search volume, ranking probability and traffic forecasts remain N/A. The batch adds browser evidence for current user tasks without creating URLs or changing protected editorial content.

## Temperature Converter — source contract

Source: `src/tools/temperature-converter/temperature-converter.vue` and `temperature-converter.models.ts`.
- Eight temperature scales: Kelvin, Celsius, Fahrenheit, Rankine, Delisle, Newton, Réaumur and Rømer.
- Editing any scale recalculates the other seven through Kelvin as the shared base.
- Values are rounded to two decimal places with `toFixed(2)` semantics converted back to numbers. This matters at the 100°C reference: the expected Fahrenheit display is exactly 212, not a truncated 211.99.
- The browser check verifies the 100°C reference across all scales, a 32°F reverse-source update, 320px/390px layout, and absence of API relay calls.

## PX to REM Converter — source contract

Source: `src/tools/px-rem-converter/px-rem-converter.vue`.
- Converts batches in either direction using a configurable root font size (default 16px) and 0–10 decimal places (default 4).
- Splits input on whitespace, ASCII/full-width commas, semicolons and newlines. It strips non-numeric characters from each token; unparseable tokens render an em dash.
- The tests use px values for px→rem and rem values for rem→px. They do not claim mixed-unit semantic inference, CSS parsing, or support for arbitrary CSS expressions.
- Browser acceptance covers multiple values/separators, custom root size, decimal precision, reverse conversion, invalid-token fallback, clipboard fidelity and 320px no-overflow.

## Workflow integration

- Add both exact E2E paths to the existing Main Chromium Verify command and Main/API Studio ownership self-check.
- Add one combined 320px screenshot artifact to the existing Main lane.
- Audited `actions/upload-artifact@v7.0.0` inventory increases from 28 to 29. No new workflow, job, runner or Playwright lane.
- Require exact-head CI and Verify, including aggregate gate success, before squash merge; then check post-merge Main CI/Verify.

## Boundaries

Only two E2E specs, the existing Verify selection, ownership/action inventories and SEO engineering records. No application runtime, page copy, title/H1/meta, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or Production setting changes. S1′ editorial freeze remains active. No Production deployment, AdSense action, paid service or spend.
