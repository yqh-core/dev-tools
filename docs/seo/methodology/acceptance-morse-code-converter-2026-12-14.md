# Existing-route acceptance: Morse Code Converter — 2026-12-14

**Repository:** `yqh-core/dev-tools`  
**Original Main base:** `5875e67cfb371fcc990e3d4be1083c74538ae629`  
**Merged Main:** `0396fc3458c5af08062641fb642c0481e49c7d49`  
**PR:** [#548](https://github.com/yqh-core/dev-tools/pull/548)  
**Branch:** `seo/morse-code-data-loss-20261214`  

**Route:** `/morse-code-converter/`  
**Status:** MERGED into Main via PR #548; PR and post-merge validation all successful.

## Source-confirmed defect

The existing encoder mapped each character with `MORSE[c] ?? ''` and filtered empty results. Any character not present in the map was silently deleted, so mixed supported/unsupported text could produce a plausible but incomplete Morse string.

The decoder accepted the dot/dash character class and then mapped unknown code groups to `?`, without an error state. Its syntax error message also included a comma even though the regex did not accept literal commas.

## Implementation

- Extracted the existing A–Z, 0–9 and punctuation map into a pure model without changing the established mapping.
- Encoding now detects unsupported characters before producing output; it returns an explicit error and an empty output rather than partial conversion.
- Decoding now rejects invalid characters, identifies unknown dot/dash sequences, and returns no partial output for invalid sequences.
- Existing word spacing, slash separators and the accepted pipe/full-width pipe aliases remain supported.
- The route, tool registry, page title/H1/meta, keyword map, guide copy, canonical, robots, Sitemap, locale and internal links are unchanged.

## Acceptance coverage

Unit suite:
- common text, digits, supported punctuation and word boundaries;
- unsupported CJK/emoji rejected without data loss;
- round-trip-compatible decoding, including pipe word separators;
- invalid punctuation and unknown Morse groups;
- empty and whitespace-only input.

Main Chromium suite:
- supported text and punctuation;
- unsupported Unicode error, empty output and valid-input recovery;
- pipe-separated decode and unknown / syntactically invalid sequence errors;
- 320px horizontal-overflow check with screenshot `seo-p2-morse-code-converter-320.png`.

The E2E spec is registered once in the existing Main Verify command and `mainSpecs` ownership list. The screenshot uses the existing artifact workflow pattern with `morse-code-converter-responsive`. No new runner, Playwright project or workflow lane is introduced.

## Release and commercialization boundaries

The change targets task correctness and does not add a page or make an SEO claim. Keep S1′ copy locks and all public EN/ZH guide copy unchanged. No production deployment, DNS/Cloudflare configuration, consent/CMP, AdSense, payment, account, storage, paid spend or external setting is changed.

The all-free model remains in effect. AdSense remains BLOCKED / UNKNOWN pending owner-side Sites/ads.txt, Policy Center including Regulatory/TCF, and Privacy & Messaging / certified CMP evidence. No performance, traffic, GSC, GA4, Bing, ranking, ad report, earnings or revenue data was queried.

## Validation ledger

- Source defect: **VERIFIED** by Main implementation.
- Pure model and browser test sources: **ADDED**.
- Final exact-head PR CI [#49215632750](https://github.com/yqh-core/dev-tools/actions/runs/49215632750) and Verify [#49215632749](https://github.com/yqh-core/dev-tools/actions/runs/49215632749): **SUCCESS** on `d62e4852`.
- Squash merge commit: `0396fc3458c5af08062641fb642c0481e49c7d49`.
- Post-merge Main CI [#49242298071](https://github.com/yqh-core/dev-tools/actions/runs/49242298071) and Verify [#49242298126](https://github.com/yqh-core/dev-tools/actions/runs/49242298126): **SUCCESS** on exact Main `0396fc3`.
- No separate manual Production deployment, DNS, Cloudflare/Pages, consent or AdSense mutation was performed; post-merge CI/Verify do not alone prove a production release.
