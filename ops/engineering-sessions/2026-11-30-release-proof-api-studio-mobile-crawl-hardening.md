# Release proof, API Studio mobile fix and crawl detector — 2026-11-30

## Main homepage
- PR #334 merged at 948cde39775177d1604708bab4267ac623ca3eed, changing only bilingual home.hero.title: “Tools for real developer tasks.” / “面向真实开发任务的工具。”
- Exact Main PR CI/Verify passed. Coderkit finished at 05:48:43 UTC, but earlier post-deploy run #46361537455 captured an old H1 at 05:44 UTC because stale SEO/tool-page markers were accepted before the exact Pages deployment finished. This was a release-evidence race, not a source/build failure.
- After #335 merge, exact Coderkit deployment for SHA f0aa00b83befc790e50974ac120e53f7dbdd5c5a passed at 05:56:45 UTC. Main Post-deploy smoke and visual #46362638454 passed after deployment. Artifact #15351491212 visually inspected: new task-first H1 appears at 390×844 and 1440×900. No horizontal overflow; search/task chips/preview CTA visible; consent does not overlap demo/task cards.
- Existing SEO metadata title remains “Free Online Developer Tools”. Do not conflate it with the visible homepage H1.

## API Studio
- PR #335 merged at f0aa00b83befc790e50974ac120e53f7dbdd5c5a; Issue #331 closed.
- Production Collection empty state now uses concise helper “Add a request or create a folder.” and compact mobile spacing/type.
- Geometry tests cover 320×844 / 360×800 / 390×844 / 1440×900. Exact-head CI #46361174004 SUCCESS; Verify #46361173903 SUCCESS; Main merge CI #46362317559 SUCCESS and Verify #46362317639 SUCCESS.
- Exact Pages apistudio deployment succeeded. Production smoke #46362638411 SUCCESS 4/4; artifact #15351615623 visually inspected at 320px and 390px: Collection empty state visible; first-request actions remain; no auto-send.

## Release assurance WIP
Branch fix/release-verification-and-crawl-detection-20261130 is under development; issues #338 and #336 remain open.
- Replace old marker fallback with exact Cloudflare Pages: coderkit success for expected SHA.
- Production smoke checks exact visible H1 separately from SEO metadata; visual test asserts and records H1.
- Shared crawler classifier separates deployable product content from control docs and crawler-control changes; 11 self-test cases.
- Current expected behavior: control/docs-only changes skip crawl or scan current production without waiting; product/source/build changes wait for exact SHA; failed Verify skips.
- Not yet run through branch CI/Verify at the time of this record. Do not merge until exact-head CI and Verify pass.

## Nine-site crawl
Main merge triggered run #46362638424. Detector and exact deployment wait succeeded; DigImg, StreamPlay, IP Locator, ImageForge and TTS Reader completed successfully; Main and Forge Notes were running, Fangdai and Geek Typing queued at checkpoint. No 9/9 or aggregate success claim until terminal result.

## UX/product method and priority
Use strategy/DIGDEVBOX_PRODUCT_UX_CONTENT_METHOD.md and strategy/DIGDEVBOX_TEN_SITE_IMPROVEMENT_MATRIX_2026-11-30.md. Main/API Studio active; DigImg security-gated; StreamPlay/IP Locator selective; Forge Notes support; ImageForge/TTS Reader HOLD; Fangdai maintenance; Geek Typing frozen. Separate brand identities; translate GitHub/JetBrains/Abacus patterns by principle.

Mobile Main homepage visual note: 390px hero occupies most of first fold; privacy consent remains in normal flow immediately after hero and is not visible until scroll, while a Privacy settings control remains in header. Consent buttons are 44px and no overlap occurs. This can be evaluated as a separate mobile consent UX improvement; do not move it to fixed/overlay or block task use.

## Automations
- Product Execution 6b07931a698c8191a5a948c912d627ba: enabled daily-flexible America/Chicago; latest run failed generic/no deliverable.
- Weekday Product UX QA 6b07931b2678819186ee54e818945c69: enabled Mon–Fri flexible America/Chicago; last run covered ETA #250 only.
- Prompts already point to #325/method; IDs/schedules/enabled unchanged.
- Weekly SEO Growth Review absent from live automation inventory; status unknown; don't recreate.
- Low-sample GSC/GA4/AdSense monitor-only; release crawler is technical QA.
