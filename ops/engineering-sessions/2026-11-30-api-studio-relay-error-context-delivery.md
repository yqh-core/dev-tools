# 2026-11-30 — API Studio Relay error-context delivery

## Outcome

Delivered [PR #322](https://github.com/yqh-core/dev-tools/pull/322), closed [Issue #321](https://github.com/yqh-core/dev-tools/issues/321), and production-verified Main commit `951790f0b12089bd65b10f2ff0f286177aed45f8`.

## Implementation

Scope was limited to three files:

- `src/pages/ApiStudio.page.vue`: transient error-origin context differentiates browser-to-Relay network failure, Relay HTTP response and unreadable successful Relay response; local validation remains local; status text is redacted; no context is persisted.
- `src/api-studio-product/site.e2e.spec.ts`: verifies 502 manual retry, 403/413 non-retryability, no automatic replay, network failure without a fabricated HTTP status, local missing-variable/auth-collision behavior, unreadable response behavior, upstream 503 remaining in Response and no history leakage.
- `product-api-studio/docs/first-request/index.html`: explains Relay vs upstream response origin and manual retry safety.

No change to the Relay payload/Worker/DO, Cloudflare configuration, secret handling policy, analytics, request-history schema or backup format.

## Exact commit and checks

- Feature SHA: `338e87f5d07e34e7a5833cec122fb25bd7560f9f`.
- Merge SHA: `951790f0b12089bd65b10f2ff0f286177aed45f8`.
- PR #322 merged; Issue #321 closed.
- Feature CI [#46349729728](https://github.com/yqh-core/dev-tools/actions/runs/46349729728) SUCCESS; feature Verify [#46349729737](https://github.com/yqh-core/dev-tools/actions/runs/46349729737) SUCCESS; API Studio browser acceptance 33/33.
- Merge-SHA Main CI [#46350435910](https://github.com/yqh-core/dev-tools/actions/runs/46350435910) SUCCESS: **188/188** Chromium E2E, lint, Relay/DO lint and bundle, unit tests, typecheck and build.
- Merge-SHA Main Verify [#46350435890](https://github.com/yqh-core/dev-tools/actions/runs/46350435890) SUCCESS: Main build/typecheck, independent API Studio build, **33/33** API Studio browser tests and artifact validation.
- API Studio Pages exact deployment and custom-host smoke [#46350825292](https://github.com/yqh-core/dev-tools/actions/runs/46350825292) SUCCESS: **4/4** production browser checks at `https://apistudio.digdevbox.com`; routes `/`, `/docs/privacy/`, `/app/` responded as expected, workspace remained noindex and did not dispatch a request automatically. Artifact [#15346510670](https://github.com/yqh-core/dev-tools/actions/runs/46350825292/artifacts/15346510670).
- Main post-deploy smoke and production visual [#46350825163](https://github.com/yqh-core/dev-tools/actions/runs/46350825163) SUCCESS at 390px and 1440px; artifact [#15346480806](https://github.com/yqh-core/dev-tools/actions/runs/46350825163/artifacts/15346480806).
- Nine-site production crawl + aggregate quality gate [#46350825207](https://github.com/yqh-core/dev-tools/actions/runs/46350825207) SUCCESS, 9/9: Main, DigImg, IP Locator, StreamPlay, ImageForge, TTS Reader, Fangdai, Geek Typing and Forge Notes.

## Visual review

- Main production homepage at 390px and 1440px: no horizontal overflow; first-task CTA is 44px; consent panel does not overlap the task demo/first tool.
- API Studio production homepage reviewed at desktop; workbench reviewed at 320px, 390px and 1440px; layouts remain within the viewport and first-request empty state is clear. No request is sent merely by opening the workspace.
- Feature retry-state artifact includes desktop and mobile screenshots. The production smoke captures custom-host homepage/privacy/workspace and traces.

## Deployment note

A duplicate Cloudflare Pages `apistudio` check-run for the same merge SHA (`141625603320`) appeared at 04:09:16 UTC after the production deployment and 4/4 smoke had already passed. It was still in progress at this log refresh. Check its terminal state before a subsequent release; it does not represent a different source SHA.

## Next action

Proceed with one Main hardening WIP on [Issue #195](https://github.com/yqh-core/dev-tools/issues/195): map exact CORS source and effective CSP consumers first, then verify/remove the three known plain-HTTP compatibility scripts on noindex legacy pages. Keep the broader accessibility rows in [Issue #259](https://github.com/yqh-core/dev-tools/issues/259) coordinated rather than parallel. Preserve noindex. Do not change Cloudflare response headers/settings until their source and required consumers are established. Keep [Issue #221](https://github.com/yqh-core/dev-tools/issues/221) owner-gated and Main `coderkit` on local Relay mode.
