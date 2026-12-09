# Docker Run to Compose — browser acceptance record

Date: 2026-12-09  
Route: `/docker-run-to-docker-compose-converter/`  
Baseline Main: `bb2bed2d5fda2eee38bb67b6bb17d190d0a92c41` (PR #466 integrated and post-merge CI/Verify passed)  
Dependency: `composerize-ts@0.6.2` (pinned in `pnpm-lock.yaml`)  
Status: PREPARED / exact-head CI and Verify pending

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
