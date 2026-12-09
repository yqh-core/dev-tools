# Temperature Converter + PX to REM Converter — browser acceptance record

Date: 2026-12-09
Baseline Main: `d3f7a5d4e81a79178dccf457309d8e2b760e450b`
Routes: `/temperature-converter/`, `/px-rem-converter/`
Status: PORTED TO CURRENT MAIN; EXACT-HEAD CI AND VERIFY PENDING

## Why these routes

Both canonical tool routes already exist and are mapped to P1 in the keyword registry. That priority is project sequencing only; search volume, ranking probability and traffic forecasts remain N/A. This batch adds browser evidence for real existing tasks without creating URLs or changing protected editorial content.

## Temperature Converter — source contract

Source: `src/tools/temperature-converter/temperature-converter.vue` and `temperature-converter.models.ts`.
- Eight temperature scales: Kelvin, Celsius, Fahrenheit, Rankine, Delisle, Newton, Réaumur and Rømer.
- Editing any scale recalculates the other seven through Kelvin as the shared base.
- Values are rounded to two decimal places with `toFixed(2)` semantics converted back to numbers. At the 100°C reference, the expected Fahrenheit display is exactly 212, not a truncated 211.99.
- Browser checks cover the 100°C reference, a 32°F reverse-source update, 320px/390px layout and absence of API relay calls.

## PX to REM Converter — source contract

Source: `src/tools/px-rem-converter/px-rem-converter.vue`.
- Converts batches in either direction using a configurable root font size (default 16px) and 0–10 decimal places (default 4).
- Splits input on whitespace, ASCII/full-width commas, semicolons and newlines. It strips non-numeric characters from each token; unparseable tokens render an em dash.
- Tests use px values for px→rem and rem values for rem→px. They do not claim mixed-unit semantic inference, CSS parsing or support for arbitrary CSS expressions.
- Browser acceptance covers multiple values/separators, custom root size, decimal precision, reverse conversion, invalid-token fallback, clipboard fidelity and 320px no-overflow.
- The reverse-direction control is selected by its actual accessible button name, `rem → px`; a prior test-id lookup timed out because the CButtonsSelect component does not expose that test-id as a reliable DOM selector.

## Workflow integration

- Add both exact E2E paths to the existing Main Chromium Verify command and Main/API Studio validation-ownership self-check.
- Add one combined 320px screenshot artifact to the existing Main lane.
- Audited `actions/upload-artifact@v7.0.0` inventory increases from 29 to 30. No new workflow, job, runner or Playwright lane.
- Require exact-head CI and independent Verify, including aggregate gate success, before squash merge; then inspect post-merge Main CI/Verify.

## Boundaries

Only two E2E specs, the existing Verify selection, ownership/action inventories and SEO engineering records. No application runtime, page copy, title/H1/meta, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or Production setting changes. S1′ editorial freeze remains active. No Production deployment, AdSense action, paid service or spend.
