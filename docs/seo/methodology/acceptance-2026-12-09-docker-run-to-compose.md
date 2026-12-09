# Docker Run to Compose — browser acceptance record

Date: 2026-12-09  
Route: `/docker-run-to-docker-compose-converter/`  
Baseline Main: `bb2bed2d5fda2eee38bb67b6bb17d190d0a92c41` (PR #466 integrated and post-merge CI/Verify passed)  
Dependency: `composerize-ts@0.6.2` (pinned in `pnpm-lock.yaml`)  
Status: IN PROGRESS / first Verify exposed two serializer-sensitive assertions; corrected head pending fresh validation

## First exact-head validation and correction

Exact-head CI [#48271802700](https://github.com/yqh-core/dev-tools/actions/runs/48271802700) passed. Verify [#48271802649](https://github.com/yqh-core/dev-tools/actions/runs/48271802649) completed the Main SEO gates, typecheck/build and setup, then ran 273 Chromium tests: 271 passed and two assertions failed.

Both failures were caused by an expectation that the generated image scalar would be unquoted. The actual pinned `composerize-ts@0.6.2` output is valid YAML with `image: 'nginx:alpine'`; the two failing cases were the reactive edit and `--rm` warning workflows. The parser/error and remaining Docker acceptance checks passed. No converter implementation defect was observed.

The E2E spec was corrected to tolerate quoted or unquoted scalar syntax. This changes only the test assertions. Fresh exact-head CI and Verify are pending; the PR remains unmerged until both and the full Chromium/aggregate checks pass.


## Source behavior

The existing tool converts the current Docker command into Compose YAML, displays it in `TextareaCopyable`, and provides a `docker-compose.yml` download.

The UI presents three different classes of library messages:
- `notTranslatable`: the Docker option cannot be expressed by the converter (for example `--rm`).
- `notImplemented`: the option is recognized but not implemented yet (for example `--cidfile`).
- `errorDuringConversion`: parser/conversion errors, including unknown options.

These messages must remain visible and distinct; a warning is not a guarantee that every option was translated.

## Browser acceptance

| Workflow | Assertion |
|---|---|
| Default | Output includes the nginx service/image, port 80:80, Docker socket volume, restart policy and logging option |
| Reactive edit | Changing the command updates image, container name and published port |
| Non-translatable | `--rm` displays the specific non-translatable notice without collapsing the Compose output |
| Not implemented | `--cidfile` displays the not-yet-implemented notice |
| Parser error | Unknown option displays the conversion error instead of failing silently |
| Output actions | Copy works and the download is named `docker-compose.yml` |
| Mobile | 320px viewport has no horizontal document overflow |

## Scope and limits

This is browser acceptance only. It does not alter the converter component, the pinned dependency, page copy, guides, title/H1/meta description, keyword map, route, canonical, robots, Sitemap, locale policy, analytics/consent, production settings or the published site.

The tool converts command syntax; successful browser tests do not certify the generated Compose file against every Docker Engine/Compose version or prove that the resulting service is safe to deploy. No search-volume, ranking, traffic or revenue claim is made.
