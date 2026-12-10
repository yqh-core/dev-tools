# IPv4 Address Converter and MAC Address Generator — browser acceptance

Date: 2026-12-10  
Existing routes: `/ipv4-address-converter/`, `/mac-address-generator/`  
Keyword-map state: P2 candidate records; do not promote or alter title/metadata based on this test batch.

## Source-backed product contracts

### IPv4 Address Converter
The current component converts a validated IPv4 address into an unsigned decimal integer, uppercase hexadecimal, 32-bit binary, full IPv4-mapped IPv6 notation and compressed-prefix IPv4-mapped IPv6 notation. Invalid addresses now show the same explicit validation feedback pattern used by the other validated tools and clear all conversion output. This is address-format conversion, not subnet, CIDR or range calculation; those are handled by their own existing canonical tools.

### MAC Address Generator
The component supports a batch quantity of 1–100, a partial hexadecimal prefix, uppercase/lowercase output and colon, hyphen, dot or no separator. The generator creates random values; it does not allocate vendor OUIs, guarantee global uniqueness, establish device availability or prove a generated address is assigned to a real device.

## Browser acceptance

- IPv4: exact decimal/hex/binary/IPv6 reference values for 192.168.1.1; invalid input shows `Invalid ipv4 address`, clears stale output and a valid address recovers; 320px layout and screenshot.
- MAC: default six-byte format/prefix; batch quantity and lowercase/hyphen transformation; invalid-prefix feedback and correction; clipboard fidelity; 320px layout and screenshot.
- Both specs run in the existing Main Chromium Verify lane. The combined network-tool screenshot group is reused; no new workflow, runner or Playwright project is introduced.

## SEO and release boundary

These are existing routes, not new content targets. The candidate keyword-map entries remain P2 / not landed; this batch does not promote their search intent, create a guide, modify page copy, title/H1/meta, route registry, canonical, robots or Sitemap. Source behavior and browser usability are acceptance criteria, not evidence of indexing, ranking or traffic.

No analytics, GSC or GA4 data was queried. No production configuration, consent, DNS/Cloudflare, AdSense, paid service or spend is changed.

## First exact-head validation and correction — 2026-12-10

Initial head: 318e94f566c0a58198c70959987990e3c60bc119.

- Exact-head CI run [#48472080386](https://github.com/yqh-core/dev-tools/actions/runs/48472080386) passed. The independent Verify run [#48472080427](https://github.com/yqh-core/dev-tools/actions/runs/48472080427) completed with two browser assertion failures; typecheck and the application build passed, while the Main Chromium step failed and the aggregate required gate consequently failed.
- IPv4: the 32-bit hexadecimal output omitted a leading zero for 10.0.0.1 (A000001). The converter now pads hexadecimal output to eight characters, matching the four-octet / 32-bit representation. The deterministic test expects 0A000001.
- MAC: the valid partial prefix aa-bb was correctly normalized using the selected defaults (uppercase and colon separator), producing AA:BB:... The recovery assertion incorrectly expected lowercase prefix text; it now checks the actual default uppercase output. The separate lowercase/hyphen test passed on the initial run.
- No URL, title, H1, meta description, keyword-map priority, canonical, robots, Sitemap, locale, analytics or production configuration changed.

Fresh exact-head CI and independent Verify are required after this correction. The prior failed Verify is retained as diagnostic evidence, not validation for the corrected head.
