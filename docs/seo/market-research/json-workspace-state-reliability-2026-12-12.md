# JSON Workspace state-file and pipeline reliability — 2026-12-12

## Finding

Source review of Main `8f35f01861355c65fac28dd29799627dba6d07b5` identified an asymmetric input boundary in the existing JSON Workspace:

- ordinary data-file import rejects files above 5 MiB before calling `File.text()`;
- workspace-state JSON import parsed the selected file without a byte-size preflight;
- shared state validation required a non-empty node array and valid operation names but did not cap node count;
- the UI could continue appending steps without a maximum;
- export did not enforce the import file-size boundary, so an oversized state could be downloaded even though the same application had no corresponding bounded import path.

This is a concrete reliability issue in the product's import/export continuity, not a traffic-derived opportunity. It matters to the usefulness of the free local-first core and to any future continuity feature: the portable workflow must be bounded and round-trippable before adding cloud persistence.

## Scoped correction prepared on a dedicated branch

Branch: `fix/json-workspace-state-import-bounds-20261212`.

- Set a 5 MiB UTF-8 byte ceiling for exported/imported workspace-state JSON, aligned with the existing data-file import ceiling.
- Check the selected state's `File.size` before reading it; rejected files do not overwrite the current workflow.
- Enforce a maximum of 64 pipeline nodes in external-state validation, deep-link encoding and the Add Step UI.
- Prevent oversized exports, including a legacy local state that exceeds the current pipeline-step ceiling or serialized byte ceiling.
- Preserve per-step outputs, existing state schema version 1 and the existing localStorage model. No network upload, account, remote storage, server retention or payment is introduced.
- Add unit coverage for the maximum accepted step count and rejection above it.
- Add browser coverage for rejecting a state file above 5 MiB without replacing current input/output.

The 64-step and 5 MiB ceilings are defensive client-side limits, not capacity claims or performance benchmarks. They can be revisited only with a reproducible user workflow requiring a larger state and a measured compatibility review.

## Commercialization relevance

This work protects the free core instead of hiding basic reliability behind a paid tier. It also establishes a safer precondition for any future optional continuity layer: imported workflows have bounded size and complexity before any future persistence design is considered.

No user demand, willingness-to-pay, price, retention, conversion or revenue is inferred. Do not use this correction to justify a paid wall.

## SEO and scope boundaries

- Existing `/json-workspace/` URL only.
- No page title, H1, description, protected S1′ body, FAQ, examples, route, keyword map, canonical, robots, Sitemap, locale or analytics-consent change.
- No GSC, GA4, Bing, traffic, ranking, search-performance or analytics data accessed.
- No cloud account, server-side storage, payment provider, checkout, price, entitlement or Production setting changed.

## Validation status

- Source finding: VERIFIED against the named Main commit.
- Code/test changes: committed to the dedicated branch; pending exact-head CI and independent Verify.
- No local test/build was run in this source-edit session. Do not describe the correction as validated or released until the exact PR head's required checks are terminal-success and the repository integration rules are met.
- Production deployment remains a separate release decision.
