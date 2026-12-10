# Image Resize, Image Crop and Image Color Picker — browser acceptance record

Date: 2026-12-09
Baseline Main: `6cb303fcfb94b446d03111fb94a075476a84c3f9`
Existing routes: `/image-resize/`, `/image-crop/`, `/image-color-picker/`
Status: REBASED ON CURRENT MAIN; EXACT-HEAD CI AND VERIFY PENDING

## Why these routes

These are already implemented canonical tool routes. This batch adds reproducible browser evidence for their real workflows; it does not add routes, change keyword-map priorities, or claim search volume, rankings or traffic forecasts.

## Shared test fixture

Each spec creates its PNG fixture inside the browser using a canvas, with a red left half and green right half. The standard interaction cases use 40×20 pixels; the narrow-screen Image Crop case uses 1200×600 pixels so a negative or clipped preview width cannot be hidden by a tiny source image. The resulting Blob bytes are passed to the existing file input. This avoids external network/image fixtures and avoids adding binary files to the repository.

The shared image I/O implementation uses `createImageBitmap`, canvas drawing and `canvas.toBlob`. Input decoding accepts PNG, JPEG, WebP, BMP and GIF. Export options are probed at runtime from PNG, JPEG and WebP candidates; unsupported encoders are not offered. Tests assert the supported Chromium formats they actually exercise and the download extension returned by the application.

## Image Resize — source contract

Source: `src/tools/image-resize/image-resize.vue` and `src/lib/image-io.ts`.
- Upload records the file name, byte size and natural dimensions, then initializes target dimensions from the source.
- Aspect locking updates the other dimension when width or height changes. The UI bounds each target dimension to 1–8000.
- JPEG and WebP expose a quality control; PNG does not.
- The result preview and download name use the actual canvas dimensions and actual encoded MIME type, not the requested format if the browser were to fall back.
- Browser acceptance checks locked 2:1 resizing, independent dimensions with lock disabled, JPEG quality availability, preview dimensions, truthful download names and 320px no-overflow.

## Image Crop — source contract

Source: `src/tools/image-crop/image-crop.vue`.
- Available ratios are free, 1:1, 4:3, 3:2, 16:9 and original.
- Selection coordinates are converted from displayed coordinates back to source-image pixels. The crop operation draws directly from the original image bitmap into a result canvas.
- The selection supports pointer-based movement and four corner handles. Browser acceptance exercises 1:1 selection, movement of the crop rectangle, result dimensions and download name.
- The prior responsive display-width calculation used `window.innerWidth - 340`, which becomes negative at 320px. A narrow source-backed correction now measures the actual `.c-card` content width after subtracting its computed horizontal padding, clamps the result to 1–640px, and observes card resizes. The E2E fixture is 1200×600 at 320px so this cannot be hidden by a tiny 40×20 source image.

## Image Color Picker — source contract

Source: `src/tools/image-color-picker/image-color-picker.vue`.
- After upload, the component waits for the conditional canvas to render before drawing the decoded bitmap.
- A click samples exactly one source pixel via `getImageData(x, y, 1, 1)`; it is not an average of surrounding pixels.
- HEX is uppercase; RGB uses the `rgb(r, g, b)` representation; HSL hue, saturation and lightness are rounded to whole numbers.
- Browser acceptance clicks a known green pixel at source coordinate (25, 5), checks `#00FF00`, `rgb(0, 255, 0)`, `hsl(120, 100%, 50%)`, verifies the reported source coordinate, and reads back the copied HEX.

## Workflow integration

- Add the three spec paths to the existing Main Chromium Verify command and Main/API Studio validation-ownership self-check.
- Add one combined responsive screenshot artifact for all three tools.
- Update the audited `actions/upload-artifact@v7.0.0` inventory by one. Reuse the existing Main runner and browser lane; do not add a new job, runner or Playwright lane.
- Require fresh exact-head CI and independent Verify, successful Main browser tests, artifact validation/upload, aggregate gate and clean GitHub mergeability before considering a squash merge.

## Boundaries

This batch includes browser specs, existing workflow wiring, ownership/action inventory, SEO engineering records, and one narrowly scoped Image Crop responsive runtime correction. It does not change public page copy, title/H1/meta, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or Production settings. S1′ editorial freeze remains active. No Production deployment, DNS/Cloudflare setting change, AdSense action, paid service or spend is included.


## 2026-12-10 correction — responsive crop sizing and exact UI interaction

The first exact-head Verify on the earlier branch passed CI/build/typecheck/SEO gates but ended with 359/363 Chromium tests passing. The failures exposed two separate issues:

- The three Naive UI select interactions and the number-input commit needed to target the inner selection control / blur the numeric field and wait for the rendered option, rather than assuming the outer wrapper and role locator were enough.
- The 320px crop test used a 40×20 fixture, which could not expose the source component's invalid narrow-screen width calculation. The actual component computed `window.innerWidth - 340`, producing a negative width at a 320px viewport.

The current branch corrects the interactions using the source component's accessible/native rendered controls. It also fixes the demonstrated crop sizing defect: the displayed width now comes from the actual `.c-card` content width after subtracting its measured padding, is clamped to 1–640px, and is observed with ResizeObserver. The export still crops directly from the original bitmap, preserving the original-pixel output dimensions.

New mobile acceptance uses a deterministic 1200×600 fixture at 320px, verifies that the stage occupies the available content width without horizontal overflow, and checks that the exported PNG remains 1200×600. This is a narrow responsive runtime correction, not a page-copy or SEO metadata change.

No route, title, H1, description, keyword map, canonical, robots, sitemap, locale, analytics/consent, DNS/Cloudflare/Pages/Worker setting or AdSense action is changed. Production deployment is not performed by this PR.


## 2026-12-10 follow-up — first exact-head Chromium result and corrective changes

Exact-head CI for PR #484 passed. Independent Verify reached the full 363-test Chromium suite: **361 passed / 2 failed**. The responsive crop test passed with a 1200×600 source at 320px, and the crop screenshot artifact was uploaded. The two remaining failures were source-backed interaction defects:
- Image Color Picker's result remained empty after a canvas click at 320px. The handler was mouse-click-only, so it did not explicitly support the pointer/touch interaction path used on mobile. The picker now samples on `pointerdown`, retaining the same original-pixel coordinate mapping.
- Image Resize's dimension input was not visible/editable at 320px because the two-column dimension grid left insufficient width for its number controls. The control layout now stacks into one column at viewport widths ≤420px, keeps a two-column layout above that breakpoint, and gives each Naive UI number input the full available width.

The corresponding browser specs now require the resize controls to be visible at 320px before interacting, and use a viewport-relative real mouse click for the picker. Fresh exact-head CI, full Chromium Verify, screenshot artifact validation and aggregate gate are required again; the previous 361/363 run is not reused.


## 2026-12-10 third exact-head result — Color Picker touch path

Fresh head `c3c5fdccb534c0f5e2093f2aabd4826ca25fa530` completed CI successfully. Verify ran the full 363-case Chromium suite: **362 passed / 1 failed**. Crop (including the 1200×600 source at 320px) and Resize (visible stacked controls at 320px) passed. All screenshot upload steps succeeded; the artifact contained the Crop and Resize images. The only failure remained Image Color Picker: its canvas had the expected green pixel, but the selected-result panel remained empty after the browser pointer interaction.

The next correction removes the separately cached `ctx2d` reference from the sampling path. The event handler now resolves the current target canvas and reads its live 2D context; the canvas has both `pointerdown` and `click` bindings for touch and mouse compatibility. The 320px E2E now creates a real Playwright touch-enabled context and uses `touchscreen.tap`, rather than a desktop mouse event at a mobile viewport.

This is an explicit touch-path regression check, not an assertion relaxation. Fresh exact-head CI/Verify and artifact validation are required again; the 362/363 result is not reused.


## 2026-12-10 — current-Main rebase and touch regression follow-up

- Main after the separately validated documentation QA record merge: `2dcc633623cd6874a6b25881a327aea4ffc5dd12`.
- The former PR #484 head `838413f94eca34dca3ab0f1250eaabc56fbd3f56` was based on `6cb303fcfb94b446d03111fb94a075476a84c3f9`; compare against the then-current Main showed 24 commits ahead / 2 behind and a diverged history. It is not eligible for direct merge or reuse of its checks.
- Exact-head Verify `48355735091` completed 362/363 Chromium cases. Crop, Resize, screenshot uploads and the other selected browser cases passed; the sole failure was the Color Picker touch test. The canvas itself contained the expected green source pixel, but the result panel remained empty after a coordinate-based `page.touchscreen.tap`.
- The test now scrolls the canvas into view and uses locator-relative `canvas.tap({ position: { x: 25, y: 5 } })` in the same `hasTouch: true` context. This is a bounded test-targeting correction hypothesis until a fresh exact-head run confirms it; the regression is still TO_VERIFY.
- Product code carries the event-target/live-canvas context sampling path with pointerdown + click fallback. Image Crop retains its card-content-width responsive correction; Image Resize stacks dimension controls at narrow widths.
- The replacement branch is `seo/image-tools-acceptance-main-2026-12-10b`, created directly from current Main. Fresh exact-head CI and Verify are required; no prior checks are reused.

Boundary unchanged: no URL, title/H1/meta, page copy, keyword map, canonical, robots, Sitemap, locale, analytics/consent, Production publish/deploy, DNS, Cloudflare setting, AdSense action, paid service or spend.


## 2026-12-10 fourth exact-head result — border-aware touch coordinates

The current-head Verify ran all 363 Chromium tests: **362 passed / 1 failed**. The only failure was the 320px Color Picker touch case: a touch at the intended canvas-local pixel (25, 5) was reported as (25, 4). The result panel and color values were correct; only the y coordinate was shifted by one pixel.

Root cause: `getBoundingClientRect()` includes the canvas border, while the bitmap's drawable content starts inside that border. The previous coordinate transform treated the border as image pixels. The production fix now subtracts `clientLeft/clientTop` and scales against `clientWidth/clientHeight`, mapping pointer coordinates to the actual canvas content box. This is a correctness fix, not a relaxed assertion.

The same exact-head CI and full 363-case Verify must pass again, including screenshot artifact validation and aggregate gate. The previous 362/363 run is diagnostic evidence only.


## 2026-12-10 fifth exact-head result — locator border-box offset

Current head `75dead0acc3029c619dde39e2a93b34940560d13` completed all upload steps but independent Verify failed one Chromium assertion. The 320px Color Picker tap expected source coordinate `(25, 5)`; the component reported `(25, 4)`. Its current transform already subtracts `canvas.clientLeft/clientTop` and scales against the drawable client box. Playwright's `locator.tap({ position })`, however, interprets its position from the canvas border box. A test tap at `y=5` therefore landed at the first content coordinate below that point when the element has a top border.

The next spec revision derives `clientLeft/clientTop` from the real canvas element and offsets the tap position by those border insets. The assertion remains exact at the original source pixel `(25,5)`; no expected output is weakened and no product behavior is changed. This correction must be validated by fresh exact-head CI and full Verify before the image batch can close.


## 2026-12-10 sixth exact-head follow-up — single pointer sampling and Playwright padding-box target

Previous current-main head: `1421af05e7c3d39ac657daf9863d697b198fa412`.
- Exact-head CI [#48471570192](https://github.com/yqh-core/dev-tools/actions/runs/48471570192) passed. Verify [#48471569927](https://github.com/yqh-core/dev-tools/actions/runs/48471569927) ran the 363-case suite and failed one assertion: Color Picker reported `x=25 · y=4` instead of the fixture target `x=25 · y=5`; the green sample and color values were correct.
- Playwright's Locator.tap position is defined relative to the element's padding box, not its border box (official API: https://playwright.dev/docs/api/class-locator). The prior spec added `clientTop` to the requested position, which was not consistent with that API contract. The replacement test taps at the intended padding-box coordinate `(25, 5)`.
- The canvas had both `pointerdown` and `click` mapped to the same sampling handler. The current correction leaves the unified Pointer Events path as the single sampling entry point; pointerdown supports mouse, touch and pen, avoiding duplicate sampling from the synthesized click following a pointer gesture. The source still maps the event past the canvas border and into the drawable client box.
- The Image Crop 1200×600 responsive/export checks and Image Resize narrow-width controls passed on the prior head. The existing Main Chromium lane and grouped screenshot artifact remain unchanged.
- This is a corrective hypothesis until fresh exact-head CI, full Chromium Verify, artifact validation and aggregate gate pass. Prior green CI/failed Verify are not reused. No page copy, titles, H1/meta, route/keyword maps, canonical, robots, Sitemap, locale, analytics, consent or Production configuration changed.



## 2026-12-10 seventh exact-head result — mobile touch pixel-centre targeting

Replacement current-Main PR #491 head: f1908ccc7b09989ac231c97b2c08926558c96114.
- Exact-head CI #48476818882: SUCCESS.
- Exact-head Verify #48476818638: 362/363 Chromium cases passed; only Color Picker's 320px touch-coordinate assertion failed. The expected green pixel was sampled, but the displayed position was x=25, y=4 instead of x=25, y=5. Crop, Resize, grouped screenshot uploads, build and the rest of the selected browser suite passed.
- The prior test tapped at integer coordinate (25,5), the upper-left boundary of the target pixel. On the touch-enabled browser path that boundary can be quantized into the preceding row even while the sampled colour is green. The next regression tap targets the centre (25.5,5.5) of source pixel (25,5); the assertion remains exactly x=25, y=5, with the same expected #00FF00, rgb(0,255,0) and hsl(120,100%,50%). This is a test-input precision correction, not a relaxed expected result.
- The product handler remains on one Pointer Events path and maps from the canvas border to the drawable client box. No output-coordinate rounding or one-pixel tolerance is added.
- Fresh exact-head CI, independent full Chromium Verify, screenshot/artifact validation, aggregate gate and clean mergeability are required again.
