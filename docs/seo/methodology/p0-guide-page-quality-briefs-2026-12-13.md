# P0 guide page-quality briefs — source fact lock — 2026-12-13

**Repository:** `yqh-core/dev-tools`  
**Baseline:** Main `3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4`; source facts below were rechecked by exact PR #542 Verify build `#49107806970`.  
**Purpose:** Internal preparation for the five P0 guides that currently fall below the existing 30% guide-novelty threshold. This is not public copy and does not release S1′.  
**Method:** Six-video integrated SEO methodology — separate intent, product-fact lock, page-format choice, independently useful information, relevant internal discovery and release evidence.

## Operating rule

The goal is not to get five URLs into the Sitemap by rewriting sentences. Each guide must answer a real learning, debugging or implementation task that the actual tool page does not already solve. Use `articleOnlySections` only where the article adds a distinct task outcome. Do not repeat the tool-page intro, steps, FAQs, example, or button labels. Keep the existing 30% local novelty gate unchanged.

Before publication, every claim needs a product-source pointer or a reproducible test. The current S1′ freeze means this document is internal only; no EN/ZH guide record, title, H1, meta description, FAQ, URL or Sitemap policy is changed here.

## 1. JWT Parser — P0 / 15% novelty

**Canonical task:** inspect a three-part compact JWT/JWS to understand its JOSE Header and Claims Set Payload, without treating decode as proof of authenticity.

**Verified source facts**
- `src/tools/jwt-parser/jwt-parser.service.ts` accepts exactly three dot-separated compact segments; Header and Payload must be Base64URL-encoded JSON objects.
- The service returns the third Signature segment unchanged. It is not decoded or cryptographically verified.
- `exp`, `nbf` and `iat` formatting treats numeric NumericDate values as seconds and formats them in the browser's local time zone; the tool does not enforce expiry or not-before.
- Five-segment compact JWE input is not supported.
- Existing unit/E2E coverage includes malformed segments, Base64URL, JSON object shape, unverified signature warning and no outbound request.

**Independent guide task to prepare**
- A "JWT decodes but my API still returns 401" troubleshooting flow: separate parseability from signature verification, trusted key selection, issuer, audience, expiry/not-before and clock-skew checks.
- A redacted example showing how the same claim timestamp looks in UTC and local time, clearly labelled as display-only.
- A compact JWS vs compact JWE identification checklist (three versus five segments) and the limits of this decoder.

**Do not claim**
- That the page verifies a signature, validates a token, checks an issuer/audience policy or decrypts JWE.
- That a visible `alg` label proves which cryptographic operation was actually applied.
- That a decoded claim is trusted.

**Related existing paths:** the JWT task cluster contains `/jwt-parser/`, `/base64-string-converter/`, `/date-converter/` and `/unix-timestamp-converter/`. Only add a cross-link where it is a genuine next diagnostic step.

## 2. Date Converter — P0 / 25% novelty

**Canonical task:** convert a date/time string among the ten actual supported formats and inspect how the same instant is represented.

**Verified source facts**
- `src/tools/date-time-converter/date-time-converter.vue` defines a fixed ten-format list: JavaScript locale date string, ISO 8601, ISO 9075, RFC 3339, RFC 7231, Unix timestamp seconds, millisecond Timestamp, UTC string, Mongo ObjectID and Excel serial.
- It detects an input format using the implementation's fixed matchers and uses a selectable format when detection is ambiguous. It is not a general-purpose format-token editor.
- The exact E2E fixture `2023-04-12T23:10:24+02:00` verifies ISO 8601, ISO 9075, RFC 3339, RFC 7231/UTC, Unix seconds `1681333824`, milliseconds `1681333824000`, Mongo ObjectID `64371e400000000000000000` and Excel serial `45028.88222222222`.

**Independent guide task to prepare**
- A format selection matrix: when to use an offset-bearing ISO/RFC value, an HTTP-date string, epoch value, Mongo ObjectID timestamp prefix or Excel serial.
- A step-by-step timezone incident example explaining the difference between a wall-clock time, explicit UTC offset and absolute instant.
- A data-interchange example comparing locale-ambiguous `01/02/2026` with an unambiguous ISO date, grounded in the actual fixed input/output behavior.

**Claim-integrity review required**
- The existing guide's `about` discusses custom date-format tokens such as `YYYY`, `yyyy`, `MM`, `DD` and `dd`. The current tool UI does not accept a custom token pattern; it offers a fixed list of supported formats. Treat any implication that users can enter token patterns into this tool as a wording mismatch to resolve only after S1′ clearance.
- Do not describe a locale date string as a stable interchange format.

**Do not claim**
- Arbitrary Moment/Day.js/date-fns pattern parsing or a custom format-token editor.
- That a date without an offset necessarily identifies a globally unambiguous instant.

## 3. Basic Auth Generator — P0 / 25% novelty

**Canonical task:** generate or inspect an HTTP Basic Authorization value, then create a safe client example for a known HTTP(S) endpoint.

**Verified source facts**
- `src/tools/basic-auth-generator/basic-auth-generator.service.ts` decodes UTF-8 Base64 credentials and splits at the first colon; further colons remain part of the password.
- Control characters are rejected; the username field rejects colon.
- The sample client builder accepts an absolute HTTP or HTTPS URL, rejects embedded URL credentials and strips the fragment before generating examples.
- cURL, Node.js fetch and Python Requests examples use environment variables for the credentials. The tool generates example text; it does not fetch the supplied request URL.
- The UI explicitly says Base64 is encoding, not encryption, and instructs users to use HTTPS.

**Independent guide task to prepare**
- A 401 troubleshooting checklist: scheme prefix, exact username/password pair, UTF-8 handling, first-colon delimiter, accidental whitespace and whether the server expects Basic rather than Bearer/API-key auth.
- A practical shell/client workflow that exports credential environment variables before invoking the generated cURL/Node/Python example, without embedding secrets in source snippets.
- Explain why a URL fragment is not part of an HTTP request target and why credentials embedded in URLs should be avoided.

**Do not claim**
- That the generator sends a live request or validates credentials against a server.
- That Base64 protects credentials or that Basic Auth is safe without TLS.
- That every browser clipboard/history/tooling layer is a safe place to keep a real secret.

## 4. Unix Timestamp Converter — P0 / 26% novelty

**Canonical task:** distinguish epoch seconds from JavaScript-style millisecond timestamps, convert them to readable date formats and diagnose timezone display differences.

**Verified source facts**
- `src/utils/datetime.ts` detects a positive digit-only Unix-seconds string with 1–10 digits and a millisecond Timestamp with 1–13 digits; seconds detection is checked before the broader millisecond matcher.
- `src/tools/unix-timestamp-converter/unix-timestamp-converter.vue` supports seconds, milliseconds, ISO 8601, RFC 3339, UTC format and JavaScript locale string. The component intentionally has a reduced epoch-centric format list; the full date-format collection lives on `/date-converter/`.
- Existing E2E fixtures prove `1681333824` seconds converts to `1681333824000` milliseconds and `Wed, 12 Apr 2023 21:10:24 GMT` in UTC.
- The current matcher does not detect microseconds or negative timestamp strings as Unix seconds.

**Independent guide task to prepare**
- A log triage workflow: count digits, check whether the producer uses seconds or milliseconds, compare UTC with local display, then inspect the receiving language's Date API.
- A concise 32-bit signed-seconds 2038 explanation, separating the legacy storage boundary from this tool's own 10-digit detector and JavaScript Date milliseconds.
- A "format mismatch" decision tree for values that look like timestamps but contain microseconds, a negative sign or unsupported precision.

**Claim-integrity review required**
- The existing guide mixes "10 digits until 2038" with "10 digits good until 2286". These describe different limits: signed 32-bit seconds storage reaches its 2038 boundary; a 10-digit positive decimal detector can still accept later values. Explain the distinction explicitly after copy clearance.
- The existing guide references microseconds as a possible telemetry unit. The current tool does not auto-detect or convert microsecond input as a supported format; that must be stated clearly.

**Do not claim**
- That the tool supports microseconds, nanoseconds, negative epoch values or arbitrary precision integers.
- That 2038 is a limitation of this browser tool's 10-digit matcher.

## 5. Password Generator — P0 / 27% novelty

**Canonical task:** generate a random password with chosen length and an eligible character pool using the browser's cryptographic random source.

**Verified source facts**
- `src/tools/password-generator/password-generator.service.ts` uses `crypto.getRandomValues` and rejection sampling for random indices; this is different from the ordinary-random Token Generator.
- The UI exposes uppercase, lowercase, numbers, symbols and ambiguous-character switches; length is 8–128 with default 20. Default ambiguous characters `I/l/1/O/0/o` are excluded.
- The current generation algorithm builds a combined alphabet, repeats it, securely shuffles, then takes the requested prefix. It does not guarantee at least one output character from every enabled class.
- There is no passphrase mode, password-strength meter, breached-password check or account/password-manager integration.
- The source defect that omitted lowercase `t` was fixed by PR [#542](https://github.com/yqh-core/dev-tools/pull/542), merged as `3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4`. The service now exposes `buildPasswordAlphabet()`, uses the full lowercase alphabet and preserves default ambiguous-character exclusions. Exact CI #49107807001 passed 158 test files / 1,783 unit tests; Verify #49107806970 passed Main build/typecheck and 526/526 Chromium tests. This code fix does not authorize or imply public guide-copy changes.

**Independent guide task to prepare**
- Explain character-pool size versus length, why longer random strings generally provide a larger search space, and how excluding ambiguous characters affects the pool.
- Show why a character-class toggle defines eligible characters rather than guaranteeing one of each class, unless the algorithm is specifically changed and validated.
- A short safe handling workflow: generate locally, copy once, store in a password manager, use a unique password per account and avoid pasting secrets into untrusted/shared devices.

**Claim-integrity review required**
- The current guide gives broad statements about 16+ character strength and implies stronger-than-any-human-memorable phrases. Rephrase only after a vetted entropy model is available; strength depends on actual pool size, length and generation distribution.
- Do not use an exact entropy/guess-time figure until a validated model accounts for the implementation's output distribution.
- Do not describe a passphrase mode or guaranteed per-class composition.

**Do not claim**
- A strength score, breach check, password storage, passphrase generator, character-class guarantee or mathematically uniform independent sampling without separate implementation and validation evidence.

## Shared editorial evidence gate

Before any public article improvement:
1. Use the source facts above to create an EN/ZH outline with a different user task from the matching tool page.
2. Use a small number of valid, repeatable examples backed by existing or newly scoped tests.
3. Record the exact intended `articleOnlySections`, internal links and expected uniqueness delta in an internal PR description.
4. Check the guide's full visible output against the tool page; retain the current 30% local novelty safeguard.
5. Verify both locale section counts and content meaning, mobile layout, tool/guide link resolution, canonical, sitemap and prerender output.
6. Obtain the formal S1′ EN/ZH copy clearance before publishing. Until then, keep all briefs internal and do not modify `guides.en.ts` or `guides.zh.ts` article text.

## Source references used for fact lock

All links below point to current Main `3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4`; the Password Generator service and its unit tests now include the merged fix.

- JWT: [service](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/jwt-parser/jwt-parser.service.ts), [component](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/jwt-parser/jwt-parser.vue), [E2E](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/jwt-parser/jwt-parser.e2e.spec.ts).
- Date Converter: [component](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/date-time-converter/date-time-converter.vue), [E2E](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/date-time-converter/date-time-converter.e2e.spec.ts).
- Basic Auth: [service](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/basic-auth-generator/basic-auth-generator.service.ts), [component](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/basic-auth-generator/basic-auth-generator.vue), [E2E](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/basic-auth-generator/basic-auth-generator.e2e.spec.ts).
- Unix Timestamp: [shared format predicates](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/utils/datetime.ts), [component](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/unix-timestamp-converter/unix-timestamp-converter.vue), [E2E](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/unix-timestamp-converter/unix-timestamp-converter.e2e.spec.ts).
- Password Generator: [Main service](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/password-generator/password-generator.service.ts), [UI](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/password-generator/password-generator.tool.vue), [unit tests](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/password-generator/password-generator.service.test.ts), [E2E](https://github.com/yqh-core/dev-tools/blob/3b2ee40b3c0dcf82e0c072b6a713dd90f40a75f4/src/tools/password-generator/password-generator.e2e.spec.ts).

No public copy, title, H1, metadata, route, Sitemap policy, canonical, robots, locale, consent/CMP, ad, Production or DNS setting was changed while preparing this brief.
