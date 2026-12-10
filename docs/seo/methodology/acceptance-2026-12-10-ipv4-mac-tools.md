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
