# P0-D — Date Converter and Unix Timestamp Converter audit

> Date: 2026-12-18  
> Repository: `yqh-core/dev-tools` / DigDevBox Main only  
> Application source inspected: `e29347322690e61011455b7fa41f6c5a0e41ea6b` (PR #637 merge; original audit baseline)  
> Current continuation: Main application / accepted Production marker is PR #638 `2f4420b7c65a84c46e75adb1442facf451f11a61`; PR #641 P0-C is the only active product-code batch. PR #638 and #641 did not modify the date/time converter implementation paths.  
> Current documentation Main at audit time: `27c67d07fb5e918238ac42d391efbbf736d64413` (PR #639 merge)  
> Scope: existing `/date-converter/` and `/unix-timestamp-converter/` routes; no new URLs or keyword records  
> Status: **source / comparator pre-screen complete; implementation queued behind the single active P0-C batch in PR #641**

## 1. Decisions

| Area | Decision | Why |
|---|---|---|
| Date Converter | **FIX candidate** | Shared timestamp auto-detection rejects a leading minus sign. Negative seconds can be interpreted using the default milliseconds format, silently changing the instant. |
| Unix Timestamp Converter | **FIX candidate** | Negative millisecond inputs are not auto-detected and can be treated as seconds until the user changes the unit selector. |
| Short negative values | **Do not guess** | A value such as `-86400000` can mean seconds or milliseconds; digit-count detection cannot infer the user's intent. Keep deterministic seconds-first precedence and retain manual unit selection. |
| Primary workflow cluster | **FIX candidate** | Both routes belong to both `jwt` and `date` clusters, but `clusterOf()` selects the first. Since `jwt` is listed first, date tools currently receive a JWT-primary workflow. Preserve JWT as a secondary related-link source, but make date the primary workflow. |

No route family, locale family, alias, paid feature or keyword-map record is added. Do not change public titles, H1, descriptions, guides, FAQ, About or Privacy copy: S1–S12 / S1′ remains frozen. Existing strict calendar validation from the December 15 acceptance is protected.

## 2. Current product split and source facts

### `/date-converter/` — broad date-format conversion

Source: `src/tools/date-time-converter/` and shared `src/utils/datetime.ts`.

The page converts one date/time instant among JavaScript locale strings, ISO 8601, ISO 9075, RFC 3339, RFC 7231, Unix seconds, Unix milliseconds, UTC, Mongo ObjectID and Excel serial date/time. The guide also explains local-zone interpretation where the source format has no timezone and uses JWT `exp` as one example of a timestamp encountered in logs or claims.

### `/unix-timestamp-converter/` — epoch-centric conversion

This is the dedicated Unix-seconds / milliseconds task. It accepts epoch input and displays its date / time representation, with the existing seconds / milliseconds selector, ISO 8601, RFC 3339, UTC and local JavaScript date string formats. The separation aligns with the Main keyword-map intent split: broad date-format conversion vs dedicated Unix timestamp conversion.

### Auto-detection defect

The shared predicates in `src/utils/datetime.ts` currently accept only unsigned digits:

- `isUnixTimestamp`: `/^[0-9]{1,10}$/`
- `isTimestamp`: `/^[0-9]{1,13}$/`

The underlying conversion functions and JavaScript Date representation can handle negative values, but these two predicates reject a leading minus sign.

Consequences:
- Date Converter defaults to its Timestamp / milliseconds option. A negative seconds input such as `-86400` is not detected as Unix seconds and can be treated as `-86400` milliseconds, yielding a different instant.
- Unix Timestamp Converter defaults to seconds. A 12–13 digit negative millisecond value such as `-315619200000` is not detected as milliseconds and can be treated as seconds, producing an invalid or incorrect date.
- The bug is in input classification, not the ability of JavaScript Date to represent pre-epoch instants.

## 3. Recommended narrow correction

### Preserve the current unit boundaries

Extend the shared predicates to allow an optional leading minus without otherwise changing their digit limits:

- Unix seconds: `^-?[0-9]{1,10}$`
- Milliseconds: `^-?[0-9]{1,13}$`

Keep the existing format-order precedence, which attempts seconds before milliseconds. This means:
- `-86400` auto-detects as seconds and represents 1969-12-31 00:00:00 UTC.
- `-315619200000` (12 digits) auto-detects as milliseconds and represents 1960-01-01 00:00:00 UTC.
- `-86400000` is inherently ambiguous: it can represent 1969-12-31 00:00:00 as milliseconds or 1967-04-07 00:00:00 as seconds. The deterministic seconds-first rule remains; a user who intends milliseconds can select Timestamp manually. Do not add a heuristic that silently guesses.

Do not widen this fix into fractional timestamps, microseconds, nanoseconds, Date range expansion, or new unit families. Do not weaken strict calendar validation.

### Required acceptance

**Unit tests**
1. `isUnixTimestamp('-86400')` matches; positive behavior remains unchanged.
2. `isTimestamp('-315619200000')` matches; the 12-digit value is not treated as seconds.
3. A short ambiguous value such as `-86400000` matches both predicates, and the first-match seconds precedence remains explicit in a test.
4. Manual milliseconds parsing of `-86400000` yields the expected pre-epoch instant.

**Browser tests**
1. Date Converter: paste `-86400`; assert auto-selected Unix seconds and UTC output 1969-12-31 00:00:00.
2. Unix Timestamp Converter: paste `-315619200000`; assert milliseconds is detected and the UTC result is 1960-01-01 00:00:00.
3. On either route, select Timestamp manually for `-86400000`; assert the millisecond interpretation is 1969-12-31 00:00:00, proving ambiguous input remains user-controllable.
4. Preserve current 390 / 320px layout, timezone behavior, error recovery and strict invalid-date / weekday validation.

## 4. Primary workflow cluster precedence

The two routes appear in both the `jwt` and `date` members of `src/seo/clusters.ts`. This dual membership is useful: after inspecting a JWT NumericDate claim (`exp`, `iat`, `nbf`), converting its seconds value is a valid adjacent task.

However, the source explicitly defines the first matching cluster as primary:
- `clusterOf(path)` returns the first `TOOL_CLUSTERS` entry containing the path.
- `resolveWorkflow(path)` uses that primary cluster.
- `resolveRelated(path)` aggregates all matching clusters and deduplicates their members.

The current `jwt` cluster occurs before `date`. Therefore, although the keyword map and Batch Plan put both converters in the Date task family, their generated workflow is currently JWT-primary. The date page can receive the JWT / Base64 workflow order instead of the Date → Unix Timestamp → ETA → Chronometer workflow.

### Recommended narrow correction

Keep both cluster memberships. Reorder the `date` cluster before `jwt` (the least invasive candidate) so:
- Date Converter and Unix Timestamp Converter resolve to the date-primary workflow.
- JWT Parser remains JWT-primary.
- Base64 String Converter remains in its current primary cluster.
- `resolveRelated()` for the two date routes still includes JWT Parser and other appropriate cross-cluster routes after the date-specific neighbors.

Acceptance tests:
1. `clusterOf('/date-converter')?.id === 'date'`; same for `/unix-timestamp-converter`.
2. Both tools resolve to the existing date workflow sequence: Date Converter → Unix Timestamp Converter → ETA Calculator → Chronometer, with the current route marked.
3. Related links for the date tools still include JWT Parser, remain unique, and point to canonical routes.
4. JWT Parser remains JWT-primary; Base64 String Converter's existing primary cluster remains unchanged.
5. Build / inspect the generated EN + ZH prerendered SEO entries and assert contextual links, workflow labels, canonical targets and no route additions.

The original cross-cluster intent was introduced in [commit 31520ca](https://github.com/yqh-core/dev-tools/commit/31520ca926c061df83045b3f6c565404a8ef579d). This is a primary-workflow precedence correction, not a reason to remove JWT-related links.

## 5. Direct product comparison — 2026-12-18

These are dated product-page feature checks, **not Google ranking, traffic, or SERP position claims**.

### Broad date-format conversion
- [Cyberchef Date Converter](https://www.cyberchef.dev/date-converter): similar broad set including ISO 8601 / ISO 9075, RFC 3339 / 7231, Unix seconds and milliseconds, UTC, Mongo ObjectID and Excel date. It documents auto-detection and format-specific error handling.
- [DTFormat](https://dtformat.com/): 27 date formats with format identification, timezone choices, component-level breakdown, and multiple interpretations for ambiguous inputs. This is a broader specialized alternative; DigDevBox should not chase format-count parity without a demonstrated task need.
- [ioTools Date-Time Format Converter](https://iotools.cloud/tool/date-time-format-converter/): auto-detects ISO / RFC / Unix seconds and milliseconds / Mongo ObjectID / Excel serial, emits conversion table, and explains its UTC interpretation.
- [VariedTools Date-Time Converter](https://www.variedtools.com/convert-date-time): broad format conversion with timezone rows and manual format selection.
- [ISO 8601 overview](https://www.iso.org/iso-8601-date-and-time-format.html): primary standard reference, not a direct product comparator.

### Unix timestamp conversion
- [DateUtils Unix Timestamp Converter](https://dateutils.com/unix-timestamp): explicit Unit selector, seconds / milliseconds, negative timestamps, UTC / local display and explanation of unit choice.
- [Bannainfo Timestamp Converter](https://bannainfo.com/tools/timestamp/): auto unit detection plus manual unit selection; states negative values represent pre-1970 dates.
- [YuSMP Unix Timestamp Converter](https://yusmpgroup.com/products/unix-timestamp-converter): documents negative timestamps and unit handling.
- [Yaya Tools Timestamp](https://yayatool.com/timestamp/): documents JavaScript Date's negative-millisecond support and pre-1970 instants.

### Standards

- [MDN Date.prototype.getTime()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime): a date before the epoch returns a negative millisecond value; the page includes a concrete example.
- [MDN Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date): JavaScript Date is an integer millisecond offset from 1970-01-01T00:00:00Z and supports negative values within its valid range.
- [RFC 9636 §3](https://www.rfc-editor.org/rfc/rfc9636.html): defines UNIX time as seconds since the POSIX epoch and notes negative values represent times before the epoch.

Competitor claims about browser-local processing or edge-case support remain vendor claims unless independently verified. No competitor ranking position, traffic or popularity claim is made.

## 6. Live homepage discovery evidence and execution sequence

### Production information-architecture evidence — 2026-12-18

A read-only inspection of the current public homepage found:
- The **Date & time** category exposes ETA Calculator and Chronometer, but not the two dedicated date-conversion routes.
- **Date Converter** is currently exposed in the **JWT tools** category.
- The audited `date-time-converter` and `unix-timestamp-converter` routes belong to both `jwt` and `date` clusters; first-match workflow resolution makes `jwt` primary because that cluster is declared first.

This is a visible information-architecture consequence of the already-audited cluster precedence defect, not a traffic or ranking observation. It is recorded in [Issue #64](https://github.com/yqh-core/dev-tools/issues/64). The correction should make Date primary for these two routes and retain JWT cross-links.

### Current execution order

1. **Finish P0-C first.** PR #641 exact head `8686135402d2d15385f229468a0e5e3cd19fb7bd` has CI #50301301276 SUCCESS and Verify #50301301548 SUCCESS, including production-mode build, broad Chromium E2E and screenshot uploads. CoderKit Preview passed on commit `521944734abd370161b7063625fe8c31d7698284`; the later commit changed docs only. PR #641 remains Draft / unmerged while current checkpoint docs are reconciled. This is not Production acceptance.
2. Revalidate the revised exact PR head after documentation synchronization; mark ready / merge only when the new head's checks pass.
3. After merge, independently check merge-SHA Main CI / Verify, exact deployed Production marker, browser smoke and Main-only crawl / quality gate.
4. **Then** open one coherent P0-D code PR: negative epoch recognition and Date-primary workflow correction. Do not open it in parallel with P0-C.
5. Preserve S1–S12 / S1′ titles, H1, descriptions, guides, FAQ, About and Privacy. Do not add routes, keywords, locale families or adjacent format units.

**No P0-D code, tests, public SEO copy, route, canonical, Sitemap, Cloudflare / DNS / Worker / billing, AdSense or CMP setting was changed during this pre-screen.**
