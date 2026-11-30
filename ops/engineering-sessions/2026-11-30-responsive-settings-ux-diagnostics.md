# Responsive settings UX diagnostics — 2026-11-30

## Main privacy dialog — PR #350

- Branch `test/consent-responsive-dialog-20261130`, current head at last reconciliation `5029da4bbe96862ce7c6de411fc2f2afae693b03`.
- Exact Verify #46392704371 passed; full CI #46392704335 remained active in the grouped E2E stage.
- Four viewport acceptance: 320/360/390/1440 prompt and preference dialog, no horizontal overflow, dialog in viewport, all three buttons ≥44px, screenshots, sequential Tab/Shift+Tab, Escape and focus restoration.
- Avoid depending on browser-specific Tab wrap from last dialog control to first. Test the explicit DOM sequential order (Accept → Reject → Close and reverse Shift+Tab) instead.
- No consent state/storage/GA4 behavior changes.

## API Studio environment entry — PR #351

- Current branch `fix/api-studio-environment-entry-accessibility`; latest feature source + test commits at reconciliation: `63da02782871315bc18ca661d94eac2e8724c0ed` and `b742a21f55822190bcd5c727d66dd11f2ac764ce`.
- Manage button min-height 44px, visible focus, accessible label/aria-expanded/aria-controls, stable panel target and aria-labelledby.
- The initial 44px control increased environment bar height. Playwright traces showed collection sidebar bottom 334 vs first row 340 and expanded root 6px outside sidebar; the second case shares the fixed 399px expanded side panel cap.
- Fixed by preserving the 44px action and reducing only mobile `.api-envbar` vertical padding from 6px to 3px. This returns 6px to the tree without increasing sidebar cap or shrinking editor via a global override.
- Current E2E has explicit row/root-vs-sidebar assertions and a 4-viewport environment manager test. Latest exact runs on head `b742a21` were CI #46393292782, Verify #46393292870, Pages preview `Cloudflare Pages: apistudio`; all were in progress when this session record was updated. Earlier heads failed; do not claim current verification until these new runs complete.
- Next: inspect exact latest trace/screenshot, merge only if all three latest checks pass, then exact custom-host Production smoke at `https://apistudio.digdevbox.com`.

## Main + API Studio production boundary

- Main #279 exact Production smoke #46389184783 success, including hero H1, build marker, canonical/robots/sitemap, routes, social cards and responsive screenshots. Main CI #46388600527 and Verify #46388600452 passed.
- API Studio response-copy #347 merged `117eb` and passed 35/35 CI/Verify. The later API Studio smoke #46389182262 was skipped because no API source changed in the trigger commit; do not use it as Production proof.
- PR #351 changes API source and should trigger a new exact standalone deploy/smoke; use that release proof for both #347 and #351.

## Durable UX lesson

Measure adjacent container geometry any time a 44px touch target changes the height of a constrained mobile workbench. Reallocate local spacing before enlarging the overall sidebar or weakening content-boundary tests.