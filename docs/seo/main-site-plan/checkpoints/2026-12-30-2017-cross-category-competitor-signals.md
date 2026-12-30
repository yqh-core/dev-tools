# DigDevBox Main — cross-category competitor product-signal checkpoint

**Date:** 2026-12-30 20:17 +08  
**Scope:** DigDevBox Main only — `yqh-core/dev-tools` / `https://www.digdevbox.com/`.  
**Application-source baseline:** `63719cfc0c1caad17798a47f0c0edf954ee92c13`.  
**Type:** Bounded public competitor-repository / issue review. No DigDevBox product or public-copy changes.

## Why this checkpoint exists

The 19:46 JSON competitor review already covered JSONLint, JSON Crack and the distinction between JSON Formatter and JSON Workspace. This checkpoint does **not** repeat that inventory. It adds cross-category evidence from general developer-tool competitors and focuses on user pain points that can inform existing Main routes after the current release/privacy gates clear.

## Competitor evidence and user pain points

| Competitor / public evidence | User pain or successful product signal | What DigDevBox should learn |
|---|---|---|
| [IT-Tools](https://github.com/CorentinTh/it-tools) | Its public positioning emphasizes a focused collection of everyday developer/IT tasks, strong UX, open source and self-hosting. Its README provides a direct contribution/feature-request path. | Discovery and low-friction access are valuable. Continue task-first navigation and useful category relationships; do not imitate a tool-count race. |
| [IT-Tools issue #1838](https://github.com/CorentinTh/it-tools/issues/1838) | A user reports integer values changing after formatting. This is a concrete data-integrity pain point in a common formatter workflow. | Numeric fidelity and round-trip correctness are trust features. Preserve precision tests and avoid silently normalizing values. |
| [IT-Tools issue #1833](https://github.com/CorentinTh/it-tools/issues/1833) | A user reports the side-navigation scrollbar drag being obstructed by navigation entries. | Navigation must remain usable with long lists and pointer/touch interaction; test scrolling, focus and responsive states, not just visual appearance. |
| [IT-Tools issue #1830](https://github.com/CorentinTh/it-tools/issues/1830) | A Chinese-language user reports that switching locale still leaves some interface strings in English. | Translation completeness is a trust and usability concern. Preserve the English-first architecture, but maintain translation parity for existing supported UI rather than adding thin localized URL families. |
| [IT-Tools releases](https://github.com/CorentinTh/it-tools/releases) | The surfaced upstream release history shows a long gap since the listed 2024 release; a community reply points to a fork as a more actively maintained alternative. Treat maintenance observations as time-bound, not a permanent project verdict. | Reliability, current correctness and transparent maintenance can differentiate a product even without the largest catalogue. Do not claim competitor abandonment or superiority. |
| [DevToys issue #1645](https://github.com/DevToys-app/DevToys/issues/1645) | A user reports a clipboard shortcut causing a JSON editing/formatting UI freeze for over 30 seconds. | Copy/paste is a primary developer workflow. Clipboard operations should be fast, predictable and tested with selected text and large content. |
| [DevToys issue #1662](https://github.com/DevToys-app/DevToys/issues/1662) | A user describes repeatedly formatting two JSON/XML documents before comparing them. | Cross-tool workflow friction is real. Related-task links and a future explicit structural diff may help, but do not duplicate or blur the formatter/workspace roles. |
| [DevToys issue #1190](https://github.com/DevToys-app/DevToys/issues/1190) | A user requests configurable font size or system-font scaling for accessibility. | Readability and accessible controls matter for repeated tool use. Keep keyboard, contrast, text scaling and small-screen acceptance in product-quality reviews. |
| [CyberChef issue #2683](https://github.com/gchq/CyberChef/issues/2683) | A request for broad general developer-tool parity was declined because the project's stated focus is analysis of unknown data and cyber-related tasks, and maintainers cited maintenance overhead. | Strong products protect their scope. DigDevBox should build coherent task groups and avoid feature accumulation that weakens reliability or maintenance. |

These are public, self-selected issue reports and repository descriptions, not representative user research, prevalence estimates, market-share data or ranking factors. One report does not establish how common a problem is.

## Main-site implications

1. **Correctness before breadth:** keep numeric fidelity, malformed-input handling, explicit limits, deterministic output and safe error recovery as first-class acceptance criteria.
2. **Interaction quality:** preserve copy/paste, keyboard focus, scroll behavior, mobile layout and accessible text controls as task-completion requirements.
3. **Workflow continuity:** use relevant internal links to help a user move between genuinely adjacent tasks. Do not create forced cross-links or duplicate tools.
4. **Localization quality:** fix incomplete existing translations only within the current approved route architecture and after copy/release gates; do not create parallel language URL families.
5. **Product scope:** keep the positioning around fast, privacy-friendly developer tools for everyday workflows. Do not expand the catalogue simply to match competitor counts.
6. **Trust:** accurately explain browser-local persistence, network-relayed operations and clearing semantics. Never imply that local storage means data is not stored.

## Execution boundary

- The current Main release/SEO gate remains #730 OPEN / fail-closed. Do not start a new P1 product-code batch or trigger a dummy deployment.
- #787 remains OPEN. The coordinated persistence + clear/reset + point-of-use disclosure + EN/ZH policy + regression batch remains gated by release acceptance and formal S1–S12 / S1′ clearance.
- #196 remains BLOCKED / UNKNOWN pending owner-side AdSense Sites, Policy Center and certified CMP evidence.
- Keep 121 existing canonical routes / 26 clusters, six-video methodology, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first architecture and frozen public-copy rules.
- All tools remain free/local-first. Never transmit tool inputs, credentials, code, JSON, files, API payloads or browser workspaces to advertisers or lead partners. Partner outreach remains NOT SENT.
- No GSC, GA4, traffic, rankings, clicks, impressions, search-volume, ad-performance or revenue data accessed. No local WSL command, test, benchmark or browser probe executed or claimed. No application, public-copy, Production, Cloudflare, DNS, analytics, consent, ads, billing or runner setting changed.

## Next bounded action

Keep the release and privacy gates intact. On the next permitted product batch, choose one source-confirmed correctness or interaction gap, define a narrow acceptance contract, add regression coverage, and validate the exact candidate SHA before merge. Do not repeat completed inventories or infer demand from these anecdotes.
