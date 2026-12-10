# IPv4 Address Converter and MAC Address Generator — browser acceptance

Date: 2026-12-10  
Existing routes: `/ipv4-address-converter/`, `/mac-address-generator/`  
Keyword-map state: P2 candidate records; no priority, demand or title claim is changed by this validation.

## Source-backed product contracts

### IPv4 Address Converter
The component converts a validated IPv4 address into unsigned decimal, uppercase 32-bit hexadecimal, 32-bit binary, full IPv4-mapped IPv6 notation and compressed-prefix IPv4-mapped IPv6 notation. Invalid addresses show the inline validation message and clear stale conversion outputs. This is address-format conversion, not subnet, CIDR or range calculation; those remain on their existing canonical tools.

### MAC Address Generator
The component supports a batch quantity of 1–100, a partial hexadecimal prefix, uppercase/lowercase output and colon, hyphen, dot or no separator. Generated values are random; the tool does not allocate vendor OUIs, guarantee global uniqueness, establish device availability or prove that an address is assigned to a real device.

## Browser acceptance coverage

- IPv4: exact decimal/hex/binary/IPv6 reference values for 192.168.1.1; invalid-input feedback, stale-output clearing and valid recovery; eight-digit uppercase hex including `10.0.0.1 → 0A000001`; 320px layout.
- MAC: six-byte output; batch quantity; case and separator transformation; invalid-prefix feedback and correction; clipboard fidelity; 320px layout.
- Both specs run in the existing Main Chromium Verify lane. The existing grouped network-tool screenshot artifact is reused; no workflow, runner or Playwright project was added.

## Validation history and root-cause resolution — 2026-12-10

### First current-Main candidate
Candidate head: `cd4906117601dea620a12887633244343708292a`.

- Exact-head CI [#48479699299](https://github.com/yqh-core/dev-tools/actions/runs/48479699299): SUCCESS.
- Verify [#48479699243](https://github.com/yqh-core/dev-tools/actions/runs/48479699243): **367 passed / 1 failed** out of 368 Chromium tests.
- The sole failing case was not a flaky selector: the product's invalid conversion outputs were cleared, but the visible invalid-address feedback did not render. Source inspection confirmed `useValidation()` was created and its status guarded output values, but the validation object was not passed into the existing `c-input-text` component.

### Corrected source and final exact-head gates
Final head: `d64c91cfe8f531733e662fe489f762ebee2446fd`.

- Source correction: pass the existing validation object to the IPv4 input via `:validation="validation"`. The validation rule and stale-output clearing are unchanged; the expected error message is now rendered by the shared input component.
- Exact-head CI [#48481458574](https://github.com/yqh-core/dev-tools/actions/runs/48481458574): SUCCESS.
- Exact-head Verify [#48481458660](https://github.com/yqh-core/dev-tools/actions/runs/48481458660): SUCCESS, **368 passed / 0 failed**.
- The Main validation job completed all 38 steps successfully, including typecheck/build, the full Chromium suite, grouped responsive screenshot uploads, artifact integrity validation and aggregate gate.
- Responsive network-tool evidence: [IPv4 / MAC screenshot artifact](https://github.com/yqh-core/dev-tools/actions/runs/48481458660/artifacts/16370068529) (verify artifact inventory also records the final group name and size).
- Cloudflare Pages PR Preview checks `coderkit` and `apistudio`: SUCCESS. They are Preview checks only, not Production publication.
- PR [#492](https://github.com/yqh-core/dev-tools/pull/492) is Ready for review and GitHub reports clean mergeability. It has not been merged or published.

## SEO and release boundary

These are existing canonical routes, not new content targets. The candidate keyword-map entries remain P2; no search-demand or ranking inference is made. This batch does not create a guide or modify page copy, title/H1/meta, route registry, canonical, robots or Sitemap.

No traffic, analytics, Search Console, GA4, ranking or search-performance data was queried. No production configuration, consent, DNS/Cloudflare setting, AdSense action, paid service or spend was changed.
