# Acceptance — Text Replacer, MIME Types and Phone Parser

Date: 2026-12-10  
Repository: \`yqh-core/dev-tools\`  
Base Main: \`974c97a94450c6238d4ca02843e262a1fefa8ac6\`  
Scope: three existing canonical routes; no URL or protected public-copy changes.

## Text Replacer — \`/text-replacer/\`

The browser suite verifies literal matching with regex metacharacters (including \`$5.00\`), the default case-sensitive result and optional case-insensitive matching, regex mode, literal replacement-string semantics (\`$&\` / \`$1\` remain literal), deletion through an empty replacement, invalid-regex feedback and recovery. The 320×844 screenshot is captured from the real working UI; width assertions also cover 390px.

## MIME Types — \`/mime-types/\`

The suite verifies MIME-to-extension and extension-to-MIME lookup plus generated Nginx, Apache and static \`_headers\` snippets. Search is exercised by MIME name and file extension, including the no-results state. The responsive browser test selects a JSON MIME type, checks all three snippets at 320px, searches the curated mapping and confirms no document-wide overflow at 320px and 390px. The local package mapping is curated; it is not represented as the complete IANA registry.

## Phone Parser — \`/phone-parser-and-formatter/\`

The parsed detail rows now have unique labels and keys: \`ISO country code\` and \`Country name\`, instead of using \`Country\` twice. Browser acceptance verifies both values for a US number and checks that the rendered labels are unique. Batch acceptance verifies US/UK and invalid-number results, the actual downloaded CSV content, the documented 200-number limit, the 100-character per-line limit and recovery after correction. The mobile suite checks single-number details and batch controls at 320px and document width at 390px.

## Validation contract

- Keep all three existing routes, their locked titles and public editorial copy unchanged.
- Register all three specs in the existing Main Chromium Verify lane and exact path-ownership test.
- Keep one grouped responsive screenshot artifact in the existing Main job; no new workflow, job, runner or Playwright project.
- Exact-head CI and independent Verify must pass. Inspect the artifact contents and screenshot dimensions before merge.
- No traffic, GSC, GA4, Bing, rank, search-performance or demand data is needed or queried for this task.
- No manual Production deploy, DNS/Cloudflare settings, analytics-consent change, AdSense action or paid spend is included.
