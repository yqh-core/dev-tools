# Regex Tester competitor research — 2026-12-29

**Scope:** DigDevBox Main, existing route `/regex-tester` only. Research-only checkpoint; no product code, public copy, route, metadata, canonical, sitemap, Production, ads, consent, or infrastructure changes.

## Decision

**KEEP the current JavaScript-runtime-focused positioning. Do not chase feature parity with RegEx101 or RegExr.** The existing page already has a coherent user promise: test JavaScript regular expressions with live matches, capture details, replacement preview, named positive/negative cases, and a bounded worker timeout. Its guide explains why JavaScript regex behavior differs from PCRE/Python and why empty versus non-participating captures matter.

The strongest defensible differentiation is not “more regex features”; it is a focused, no-signup, local-first tester whose results match the browser JavaScript engine and whose scope/limitations are explicit.

## What competitors do well

### RegEx101

Observed on 2026-12-29 from its public JavaScript-flavor page and creator's Dec 17, 2026 community post:

- Broad engine coverage: PCRE2, JavaScript, Python, Go, Java, .NET, Rust, POSIX ERE/BRE and legacy PCRE.
- Several workflows: match, substitution, extraction, unit tests, code generation and export.
- Advanced learning/debugging: token explanations, railroad diagrams, a PCRE2 execution debugger, backtracking/performance inspection, converter and benchmark.
- Multiple independent test strings, capture-group assertions, and exportable test fixtures.
- The creator's recent desktop release adds offline use, local workspaces, multiple tabs and direct local-file support. The website remains free; advanced desktop capabilities are tied to Pro.

**User feedback signal:** commenters describe long-term habitual use, value for understanding regex, sharing examples, and appreciation that core debugger access remains available without a paywall. One commenter specifically wanted to run the tool locally in case the website disappeared. These are qualitative, self-selected comments, not a representative survey.

### RegExr

Observed from its public project README:

- Live results while typing.
- JavaScript and PHP/PCRE support.
- Hover details on matches and expressions.
- Save/share patterns, reference/examples, undo/redo and community pattern search/rating.

**User value signal:** community patterns and reference material help users learn and reuse known solutions, rather than only checking whether one pattern matches.

## DigDevBox current route evidence

Public page reviewed: https://www.digdevbox.com/regex-tester/

The page currently states and explains:

- JavaScript `RegExp` behavior, not a PCRE/Python compatibility layer.
- Live matches and capture groups, replacement preview, and named positive/negative test cases with individual and aggregate pass/fail results.
- A 300ms Worker timeout to stop runaway patterns.
- Practical explanations of flavor mismatch, global-flag behavior, empty versus non-participating captures, catastrophic backtracking, and the input bounds.
- Local Worker execution for test cases and a linked regex workflow/cheat-sheet route.

This is meaningful differentiation for users who specifically need to know what will happen in JavaScript at runtime. Do not describe it as a multi-flavor tester or claim that it emulates PCRE/Python.

## User problems and opportunity map

| User problem | Competitor evidence | DigDevBox response / decision |
|---|---|---|
| “Why did this match / fail?” | RegEx101 token explanations and debugger; community users praise explanation and debugging. | Keep the current JS-specific guide and capture detail. Any finer error localization must be verified against actual UI/source before proposing. |
| Results differ between tools or runtime | RegEx101 supports many flavors; RegExr supports JS and PCRE. | Make the selected/only engine unmistakable: JavaScript `RegExp`. Explain unsupported syntax and runtime differences; do not add engines just for parity. |
| Repeated regression checks | RegEx101 offers multi-input tests and capture assertions. | Preserve named positive/negative cases and individual PASS/FAIL; inspect whether capture assertions or export are genuinely missing before any future scope proposal. |
| Catastrophic backtracking / frozen tab | RegEx101 offers PCRE2 debugger/performance tools; DigDevBox page documents a 300ms Worker timeout and input bounds. | Keep the safety boundary and make timeout behavior understandable. Do not imply a timeout makes every pathological expression harmless. |
| Save, share, or work offline | RegEx101 users value shareable patterns and the new desktop app's offline workspaces; RegExr supports save/share and community patterns. | Do not introduce accounts, paid tiers, remote storage, or desktop scope. Consider only a local export/import workflow if a source/UX audit proves test-case persistence is a real gap and it can remain free/local-first. No such change is authorized by this research alone. |

## Product decisions

1. **KEEP:** current single-engine JavaScript positioning and runtime fidelity.
2. **KEEP:** named positive/negative test cases, capture output, replacement preview and bounded Worker execution.
3. **DO NOT BUILD for parity:** multi-engine selector, PCRE/Python emulation, AI assistant, regex IDE, paid debugger, desktop app, cloud workspace or community-pattern marketplace.
4. **Potential future investigation, not approved implementation:** clearer syntax-error location, a few reproducible JavaScript-specific examples, and portable local test-case export/import. First prove a real gap in the current UI and source; do not add feature count for its own sake.
5. Keep all existing copy/title locks and route/keyword architecture unchanged.

## Evidence quality and limits

- Primary product evidence: live public pages for DigDevBox, RegEx101 and the RegExr public repository README.
- Community evidence: RegEx101 creator's Dec 17, 2026 Reddit post and comments. Useful for discovering pain points, but self-selected and not statistically representative.
- No third-party traffic estimates, search volume, ranking reports, GSC, GA4, click, impression, revenue or ad-performance data were accessed.
- This is not a complete browser task benchmark. We did not submit private/sensitive test strings to any competitor, and we did not claim exhaustive engine conformance testing.

## Sequencing / acceptance

Issue #730 remains the independent Production Googlebot/browser deployment-transition marker-parity gate and stays fail-closed. This research does not authorize P0-F product-code work, a new deployment, a route/content change, or sister-site SEO. When the gate is closed, any proposed implementation must be based on a fresh source/UX review and accepted on an exact commit SHA with the relevant unit, browser, mobile, accessibility, privacy and Production checks.

## Sources

- DigDevBox route: https://www.digdevbox.com/regex-tester/
- RegEx101 current JS flavor: https://regex101.com/?flavor=javascript
- RegEx101 debugger documentation: https://support.regex101.com/application/regex101-pro/regex-debugger/
- RegEx101 creator / user feedback (Dec 17, 2026): https://www.reddit.com/r/regex/comments/1yn4ket/im_the_creator_of_regex101_i_finally_built_a/
- RegExr public repository and README: https://github.com/gskinner/regexr/
- Related user discussion on flavor differences and offline/local-first expectations: https://www.reddit.com/r/SideProject/comments/1vf0apd/
