# Acceptance — Roman Numeral Converter existing-route correctness (2026-12-15)

## Objective

Repair two observable correctness defects in the existing `/roman-numeral-converter/` route while preserving its public SEO contract and free-product behavior.

## Source findings

1. The canonical Roman numeral regex allowed each of its component groups to match an empty string. As a result, `isValidRomanNumber('')` returned `true`, `romanToArabic('')` reduced an empty sequence to `0`, the UI displayed `0`, and the Copy action stayed enabled for blank input.
2. The Arabic output copy source was `() => String(outputNumeral)`. `outputNumeral` is a Vue ComputedRef object. The project locks `@vueuse/core@10.3.0`, whose `useClipboard` calls `toValue(source)`, invoking the getter and receiving the object's string representation rather than the computed numeric value.

## Implementation

- `isValidRomanNumber` now explicitly requires non-empty input with no leading/trailing whitespace before applying the existing canonical-form regex; this also blocks the JavaScript `# Acceptance — Roman Numeral Converter existing-route correctness (2026-12-15)

## Objective

Repair two observable correctness defects in the existing `/roman-numeral-converter/` route while preserving its public SEO contract and free-product behavior.

## Source findings

1. The canonical Roman numeral regex allowed each of its component groups to match an empty string. As a result, `isValidRomanNumber('')` returned `true`, `romanToArabic('')` reduced an empty sequence to `0`, the UI displayed `0`, and the Copy action stayed enabled for blank input.
2. The Arabic output copy source was `() => String(outputNumeral)`. `outputNumeral` is a Vue ComputedRef object. The project locks `@vueuse/core@10.3.0`, whose `useClipboard` calls `toValue(source)`, invoking the getter and receiving the object's string representation rather than the computed numeric value.

## Implementation

-  anchor from accepting a match before a final line terminator.
- `romanToArabic` returns `null` for empty, whitespace-only and non-canonical values via the existing validation contract.
- The Arabic output clipboard getter reads `outputNumeral.value`.
- Service tests cover empty and whitespace values, leading/trailing spaces and newlines, valid canonical numerals from 1 to 3999, malformed repetition/subtractive patterns, lowercase/non-Roman characters, and reverse conversion values including `XLII` → `42` and `MMMCMXCIX` → `3999`.

## Browser acceptance

- Open the existing `/roman-numeral-converter/` route; the initial valid `XLII` input displays `42` and enables Copy.
- Clear the Roman input; the result becomes empty, invalid feedback appears and Copy is disabled.
- Enter a malformed string such as `IIV`; it remains invalid and Copy remains disabled.
- Restore `XLII`; the error feedback clears, output returns to `42`, and Copy becomes enabled.
- Grant clipboard read/write in the browser test, click the Roman-to-Arabic Copy action and assert the exact clipboard content is the string `42`.
- At a 320px viewport, assert no horizontal page overflow and save `seo-p2-roman-numeral-converter-320.png` under a dedicated `roman-numeral-converter-responsive` artifact.

## Validation ownership

- The route-specific spec is registered exactly once in `.github/workflows/verify.yml` Main Chromium suite.
- The spec path is registered in `scripts/workflow-validation-ownership.check.mjs` under Main specs.
- The dedicated screenshot artifact is registered in the Main artifact allowlist; the `scripts/workflow-action-runtime.node-check.mjs` expected `actions/upload-artifact` reference count is synchronized from 43 to 44.
- CI and independent Verify must both pass for the exact current PR head. The first pre-rebase attempts found and corrected the artifact count and test-formatting issues; no failed or cancelled older-head result can be reused.

## SEO and release scope

This is a correctness repair to an existing P2 route. It does not create or alter a URL, title, H1, meta description, public copy, keyword mapping, canonical, robots rule, Sitemap entry, guide copy, locale URL architecture, analytics, ads, consent/CMP, DNS, Cloudflare, Worker, Pages or Production setting.

All DigDevBox functionality remains free. No AdSense review, account change, advertising placement or consent/CMP change is authorized by this task. A passing CI/Verify run is not evidence of a Production deployment or fresh Production crawl.

