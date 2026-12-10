# Product UX QA — URL Parser repeated-query preservation

Date: 2026-12-10 (America/Chicago)

## Scope and classification

- Product: DigDevBox Main / URL Parser
- Environment: Production page content inspected; Main source inspected; local Node contract smoke executed. No interactive browser session was available.
- Task: Parse a URL containing repeated query keys and an empty value; confirm every pair remains visible in original order.
- Main SHA: `8f35f01861355c65fac28dd29799627dba6d07b5` (active PR #510 base SHA).
- Main push CI: [#48598331303](https://github.com/yqh-core/dev-tools/actions/runs/48598331303) SUCCESS; Verify: [#48598329333](https://github.com/yqh-core/dev-tools/actions/runs/48598329333) SUCCESS.
- Rotation check: DigImg consent/history issue [#62](https://github.com/yqh-core/digimg/issues/62) is CLOSED; fix [PR #66](https://github.com/yqh-core/digimg/pull/66) is MERGED. The current control-board snapshot still says #62 is open, so live issue state supersedes that stale line. DigImg's separate Runner identity gate was not touched.
- Production route: https://www.digdevbox.com/url-parser/
- Active code PR context: #510 is the current Main-based code WIP (SEO related-link behavior), head `11fef8f0b10eee8833bb4cc117c56d5c935b9830`; this QA made no product-code changes.
- Older URL Parser PR #463 is still open/draft on an older base and is not treated as current-head acceptance evidence.

## Exact task fixture

```text
https://example.test/search?tag=design&tag=code&page=2&empty=
```

Expected ordered pairs:

1. `tag` → `design`
2. `tag` → `code`
3. `page` → `2`
4. `empty` → empty string

No destination request is required or was made.

## Source inspection

Current Main `src/tools/url-parser/url-parser.vue` (blob `6e4fcf07482ec3b70de8c77e2b0d087a6bbc0b09`) derives entries with:

```ts
const queryParameterEntries = computed(() => [...(urlParsed.value?.searchParams.entries() ?? [])]);
```

The template renders one row per entry and uses `` `${parameterName}-${index}` `` as the row key, so repeated names do not collide at the Vue key level. This is the correct ordered-pair model; a single-value object projection such as `Object.fromEntries()` would lose repeated values.

The current page source uses the browser's native URL parser. It displays URL components and one row per query pair. The visible static page copy explains URL parts, default-port behavior, credentials in URLs and fragments. The inspected public HTML does not prove the deployed interactive bundle or actual runtime behavior.

## Reproducible narrow test

- Runtime: Node.js v22.16.0
- Command: a one-off Node script executed the same `new URL(fixture).searchParams.entries()` expression used by the current component and compared the ordered result to the four expected pairs above.
- Result: PASS; exact ordered pairs matched, including both `tag` occurrences and the trailing empty value.
- Exit code: 0.
- This is a native URLSearchParams/source-contract smoke, **not** a component test, Playwright test or browser acceptance.

## Competitor and adjacent reference (reviewed 2026-12-10)

- Direct task competitor: DevToolsCave URL Parser — https://devtoolscave.com/tools/url-parser/. Its published workflow exposes an editable parameter table, preserves duplicate keys in source order, and distinguishes decoded and raw values. Useful pattern: make repeated values explicit and editable rather than silently collapsing them.
- Adjacent reference: MDN URLSearchParams entries() — https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/entries. The API contract states that entries are yielded in query-string order. This supports the selected data model; it does not prove this app's rendering.
- Main production page inspected: https://www.digdevbox.com/url-parser/

## Acceptance matrix

| Check | Result |
|---|---|
| Current Main source retains duplicate query pairs and order | SOURCE-VERIFIED |
| Native URLSearchParams ordered-pair fixture | LOCAL PASS (Node v22.16.0, exit 0) |
| Production static page and task copy | SOURCE-VERIFIED |
| Actual Production interactive result for the fixture | UNKNOWN |
| 390×844 and 1440×900 layout / overflow | UNKNOWN |
| Keyboard and focus behavior | UNKNOWN |
| Empty, invalid-input and recovery interaction | UNKNOWN |
| Loading / success / error rendering | UNKNOWN |
| Privacy / network behavior of the deployed bundle | UNKNOWN; this fixture required no network and no destination fetch |

No screenshots were captured. No user data, credentials, analytics, account, Relay or production settings were touched.

## Conclusion

The current Main source uses the correct ordered-entry representation, and the exact repeated-key fixture passes against the native runtime primitive. No new source defect is demonstrated, so no duplicate issue or product-code PR is warranted. Production interaction and responsive/accessibility acceptance remain unverified; do not mark this task fully accepted.

## One next action

Run the exact fixture through the deployed URL Parser in a real Chromium session at 390×844 and 1440×900, asserting four ordered rows, visible empty value, no overflow and keyboard/focus behavior; record screenshots and deployed bundle identity before marking Production acceptance.
