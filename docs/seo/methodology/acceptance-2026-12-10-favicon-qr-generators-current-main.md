# P1 browser acceptance — Favicon and QR generator family (current-Main rebase)

Date: 2026-12-10
Base Main: `82c4a10be19cb5e7d016754eaaaeb5fb1723b61c`
Branch: `test/seo-p1-favicon-qr-wifi-generators-current-main-2026-12-10b`

## Existing canonical routes

- `/favicon-generator/`
- `/qrcode-generator/`
- `/wifi-qrcode-generator/`

No page, guide or URL is added. The P1 label comes from the repository execution map and is sequencing metadata only; it is not search-volume, ranking, traffic or commercial evidence.

## Product contracts under test

- **Favicon Generator:** accepts browser-decodable image input, center-crops non-square sources, exports a multi-entry ICO (16/32/48px), 180px Apple touch icon, 512px PNG, configurable transparent/white background and an HTML snippet.
- **QR Code Generator:** encodes user-provided text/URLs, supports color/error-correction settings and downloads a 1024px PNG.
- **WiFi QR Code Generator:** supports WPA/WEP, open and WPA2-EAP modes, hidden SSID and EAP fields. A generated QR contains the supplied network configuration; users should not share it publicly.

The test suite verifies real output bytes and dimensions, not only button visibility. Browser-local generation assertions do not imply all DigDevBox tools are offline.

## Browser acceptance

- Favicon: validates ICO header/count/entry dimensions, embedded PNG payload, separate icon dimensions, transparent-versus-white pixels and the HTML snippet.
- QR Code: checks live QR refresh after edits, valid 1024×1024 PNG download and absence of API Relay requests during generation.
- WiFi QR: checks WPA/open/EAP transitions, hidden SSID changes, stale-output clearing, PNG validity and no API Relay request.
- All three routes: 320px and 390px no-horizontal-overflow checks; one grouped 320px browser screenshot artifact.

The specs are wired into the existing Main Chromium Verify lane, existing workflow-validation ownership self-check and existing screenshot upload inventory. No new workflow, job, runner, browser project or dependency is added.

## Rebase and validation status

The earlier branch tested these same three specs on Main `411aa720be786f3abc7250c31c969f2c3027a9d1`:
- CI #48517315805: SUCCESS.
- Verify #48517315873: SUCCESS, 373 passed / 0 failed.
- The three 320×844 screenshots were inspected in artifact #16388404739 (ZIP SHA-256 `b4400621becae2240dd28beb0bd56f4ab3697c534c7e2fbc6dd98625765e518a`).

That evidence is retained as historical test-design validation only. The old branch was one commit behind after PR #496 merged, so this branch re-applies the same test source and wiring on current Main `82c4a10`. Fresh exact-head CI, full Verify, artifact inspection and the aggregate gate are required; old checks are not reused.

## Protected boundaries

No product runtime/UI source, page copy, title/H1/description, keyword map, route, guide, canonical, robots, Sitemap, locale or consent implementation changes. No Search Console, GA4, traffic, ranking or search-performance data is accessed. No Production deployment, DNS/Cloudflare setting, AdSense action or paid spend is included. S1′ editorial freeze remains active.

## Screenshot artifact review and deterministic capture refinement — 2026-12-10

Initial current-Main run on `c34294bcfe2c4234e897ac35916b6177133bd6fb` completed:
- CI #48529850495: SUCCESS.
- Verify #48529848603: SUCCESS; Main Chromium validation, artifact-integrity validation and aggregate gate completed successfully.
- Grouped artifact #16399312772 ZIP SHA-256: `6bee7f2138d604840f59a7b7c8d37a750ff299f300546b24123c9d98f2f50a83`; ZIP integrity and all three 320×844 PNG members were inspected.

Manual image review found capture-quality issues despite green assertions: Favicon and WiFi QR screenshots included the optional analytics choice overlay; QR screenshot showed the inner scroll container at the generated-output region rather than the top of the tool page.

The current test revision sets `digdevbox.analytics-consent.v1 = rejected` in the isolated browser context before navigation and resets window/scroll-container positions before screenshot capture. User journeys and real-output assertions remain unchanged. This is not a Production consent-default change.

These edits create a new exact head; the `c34294bc` runs remain historical validation. Require fresh exact-head CI, Verify, ZIP review and aggregate gate before acceptance.

## Next route sequence

After this browser cohort closes, process the existing routes in order: `/html-entities/`, `/base-converter/`, `/html-wysiwyg-editor/`. Preserve capability and title locks; no new URL or guide is authorized.

