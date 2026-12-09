# XML Formatter — browser acceptance record

Date: 2026-12-09  
Baseline Main: 713064c87a4f0958c7d9090754d74a3f132a1a96  
Canonical route: /xml-formatter/  
Status: REAPPLIED TO CURRENT MAINLINE / FRESH EXACT-HEAD CI AND VERIFY REQUIRED

## Why this route

The XML Formatter page already exists and uses the shared isValidXML helper corrected by PR #473. A dedicated E2E spec already existed, but it was not registered in the Main Verify Chromium command or exact Main/API ownership list. Its title test also expected an outdated value, despite the current source-locked/locale title already being XML Formatter — Beautify, Validate and Minify XML.

This batch changes the test expectation, not the public title or page metadata.

## Verified source contract

- src/tools/xml-formatter/xml-formatter.vue uses isValidXML as its input validation rule and displays Provided XML is not valid. for malformed markup.
- The page supports beautify and minify modes; its existing happy-path E2E test verifies formatting and repeated child elements.
- src/tools/xml-formatter/xml-formatter.service.test.ts covers mismatched closing tags, non-XML text, valid XML and the existing empty-input behavior.
- PR #473 made the shared validator use the same strict xml-js parser as XML-to-JSON conversion. The added browser regression checks that this shared behavior reaches the actual XML Formatter UI.

## Browser acceptance

1. Assert the exact current locked title, without changing the public title.
2. Retain the existing formatted-output / repeated-child regression.
3. Select Minify mode; verify tags are compacted to one line while meaningful element text remains intact.
4. Enter a mismatched closing tag; verify the input validation feedback; correct the input and verify the feedback clears and formatted output recovers.
5. At 320px, verify usable input/output, no document-level horizontal overflow, and capture a screenshot.

## First Verify failure and assertion correction

The first current-Main Verify run completed with 330 passed / 2 failed. Both failures were E2E expectation mismatches, not product/runtime defects:
- The rendered browser title includes the site's shared ` - DigDevBox` suffix. The locked page title itself remains unchanged; the test now asserts the complete rendered title.
- The output is rendered by the shared `TextareaCopyable` / `n-code` component. A malformed input correctly displays `Provided XML is not valid.`, but the code-rendering wrapper is not a literal empty DOM node, so `toBeEmpty()` was an invalid assertion. The test now verifies the validation feedback, then verifies the feedback clears and formatted output recovers after corrected XML. No validation rule or formatter behavior was weakened.

Fresh exact-head CI and Verify are required on the corrected commit; the earlier CI success does not validate this new head.

## Combined workflow integration with YAML Prettify

- Add the XML Formatter and YAML Prettify specs to the existing Main Chromium Verify lane.
- Register both exact paths in the existing Main/API Studio ownership guard.
- Use one combined artifact for the XML Formatter 320px screenshot and YAML Prettify 390px/320px screenshots.
- No new workflow, job, runner or Playwright lane.
- This refreshed branch is based on Main `713064c8`, which already includes PR #474 and its Case Converter / User Agent Parser artifact. The grouped XML/YAML artifact moves the audited action inventory from 27 to 28.

## Boundaries

Test selection, test assertions, one grouped screenshot artifact and SEO engineering documentation only. No application runtime, page copy, title/description, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or Production configuration change. S1' remains active. No Production publication/deployment, DNS/Cloudflare setting, AdSense action, paid service or spend.
