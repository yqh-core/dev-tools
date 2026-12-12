# DigDevBox — Developer Tools

**DigDevBox** provides fast, privacy-friendly developer tools for everyday workflows — from JSON and text processing to network, file and DevOps tasks. Most tools process data locally in your browser; tools that require a network query identify that dependency on the tool page.

| | |
| --- | --- |
| **Website** | <https://www.digdevbox.com> |
| **Blog** | <https://notes.digdevbox.com> |
| **Source code** | <https://github.com/yqh-core/dev-tools> |

## Featured workflow

[**JSON Workspace**](https://www.digdevbox.com/json-workspace/) — format, validate, query, transform, compare and generate types in one linked browser-based workflow.

<p>
  <img src=".github/assets/home.png" alt="DigDevBox — developer tools homepage" width="820" />
</p>

## Screenshots

| | | |
| :---: | :---: | :---: |
| ![JWT Decoder](.github/assets/jwt-decoder.png) | ![JSON Formatter](.github/assets/json-formatter.png) | ![Regex Tester](.github/assets/regex-tester.png) |
| JWT Decoder & Parser | JSON Formatter & Validator | Regex Tester |

## Why DigDevBox

- **Task-focused utilities** for practical developer and DevOps workflows
- **No signup, no installation** — open a page and use the tool
- **Local-first by default** — most tools process inputs in your browser. Network-dependent tools may contact an external service or relay; check the individual tool page for its data-flow details before submitting sensitive input.
- **Open source** — GPLv3, self-hostable as a static site

## Tools by category

<!-- generated-tools-list:start -->
### Crypto

- [Random Token Generator — Custom Length & Character Sets](https://www.digdevbox.com/token-generator/) - Generate random strings 1–512 characters long using uppercase, lowercase, digits and optional symbols. Choose the character sets and copy or refresh the result. Uses non-cryptographic randomness; do not use for passwords, API secrets or security tokens.
- [Hash Generator — MD5, SHA-1, SHA-256 Online](https://www.digdevbox.com/hash-text/) - Hash a text string using the function you need : MD5, SHA1, SHA256, SHA224, SHA512, SHA384, SHA3 or RIPEMD160 — with 16-digit MD5 and upper/lower-case hex output
- [Bcrypt Hash Generator & Checker](https://www.digdevbox.com/bcrypt/) - Generate bcrypt hashes with configurable salt rounds and compare plaintext against an existing hash. Runs in your browser; bcrypt hashes cannot be decrypted.
- [UUID Generator — v4, v1, v3, v5 and NIL IDs](https://www.digdevbox.com/uuid-generator/) - Generate UUIDs online for free — v4 random, v1 time-based, v3/v5 namespace UUIDs and NIL, with one-click copy.
- [ULID Generator — Time-Ordered, Sortable IDs Online](https://www.digdevbox.com/ulid-generator/) - Generate ULIDs online — sortable, time-ordered unique identifiers, ideal for database keys and distributed systems.
- [Nano ID Generator — Short, URL-safe Unique IDs Online](https://www.digdevbox.com/nanoid-generator/) - Generate nanoid-style unique IDs online — URL-safe alphabet, any length, batch of up to 200, built with crypto randomness in your browser.
- [Encrypt / decrypt text](https://www.digdevbox.com/encryption/) - Encrypt clear text and decrypt ciphertext using crypto algorithms like AES, TripleDES, Rabbit or RC4.
- [BIP39 passphrase generator](https://www.digdevbox.com/bip39-generator/) - Generate a BIP39 passphrase from an existing or random mnemonic, or get the mnemonic from the passphrase.
- [HMAC Generator — Sign Messages with SHA-256 Online](https://www.digdevbox.com/hmac-generator/) - Generate HMAC signatures online with SHA-256/SHA-512 and a secret key — debug webhook signature mismatches, output hex or Base64. Keys stay in your browser.
- [RSA Key Pair Generator — Create Public & Private PEM Keys](https://www.digdevbox.com/rsa-key-pair-generator/) - Generate an RSA public/private key pair in your browser and copy both PEM outputs. Choose a key size from 256 to 16,384 bits in 8-bit steps; no native OpenSSH output or other key algorithms are included.
- [Password Strength Checker — Entropy & Crack-Time Estimate](https://www.digdevbox.com/password-strength-analyser/) - Estimate password length, character-set entropy, score and brute-force crack time locally in your browser. The estimate does not account for dictionary attacks and is not a guarantee; the password is not uploaded.
- [Password Generator](https://www.digdevbox.com/password-generator/) - Generate strong, secure random passwords online — pick the length (8-128) and character sets, with a cryptographic random source. Ambiguous characters (Il1O0) excluded by default, nothing leaves your browser.
- [PDF Signature Checker — Verify PDF Signatures & Certificates](https://www.digdevbox.com/pdf-signature-checker/) - Inspect supported PDF digital signatures, check signed-byte integrity and certificate trust or expiry, and distinguish unsupported or unreadable files. These are technical checks, not legal certification.
- [PDF Merge — Combine PDF Files Online](https://www.digdevbox.com/pdf-merge/) - Combine two or more PDF files into one document in your browser. Files are merged in upload order, with page counts shown before you start; download the combined PDF.
- [PDF Split — Split PDF Pages or Extract a Range](https://www.digdevbox.com/pdf-split/) - Split a PDF into separate single-page files or extract a selected page range into a new PDF. Check the page count first; processing runs in your browser.
- [PDF Watermark — Add Text Watermarks to PDF](https://www.digdevbox.com/pdf-watermark/) - Add a text watermark to every page of a PDF. Adjust font size, opacity and angle, then choose a single centered line or a tiled layout; processing stays in your browser.
- [PDF Compressor — Reduce PDF File Size Online](https://www.digdevbox.com/pdf-compress/) - Compress a PDF by recompressing embedded photos and rebuilding file structure. Compare before-and-after sizes with balanced or strong compression; text and vector content stay untouched, and the result is never larger than the original.
- [htpasswd Generator & Checker — bcrypt & apr1](https://www.digdevbox.com/htpasswd-generator/) - Build multi-user Apache/Nginx .htpasswd files with bcrypt or apr1. Copy, download or verify a username:hash line locally. Passwords stay in your browser.

### Converter

- [Date Converter — Formats, Time Zones and ISO 8601](https://www.digdevbox.com/date-converter/) - Convert between date formats online — ISO 8601, RFC 3339, UTC, locale, Excel, Mongo ObjectID and Unix timestamps.
- [Unix Timestamp Converter — Epoch to Date, Seconds vs Milliseconds](https://www.digdevbox.com/unix-timestamp-converter/) - Convert a Unix epoch timestamp (seconds or milliseconds) to a readable date, or turn a date into a timestamp online.
- [Number Base Converter — Bases 2–64](https://www.digdevbox.com/base-converter/) - Convert non-negative integers between bases 2–64, including binary, octal, decimal, hexadecimal and custom alphabets. This converts numbers, not text.
- [Roman numeral converter](https://www.digdevbox.com/roman-numeral-converter/) - Convert Roman numerals to numbers and convert numbers to Roman numerals.
- [Base64 Encoder & Decoder — URL-Safe](https://www.digdevbox.com/base64-string-converter/) - Encode and decode Base64 online — URL-safe base64url, padding options, binary-safe text, with RFC 4648 and atob()/btoa() notes. Free, in your browser.
- [Base64 File Converter — Encode & Decode](https://www.digdevbox.com/base64-file-converter/) - Encode files as Base64 or decode Base64 strings and data URIs to preview and download images or documents. Processing stays in your browser.
- [Color Converter — HEX, RGB, HSL, HWB, LCH and CMYK](https://www.digdevbox.com/color-converter/) - Convert and edit colors between HEX, RGB, HSL, HWB, LCH, CMYK and the nearest CSS color name, with a color picker. Values are computed in your browser.
- [Color Contrast Checker — Pass or Fail WCAG AA and AAA](https://www.digdevbox.com/color-contrast-checker/) - Check the contrast ratio between two colours against WCAG 2.x AA and AAA thresholds for normal and large text, with a live text preview.
- [Text Case Converter — camelCase, snake_case & More](https://www.digdevbox.com/case-converter/) - Convert text between camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, uppercase, lowercase and other naming styles. Paste once, choose a format and copy the result.
- [Text to NATO alphabet](https://www.digdevbox.com/text-to-nato-alphabet/) - Transform text into the NATO phonetic alphabet for oral transmission.
- [Text to Binary Converter — ASCII 8-Bit Encoder & Decoder](https://www.digdevbox.com/text-to-binary/) - Convert basic ASCII text to 8-bit binary groups and decode byte-aligned ASCII binary back to text. This is not a Unicode or UTF-8 byte encoder.
- [Text to Unicode Converter — Decimal HTML References & Code Points](https://www.digdevbox.com/text-to-unicode/) - Convert text to decimal HTML numeric character references and back, or convert text to decimal Unicode code-point lists. HTML-reference mode uses UTF-16 code units and does not support hexadecimal entities or \u escapes.
- [YAML to JSON Converter — Convert YAML Online](https://www.digdevbox.com/yaml-to-json-converter/) - Convert YAML configuration data into JSON in your browser. Nested mappings become objects, sequences become arrays, and YAML scalar types are reflected in the JSON output; comments are not preserved.
- [YAML to TOML Converter](https://www.digdevbox.com/yaml-to-toml/) - Convert YAML documents to TOML in your browser. Check nested tables, arrays, and values TOML can represent.
- [JSON to YAML converter](https://www.digdevbox.com/json-to-yaml-converter/) - Simply convert JSON to YAML with this online live converter.
- [JSON to TOML Converter](https://www.digdevbox.com/json-to-toml/) - Convert JSON or JSON5 objects to TOML. Nested objects become tables or dotted keys; arrays become TOML arrays. Unsupported values may prevent conversion.
- [List Converter — Sort & Deduplicate](https://www.digdevbox.com/list-converter/) - Clean up line-by-line lists: remove duplicates, sort or reverse items, trim whitespace, change case, add prefixes or suffixes, and join with a separator.
- [TOML to JSON Converter — Convert TOML Config to JSON](https://www.digdevbox.com/toml-to-json/) - Convert TOML configuration into formatted JSON. Tables and arrays of tables become nested objects and arrays; TOML date and time values are serialized as strings, while comments and formatting are not preserved.
- [TOML to YAML Converter](https://www.digdevbox.com/toml-to-yaml/) - Convert TOML documents to YAML in your browser. Preserve table structure and arrays of tables as YAML mappings and lists.
- [XML to JSON Converter — Convert XML Online](https://www.digdevbox.com/xml-to-json/) - Convert XML into JSON in your browser. Elements become objects, repeated elements become arrays, and attributes and text are represented with separate keys.
- [JSON to XML Converter](https://www.digdevbox.com/json-to-xml/) - Convert JSON objects and arrays to XML. Set the root element and array item names, preview the output, then copy or download the generated XML in your browser.
- [Markdown to HTML Converter — Live Preview & HTML Output](https://www.digdevbox.com/markdown-to-html/) - Convert Markdown to HTML with a live preview in your browser. Copy the generated HTML or use the print dialog to save the rendered result as a PDF.
- [RMB amount in Chinese uppercase](https://www.digdevbox.com/rmb-uppercase/) - Turn a numeric amount into the Chinese financial uppercase wording (yuan / jiao / fen), with an optional RMB prefix.
- [ASCII table](https://www.digdevbox.com/ascii-table/) - The standard ASCII table from 0 to 127 with decimal, hexadecimal, octal and binary values, searchable by character or code.

### Web

- [URL Encoder & Decoder — Percent-Encoding, encodeURIComponent Pitfalls](https://www.digdevbox.com/url-encoder/) - Encode text to URL-encoded format (also known as "percent-encoded"), or decode from it.
- [HTML Entity Encoder & Decoder](https://www.digdevbox.com/html-entities/) - Encode and decode HTML entities for ampersands, angle brackets, quotes and apostrophes. Search named and numeric references; encoding does not sanitize HTML.
- [URL Parser — Inspect Query Parameters and UTM Tags](https://www.digdevbox.com/url-parser/) - Parse a URL into its scheme, hostname, port, path, query parameters and fragment. Inspect UTM tags in the URL with your browser's built-in parser.
- [Device information](https://www.digdevbox.com/device-information/) - Get information about your current device (screen size, pixel-ratio, user agent, ...)
- [Basic Auth Generator & Decoder — HTTP Header](https://www.digdevbox.com/basic-auth-generator/) - Generate or decode an HTTP Basic Authorization header, then copy ready-to-use cURL, Node.js and Python examples. Runs locally; use HTTPS.
- [Open Graph & Twitter Meta Generator](https://www.digdevbox.com/og-meta-generator/) - Create copyable Open Graph and Twitter Card tags for a page title, description, URL and image. Choose website, article, profile, book, music or video metadata.
- [TOTP Code Generator — 6-Digit Codes & QR](https://www.digdevbox.com/otp-generator/) - Generate current, previous and next 6-digit TOTP codes from a Base32 secret, view the 30-second timer, and create an otpauth QR code. Uses Web Crypto.
- [MIME Type Lookup — Types & Extensions](https://www.digdevbox.com/mime-types/) - Find MIME types by file extension or find extensions by Content-Type. Generate copy-ready Nginx, Apache and Cloudflare _headers snippets.
- [JWT Decoder & Parser — Claims & Expiration](https://www.digdevbox.com/jwt-parser/) - Decode a three-part compact JWT/JWS locally. Inspect the JOSE Header, Claims Set Payload and encoded signature segment; this tool does not verify signatures.
- [Keycode info](https://www.digdevbox.com/keycode-info/) - Find the javascript keycode, code, location and modifiers of any pressed key.
- [URL Slug Generator — Create SEO-Friendly Slugs in Bulk](https://www.digdevbox.com/slugify-string/) - Generate URL slugs from titles in bulk. Choose hyphens, underscores or dots, remove English stop words, set a word-safe length cap and preview full URLs.
- [Bulk 301 Redirect Generator — Apache, Nginx & Cloudflare](https://www.digdevbox.com/redirect-generator/) - Generate bulk redirects for Apache, Nginx, Cloudflare, Netlify and Vercel. Import CSV, detect loops and chains, and export server-ready rules locally.
- [HTML WYSIWYG Editor — Format Text & Copy HTML](https://www.digdevbox.com/html-wysiwyg-editor/) - Format text visually with headings, paragraphs, lists, quotes, inline formatting and code blocks, then copy the generated HTML. Tables, images, links and direct source editing are not supported.
- [User Agent Parser — Browser, OS & Device Detection](https://www.digdevbox.com/user-agent-parser/) - Parse a user-agent string to identify its browser, rendering engine, operating system, CPU and device type. Use the results for debugging and analytics, not authentication.
- [HTTP status codes](https://www.digdevbox.com/http-status-codes/) - Search registered HTTP response status codes, understand protocol semantics and distinguish responses from transport failures.
- [JSON Diff Checker — Compare JSON Online](https://www.digdevbox.com/json-diff/) - Compare JSON files or pasted JSON online. Inspect nested changes by path, export a report, and match arrays by index, ignore-order or stable ID. Large comparisons run in a cancellable worker.
- [Outlook Safe Links Batch Decoder — Reveal Original URLs](https://www.digdevbox.com/safelink-decoder/) - Batch-decode Microsoft Outlook Safe Links one wrapper per line. Unwrap up to five layers, inspect destination scheme and host, and copy valid URLs; local parsing only, no safety scan.
- [JSON to Query String Converter](https://www.digdevbox.com/json-to-get-params/) - Percent-encode nested JSON as URL query parameters, or rebuild JSON from a query string or full URL. Supports bracketed object keys and indexed arrays.
- [HTTP Header Analyzer — HAR Import & Security Score](https://www.digdevbox.com/http-headers/) - Import HAR or paste curl/DevTools headers. Check CSP, HSTS, cookies, CORS and indexing; get a score plus copy-ready Nginx, Vercel and Cloudflare fixes locally.

### Images and videos

- [QR Code Generator — Create & Download Custom QR Codes](https://www.digdevbox.com/qrcode-generator/) - Create a QR code from a URL or text. Customize foreground and background colors, choose an error-correction level, and download a PNG image.
- [WiFi QR Code Generator — Create Network Login QR Codes](https://www.digdevbox.com/wifi-qrcode-generator/) - Generate a WiFi QR code for WPA/WEP, open networks or WPA2-EAP. Enter SSID, password, hidden-network and EAP settings, customize colors and download a PNG. QR codes contain credentials in readable form.
- [SVG placeholder generator](https://www.digdevbox.com/svg-placeholder-generator/) - Generate svg images to use as a placeholder in your applications.
- [Webcam Recorder — Record Video & Take Photos Online](https://www.digdevbox.com/camera-recorder/) - Record webcam video or take still photos in your browser. Choose a camera and microphone, pause or resume recording, then download your clip. Files stay on your device.
- [Image Resizer — Exact Dimensions](https://www.digdevbox.com/image-resize/) - Resize images to exact pixel width and height with an optional aspect-ratio lock. Export PNG, JPEG or WebP when supported; processing stays local.
- [Image Compressor — Reduce JPEG & WebP File Size](https://www.digdevbox.com/image-compress/) - Compress JPEG and WebP images in your browser. Adjust quality or set a target size in KB; lossy output may not reach every target.
- [Image Cropper — Crop Photos to Any Aspect Ratio](https://www.digdevbox.com/image-crop/) - Crop an image to exact pixel dimensions using a preset aspect ratio or freeform selection, then export in a supported image format.
- [Image Color Picker — HEX, RGB & HSL](https://www.digdevbox.com/image-color-picker/) - Sample a pixel from an image and read its HEX, RGB and HSL values. Processing uses the original image locally; transparent pixels retain their stored RGB.
- [Favicon Generator — Create ICO & PNG Icons](https://www.digdevbox.com/favicon-generator/) - Create a multi-size favicon.ico, Apple touch icon and PNG app icons from an image. Choose a transparent or white background; image processing runs in your browser.
- [Images to PDF Converter — JPG & PNG](https://www.digdevbox.com/image-to-pdf/) - Combine multiple images into one PDF, with each image placed on its own page. Add images, review the selection and create a downloadable PDF in your browser.

### Development

- [Git Commands Cheat Sheet — Common Commands & Undo](https://www.digdevbox.com/git-memo/) - Quick reference for Git configuration, init/clone, commits, amend, reset and branch rename commands, with copyable examples. Replace placeholders before running; hard reset can discard work.
- [Random port generator](https://www.digdevbox.com/random-port-generator/) - Generate random port numbers outside of the range of "known" ports (0-1023).
- [Crontab Generator — Unix Cron Schedule](https://www.digdevbox.com/crontab-generator/) - Validate five-field Unix cron expressions, understand their meaning and preview upcoming runs in an IANA time zone.
- [JSON Formatter — Format, Validate & Diff](https://www.digdevbox.com/json-prettify/) - Format and validate JSON online — pretty-print at your indent size, sort keys and spot syntax errors instantly, right in your browser.
- [JSON Workspace — JSONPath, Tree & Schema](https://www.digdevbox.com/json-workspace/) - Format and validate JSON, search an interactive tree, copy JSONPath and node values, query with JSONPath, infer JSON Schema, and convert to YAML or CSV in your browser.
- [REST API Tester — cURL, Tests & Collections](https://www.digdevbox.com/api-debugger/) - Send REST API requests, import cURL, inspect status, headers and JSON, add assertions, and run saved collections. Requests pass through a temporary relay.
- [JSON minify](https://www.digdevbox.com/json-minify/) - Minify and compress your JSON by removing unnecessary whitespace.
- [JSON to CSV](https://www.digdevbox.com/json-to-csv/) - Convert JSON to CSV with automatic header detection.
- [CSV to JSON Converter — Preview & Export](https://www.digdevbox.com/csv-to-json/) - Convert CSV to JSON with an optional header row, row preview and downloadable output. Handles quoted fields and reports parsing warnings.
- [SQL Formatter — Format and Beautify SQL Online](https://www.digdevbox.com/sql-prettify/) - Paste a messy SQL query and get it formatted — or minified to one line. Keywords upper-cased, clauses indented, one field per line. Supports PostgreSQL, MySQL, T-SQL, BigQuery and 8 more dialects, free in your browser.
- [Chmod Calculator — Unix File Permissions (755, 644, 777)](https://www.digdevbox.com/chmod-calculator/) - Compute your chmod permissions and commands with this online chmod calculator.
- [Docker Run to Compose Converter](https://www.digdevbox.com/docker-run-to-docker-compose-converter/) - Paste a docker run command and get a docker-compose service — ports, volumes and env mapped. Free online decomposerize alternative, in your browser.
- [XML Formatter — Beautify, Validate and Minify XML](https://www.digdevbox.com/xml-formatter/) - Prettify or minify your XML string — human-readable indentation, or strip it back down to a single line.
- [YAML Formatter & Validator — Format YAML Online](https://www.digdevbox.com/yaml-prettify/) - Format and validate YAML online — fix indentation, catch tabs and syntax errors before kubectl or CI rejects your config. Free, runs in your browser.
- [Email Address Normalizer](https://www.digdevbox.com/email-normalizer/) - Normalize email addresses to a standard format for easier comparison, deduplication and data cleaning.
- [Regular Expression Tester — JavaScript Regex](https://www.digdevbox.com/regex-tester/) - Test JavaScript regular expressions online with live matches, capture groups, replacement preview and named positive/negative test cases with pass/fail results. A 300ms worker timeout stops runaway patterns.
- [Regex Cheat Sheet — Complete Regular Expression Reference](https://www.digdevbox.com/regex-memo/) - A complete regex cheat sheet — common regular expression syntax, quantifiers, flags and character classes with examples.
- [PX to REM Converter — Batch Conversion with Root Font Size](https://www.digdevbox.com/px-rem-converter/) - Convert batches of CSS pixel and rem values in either direction. Set the root font size and decimal precision; values can be separated by spaces, commas or newlines.
- [JSON to model classes](https://www.digdevbox.com/json-to-code/) - Generate TypeScript, C#, Java or Go model classes from JSON, splitting nested objects into their own classes.
- [Linux commands cheat sheet](https://www.digdevbox.com/linux-commands/) - A searchable cheat sheet of common Linux commands with what they do and ready-to-use examples.
- [Prepare Deployment — Pre-Deploy Readiness Gate for Docker, CI & Lockfiles](https://www.digdevbox.com/prepare-deployment/) - Pre-deployment readiness gate for your project. Paste package.json, lockfile, Dockerfile and CI workflow, or import Trivy/Checkov/Hadolint/SARIF JSON or actionlint text; get a READY / READY_WITH_WARNINGS / BLOCKED / NOT_ASSESSED verdict with evidence-backed findings (reproducible builds, pinned images, non-root containers, CI injection risks, hardcoded secrets, real scanner results) and an exportable release report. Inspired by Vercel/Netlify preflight checks; runs fully in your browser.

### Network

- [IPv4 Subnet Calculator — CIDR & Hosts](https://www.digdevbox.com/ipv4-subnet-calculator/) - Calculate a subnet from an IPv4 address and CIDR prefix. View network and broadcast addresses, netmask, wildcard mask, subnet size and usable host range.
- [IPv4 address converter](https://www.digdevbox.com/ipv4-address-converter/) - Convert an IP address into decimal, binary, hexadecimal, or even an IPv6 representation of it.
- [IP Range to CIDR Converter](https://www.digdevbox.com/ipv4-range-expander/) - Convert an IPv4 start and end address into the smallest CIDR block set covering the range. Use the blocks in firewall rules, cloud security groups and routing.
- [MAC address lookup](https://www.digdevbox.com/mac-address-lookup/) - Find the vendor and manufacturer of a device by its MAC address.
- [MAC address generator](https://www.digdevbox.com/mac-address-generator/) - Enter the quantity and prefix. MAC addresses will be generated in your chosen case (uppercase or lowercase)
- [IPv6 ULA generator](https://www.digdevbox.com/ipv6-ula-generator/) - Generate RFC 4193 fd00::/8 IPv6 Unique Local Address (ULA) /48 prefixes with secure random 40-bit Global IDs or a manual Global ID. Create up to 20 prefixes and inspect first/last /64 subnets in your browser.
- [Domain WHOIS & RDAP Lookup — Check Registration Details](https://www.digdevbox.com/whois-lookup/) - Look up domain registration data through RDAP, including registrar, registration and expiry dates, status and nameservers when supplied by the registry. Coverage and returned fields vary by domain extension.
- [HTTP status checker](https://www.digdevbox.com/http-status-checker/) - Check a public URL from DigDevBox's Cloudflare edge. Trace redirect statuses and hop timing, inspect the final HTTP response and selected headers.
- [Today in history](https://www.digdevbox.com/today-in-history/) - See what happened on this day in history. Events load automatically when the page opens.

### Math

- [Math evaluator](https://www.digdevbox.com/math-evaluator/) - A calculator for evaluating mathematical expressions. You can use functions like sqrt, cos, sin, abs, etc.
- [ETA Calculator — Software Build & Task Completion](https://www.digdevbox.com/eta-calculator/) - Estimate when a download, build or batch job may finish from a known processing rate or manually entered progress. Label your work units, add a planning buffer and choose continuous or weekday hours.
- [Percentage Calculator — 7 Modes](https://www.digdevbox.com/percentage-calculator/) - Calculate percentages, discounts, percentage change, reverse percentages and percentage points. Seven modes plus batch CSV/TSV export and worked formulas.

### Measurement

- [Chronometer](https://www.digdevbox.com/chronometer/) - Monitor the duration of a thing. Basically a chronometer with simple chronometer features.
- [Temperature Converter — Celsius, Fahrenheit, Kelvin & More](https://www.digdevbox.com/temperature-converter/) - Convert between Celsius, Fahrenheit, Kelvin, Rankine, Delisle, Newton, Réaumur and Rømer. Enter a value in any scale to update the other seven instantly.
- [Unit converter](https://www.digdevbox.com/unit-converter/) - Convert 14 categories of measurement, including Chinese customary units and correctly labelled SI decimal / IEC binary data-storage units.
- [Benchmark builder](https://www.digdevbox.com/benchmark-builder/) - Easily compare execution time of tasks with this very simple online benchmark builder.
- [Reaction Time Test](https://www.digdevbox.com/reaction-time-test/) - Measure your visual reaction time in the browser — wait for the panel to turn green and click the instant it does, with best, median and mean over five rounds.

### Text

- [Lorem Ipsum Generator](https://www.digdevbox.com/lorem-ipsum-generator/) - Generate placeholder text for layouts and mockups by paragraph, sentence or word count. Classic printing-industry Lorem Ipsum, free and instant in your browser.
- [Text Statistics — Word & Character Counter](https://www.digdevbox.com/text-statistics/) - Count words, characters, Unicode units, lines and UTF-8 bytes. Analyze top-term frequency and estimate reading and speaking time in your browser, with no text upload.
- [Emoji picker](https://www.digdevbox.com/emoji-picker/) - Copy and paste emojis easily and get the unicode and code points value of each emoji.
- [String obfuscator](https://www.digdevbox.com/string-obfuscator/) - Obfuscate a string (like a secret, an IBAN, or a token) to make it shareable and identifiable without revealing its content.
- [Text Diff Checker — Compare Two Texts Side by Side](https://www.digdevbox.com/text-diff/) - Compare two text inputs in a side-by-side diff editor to spot additions, deletions and changed lines.
- [Numeronym Generator — i18n, a11y & k8s](https://www.digdevbox.com/numeronym-generator/) - Generate numeronyms from pasted words and phrases. Supports Unicode letters, hyphenated terms, case-preserving batch output and lookups for i18n, a11y and k8s.
- [ASCII Art Generator](https://www.digdevbox.com/ascii-text-drawer/) - Turn text into ASCII art with multiple fonts and styles.
- [Full-width / half-width converter](https://www.digdevbox.com/fullwidth-converter/) - Convert between full-width and half-width characters using the fixed Unicode offset 0xFEE0, or adjust punctuation only.
- [Morse Code Translator — Encode & Decode](https://www.digdevbox.com/morse-code-converter/) - Translate text to Morse code or decode dot-and-dash sequences. Supports A–Z, digits and common punctuation; letters use spaces and words use slashes.
- [Find and Replace Text — Plain Text & Regex Replacer](https://www.digdevbox.com/text-replacer/) - Paste text, find a phrase or regular expression, replace or remove matches, ignore case and see the replacement count and output length.

### Data

- [International Phone Number Parser & Formatter — E.164](https://www.digdevbox.com/phone-parser-and-formatter/) - Parse and validate an international phone number, then copy E.164, national, international or RFC 3966 formats. Batch-check up to 200 numbers locally and export CSV.
- [IBAN Validator & Parser — Check Format, Country & BBAN](https://www.digdevbox.com/iban-validator-and-parser/) - Validate an IBAN's country-specific structure and checksum, inspect errors, identify QR-IBAN status and extract the country code and BBAN. A valid checksum does not confirm account ownership or payment availability.
<!-- generated-tools-list:end -->

## Differences from upstream [it-tools](https://github.com/CorentinTh/it-tools)

This project is built on top of [it-tools](https://github.com/CorentinTh/it-tools) (GPL-3.0) and stays GPL-3.0. Compared with upstream:

- Rebranded as **DigDevBox** (sidebar, command palette, about page, SEO metadata)
- Attribution preserved: the about page states the upstream origin and license
- Added tools for Chinese-language scenarios and DevOps workflows (RMB uppercase, fullwidth converter, px↔rem, Morse code, WHOIS lookup, HTTP status checker, htpasswd, Linux commands cheat sheet, ASCII table, and more)
- SEO infrastructure: static pre-rendering for all tool pages, sitemap, per-tool landing content, multilingual keywords
- Removed upstream sponsorship links and external social accounts

## Development

```sh
npm install pnpm -g    # once
pnpm install
pnpm dev               # dev server
pnpm build             # production build (pre-rendered + sitemap)
```

### Deploy (nginx)

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

> 运行环境需要 Node.js（<https://nodejs.org/zh-cn/download>）。
> 浏览器调试时可临时关闭 Service Worker：DevTools → Application → Service Workers → Unregister。

## License

GPL-3.0. Upstream [it-tools](https://github.com/CorentinTh/it-tools) by Corentin Th — thank you.
