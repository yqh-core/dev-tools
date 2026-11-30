## Latest reconciliation — 2026-11-30

- StreamPlay PR #40 is merged. Exact branch Verify passed and Cloudflare coderkit Preview succeeded; independent live Production verification remains UNKNOWN. Preserve site-local consent and >=44px mobile privacy actions.
- IP Locator issue #28 was closed as a duplicate of canonical #29. Source inspection confirmed mobile Accept/Reject controls are 36px and the saved-state Privacy choices button lacks an explicit minimum. #29 now has an implementation-ready plan for >=44px at 320/360/390/640px, with the existing local consent key, no-GA-before-accept, path-only page_view, and no lookup IP/result/query telemetry preserved. No IP Locator code has yet been changed.
- Other sites' settings/consent surfaces and HOLD/FROZEN / owner-gated tiers remain as recorded below. No universal theme or broad redesign is authorized.

---

# Cross-site consent touch targets and preference-surface audit — 2026-11-30

## StreamPlay
- Issue #39 and PR #40 raised the mobile Accept/Reject buttons from 36px to 44px and the saved-state Privacy choices reopen control to 44px.
- Runtime tests preserve opt-in/opt-out/withdrawal semantics, GA4 not loaded before accept, cookie deletion on withdrawal, noindex suppression, and safe path-only page_view payloads.
- The original static gate explicitly expected 36px. It was updated to require 44px and also assert the reopen control size; no guard was removed.
- Exact Verify #46417224411 passed. Latest branch head `c15ff33d19e8ba48de264497b921558a22634975`; Cloudflare Preview was still building. Do not merge until Preview success/screenshot review.

## IP Locator
- Issue #29 records the parallel mobile 36px consent target finding. The site has separate consent state and privacy data boundaries; keep lookup IP, results and query parameters out of analytics. No code change started yet.

## Other site-local settings found
- DigTTSReader: reader Settings drawer and Preferences form.
- ImageForge: editor/canvas Settings dialog.
- Draw/dev-toolbox: auto/light/dark theme preference.
- Geek Typing: theme and practice preferences.
- DigImg: separate analytics consent and privacy surface, but owner-side Windows Runner security A–D remains a hard gate.
- ImageForge/Draw/DigTTSReader remain HOLD; Geek Typing FROZEN. No broad redesign or uniform component migration is authorized by this audit.

## Reusable acceptance
44px for primary privacy-choice and reopen actions; visible focus; no overlap/page overflow at 320/360/390/640; preserve all original consent and data-minimization behavior; keep site-local styles and state. A product's legal/privacy copy must describe its actual analytics and user data, not be copied from Main.
