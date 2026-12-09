# Image Resize, Image Crop and Image Color Picker — browser acceptance record

Date: 2026-12-09
Baseline Main: `b8cdc568ac8e501d68fd1eda1a8c90fbc0ce69aa`
Existing routes: `/image-resize/`, `/image-crop/`, `/image-color-picker/`
Status: IMPLEMENTED ON CURRENT-MAIN BRANCH; EXACT-HEAD CI AND VERIFY PENDING

## Why these routes

These are already implemented canonical tool routes. This batch adds reproducible browser evidence for their real workflows; it does not add routes, change keyword-map priorities, or claim search volume, rankings or traffic forecasts.

## Shared test fixture

Each spec creates a deterministic 40×20 PNG inside the browser using a canvas, with a red left half and green right half. The resulting Blob bytes are passed to the existing file input. This avoids external network/image fixtures and avoids adding binary files to the repository.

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
- The current responsive display-width calculation is `Math.min(640, window.innerWidth - 340)`. At narrow viewport widths this can produce a non-positive value. The 320px case is included as an explicit verification target; if it exposes a real usability defect, record it separately because this batch is test/workflow/docs only and does not authorize a Production runtime change.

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

This acceptance batch is limited to browser specs, existing workflow wiring, ownership/action inventory and SEO engineering records. It does not change application runtime, public page copy, title/H1/meta, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or Production settings. S1′ editorial freeze remains active. No Production deployment, DNS/Cloudflare setting change, AdSense action, paid service or spend is included.
