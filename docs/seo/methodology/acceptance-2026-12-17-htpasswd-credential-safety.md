# .htpasswd generator: remove preset credentials and use unbiased APR1 salts

Date: 2026-12-17  
Scope: existing DigDevBox route `/htpasswd-generator/` only.  
Classification: source-verified credential-safety correction; exact-head validation pending.

## Finding

The route initialized its first user row with `username: 'admin'` and `password: 'myPassword'`. The format default is APR1. Clicking **Generate .htpasswd** without editing the form therefore created a valid-looking authentication file whose credential was already public in the shipped client source and guide examples.

Hashing that default password does not make the credential secret. A visitor deploying the generated file unchanged could deploy a predictable Basic Auth credential.

The route's existing service already rejects empty usernames and passwords, so no new validation rules or server-side processing are needed to correct this.

## Change

- Start with one empty username/password row; keep the existing Add user, validation, algorithms, verifier and download workflow.
- Render both generated-password and verifier-password inputs as masked password controls, while preserving the shared component's explicit show/hide affordance and autocomplete-off behavior.
- Keep the APR1 salt at eight characters, but select every character with the existing `secureRandomInt` rejection-sampling helper. The previous direct byte-modulo operation slightly biased the APR1 alphabet.
- Do not change visible editorial copy, route metadata, URLs, keyword mapping, canonical, robots, Sitemap, locale or internal links.
- No server, network, analytics, advertising, consent or account behavior is introduced.

## Acceptance

1. Initial username and password controls are empty.
2. Clicking Generate before entering a username shows the existing username-required validation and produces no output.
3. Both password-entry controls render with `type=password` and remain masked unless the user activates the existing show/hide affordance.
4. Existing browser coverage still verifies multi-user APR1 output, independent salts, duplicate-name and empty-password rejection, download, verifier round-trip, bcrypt output and 390px layout. The 390px flow explicitly supplies credentials after the form's new empty default.
5. Existing shared `secureRandomInt` tests retain coverage for rejection sampling and invalid random-source values.
6. Exact-head CI and independent Verify must both be terminal SUCCESS before merge. The existing Verify Main Chromium cohort already owns this route's E2E file; do not add a separate workflow or duplicate lane.

## Evidence boundary

Source inspection establishes the preset credential, unmasked password field defaults and code path. This record does not claim that any visitor deployed the default credential, that the site was exploited, or that the change is in Production. No GSC, GA4, Bing, ranking, traffic, ad-performance or revenue data was accessed.
