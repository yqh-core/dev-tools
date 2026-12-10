# P1 browser acceptance — Bcrypt, JSON Query Params and Git Memo

Date: 2026-12-10
Base Main: 09b7df0a5c4ec1b6490fa945ad1b27e37f7f70e6
Branch: test/seo-p1-bcrypt-json-get-git-current-main-2026-12-10

## Scope

Existing canonical routes only: /bcrypt/, /json-to-get-params/ and /git-memo/. All three are P1 / landed in the current keyword map. P1 is internal execution priority, not demand or ranking evidence.

## Source-verified behavior and limits

### Bcrypt Hash Generator & Checker

Uses the local bcryptjs@2.4.3 implementation through synchronous hashSync and compareSync. Browser tests use synthetic values and cost 4 only. The UI exposes salt count 0–100, while the pinned library's genSaltSync defaults zero to 10, clamps values below 4 to 4, and values above 31 to 31. The UI range is therefore inaccurate. No high-cost operation or real password is used in tests; range correction is recorded separately and protected copy remains unchanged.

### JSON to Query String Converter

Covers JSON to URL-encoded GET parameters, nested bracket paths, indexed arrays, full-URL query extraction, reverse parsing and plus-to-space decoding. Repeated identical query keys currently overwrite earlier values; this batch does not claim repeated-value preservation.

Reverse parsing previously assigned arbitrary bracket paths into ordinary objects. The implementation now rejects __proto__, prototype and constructor path segments before assignment, preventing inherited-prototype mutation from pasted query strings. An E2E regression checks that Object.prototype remains unchanged.

### Git Commands Cheat Sheet

Static Markdown reference, not an interactive Git client. Acceptance covers source headings, representative commands, the visible destructive git reset --hard warning, internal horizontal scrolling for long code blocks and 320px mobile fit.

## Validation wiring

Three Playwright specs are added to the existing Main Chromium Verify command and existing ownership guard. One grouped artifact bcrypt-json-get-params-git-memo-responsive captures one real 320×844 screenshot per route. Audited actions/upload-artifact@v7.0.0 count changes 33 → 34. No new workflow, job, runner, browser project or dependency.

## Guardrails

No URL, guide, keyword-map row, protected public copy/title/metadata, canonical, robots, Sitemap, locale, consent/analytics configuration, DNS/Cloudflare, AdSense action, paid spend or Production deployment. No traffic, GSC, GA4, rankings, search-volume or search-performance data accessed. S1′ freeze remains active.
