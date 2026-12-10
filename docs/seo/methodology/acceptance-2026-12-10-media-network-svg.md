# Consolidated P2 acceptance — image, network and SVG tools

Date: 2026-12-10  
Repository: `yqh-core/dev-tools`  
Base application Main: `74cdc2f418e616db3783e18cdb57e247d3108cb3`  
Scope: six existing canonical routes; no new URL, Guide or keyword-map promotion.

## Image Resize — `/image-resize/`
- Keep aspect-ratio locking and independent width/height controls truthful.
- Stack dimension controls at narrow widths.
- Browser acceptance creates a real 40×20 PNG fixture in Chromium, checks a 2:1 resize to 80×40, verifies preview dimensions and download filename, and checks JPEG quality/output naming.

## Image Crop — `/image-crop/`
- Measure the actual card content width, not a guessed viewport-minus-sidebar width; observe container changes and disconnect the observer on unmount.
- Browser acceptance validates square-ratio crop, pointer movement, original-pixel output, download dimensions and a 1200×600 input at 320px.

## Image Color Picker — `/image-color-picker/`
- Wait for Vue to render the conditional canvas before drawing the decoded image; sample the canvas that received the pointer event and map coordinates to its content box rather than the bordered rectangle.
- Browser acceptance checks a known pixel in the 40×20 canvas, exact HEX/RGB/HSL and coordinates, touch behavior, clipboard fidelity and 320px fit.

## IPv4 Address Converter — `/ipv4-address-converter/`
- Render fixed-width eight-character uppercase hexadecimal output and pass the actual validation object to the shared input component so invalid-input feedback appears. Clear stale output on invalid input.
- Browser acceptance checks exact decimal, hexadecimal, binary and full/compressed IPv4-mapped IPv6 values; invalid-input feedback and recovery; and 320px fit.

## MAC Address Generator — `/mac-address-generator/`
- Preserve existing route and output semantics. Tests cover six-byte generation, batch count, prefix, case and separator controls, invalid-prefix feedback/recovery, clipboard and 320px fit. Generated addresses are random; no OUI allocation, global uniqueness or device availability is claimed.

## SVG Placeholder Generator — `/svg-placeholder-generator/`
- Escape ampersand, less-than and greater-than characters in user text before inserting it into the SVG XML text node. The corrected SVG string is reused by the visible source, Base64 data URL, preview, copy and download.
- Browser acceptance supplies a literal containing closing tags, a script-shaped string and XML-reserved characters; parses the SVG as XML; verifies exact text-node content, no child elements and no script nodes; checks rendered dimensions and downloaded bytes; and captures a 320px screenshot.

## Shared validation and release boundary
- All six specs use the existing Main Chromium Verify job, path ownership guard and existing artifact upload mechanism. No new runner, workflow, job or Playwright project is added.
- No title, H1, description, FAQ, examples, protected body copy, route, keyword map, canonical, robots, Sitemap, locale, consent or tracking change is included.
- Exact-head CI, independent Verify, screenshots and artifact validation are required. Preview checks are not Production deployment evidence.
- This batch changes runtime code. It remains RELEASE-HELD: do not merge to Main or publish to Production while the separate Production-release gate is closed.
- No traffic, GSC, GA4, Bing, ranking, search-performance or analytics data was queried. No AdSense action, DNS/Cloudflare setting or paid spend was performed.
