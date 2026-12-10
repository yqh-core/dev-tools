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

## Completion evidence — 2026-12-10

- PR [#498](https://github.com/yqh-core/dev-tools/pull/498); tested code head `d91f5d126131c491987124227c407c08783c4c47`; base Main `411aa720be786f3abc7250c31c969f2c3027a9d1`.
- Exact-head CI [#48517315805](https://github.com/yqh-core/dev-tools/actions/runs/48517315805): **SUCCESS**.
- Exact-head independent Verify [#48517315873](https://github.com/yqh-core/dev-tools/actions/runs/48517315873): **SUCCESS**; full Main Chromium regression **373 passed / 0 failed**. Main build, SEO/example self-checks, CJK/Chromium setup, screenshot upload, artifact integrity checks and aggregate gate all passed.
- Screenshot artifact `favicon-qr-wifi-generators-responsive`, artifact ID `16388404739`, size 149,675 bytes. Exactly three PNGs were inspected: Favicon, QR and WiFi QR, each 320×844. Archive SHA-256: `b4400621becae2240dd28beb0bd56f4ab3697c534c7e2fbc6dd98625765e518a`.
- Tests also checked 390px viewport fit and found no horizontal overflow. Visual review noted a 320px readability follow-up: WiFi EAP/SSID labels wrap tightly; the privacy-choice panel is visible on first load while consent is undecided. These are not generation/download failures and do not invalidate the no-overflow gate; they should be addressed in a separate responsive polish batch.
- No runtime product/UI source, public copy, metadata, URL, guide, keyword map, canonical, robots, Sitemap, locale or consent implementation changed. No deployment, paid spend, analytics change or search/traffic data access occurred.

## Exact-head test correction — 2026-12-10

- First exact-head run on `29062031f00fb977e3a5d69f7c7227e7329b69a5`: CI succeeded; independent Verify completed **372 passed / 1 failed**.
- The sole failure was the searchable EAP method selector assertion. Searching for `PEAP` returned the related valid options `LEAP`, `TEAP` and `PEAP`; the test incorrectly required the complete result list to contain only `PEAP`.
- Source review of `src/tools/wifi-qr-code-generator/useQRCode.ts` confirms those are legitimate entries in the existing EAP method list and `PEAP` is a supported method. No product defect was established.
- Corrected the browser helper to assert one exact `PEAP` option and click that option, while retaining subsequent selected-value, generated QR, PNG download, no-relay and responsive assertions.
- Product source and public copy remain unchanged. The corrected exact-head checks are now complete: CI/Verify succeeded, all three screenshots were uploaded and inspected, artifact integrity passed, and the aggregate gate succeeded.


## Reconciliation to current Main — 2026-12-10

PR #496 has since been integrated as Main commit `82c4a10be19cb5e7d016754eaaaeb5fb1723b61c`, with its OTP, Password Strength and IBAN specs, artifact inventory and ownership checks. PR #498 is being forward-reconciled to that Main so both existing-route cohorts coexist in the same Verify suite. The earlier #498 exact-head checks recorded above were successful on the previous base; the reconciled union requires fresh exact-head CI and independent Verify before merge. The combined action artifact inventory is expected to contain 33 `actions/upload-artifact@v7.0.0` references.

The final pre-rebase screenshot artifact is ID `16398092896`, three 320×844 PNGs, ZIP SHA-256 `09120dfc49d862e1dc8d645d0c2d114154f89229b8e2cdeec6f9ef72f76a2ff8`. Visual review found a shared 320px navigation/content overlap, an undecided consent panel covering some first-screen content, and tightly wrapped WiFi labels. These are follow-up layout concerns, not failed QR generation checks. Consent remains user-controlled; no analytics behavior is weakened.
