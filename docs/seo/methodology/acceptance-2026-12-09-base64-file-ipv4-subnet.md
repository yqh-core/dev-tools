# Base64 File Converter and IPv4 Subnet Calculator — browser acceptance record

Date: 2026-12-09  
Baseline Main: `abe5fa309f3922e7845b4a1978625f85af9fce79`  
Routes: `/base64-file-converter/`, `/ipv4-subnet-calculator/`  
Status: MERGED — PR #472, exact-head and post-merge Main validation successful

## Why these routes

Both are existing canonical tools already present in the route and keyword registries. Repository keyword priority is a sequencing label only; it is not search-volume, ranking, demand or revenue evidence. A source/tree review found no dedicated browser E2E spec for either route. This batch adds functional acceptance evidence without adding URLs or changing editorial content.

## Base64 File Converter — source-backed behavior

The current component supports both directions:
- File upload → a MIME-qualified Base64 data URL in a read-only output field (for example, `data:text/plain;base64,...`), using the existing browser file-upload component and VueUse `useBase64` conversion.
- Base64 text → image preview or downloadable file, with filename and extension fields.
- Invalid Base64 prevents preview and download actions; detected MIME signatures may suggest an extension.

The new Chromium checks cover:
1. Upload a text file and verify the exact MIME-qualified data URL, including the `data:text/plain;base64,` prefix and byte-derived Base64 payload.
2. Confirm empty/invalid Base64 disables preview and download, then download valid content with the user-selected filename and extension.
3. Preview a valid one-pixel PNG data URI and wait for image decode.
4. Keep both panels usable at 320px without document-level horizontal overflow; capture a responsive screenshot.

The coverage does not claim server-side file processing, malware scanning, OCR, or a security guarantee beyond the current local component behavior.

## IPv4 Subnet Calculator — source-backed behavior

The existing component uses the `netmask` library and returns network details for an IPv4 address with an optional CIDR/netmask. The result table includes network address/mask, CIDR, wildcard mask, network size, first/last addresses, broadcast address and IP class; Previous / Next block moves between adjacent subnets.

The new Chromium checks cover:
1. Default /24 values: network, mask, first/last usable addresses and broadcast.
2. A custom `10.0.0.17/27` calculation.
3. Next / Previous network-block navigation.
4. Invalid `/33` prefix feedback and hidden calculated rows.
5. 320px viewport use of the existing horizontally scrollable result table without document overflow; capture a responsive screenshot.

These checks do not change the component's calculation model or imply support for IPv6.

## First exact-head CI lint finding

Initial CI on the first PR head `a8dff79bc12af15ed6ceab2456d12ff3688752e0` reached Lint and failed five rules in the two new browser specs. All five were `n/prefer-global/buffer`: the repository requires explicit `node:buffer` import rather than direct use of the Node global `Buffer`. Only the Base64 spec needs binary buffers for file fixtures, so it imports `Buffer` from `node:buffer`; the IPv4 spec does not need Buffer and its unused import has been removed after the follow-up Lint run reported it. No production code or lint rule was changed. Fresh exact-head CI and Verify are required.

## Workflow integration

- Add both specs once to the existing Main Chromium Verify invocation.
- Add both paths to the exact Main/API Studio validation-ownership self-check.
- Upload the two 320px screenshots together as one artifact in the existing Main validation lane.
- Update the audited upload-artifact reference count only to reflect the one added artifact step.
- Do not add a new workflow, validation lane or independent Playwright run.

## Boundaries

Test specs, existing Verify selection, workflow ownership inventory, screenshot artifact and SEO engineering documentation only. No product runtime, visible copy, title/H1/meta description, keyword map, route, canonical, robots, Sitemap, locale, analytics/consent or production configuration change. S1′ content freeze remains active. No production deployment, AdSense action, paid service or spend is included.

Exact-head CI and Verify must both pass before merge. Re-fetch the PR head and confirm mergeability; post-merge Main CI and Verify must also succeed.


## First Verify result and assertion correction

On PR head `fb59976511e7d5ec6ad0a392e24a14a359189e35`, the Verify run `48299255920` completed the Main build, typecheck and SEO gates successfully, then ran 309 selected Chromium tests: 307 passed and 2 failed. Both failures were in the new Base64 File Converter cases. The component uses VueUse `useBase64`, which returns a data URL; the real output was `data:text/plain;base64,aGVsbG8gZnJvbSBEaWdEZXZCb3g=`, while the test expected only the Base64 payload. The 320px scenario had the same incorrect expectation. This was an assertion mismatch, not evidence of a runtime defect.

The tests now assert the exact MIME-qualified data URL on both upload scenarios. No product component, service, public copy or production behavior was changed. A fresh exact-head CI and Verify run is required; the earlier Verify result remains a failure for its original head.


## Final merge and validation record

- PR [#472](https://github.com/yqh-core/dev-tools/pull/472) merged by squash on 2026-12-09 at 12:42:49 UTC.
- Merge / Main commit: `6564a9f68857a86ac55d38a8fdac6e3e5f2365d7`.
- Final PR head: `33e0b584dd1fff835d30f4ca1063f00fe3ab4ee1`.
- Exact-head CI [#48302767360](https://github.com/yqh-core/dev-tools/actions/runs/48302767360): SUCCESS.
- Exact-head Verify [#48302767326](https://github.com/yqh-core/dev-tools/actions/runs/48302767326): SUCCESS; Main build, SEO checks, selected Chromium tests, responsive screenshot uploads, artifact verification and aggregate gate passed. API Studio validation was correctly skipped by scope.
- Post-merge Main CI [#48304444971](https://github.com/yqh-core/dev-tools/actions/runs/48304444971): SUCCESS.
- Post-merge Main Verify [#48304444762](https://github.com/yqh-core/dev-tools/actions/runs/48304444762): SUCCESS.
- No Production publication/deployment, title/H1/description, canonical/robots/Sitemap, locale, analytics/consent or runtime change was included.
