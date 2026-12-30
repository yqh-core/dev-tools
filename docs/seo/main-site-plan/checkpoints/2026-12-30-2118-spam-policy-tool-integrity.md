# Google Search spam-policy applicability checkpoint — 2026-12-30 21:18 +08

**Scope:** DigDevBox Main only. Documentation and policy applicability review; no application source, public copy, routes, ads, consent, Production, or partner settings changed. No GSC, GA4, traffic, rankings, query-volume, ad-performance, or revenue data accessed.

## Official policy checked

Reviewed the current Google Search Central [Spam policies for Google web search](https://developers.google.com/search/docs/essentials/spam-policies) and the [latest documentation updates](https://developers.google.com/search/updates).

Relevant policy sections:
- **Misleading functionality:** a page must not promise a tool or service and then divert users to deceptive ads instead of providing the claimed functionality.
- **Malicious practices:** user expectations, actual outcomes, security and privacy must not be deceptively mismatched; the policy also addresses unwanted software and back-button hijacking.
- **Link spam:** paid/sponsored links are allowed when properly qualified with `rel="sponsored"` or `rel="nofollow"`; paid links must not be used to manipulate ranking credit.
- **Scaled content abuse / doorway abuse:** do not create thin query-fanout pages, near-duplicate pages or pages that only funnel searchers to the actual useful tool.

## DigDevBox applicability

1. Keep every advertised tool genuinely functional before any ad or affiliate CTA appears. Never replace a promised tool action with an ad click, forced redirect, deceptive download or unrelated lead form.
2. Keep tool execution, results, copy/export, error recovery and privacy disclosures usable without clicking an advertisement or partner link. Advertising must not hijack browser Back navigation or obscure essential controls.
3. Keep affiliate content contextual and independently useful. Clearly disclose commercial relationships; qualify paid links with `rel="sponsored"` (or `nofollow` where appropriate). Do not buy links, require reciprocal links, or distribute keyword-rich template links.
4. Keep qualified-lead generation separate from tool usage. Never convert pasted code/JSON, credentials, files, API payloads, browser storage, URL fragments or saved workspaces into leads. Any future lead must be a separate, optional, user-initiated, revocable action with recipient, purpose, exact fields and retention disclosed before consent.
5. Preserve the all-free/local-first product promise. Advertising or affiliate monetization must not create a fake free tool, hidden paywall, bait-and-switch or degradation of core task completion.

## Decision

This is an applicability/guardrail update, not evidence of a current DigDevBox policy violation. No immediate code or public-copy change is authorized by this review. Keep #730 OPEN/fail-closed, #787 OPEN pending the coordinated source + UX + EN/ZH policy + clear/reset + regression batch and formal S1–S12 / S1′ clearance, and #196 BLOCKED/UNKNOWN pending owner-side Sites / Policy Center / Privacy & Messaging evidence.

Preserve 121 existing routes / 26 clusters, six-video methodology, SEO Growth Engineering Skill v1.0.6, 30% guide-novelty safeguard, English-first architecture, and the S1–S12 / S1′ freeze. No traffic data accessed; no local WSL execution claimed; no partner outreach sent.

## Evidence

- Google Search Central: https://developers.google.com/search/docs/essentials/spam-policies
- Google Search Central documentation updates: https://developers.google.com/search/updates
- Existing Main commercialization and privacy boundaries: Issue #787 and Issue #196.
