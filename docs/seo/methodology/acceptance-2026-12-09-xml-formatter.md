# XML Formatter — browser acceptance record

Date: 2026-12-09  
Baseline Main: 5f025be1aa865ab97cc515f78cf6806b8c16210c  
Canonical route: /xml-formatter/  
Status: PREPARED on the same parked branch as YAML Prettify; PR #475 was closed without merge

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
3. Enter a mismatched closing tag; verify the input validation message and empty output; correct the input and verify recovery.
4. At 320px, verify usable input/output, no document-level horizontal overflow, and capture a screenshot.

## Combined workflow integration with YAML Prettify

- Add the XML Formatter and YAML Prettify specs to the existing Main Chromium Verify lane.
- Register both exact paths in the existing Main/API Studio ownership guard.
- Use one combined artifact for the XML Formatter 320px screenshot and YAML Prettify 390px/320px screenshots.
- No new workflow, job, runner or Playwright lane.
- The parked branch is based on Main 5f025be; its action inventory is 27. PR #474 adds its own screenshot artifact, so after #474 merges this combined batch must be reapplied to updated Main and the inventory must move 27 to 28.

## Boundaries

Test selection, test assertions, one grouped screenshot artifact and SEO engineering documentation only. No application runtime, page copy, title/description, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or Production configuration change. S1' remains active. No Production publication/deployment, DNS/Cloudflare setting, AdSense action, paid service or spend.
