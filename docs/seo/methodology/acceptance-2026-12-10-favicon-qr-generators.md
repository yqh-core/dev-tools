# Favicon and QR generator family — P1 browser acceptance

Date: 2026-12-10  
Existing canonical routes only: `/favicon-generator/`, `/qrcode-generator/`, `/wifi-qrcode-generator/`  
Priority source: existing `src/seo/keyword-map.ts` P1 entries. Priority is repository sequencing metadata, not search volume, rankings or commercial demand.

## Verified product contracts

- **Favicon Generator:** accepts a browser-decodable image, center-crops non-square sources to a square, exports `favicon.ico` with 16/32/48px entries, separate 180px Apple touch and 512px PNG icons, supports transparent or white background, and provides an HTML snippet.
- **QR Code Generator:** encodes entered text or URLs into a static QR image, supports foreground/background colors and four error-correction levels, and downloads a 1024px PNG.
- **WiFi QR Code Generator:** encodes WPA/WEP, open-network and WPA2-EAP configurations, including hidden SSID and EAP identity/phase-2 choices, into a QR image; the PNG contains the supplied network configuration.

These contracts are read from the current Vue/service source and locale metadata. No additional capability is inferred. WiFi QR payloads contain the entered credentials; users should avoid sharing such QR images publicly. The browser-local generator checks below do not imply that every DigDevBox tool is offline.

## Browser acceptance

- Favicon: generation remains disabled before upload; generated ICO header/count/entry dimensions and embedded PNG data are parsed; separate PNG exports are inspected for exact dimensions; browser-canvas pixel checks verify transparent versus white background behavior; the output HTML snippet is present.
- QR Code: the rendered QR changes after text/URL edits; the downloaded file is a valid 1024×1024 PNG; no API relay request is made by generation.
- WiFi QR: WPA, open-network and WPA2-EAP states produce refreshed QR images; changing hidden-SSID state updates the QR; clearing the SSID removes stale output; downloaded PNG structure is verified; no API relay request is made.
- All three routes are checked at 320px and 390px, with one grouped 320px screenshot artifact.

The tests reuse the existing Main Chromium Verify lane, existing path-ownership guard and existing artifact inventory. No new workflow, job, runner or Playwright project is introduced.

## SEO and release boundary

No new URL, guide, keyword-map record, page title, H1, description, page copy, canonical, robots, Sitemap, locale or consent behavior is changed. Existing S1′ editorial freeze remains intact. Browser tests do not claim indexing, rankings, traffic or revenue. No Search Console, GA4, analytics, traffic or search-performance data is accessed. No Production deployment, DNS/Cloudflare configuration change, AdSense action or paid spend is included.

## Status

- Source-backed test specs and workflow ownership/artifact wiring are prepared on a branch from Main `411aa720be786f3abc7250c31c969f2c3027a9d1`.
- A draft PR is opened from this branch; exact-head CI/Verify and browser artifacts are pending.
- Production remains unchanged.


## Exact-head test correction — 2026-12-10

- First exact-head run on `29062031f00fb977e3a5d69f7c7227e7329b69a5`: CI succeeded; independent Verify completed **372 passed / 1 failed**.
- The sole failure was the searchable EAP method selector assertion. Searching for `PEAP` returned the related valid options `LEAP`, `TEAP` and `PEAP`; the test incorrectly required the complete result list to contain only `PEAP`.
- Source review of `src/tools/wifi-qr-code-generator/useQRCode.ts` confirms those are legitimate entries in the existing EAP method list and `PEAP` is a supported method. No product defect was established.
- Corrected the browser helper to assert one exact `PEAP` option and click that option, while retaining subsequent selected-value, generated QR, PNG download, no-relay and responsive assertions.
- Product source and public copy remain unchanged. Fresh exact-head CI/Verify, all three screenshots, artifact integrity and aggregate-gate success are still required before acceptance.
