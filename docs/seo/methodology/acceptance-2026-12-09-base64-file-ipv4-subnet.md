# Base64 File Converter and IPv4 Subnet Calculator — browser acceptance record

Date: 2026-12-09  
Baseline Main: `abe5fa309f3922e7845b4a1978625f85af9fce79`  
Routes: `/base64-file-converter/`, `/ipv4-subnet-calculator/`  
Status: IMPLEMENTED ON A TEST-ONLY BRANCH / EXACT-HEAD CI AND VERIFY REQUIRED

## Why these routes

Both are existing canonical tools already present in the route and keyword registries. Repository keyword priority is a sequencing label only; it is not search-volume, ranking, demand or revenue evidence. A source/tree review found no dedicated browser E2E spec for either route. This batch adds functional acceptance evidence without adding URLs or changing editorial content.

## Base64 File Converter — source-backed behavior

The current component supports both directions:
- File upload → Base64 text in a read-only output field, using the existing browser file-upload component and VueUse Base64 conversion.
- Base64 text → image preview or downloadable file, with filename and extension fields.
- Invalid Base64 prevents preview and download actions; detected MIME signatures may suggest an extension.

The new Chromium checks cover:
1. Upload a text file and verify its exact Base64 output.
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
