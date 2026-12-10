# P1 browser acceptance — Favicon and QR generator family

Date: 2026-12-10

## Existing canonical routes

- `/favicon-generator/`
- `/qrcode-generator/`
- `/wifi-qrcode-generator/`

No page, guide or URL was added. The P1 label is repository execution sequencing metadata only; it is not search-volume, ranking, traffic or commercial evidence.

## Product contracts under test

- **Favicon Generator:** accepts browser-decodable image input, center-crops non-square sources, exports multi-entry ICO (16/32/48px), a 180px Apple touch icon, a 512px PNG, configurable transparent/white background and an HTML snippet.
- **QR Code Generator:** encodes user-provided text/URLs, supports color and error-correction settings and downloads a 1024px PNG.
- **WiFi QR Code Generator:** supports WPA/WEP, open and WPA2-EAP modes, hidden SSID and EAP fields. Generated QR data contains the supplied network configuration; users should not share it publicly.

The tests validate real output bytes and dimensions, not only button visibility. Browser-local generation assertions do not imply all DigDevBox tools are offline.

## Browser acceptance

- Favicon: ICO header/count/entry dimensions, embedded PNG payload, separate icon dimensions, transparent-versus-white pixels and HTML snippet.
- QR Code: live refresh after edits, valid 1024×1024 PNG download and no API Relay request during generation.
- WiFi QR: WPA/open/EAP transitions, hidden SSID changes, stale-output clearing, PNG validity and no API Relay request.
- All routes: 320px and 390px no-horizontal-overflow checks; one grouped 320px responsive screenshot artifact.
- The browser drawer is set to collapsed in the isolated test origin before navigation; tests wait for zero sidebar width and hidden overlay before capture. This is deterministic test setup, not a change to Production navigation preferences.

## Final exact-head validation and integration

- PR [#499](https://github.com/yqh-core/dev-tools/pull/499) was squash-merged to Main as `09b7df0a5c4ec1b6490fa945ad1b27e37f7f70e6`.
- Final tested PR head: `4ab64b49c50414fbe6861e198370c0e6a8800b29`; base Main: `82c4a10be19cb5e7d016754eaaaeb5fb1723b61c`.
- Exact-head CI [#48535648615](https://github.com/yqh-core/dev-tools/actions/runs/48535648615): SUCCESS.
- Independent Verify [#48535648610](https://github.com/yqh-core/dev-tools/actions/runs/48535648610): SUCCESS; **387 Chromium tests passed / 0 failed**, artifact integrity check succeeded and aggregate build succeeded.
- Screenshot artifact #16402690101, `favicon-qr-wifi-generators-responsive`, SHA-256 `826d68a2e19ed622d4957f82cc3453cf9685228ac68e1bdbd500185d9fe80484`. ZIP integrity passed and it contains exactly three 320×844 PNGs.
- Manual screenshot review confirmed the mobile navigation drawer and consent-choice overlay are absent and first-screen tool content is no longer obscured. The ZIP digest returned by GitHub exactly matched the downloaded file SHA-256.
- Post-merge Main CI [#48537556860](https://github.com/yqh-core/dev-tools/actions/runs/48537556860) and Verify [#48537556854](https://github.com/yqh-core/dev-tools/actions/runs/48537556854): SUCCESS. The classifier skipped app-specific validation lanes for this test/docs/control-plane-only tree; Verify's required aggregate build passed.

## Earlier attempts — historical only

- Previous head `8bf807c1` passed CI #48532605837 and Verify #48532605775, but visual review of artifact #16400247539 found the drawer partially open. That artifact was rejected as final screenshot evidence.
- Initial current-Main head `c34294bc` passed CI #48529850495 and Verify #48529848603, but artifact #16399312772 (SHA-256 `6bee7f2138d604840f59a7b7c8d37a750ff299f300546b24123c9d98f2f50a83`) included consent-choice overlays and mid-scroll capture states.
- Neither historical screenshot set was accepted as final. The corrected exact-head run and artifact above supersede them.

## Protected boundaries

No protected page copy, title/H1/description, keyword map, guide, route, canonical, robots, Sitemap, locale, Production consent configuration, DNS/Cloudflare settings, AdSense action, paid spend or Production deployment changed. No traffic, GSC, GA4, ranking or search-performance data was accessed. S1′ editorial freeze remains active.

## Next route sequence

Continue with existing routes only: `/html-entities/`, `/base-converter/`, then `/html-wysiwyg-editor/`. See [next three-tool acceptance plan](acceptance-2026-12-10-html-entities-base-wysiwyg.md).
