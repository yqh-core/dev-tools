# Prepare Deployment — browser acceptance record

Date: 2026-12-09  
Route: `/prepare-deployment/`  
Baseline Main: `64a515d94ccec54ee5fb9767d050d266dd640521` (PR #467 merged; post-merge CI/Verify successful)  
Status: PREPARED / new exact-head CI and Verify pending

## Source behavior verified

The page accepts local pasted text for package.json, lockfile name/content, Dockerfile, CI workflow and optional scanner output. The UI states that files are assessed locally and are not uploaded. It exposes the actual report gate through `data-test-id="pd-gate"`, the report through `pd-report`, and stable issue selectors `pd-issue-{issue-id}`.

The service derives the gate from actual issues and input presence:
- `NOT_ASSESSED`: no project-file or scanner input.
- `BLOCKED`: any blocked finding.
- `READY_WITH_WARNINGS`: no blocked finding but at least one warning.
- `READY`: input exists, with no blocking or warning findings.

The static evaluator checks package JSON validity, lockfile presence, Node engine/build script metadata, Docker FROM pinning / USER / HEALTHCHECK, dangerous `pull_request_target` PR-head checkout, CI test invocation, workflow write-all permissions and hard-coded credentials.

Scanner importer recognizes Trivy, Checkov, Hadolint, SARIF 2.1.0 and actionlint text. Trivy CRITICAL vulnerabilities / exposed secrets map to blocked findings. Scanner issues feed the same gate as static findings.

## Browser acceptance

| Workflow | Assertion |
|---|---|
| Empty state | Assessing no files yields `NOT_ASSESSED` and the explicit prompt; it does not imply READY |
| Healthy sample | Built-in known-good example yields `READY` and a zero-issue report |
| Invalid manifest | Malformed package JSON yields `BLOCKED` with `PD-DEP-001` |
| CI injection | `pull_request_target` combined with PR-head checkout yields `BLOCKED` with `PD-CI-001` |
| Credential | A fake non-placeholder API key in package JSON yields `BLOCKED` with `PD-SEC-001` |
| Scanner evidence | Trivy CRITICAL finding yields `BLOCKED` with a Trivy CVE issue |
| Warning-only | Missing engine/build/test metadata and non-root Docker user yield `READY_WITH_WARNINGS`, not BLOCKED or READY |
| Reporting | JSON/Markdown download names are correct; copied Markdown contains the gate/report |
| Mobile | 320px viewport has no horizontal document overflow |

## Scope and limits

This batch adds browser acceptance and documentation only. It does not change the Vue component, service rules, scanner import logic, routes, page/guide copy, title/H1/meta description, keyword map, canonical, robots, Sitemap, locale, analytics/consent or Production settings.

A browser test demonstrates the current implemented rule behavior only. It does not replace running external scanners or prove every possible CI/Docker configuration safe. A READY gate is not authorization to deploy. No search-volume, ranking, traffic or revenue claim is made.
