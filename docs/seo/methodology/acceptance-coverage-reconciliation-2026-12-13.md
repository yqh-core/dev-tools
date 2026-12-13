# Existing-tool E2E coverage reconciliation — 2026-12-13

**Repository:** `yqh-core/dev-tools`  
**Current Main:** `f426e0796ec62eec104bea11f0bebc962ec5248d`  
**Application-code baseline at PR #531 merge:** `18d33b95a851f132f9f243170ff2de72704fa21c`  
**Method:** recursive Git tree inventory, exact workflow-file inclusion checks and read-only inspection of existing browser specs. No test, workflow, product or Production change was made by this audit.

## Verified coverage wiring

The current source tree contains **121 tool directories** with an `index.ts` entry. **92 tool directories have a local Playwright E2E spec**, and the 92 corresponding spec files are all present in the existing Main `verify.yml` Chromium command and the `workflow-validation-ownership.check.mjs` contract. There are **zero local E2E spec files missing from either list**.

This was checked on the PR #527 exact candidate tree `55a4e0abb12cf08f0c501557b83ce6dd2916f118`, which contains the same 92-spec inventory and wiring. Its exact Verify run [#48989992975](https://github.com/yqh-core/dev-tools/actions/runs/48989992975) completed SUCCESS; both the `main-validation` job and the full targeted Chromium E2E step completed SUCCESS. The exact-head CI run [#48989992984](https://github.com/yqh-core/dev-tools/actions/runs/48989992984) also completed SUCCESS.

PR #527 subsequently merged as `f11f7fa1c98e738797ece80626696c16b51d154a`; PR #529 merged as `18d33b95a851f132f9f243170ff2de72704fa21c`; PR #531 then added documentation only as `f426e0796ec62eec104bea11f0bebc962ec5248d`. The PR #531 tree comparison confirms its changes are limited to three SEO documentation files. The six-route acceptance inventory below is therefore not a pending implementation queue and should not be duplicated.

## Six-route queue reconciled as complete

All six pre-existing route specs are present, wired into Verify and the ownership guard, and were included in the successful PR #527 exact-head Chromium cohort:

| Existing route | Source-backed browser assertions |
|---|---|
| `/color-converter/` | Protected title; CSS-name conversion to HEX/RGB/HSL/HWB/CMYK/LCH; edits propagate between formats; invalid-input feedback/recovery; 320px overflow. |
| `/json-to-csv/` | JSON5 object-array conversion; malformed/root/item-shape errors; RFC 4180 quoting/newlines; CSV download; 320px overflow. |
| `/json-to-yaml-converter/` | Nested JSON and JSON5 conversion; invalid-input recovery; clearing output; 320px overflow. |
| `/list-converter/` | Default ordering; ascending/descending controls; reverse/sort interaction; trim/dedupe/wrappers/line breaks; 320px control fit. |
| `/text-to-binary/` | ASCII round trip; rejects non-ASCII input; rejects out-of-range and incomplete byte groups; recovery; 320px overflow. |
| `/text-to-unicode/` | Legacy UTF-16 HTML numeric-reference behavior; Unicode scalar code points for CJK/emoji; mixed/custom separators; out-of-range handling; 320px overflow. |

The former backlog wording that calls these six routes “next” or “pending” is superseded. Do not create a duplicate cohort, additional workflow, job, runner or Playwright project for them.

## Remaining source-inventory candidates — not yet confirmed coverage gaps

A directory-level inventory finds 29 tool folders without their own same-folder E2E spec. Three PDF siblings are exercised from the shared `src/tools/pdf-merge/pdf-tools.e2e.spec.ts` suite (`/pdf-split/`, `/pdf-compress/`, `/pdf-watermark/`). The other 26 folders below are **candidate audit targets only**. Their absence of a same-folder spec does not prove they are untested elsewhere, defective or commercially important.

- `ascii-table`, `ascii-text-drawer`, `benchmark-builder`, `bip39-generator`, `camera-recorder`, `chronometer`, `device-information`, `email-normalizer`, `emoji-picker`, `encryption`, `fullwidth-converter`, `hash-text`, `json-minify`, `json-to-code`, `json-to-xml`, `keycode-info`, `linux-commands`, `lorem-ipsum-generator`, `mac-address-lookup`, `morse-code-converter`, `random-port-generator`, `reaction-time-test`, `roman-numeral-converter`, `string-obfuscator`, `text-to-nato-alphabet`, `today-in-history`.

### Next small acceptance cohort proposed from source review

1. **Hash Text** — it already has service unit tests but no route E2E. Add browser checks for known MD5/SHA-256 vectors, Hex/Base64/Base64URL/Binary encoding, Hex-only letter-case behavior and the existing 16-character MD5 convention. Do not persist synthetic input or output in screenshots/artifacts; verify the browser flow remains local.
2. **JSON Minify** — no local unit/E2E spec. Cover JSON5-compatible input, compact output, invalid-input feedback/recovery, clearing and download behavior using the existing canonical route.
3. **JSON to XML** — no local unit/E2E spec. Cover nested values, attributes, arrays and XML escaping; verify malformed-input feedback and download behavior. Assert actual serializer output only after confirming the fixture against the pinned `xml-js` implementation.

This is a source-backed product-quality proposal, not a traffic-derived priority or permission to edit protected page copy, keyword maps, route metadata or indexation policy. Reuse the existing Main Verify Chromium lane and artifact approach; do not create new infrastructure.

## Validation and operating boundaries

- This document records source inventory and the historical exact-head run above. **No test was run during the 2026-12-13 audit.**
- Current Main `f426e079...` is a documentation-only child of `18d33b95...`; the latest docs-only Verify run skipped Main product validation by design. Do not describe that run as a fresh 92-spec execution.
- The last owner-reported Actions Billing Overview showed included compute usage at **$12.00 / $12.00**, five budget caps at **$0 / “Usage blocked”** (Actions AI Credit SKUs, Codespaces, Packages, Actions and Git LFS), and an earlier job-start message about failed recent account payment or a required spending-limit change. The snapshot projected the included-usage reset near **2027-01-01**. This is owner-reported historical state, not a newly fetched live account reading.
- Do not manually re-dispatch, re-run or poll blocked CI/Verify jobs to see whether billing has changed. Read-only inspection of existing run results is allowed. Resume one consolidated exact-head validation only after the owner confirms the billing/account block is resolved.
- No traffic, GSC, GA4, Bing, rank tracking, search-performance or analytics data was accessed. No Production deployment, AdSense action, consent mutation, payment/storage implementation, DNS/Cloudflare setting change or S1′ copy/route/indexation change was made.
