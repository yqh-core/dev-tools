# API Studio environment bar geometry — 2026-11-30

## Scope
PR #351, fix/api-studio-environment-entry-accessibility, improves the API Studio Environment manager entry and its panel relationship. The change is restricted to src/pages/ApiStudio.page.vue and its dedicated standalone product E2E suite.

## Screenshot diagnosis
The first exact Preview artifact (#15365499776, source SHA d525f1c) showed that increasing Manage from 28px to a 44px target made the Environment selector, Close action and 0 var(s) count collide at 320, 360 and 390px. The document still reported no horizontal overflow. This proves that documentElement.scrollWidth <= clientWidth alone is not a sufficient layout assertion.

The desktop 1440px layout was balanced. The API Studio product homepage passed the visual intent: specific task-oriented hero, single primary workspace action, secondary walkthrough action and a recognizable workspace preview. At 390px the copy and CTA reflow cleanly above the preview.

## Correction added to PR #351
- Keep the Environment label, selector and 44px action together in the first row at <=420px.
- Move the secondary variable count to a second row so it remains readable rather than being overlaid or clipped.
- Preserve existing selector, localStorage, environment selection, variable scopes, secret flags, request flow and Relay semantics.
- Add explicit geometry checks for intersecting sibling rectangles and controls escaping the Environment bar, both before and after panel expansion, at 320/360/390/1440px.
- Retain keyboard Space activation, aria-expanded, aria-controls, persistent panel ID/label and visible focus.

## Exact release status at handoff
- Latest feature branch head: 81c67391a70dbd17f84812f977f6c9cb4ebfddda.
- Exact-head CI #46406237760 and API Studio Verify #46406237662 were in progress; API Studio Pages Preview check #141805150870 was in progress.
- Earlier exact head d15e952 failed lint due to five formatting errors in the newly added test helper. Those style errors were corrected in the later head; only the later exact-head checks count.
- The new exact-head screenshot artifact has not yet been inspected. Once Verify completes, inspect fresh 320/360/390/1440 screenshots and read the geometry test result. Do not merge on the old artifact.
- API Studio Production smoke #46394553672 skipped the Production job on its docs/test-only trigger. After this product-source PR merges, verify that the API Studio source-change workflow produces an actual, successful custom-host Production smoke at https://apistudio.digdevbox.com. A Cloudflare branch Preview is not Production.

## Methodology update
The shared UX method now requires both:
1. page/viewport overflow checks; and
2. bounding-box intersection / parent-boundary checks for adjacent controls and metadata.

At narrow widths, secondary status text may move to a deliberate second row. Never hide metadata or shrink an essential action solely to retain a one-line toolbar.

## Next
Finish exact checks, inspect updated screenshots, merge only the accepted current head, and record exact Production SHA/run evidence. Then finish the remaining API Studio appearance/privacy entry-point review under portfolio Issue #340.
