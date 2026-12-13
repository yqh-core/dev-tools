/**
 * English usage guides (default locale).
 *
 * Why a separate file per language
 * ------------------------------------------------------------------
 * DigDevBox defaults to English, but is also usable in Chinese. A single
 * hard-coded (Chinese) guide table made the default English pages carry
 * Chinese body text — the SEO title/description/H1 were English while the
 * guide below them was not.
 *
 * The key set here must match `guides.zh.ts` exactly; the consistency is
 * enforced at build time by `scripts/check-guides-i18n.mjs`, so adding a tool
 * cannot land with only one language covered.
 *
 * 121 entries (verified against the tool route registry on 2026-12-13).
 */

import type { ToolGuide } from './guides.types';

export const GUIDES: Record<string, ToolGuide> = {
  '/ascii-text-drawer': {
    intro: 'Turns plain text into "ASCII art" lettering, handy for code comments, terminal banners or the top of a README.',
    steps: ['Type the text to convert (keep it under ~10 characters, longer text wraps)', 'Pick a font style below', 'Copy the result with the copy button'],
    notes: ['Non-ASCII characters usually have no matching art font — stick to letters and digits'],
    example: { label: 'Fill in sample text', text: 'DigDevBox' },
    about: 'Turn a short piece of text into ASCII art rendered in a selection of display fonts. The result is plain text, so it survives anywhere monospace text does — source-file banners, terminal motd, README headings, CLI help output.',
    faqs: [
      { q: 'Where can I use ASCII art output?', a: 'Anywhere that keeps monospace alignment: code comments, commit banners, shell prompts, chat code blocks. In proportional fonts it will distort, so keep it in monospace contexts.' },
      { q: 'Why do different fonts produce different sizes?', a: 'Each font defines its own glyph height and width, so the same word can be one line in a compact font and five lines in a blocky one. Pick per medium — banners for headers, compact fonts for inline comments.' },
      { q: 'Why does my text look broken in one font?', a: 'Some fonts lack glyphs for certain characters and fall back to blanks or substitutes. Switch to another font or restrict the input to plain letters and digits.' },
    ],
  },

  '/base-converter': {
    intro: 'Converts the same number between decimal, hexadecimal, binary, octal and even base64 — useful when debugging bitwise logic and protocol fields.',
    steps: ['Enter the number in any of the base fields', 'The other bases update automatically', 'Copy the result you need from its field'],
    notes: ['This converts numbers, not text. To convert text, use "Text to ASCII Binary" instead'],
    example: { label: 'Fill in a sample number', text: '255' },
    about: 'Convert an integer between decimal, hexadecimal, binary, octal, base64 and more — paste once, see every base at once. Indispensable when reading flags and masks (0x1F), permission bits, colour channels or wire protocols where the same number keeps changing costume.',
    faqs: [
      { q: 'Why do programmers keep switching bases?', a: 'Because each base answers a different question: hex maps 1:1 to 4 bits (flags, memory addresses), binary shows individual bits, octal survives in Unix permissions. The number never changes — only the view.' },
      { q: 'How does base64 fit in here if it is not a number base?', a: 'Base64 encodes bytes as text; when your input is a small integer, its byte pattern can be shown as base64 characters. For full text-to-base64 you want the dedicated Base64 tools — this one is for numbers.' },
      { q: 'Are negative numbers and decimals supported?', a: 'The converter targets integers. Negative and fractional values behave differently in each base and encoding, so use the math evaluator or a language runtime when those matter.' },
    ],
  },

  '/base64-file-converter': {
    intro: 'Encodes a file (image, PDF, …) into a Base64 string so it can be inlined into HTML/CSS or an API payload.',
    steps: ['Click the upload area to pick a file, or drag one in', 'The Base64 string appears on the right', 'Copy it; enable the data-URI option if that is the form you need'],
    notes: ['Base64 inflates the size by roughly a third, so inline large files with care'],
    example: { label: 'Fill in a sample file name', text: 'quarterly-report' },
    about: 'Base64 and files meet in both directions here. Paste a Base64 string — a full data URI or a bare payload — and the tool rebuilds the original file: common types (PNG, JPEG, GIF, PDF) are recognised from their signatures, the extension field fills itself in, images can be previewed inline, and Download saves the result under the name you choose. The other way around, drop or pick a file and its Base64 string appears below, ready to copy. Both conversions run in your browser, so the practical limit is memory: comfortable for images and documents, less so for large videos.',
    faqs: [
      { q: 'Why did the Extension field fill itself in?', a: 'When your input starts with a data URI prefix or matches a known signature (PNG, JPEG, GIF, PDF), the tool infers the file type and sets the extension for you. Unknown types keep whatever you typed — edit the field manually if the guess is wrong.' },
      { q: 'How do I get the Base64 string of a file?', a: 'Use the File to Base64 card: drag a file onto the upload area or click to select one, and the string appears in the readonly box below. The Copy button puts it on your clipboard.' },
      { q: 'Is there a file size limit?', a: 'Nothing is enforced, but the conversion happens in browser memory. Images and documents are comfortable; very large files can get slow or hit memory limits — and remember the Base64 text is about a third larger than the original file.' },
    ],
    relatedNotes: [
      {
        slug: 'base64-encoding-guide',
        title: 'Base64 Encoding Guide: Padding, URLs and Binary-Safe Data',
        description: 'How Base64 works, why = padding breaks inside URLs, and what binary-safe really means — with online encoders and decoders for both strings and files.',
        url: 'https://notes.digdevbox.com/posts/base64-encoding-guide',
        tag: 'Base64',
      },
    ],

  },

  '/base64-string-converter': {
    intro: 'Encodes text to Base64, or decodes Base64 back to the original text. Common for query parameters, Authorization headers and temporarily hiding plain text.',
    steps: ['Enter the text on the left', 'The encoded result appears on the right immediately', 'To decode, flip the direction and paste the Base64 into the left side'],
    notes: ['Base64 is encoding, not encryption — anyone can reverse it, so never use it to store passwords'],
    about: 'Base64 is an encoding that represents data using 64 printable ASCII characters, so payloads can travel through text-only channels: email (MIME), data URLs, HTTP Basic credentials and JSON fields. It maps every 3 bytes to 4 characters and pads the tail with = when the input is not a multiple of 3 bytes.',
    faqs: [
      { q: 'Is Base64 encryption?', a: 'No. It is a reversible encoding with no secret key — anyone can decode it. Never use it to protect passwords or tokens; use real encryption or hashing for that.' },
      { q: 'Why does the result end with one or two = signs?', a: 'Base64 processes input in 3-byte groups. When the last group is incomplete, = characters pad the output to a multiple of 4. The padding carries no data and can stay as it is.' },
      { q: 'Why does my Base64 break inside a URL?', a: 'The standard alphabet uses + and /, which have special meanings in URLs. Switch on the URL-safe option when decoding such values, and percent-encode the string before putting it into a query parameter.' },
    ],
    example: { label: 'Fill in sample text', text: 'Hello DigDevBox' },
    relatedNotes: [
      {
        slug: 'base64-encoding-guide',
        title: 'Base64 Encoding Guide: Padding, URLs and Binary-Safe Data',
        description: 'How Base64 works, why = padding breaks inside URLs, and what binary-safe really means — with online encoders and decoders for both strings and files.',
        url: 'https://notes.digdevbox.com/posts/base64-encoding-guide',
        tag: 'Base64',
      },
    ],

  },

  '/basic-auth-generator': {
    intro: 'Generates an HTTP Basic Authorization header from a username and password, and decodes an existing Basic header or Base64 credential token.',
    steps: ['Enter the username', 'Enter the password', 'Copy the generated Authorization header'],
    notes: ['Basic auth only Base64-encodes the credentials, so it must always be used over HTTPS', 'A Basic Authentication username cannot contain a colon; colons in the password are preserved.'],
    example: { label: 'Fill in a sample username', text: 'admin' },
    about: 'Generate the Authorization header value for HTTP Basic auth, or paste an existing Authorization header or Base64 token to decode it. The first colon separates the username from the password, so passwords may contain colons but usernames cannot. Both operations are computed in your browser — credentials are not submitted to an account service. Base64 is reversible, not encryption; use HTTPS and treat the header as a password.',
    faqs: [
      { q: 'Is Basic auth secure?', a: 'Only over HTTPS. The header is trivially reversible — base64 is an encoding, not a lock — so it protects nothing if an attacker can read the traffic. Always pair it with TLS.' },
      { q: 'What exactly goes into the header?', a: 'The literal string "Basic " followed by base64(username:password), so user "api" with password "secret" becomes "Basic YXBpOnNlY3JldA==". This tool produces that value for you.' },
      { q: 'Why does my server reject the generated header?', a: 'Common causes: an extra space or newline copied in, the wrong scheme prefix, or the server expecting a token format instead. Compare the exact bytes you send with what the server documents.' },
      { q: 'Can I decode an existing Basic header?', a: 'Yes. Paste a complete Authorization header or its Base64 token. The decoder splits at the first colon, so colons in the password are preserved. Only decode credentials you are authorized to inspect.' },
      { q: 'Can a Basic Authentication username contain a colon?', a: 'No. The first colon separates the username from the password under the Basic scheme. A password may contain additional colons.' },
    ],
    relatedNotes: [
      {
        slug: 'http-basic-auth-header-guide',
        title: 'HTTP Basic Authentication Header: Base64 Format, HTTPS & cURL',
        description: 'Understand how an Authorization: Basic header is formed, why Base64 is not encryption, how to generate or decode it, and how to send credentials safely over HTTPS.',
        url: 'https://notes.digdevbox.com/posts/http-basic-auth-header-guide',
        tag: 'HTTP Auth',
      },
    ],
  },

  '/bcrypt': {
    intro: 'Generates bcrypt password hashes and compares a plaintext value with an existing bcrypt hash using the browser-based bcryptjs library.',
    steps: ['Enter the plaintext password', 'Click generate to get the hash', 'To verify, put the hash in its field, enter the plaintext, then compare'],
    notes: [
      'bcrypt is a hash, not encryption: it is irreversible, there is no "decrypt"',
      'A higher cost is slower and more secure; 10–12 is typical in production',
      'The same plaintext produces a different hash every time — that is expected (random salt)',
    ],
    about: 'bcrypt is a password-specific hash: unlike SHA-256 it is deliberately slow, and the cost factor lets you slow it down further as hardware improves. Every bcrypt output embeds its own random salt and the cost in the string itself, which is why the same password hashes differently every time and why verification needs no separate salt storage. This tool hashes with bcryptjs and compares a candidate value with the supplied hash using bcryptjs’s comparison function; it does not connect to an account store or perform a server login. Typical cost is 10–12: each step doubles the work, so cost 12 is roughly four times slower than cost 10 — pick the slowest value your login latency tolerates.',
    faqs: [
      { q: 'Why does the same password produce different bcrypt hashes?', a: 'By design: a fresh random salt is generated for every hash, so identical passwords produce different outputs and rainbow tables are useless. bcrypt verification handles this automatically — it reads the salt back out of the hash before comparing.' },
      { q: 'What cost (salt rounds) should I choose?', a: 'The rule of thumb is "about 250 ms per hash on your production hardware". Cost 10 is a common floor; 11–12 is typical today. Each +1 doubles the time for both you and the attacker, so take the slowest your login path can afford.' },
      { q: 'Can I decrypt a bcrypt hash to get the password back?', a: 'No, and any service claiming to is a scam. bcrypt is one-way; the only path is guessing candidates and hashing each one — which the cost factor is specifically engineered to make slow.' },
    ],
    example: { label: 'Fill in a sample password', text: 'MyP@ssw0rd' },
  },

  '/benchmark-builder': {
    intro: 'Times several code snippets side by side to see quickly which implementation is faster.',
    steps: ['Add the implementations you want to compare', 'Click run', 'Read the per-snippet timings and relative ratios'],
    notes: ['Browser-side timing is affected by machine load — avoid drawing conclusions from differences under ~10%'],
    example: { label: 'Fill in a sample suite name', text: 'JSON parse 10k rows' },
    about: 'A simple online benchmark builder: define tasks (either a piece of code or a fixed duration), run them, and compare execution times in one table. Built for the classic "which approach is faster" question — with enough structure (labels, iterations, relative bars) that results are comparable rather than vibes.',
    faqs: [
      { q: 'How should I structure a fair comparison?', a: 'Keep one variable: same data, same machine, same tab. Run tasks repeatedly and look at steady-state times rather than the first run, which pays JIT and cache warm-up costs.' },
      { q: 'Why do my numbers differ between runs?', a: 'Browsers share CPU with the OS, other tabs and background work — a few percent of noise is normal. Trust differences that persist across multiple runs, not single victories.' },
      { q: 'Can it benchmark network calls?', a: 'It measures wall-clock duration of whatever you define as a task, including async work — but network variance will dominate. For network comparisons, run many iterations and compare medians.' },
    ],
  },

  '/bip39-generator': {
    intro: 'Generates or validates BIP39 mnemonic phrases, and derives the seed from a mnemonic. Useful for wallets and key management.',
    steps: ['Choose the mnemonic length (12 words is common)', 'Click generate to get the phrase', 'With an existing phrase, paste it in to validate and derive the seed'],
    notes: ['A mnemonic is equivalent to a private key: store it offline and never leave it in an online tool'],
    example: { label: 'Fill in a sample entropy', text: '1a2b3c4d5e6f7a8b' },
    about: 'Work with BIP39: generate a fresh mnemonic phrase, or derive the passphrase/seed from an existing mnemonic and vice versa. BIP39 is the standard that turns a 12/24-word phrase into the seed behind crypto wallets — this tool implements it locally, so nothing you paste is transmitted.',
    faqs: [
      { q: 'What is a BIP39 mnemonic?', a: 'A list of 12–24 words picked from a fixed 2048-word list. The words encode entropy plus a checksum, and the wallet derives all your keys from them — the phrase is the wallet.' },
      { q: 'Is it safe to enter my real mnemonic here?', a: 'The tool runs entirely client-side and sends nothing anywhere. Still, the security advice is absolute: a mnemonic that protects real funds should only ever be typed into a trusted, offline device.' },
      { q: 'Why does one mnemonic produce many keys?', a: 'The mnemonic seeds a hierarchy (BIP32): one seed deterministically derives an entire tree of account keys. Losing the phrase therefore loses every derived account, and anyone holding it holds them all.' },
    ],
  },

  '/camera-recorder': {
    intro: 'Takes a photo or records a short video with your camera — a quick way to check a device works or capture throwaway footage.',
    steps: ['Click start and allow the browser permission prompt', 'Take a photo or start recording', 'Download the result when you are done'],
    notes: ['Browsers only allow camera access over HTTPS', 'Everything is processed locally and never uploaded'],
    about: 'Browser camera access is a permission handshake, not a switch: the page can only see the device after you click "allow", and the browser keeps recording strictly locally — nothing is uploaded, because there is no server in this workflow at all. That local-only design has practical consequences worth knowing. Recording length is bounded by memory, not by any quota, so very long takes can stop unexpectedly; the output is a WebM container (the codec the browser encodes natively), which plays everywhere modern but may need a converter for older desktop players. If the preview stays black, the cause is almost always one of three things: permission denied earlier and remembered, another app holding the camera (video calls are notorious), or a device switch that was never applied. The device picker exists precisely for the third case — laptops increasingly ship two cameras, and the default one is not always the good one.',
    faqs: [
      { q: 'Does the video get uploaded anywhere?', a: 'No. Recording happens through the browser MediaRecorder API and the file is produced in your tab; closing the tab discards it. There is no backend involved.' },
      { q: 'Why is my recording a .webm file?', a: 'That is the container browsers encode natively. Most players and editors support it; if a tool does not, any format converter handles it without re-encoding loss if you just remux.' },
      { q: 'The camera button shows nothing — what do I check?', a: 'Browser permission for the site first, then whether another application already holds the camera, then the device selector if your machine has more than one camera.' },
      { q: 'Is there a maximum recording length?', a: 'No artificial limit, but recordings live in memory before you save them, so extremely long takes risk stopping early. For sessions over many minutes, save in chunks.' },
    ],
  },

  '/case-converter': {
    intro: 'Changes case in bulk and converts between naming styles such as camelCase, snake_case and kebab-case — a time saver for API fields and constants.',
    steps: ['Paste the original text', 'Pick the target style below', 'Copy the result'],
    example: { label: 'Fill in sample text', text: 'hello world example' },
    about: 'Convert a string into every naming convention you run into day to day: camelCase, PascalCase, snake_case, CONSTANT_CASE, kebab-case and more, all from one input. Ideal when an API field becomes a database column becomes a CSS class and each layer demands its own style.',
    faqs: [
      { q: 'What is the difference between camelCase and PascalCase?', a: 'Only the first letter: camelCase starts lowercase (userName), PascalCase uppercase (UserName). Languages differ in convention — Java methods vs .NET classes, for example.' },
      { q: 'When should I use kebab-case?', a: 'URLs, file names, CSS classes and HTML data attributes. Spaces are illegal or awkward there, and search engines treat hyphens as word separators.' },
      { q: 'How are acronyms handled?', a: 'Conventions disagree: XMLHttpRequest-style acronyms may become xml-http-request or xmlh-ttp-request depending on the splitter. Check the output for acronyms and normalise your input if needed.' },
    ],
  },

  '/chmod-calculator': {
    intro: 'Works out chmod permission values and commands by ticking boxes, so you do not have to remember what rwx maps to.',
    steps: ['Tick read/write/execute for owner, group and others', 'The numeric form (e.g. 755) and symbolic form update above', 'Copy the generated chmod command'],
    notes: ['Be careful granting execute permission, and especially careful with 777'],
    about: 'chmod controls who can read, write and execute a file on Linux and macOS. Permissions are grouped for the owner, the group and everyone else, and each group is a sum of read (4), write (2) and execute (1) — which is why 755 reads as rwxr-xr-x.',
    faqs: [
      { q: 'What does 755 actually mean?', a: 'The owner gets read, write and execute (7 = 4+2+1); the group and others get read and execute (5 = 4+1). It is the typical permission for directories and for scripts that others may run but not modify.' },
      { q: 'Is 777 ever a good idea?', a: 'Almost never. It lets every user on the machine write to and execute the file — the quickest way to get a web script modified or a directory trashed. Use the narrowest permission that works.' },
      { q: 'Numeric or symbolic form — which should I use?', a: 'They describe the same thing. Numeric (644) is compact and convenient in scripts; symbolic (u=rw,go=r) changes only the bits you mention, which is safer for small tweaks on shared files.' },
    ],
    relatedNotes: [
      {
        slug: 'devops-tools-guide',
        title: 'DevOps Tools for Everyday Work: Cron, Permissions and Docker Compose',
        description: 'Everyday DevOps tasks that cost the most time — writing cron expressions, computing chmod permissions, converting docker run commands — with tools for each.',
        url: 'https://notes.digdevbox.com/posts/devops-tools-guide',
        tag: 'DevOps',
      },
    ],
  },

  '/chronometer': {
    intro: 'A clean stopwatch for measuring elapsed time in the browser — start, stop and reset.',
    steps: ['Click start to begin counting', 'Click stop to freeze the elapsed time', 'Click reset to return to zero'],
    notes: [
      'The count is not saved: refreshing the page or navigating away resets it to zero — copy any duration you need before leaving',
      'While the tab is hidden the on-screen number stops repainting, but the next visible update catches up to the true elapsed time, so the total stays wall-clock accurate',
    ],
    about: 'A minimal stopwatch that runs entirely in the page: start to begin counting, stop to freeze the display, reset to return to zero. Useful as a lightweight timer for coding sprints, meeting segments, brewing instructions — anything where opening your phone is a bigger context switch than a spare tab.',
    faqs: [
      { q: 'Does it keep running if I switch tabs?', a: 'Yes — it tracks elapsed wall-clock time rather than counting ticks, so background throttling does not make it lose seconds. Return to the tab and the correct total is shown.' },
      { q: 'Is there a lap or split-time feature?', a: 'No — this stopwatch has start, stop and reset only. It tracks a single running total rather than per-segment laps; use reset to zero it between intervals.' },
      { q: 'How accurate is a browser stopwatch?', a: 'It reads the system clock, so accuracy is that of your device — well within what human timing needs. For sub-millisecond engineering measurements, use the benchmark tool instead.' },
    ],
  },

  '/reaction-time-test': {
    intro: 'A visual reaction-time benchmark: the panel turns from red to green after a random wait, and you click the instant it changes — the tool records how many milliseconds your eye-to-finger loop took.',
    steps: [
      'Press Start — the panel turns red and shows "Wait for green…"',
      'After a random 1.2–4.5 s delay (unpredictable on purpose) the panel turns green',
      'Click the panel (or press Space/Enter) the instant it turns green; the reading appears in milliseconds',
      'Clicking while it is still red voids the round — that filters guessing out; repeat for up to five rounds and compare best, median and mean',
    ],
    notes: [
      'The timer starts on the frame where the green panel is actually painted, not when the internal alarm fires — a few milliseconds stricter, and the honest baseline for comparing your own runs',
      'Every reading carries overhead you cannot remove: monitor refresh, browser event handling and mouse polling add roughly 5–80 ms depending on hardware, so compare between your own runs, not against someone else\'s screenshot',
      'Touchscreens and mice measure slightly different loops; results live only in the page — nothing is uploaded, and a refresh clears the session',
    ],
    about: 'Human visual reaction time to a simple stimulus is typically around 200–300 ms; trained players push below 200 ms, and readings far under 150 ms almost always mean the click was a guess timed against the wait rather than a genuine response. This test uses the same randomised-foreperiod design serious reaction rigs use, because a predictable delay measures anticipation, not reaction.',
    faqs: [
      { q: 'What is a normal reaction time?', a: 'For sight-to-click on a desktop setup, roughly 200–300 ms is typical for adults; consistent sub-200 ms is rare and usually reflects practice on this exact task.' },
      { q: 'Why is my result over 500 ms?', a: 'Distraction, a loaded or power-saving device, a slow display, or simply not trying to be fast. Close other workloads and run five rounds — the best round characterises you, the median characterises your day.' },
      { q: 'Can I train myself faster with this?', a: 'You will reliably get better at this test — that is practice on the task, not a general speed upgrade. Treat improvements as real within your own history and be sceptical of claims beyond it.' },
      { q: 'Does the random wait matter that much?', a: 'Yes. With a fixed delay you are timing an anticipated motor program, which can produce sub-150 ms readings that are not reactions at all. Randomising the wait forces genuine stimulus-driven responses.' },
    ],
  },

  '/color-converter': {
    intro: 'Converts between HEX, RGB, HSL and CSS colour names — useful when editing a design or tuning a theme.',
    steps: ['Type a value in any format, or use the colour picker', 'The other formats update automatically', 'Copy the one you need'],
    example: { label: 'Fill in a sample colour', text: '#ff6600' },
    notes: [
      'CMYK and LCH are computed conversions, not values measured from a print proof — check a real profile before sending work to print.',
      'The colour name is the nearest CSS keyword, which can be visibly off from your actual colour.',
    ],
    about: 'Convert one colour into every format you may need it in — hex, rgb, hsl, hwb, lch, cmyk and the nearest CSS colour name — from a single picker, so a design token that arrives as #ff6600 can leave as an hsl() triple or as a print-oriented CMYK quadruple. Conversions run in the browser through Colord; nothing is sent anywhere. Useful exactly where colour formats collide: a brand spec in hex, a CSS custom property in hsl, a Figma export in lch, a print sheet in cmyk.',
    faqs: [
      { q: 'Why do hex and hsl describe the same colour differently?', a: 'They are different coordinate systems over the same perceived colour. Hex is a compact byte triple for the screen; HSL re-expresses those bytes as hue, saturation and lightness, which is how people actually reason about a colour. Neither is more correct — pick the one your consumer expects.' },
      { q: 'Which format should I use in CSS?', a: 'Any of them: modern CSS accepts hex, rgb(), hsl(), lch() and the rest. hsl() and lch() are easier to derive variants from (shift the hue or lightness), while hex is the shortest and the most portable across old tooling.' },
      { q: 'Does the tool support alpha transparency?', a: 'The formats shown are the colour itself. Where a channel is not part of a given format — CMYK and the named colours have no alpha — the transparency is simply not representable there, so carry alpha in the rgba() or hsla() form.' },
      { q: 'Which formats does it actually output?', a: 'Seven plus a picker: hex, rgb, hsl, hwb, lch, cmyk and a CSS colour name. CMYK, HWB and LCH come from Colord plugins, so they are computed conversions rather than lookups.' },
      { q: 'The colour name looks wrong for my colour — why?', a: 'It is reporting the closest named CSS colour, not an exact match. Most colours have no CSS name at all, so the name is a hint about what a colour resembles, never a specification. Use hex when the value has to be right.' },
    ],
  },

  '/crontab-generator': {
    intro: 'Build and validate standard five-field Unix cron expressions, then inspect the next five scheduled times in a selected IANA time zone. The preview is local and does not run your job.',
    steps: [
      'Choose a common schedule or enter five fields: minute, hour, day of month, month and day of week',
      'Use Edit by field to change minute, hour, day, month or weekday; apply the changes back to the expression',
      'Read the plain-English interpretation, choose the target time zone, review the next five times and copy the expression',
    ],
    notes: [
      'Standard Unix cron has five fields and a minimum interval of one minute; this editor accepts numeric values, English month/day names, lists, ranges and steps',
      'Supported shortcuts are @hourly, @daily, @midnight, @weekly, @monthly, @yearly, @annually and @reboot; @reboot is event-based and has no wall-clock preview',
      'Six-field seconds syntax is intentionally disabled. Quartz/Spring and AWS EventBridge use other formats',
      'GitHub Actions uses five cron fields but evaluates schedules in UTC and applies platform-specific limits; this selected IANA time zone does not configure an Actions workflow',
      'Cron uses the time zone configured by the host scheduler. The selected time zone here affects preview only',
      'When both day-of-month and day-of-week are restricted, common Unix cron implementations use OR semantics; Sunday is 0 or 7 and this Unix numbering is fixed',
      'Advanced display options affect only the explanation, not the schedule',
      'Daylight-saving behavior varies by cron implementation; verify the target host documentation before relying on a transition-time schedule',
      'All parsing and preview calculations run in your browser; no expression is uploaded',
    ],
    about: 'A cron expression is a compact schedule, not a command runner. This editor targets the standard five-field Unix format: minute, hour, day of month, month and day of week. It validates numeric values, English month/day names, lists, ranges, steps and the documented shortcuts, explains each field, and calculates the next five wall-clock occurrences using the selected IANA time zone. The optional field editor writes back to the raw expression; advanced display switches affect only the explanation. @reboot is event-based and therefore has no calendar preview. Six-field seconds syntax is intentionally disabled. The preview does not configure a server or guarantee how a particular cron daemon handles daylight-saving transitions. Confirm the host time zone and scheduler dialect before installing the expression.',
    faqs: [
      { q: 'Why does this tool reject a six-field expression?', a: 'The default target is standard Unix crontab, which has five fields and runs at minute precision. Quartz/Spring and some cloud schedulers add seconds or use other syntax; use the scheduler-specific documentation for those dialects.' },
      { q: 'Can I use this expression in GitHub Actions?', a: 'GitHub Actions also uses five cron fields, but scheduled workflows run in UTC and have platform-specific limits. The IANA time-zone selector here is only a preview setting; it does not configure Actions. Verify the GitHub Actions schedule documentation before copying a schedule there.' },
      { q: 'Does the time-zone selector change my server?', a: 'No. It changes only the browser preview. Cron uses the time zone configured by the host scheduler, so check the target machine or scheduler configuration before deployment.' },
      { q: 'What happens when daylight saving time starts or ends?', a: 'A local clock time can be skipped when clocks move forward or occur twice when clocks move back. Cron implementations differ in how they handle these transitions; the preview shows matching time-zone instants but cannot guarantee the host daemon policy.' },
      { q: 'Why do day-of-month and day-of-week use OR semantics?', a: 'In common Unix cron implementations, when both fields are restricted, a match in either field is sufficient. For example, 0 9 1 * 1 runs at 09:00 on the first day of each month and on Mondays.' },
      { q: 'What does @reboot mean?', a: '@reboot runs when the cron daemon starts. It is an event-based shortcut, not a wall-clock schedule, so there is no next-five-times preview.' },
      { q: 'Does the tool send my expression to a server?', a: 'No. Validation, natural-language interpretation and next-run calculations happen in your browser. The expression is not executed or uploaded.' },
    ],
    example: { label: 'Fill in a sample expression', text: '*/5 * * * *' },
    relatedNotes: [
      {
        slug: 'devops-tools-guide',
        title: 'DevOps Tools for Everyday Work: Cron, Permissions and Docker Compose',
        description: 'Everyday DevOps tasks that cost the most time — writing cron expressions, computing chmod permissions, converting docker run commands — with tools for each.',
        url: 'https://notes.digdevbox.com/posts/devops-tools-guide',
        tag: 'DevOps',
      },
    ],
  },
  '/date-converter': {
    intro: 'Converts a date between many formats — Unix timestamps, ISO 8601, RFC 3339, RFC 7231, UTC, locale strings, Excel serial numbers and Mongo ObjectIDs.',
    steps: ['Use the current time or enter one manually', 'Read the Unix timestamp and the formatted results', 'Note whether you need seconds or milliseconds'],
    notes: ['Unix timestamps are usually seconds (10 digits), while JavaScript Date.now() is milliseconds (13 digits)'],
    example: { label: 'Paste a sample date', text: '2026-10-05T08:00:00Z' },
    about: 'Date format tokens are a minefield because the letters lie: YYYY, YY, MM, M, DD, dd, HH, hh, mm, ss each mean something specific, and two of them are the classic traps. YYYY is the ISO week-numbering year — for a handful of days around New Year it differs from the calendar year, which is why a Dec-31 date printed with YYYY can show the wrong year in strict ISO contexts. HH is 24-hour, hh is 12-hour, and forgetting the case distinction produces "14:00" as an invalid 12-hour time or "02:00 PM" when you meant 14:00. This converter works with the ISO 8601 family — the formats machines exchange — and shows how the same instant renders across common patterns (YYYY-MM-DD, DD/MM/YYYY, MM/DD/YYYY, RFC-style with weekday and timezone). The DD/MM versus MM/DD collision remains the most destructive ambiguity in international data: 01/02/2026 is two different dates depending on who typed it, and no format string can fix that — only unambiguous YYYY-MM-DD can. When two systems disagree about a date, the disagreement is almost always one of these: token case, week-year boundary, or a missing UTC offset on what was assumed to be local time.',
    faqs: [
      { q: 'What is the difference between YYYY and yyyy?', a: 'YYYY is the ISO week-numbering year; yyyy is the normal calendar year. Around New Year, a few days belong to the previous or next week-year, so YYYY can print a different number.' },
      { q: 'Why does 01/02/2026 cause bugs in international teams?', a: 'It is 1 February in day-first convention and 2 January in month-first convention. No format string resolves intent — only switching to ISO YYYY-MM-DD removes the ambiguity.' },
      { q: 'What does the Z or +08:00 suffix mean?', a: 'It is the UTC offset. A date without one is a wall-clock reading, not an instant; systems exchanging data should always carry the offset or convert to Zulu time.' },
      { q: 'Why did my parsed date shift by a day?', a: 'Classic cause: parsing a local-time string as UTC (or back) crosses a day boundary. Check whether the offset was assumed or explicit at both ends.' },
    ],
    relatedNotes: [
      {
        slug: 'unix-timestamp-guide',
        title: 'Unix Timestamp Guide: UTC, Milliseconds and the 2038 Problem',
        description: 'What a Unix timestamp really is, why UTC and local time disagree, seconds versus milliseconds, and what the 2038 problem will do to 32-bit systems.',
        url: 'https://notes.digdevbox.com/posts/unix-timestamp-guide',
        tag: 'Date',
      },
    ],

  },

  '/unix-timestamp-converter': {
    intro: 'Converts a Unix epoch timestamp (seconds or milliseconds) into a readable date, or turns a date back into a timestamp.',
    steps: ['Paste a timestamp or enter a date and let the format auto-detect', 'Read the Unix timestamp in seconds and the milliseconds value', 'Switch the format if you need ISO 8601, RFC 3339, UTC or your locale'],
    notes: ['Unix timestamps in seconds are 10 digits (good until 2286); milliseconds are 13 digits'],
    example: { label: 'Paste a sample timestamp', text: '1681333824' },
    about: 'A Unix timestamp is one integer with three disguises: seconds, milliseconds, and — rarely, in telemetry from old systems — microseconds. The single most common debugging error in this format is reading milliseconds as seconds: a 13-digit number decoded as seconds lands in the year 45,000-something, and reading seconds as milliseconds lands in 1970. Digit count is the fastest triage (10 digits is seconds for anything after 1970 until 2038, 13 digits is milliseconds). The second classic is time zone: the same integer prints as different wall-clock times in different tools, and only because rendering differs — the instant itself is unambiguous. That is why logs should store UTC and render locally. The third edge everyone eventually meets: 2038-01-19, when the signed 32-bit seconds counter overflows on legacy systems; modern 64-bit code is unaffected, but embedded devices, old databases and some file formats still carry the limit. This converter shows all three unit readings side by side, so a wrong-digit mistake becomes visible instead of silent.',
    faqs: [
      { q: 'How do I tell seconds from milliseconds at a glance?', a: 'Count the digits: 10 digits is seconds (until 2038), 13 digits is milliseconds. A 13-digit value read as seconds produces an absurd far-future date — that absurdity is the tell.' },
      { q: 'Does the timestamp itself contain a time zone?', a: 'No. An Unix timestamp is an absolute instant; time zones only affect how it is displayed. Store UTC, render local — the integer never changes.' },
      { q: 'What is the 2038 problem?', a: 'Signed 32-bit seconds counters overflow on 2038-01-19. 64-bit systems are fine, but embedded devices, old databases and some file formats still carry the limit.' },
      { q: 'Why do two tools show different times for the same number?', a: 'Different rendering time zones or different unit assumptions. Check digit count first, then the tool timezone setting; the underlying instant is identical.' },
    ],
    relatedNotes: [
      {
        slug: 'unix-timestamp-guide',
        title: 'Unix Timestamp Guide: UTC, Milliseconds and the 2038 Problem',
        description: 'What a Unix timestamp really is, why UTC and local time disagree, seconds versus milliseconds, and what the 2038 problem will do to 32-bit systems.',
        url: 'https://notes.digdevbox.com/posts/unix-timestamp-guide',
        tag: 'Date',
      },
    ],

  },

  '/device-information': {
    intro: 'Shows the current device screen size, pixel ratio, User-Agent and more — useful evidence when debugging compatibility issues.',
    steps: ['Open the page to see all the information', 'Copy the fields you need'],
    notes: [
      'The figures are what the browser reports through its own APIs — privacy modes and extensions can round, freeze or spoof them, so treat them as reported values, not ground truth about the hardware',
      'Anything the browser does not expose, or a hardened browser hides, is shown as "unknown"; the page lists only standard Web API fields',
    ],
    about: 'See what your browser tells websites about this device: screen and window size, pixel ratio, colour depth, orientation, user agent, platform and languages. The quick answer to "what fingerprint am I presenting" and a handy reference when debugging layout or feature-detection issues.',
    faqs: [
      { q: 'Do websites really see all of this?', a: 'Yes — every field here is readable by any site\'s JavaScript without permissions. Individually harmless, collectively they form the fingerprint that makes ad tracking possible.' },
      { q: 'Why does my screen size look smaller than my display?', a: 'The values are CSS pixels of the window, not hardware pixels; pixel ratio multiplies them for the physical panel. A 4K screen with DPR 2 reports half the width in CSS pixels.' },
      { q: 'Can I change what I reveal?', a: 'Partially — privacy extensions and some browser settings spoof or freeze fields like the user agent. Reload this page after changing them to see what the spoof looks like to sites.' },
    ],
  },

  '/docker-run-to-docker-compose-converter': {
    intro: 'Turns a long docker run command into a docker-compose.yml, saving you from writing the compose file by hand.',
    steps: ['Paste the docker run command', 'The compose snippet is generated on the right', 'Check the port mappings and volume mounts before copying'],
    notes: ['Automatic conversion covers the common flags; health checks, network aliases and similar need to be added by hand'],
    about: 'Containerising a service by hand means a docker run command on the whiteboard and a compose file in the repo — two sources that drift apart. This tool reads a docker run command and emits the equivalent docker-compose.yml service entry: the image and container name, published port mappings, volume mounts, environment variables and restart policy all carry over, so the command you tested locally becomes version-controlled infrastructure. The generated YAML is a starting point, not a substitute for review: automatic conversion covers the common flags, while health checks, network aliases, depends_on ordering and multi-service wiring still need to be added by hand — the tool makes the mechanical 80% instant so you can spend attention on the part that actually needs judgement.',
    faqs: [
      { q: 'Which docker run flags are converted automatically?', a: 'The common ones: --name, -p port mappings, -v volume mounts, -e environment variables, --restart, --network and the image tag. Each maps to the corresponding compose service field. Flags that describe orchestration (health checks, network aliases, swarm constraints) are not covered and should be added manually in the generated YAML.' },
      { q: 'Can I paste a command with line continuations or extra whitespace?', a: 'Yes. The parser tolerates backslash line continuations and irregular spacing, so a multi-line command copied from a README converts the same as a single-line one. Flags with values are matched by name, not by position.' },
      { q: 'Does the generated compose file work with docker compose v2?', a: 'Yes. The output uses the standard service fields (image, ports, volumes, environment, restart) that both docker compose v2 and Compose V2-compatible tools understand. Always run docker compose config or start the stack once before committing the file — the tool converts syntax, it cannot validate that your actual image and paths exist.' },
    ],
    example: { label: 'Fill in a sample command', text: 'docker run -d --name web -p 8080:80 -v /data:/usr/share/nginx/html nginx:latest' },
    relatedNotes: [
      {
        slug: 'devops-tools-guide',
        title: 'DevOps Tools for Everyday Work: Cron, Permissions and Docker Compose',
        description: 'Everyday DevOps tasks that cost the most time — writing cron expressions, computing chmod permissions, converting docker run commands — with tools for each.',
        url: 'https://notes.digdevbox.com/posts/devops-tools-guide',
        tag: 'DevOps',
      },
    ],
  },

  '/prepare-deployment': {
    intro: 'Checks whether a project is ready to deploy: paste package.json, a lockfile, a Dockerfile and a CI workflow, and get a four-state release gate with evidence-backed findings.',
    steps: ['Paste each project file into its field (everything stays in your browser)', 'Click Assess deployment readiness', 'Read the gate verdict and the findings, then export the JSON or Markdown report for your release record'],
    notes: ['The gate is derived from the findings, never self-reported: any blocked finding forces BLOCKED, warnings give READY_WITH_WARNINGS, a clean pass gives READY, and no input gives NOT_ASSESSED', 'Checks are static heuristics on the pasted text; they complement, not replace, running Trivy, Checkov, actionlint or Hadolint in CI', 'Paste Trivy, Checkov, Hadolint or SARIF JSON (or actionlint text) into the Scanner results field to aggregate real scanner findings into the same gate; CRITICAL/HIGH vulnerabilities and detected secrets force BLOCKED, while SARIF and actionlint findings are advisory warnings'],
    about: 'Deploy failures rarely come from the code itself — they come from the gaps around it: an unpinned base image that rebuilds differently every week, a missing lockfile that makes installs unreproducible, a CI workflow that checks out untrusted pull-request code with write permissions, a container running as root. Managed platforms like Vercel and Netlify run preflight checks before they accept a deploy, but those checks are locked inside their hosting. This tool brings the same idea to any project and any host: paste the four files that describe how your project is built and shipped, and it derives a release gate — READY, READY_WITH_WARNINGS, BLOCKED or NOT_ASSESSED — from a fixed rule set covering reproducible builds, pinned and non-root containers, CI injection risks and hardcoded credentials. Every finding carries a stable ID, the offending evidence and a concrete fix, and the whole report exports as JSON or Markdown so it can travel with the release record. It is a pre-deployment quality workbench, not a hosting service: it tells you what to fix before you ship, wherever you ship.',
    faqs: [
      { q: 'What makes the gate BLOCKED versus READY_WITH_WARNINGS?', a: 'Blocked findings are deploy-stoppers: a malformed package.json, a missing lockfile, a Dockerfile without FROM, a pull_request_target workflow that checks out untrusted PR code, or a hardcoded credential. Warnings are reproducibility and least-privilege gaps such as an unpinned base image, no USER directive, no build script or no test step in CI. Any blocked finding forces BLOCKED regardless of warnings; the verdict is derived from the findings, not entered by hand.' },
      { q: 'Does this replace Trivy, Checkov, actionlint or Hadolint?', a: 'No. The browser cannot run those scanners, so the static rules are a fast preflight. For deep coverage, run the full scanners in CI and paste their output into the Scanner results field — Trivy, Checkov, Hadolint or SARIF JSON, or actionlint text. The gate aggregates those real findings alongside the static checks; CRITICAL/HIGH vulnerabilities or detected secrets force BLOCKED, while SARIF levels and actionlint findings are advisory warnings because their severity semantics vary by tool.' },
      { q: 'Is my source code uploaded anywhere?', a: 'No. All analysis runs locally in your browser; nothing is sent to a server. The exported JSON and Markdown reports are generated on your machine, and you decide where to store them.' },
    ],
    example: { label: 'Fill in a sample package.json', text: '{\n  "name": "demo-service",\n  "version": "1.0.0",\n  "engines": { "node": ">=20" },\n  "scripts": { "build": "vite build", "test": "vitest run" }\n}' },
    relatedNotes: [
      {
        slug: 'devops-tools-guide',
        title: 'DevOps Tools for Everyday Work: Cron, Permissions and Docker Compose',
        description: 'Everyday DevOps tasks that cost the most time — writing cron expressions, computing chmod permissions, converting docker run commands — with tools for each.',
        url: 'https://notes.digdevbox.com/posts/devops-tools-guide',
        tag: 'DevOps',
      },
    ],
  },

  '/email-normalizer': {
    intro: 'Normalises email addresses into a standard form — useful for de-duplication, cleaning data or matching accounts.',
    steps: ['Paste one or more email addresses', 'Read the normalised results', 'Apply the rules you need for + tags, casing, dots, etc.'],
    notes: ['Gmail\'s dot and + tag rules differ between providers; confirm your own policy before de-duplicating'],
    example: { label: 'Fill in a sample email', text: 'John.Doe+news@Gmail.com' },
    about: 'Normalise a list of email addresses (one per line) so that equivalent addresses collapse into one canonical form — lower-casing and folding away provider-specific aliases such as Gmail-ignored dots and plus-addressing. Built for deduplication: merge mailing lists, clean CRM exports, compare subscriber files.',
    faqs: [
      { q: 'Why do john.doe@gmail.com and johndoe@gmail.com match?', a: 'Gmail ignores dots in the local part and treats everything after a plus sign as a label, so both belong to the same mailbox. Normalisation folds them together so your dedupe actually dedupes.' },
      { q: 'Is plus-addressing safe to strip for every provider?', a: 'It is safe for Gmail-style providers. Some mail servers treat plus tags as real distinct addresses, so keep the raw list as the source of truth and use the normalised one only for comparison.' },
      { q: 'Does normalisation fix typos?', a: 'No — it folds equivalent spellings, not wrong ones. gmial.com stays wrong; syntax and domain checks are a separate concern.' },
    ],
  },

  '/emoji-picker': {
    intro: 'Search and copy emoji, and look up their Unicode code points.',
    steps: ['Type a keyword in the search box (e.g. smile)', 'Click the emoji you need', 'Copy the character or its Unicode encoding'],
    example: { label: 'Fill in a sample query', text: 'smile' },
    about: 'Browse and search the emoji set, then copy either the emoji itself, its Unicode escape or its code points. Handy for picking the right glyph in UI copy, README badges or commit messages, and for resolving "which character is this exactly" when an emoji renders differently across platforms.',
    faqs: [
      { q: 'Why does an emoji look different on my colleague\'s phone?', a: 'Each platform draws emoji with its own font. The code point is the standard; the artwork is not. Copying the code point guarantees you mean the same character, not the same look.' },
      { q: 'What is a code point and why do some emojis show two?', a: 'Characters outside the BMP are written as surrogate pairs in JavaScript, so one emoji can span two code units. Flags and skin-tone variants also combine several code points into one glyph.' },
      { q: 'Can I search by description?', a: 'Yes — search by keyword to find emoji by meaning instead of scrolling. Searching "fire" beats hunting for the flame glyph by eye.' },
    ],
  },

  '/encryption': {
    intro: 'Encrypts and decrypts text with symmetric algorithms such as AES, TripleDES, Rabbit and RC4.',
    steps: ['Enter the text to encrypt', 'Set a key', 'Pick an algorithm and click encrypt; to decrypt, enter the ciphertext with the same key and click decrypt'],
    notes: [
      'If you lose the key you cannot recover the data — save it first',
      'Algorithms and modes are not interchangeable: decryption must use exactly the same settings as encryption',
    ],
    example: { label: 'Fill in sample text', text: 'This is a message to encrypt' },
    about: 'Encrypt and decrypt text with classic web cryptography algorithms — AES, TripleDES, Rabbit and RC4 (via crypto-js) — using a shared key. Handy for quick obfuscation of notes between machines, CTF puzzles, or interoperability checks when you need to see exactly what a given cipher+key produces.',
    faqs: [
      { q: 'Is this suitable for protecting real secrets?', a: 'Treat it as a utility, not an infrastructure: AES here is fine for a locked note, but serious key management (storage, rotation, derivation) is what real cryptography engineering is for. Never protect anything critical with RC4.' },
      { q: 'Why does the same text encrypt differently each time?', a: 'Modes like CBC use a random initialisation vector, so identical plaintext+key yields different ciphertext — by design. Decrypting still returns the original text.' },
      { q: 'Which algorithm should I pick?', a: 'AES is the modern default. TripleDES is legacy-compatible, Rabbit and RC4 are stream ciphers mostly seen in old systems — use them only to interoperate with something that already speaks them.' },
    ],
  },

  '/eta-calculator': {
    intro: 'Estimate when a download, build or batch job may finish from a known processing rate or a manually entered progress sample.',
    steps: ['Enter the total amount and completed amount, then name the work unit (records, files, pages or requests)', 'Choose a known processing rate or derive an average from manually entered elapsed time', 'Set an optional buffer and planned pause allowance', 'Choose continuous 24/7 time or configure Monday-Friday local working hours', 'Optionally enter a deadline to compare current and required pace', 'Review base processing time, buffer, planned pauses and projected completion time'],
    example: { label: 'Example total workload', text: '500' },
    notes: [
      'Use one work unit for total, completed and rate values, such as records and records per hour. The unit label does not convert values.',
      'Observed pace is derived from values you enter manually; the tool does not read telemetry or monitor a live process.',
      'The percentage buffer extends base processing time. Planned pauses are added after the buffer; neither is a statistical confidence interval.',
    ],
    about: 'Estimate remaining task time from a known throughput rate or a manually entered progress sample. Enter total and completed quantities in one work unit (such as records, files, pages or requests) and use that same unit in the rate; the unit label does not perform conversions. Known-rate mode uses remaining work ÷ rate × interval. Observed-pace mode derives an average from the completed quantity and elapsed time you enter, then projects the remaining work from now; it does not read telemetry or monitor a live job. The result separates base processing time, percentage buffer and planned pauses. Use 24/7 calendar time for continuous jobs, or Monday-Friday local work windows for staffed processes. Weekday mode uses the browser timezone and keeps local wall-clock hours across daylight-saving changes; it does not exclude public holidays. Both methods assume a representative steady rate, so update the inputs when throughput changes.',
    faqs: [
      { q: 'What does ETA mean for a download or batch job?', a: 'ETA means estimated time of arrival or completion. For a process, it is the projected finish time for the remaining work, based on completed progress, a measured processing rate and the selected start time.' },
      { q: 'How do I estimate time remaining from completed work?', a: 'Subtract completed units from the total, then divide the remaining units by the amount processed per interval. The calculator multiplies by the interval length and adds the result to the selected remaining-work start time.' },
      { q: 'What does the time buffer do?', a: 'The buffer adds a percentage to the estimated remaining duration. Use it for expected pauses or uncertainty in the observed rate; it is a planning allowance, not a prediction that the workload will change by exactly that amount.' },
      { q: 'Which units should I use?', a: 'Use the same unit for total work, completed work and observed rate: for example, records and records per minute, files and files per hour, or pages and pages per second.' },
      { q: 'What if the processing rate changes?', a: 'The result is based on the rate you enter. Measure a new representative interval and update the rate when throughput changes; the projected finish time will recalculate.' },
      { q: 'Can I estimate an ETA from elapsed time instead of entering a rate?', a: 'Yes. Choose observed pace, enter how much work is complete and how long that took. The calculator derives the average rate and estimates only the remaining work. For example, 200 of 500 records in 2 hours is 100 records per hour, leaving about 3 hours before a buffer. This is a manual estimate, not live process monitoring.' },
      { q: 'Can the ETA calculator skip weekends and evenings?', a: 'Yes. Select Monday-Friday working hours and set the local daily opening and closing time. Work outside the window and on weekends is skipped; 24/7 calendar time remains the default for continuous jobs.' },
      { q: 'Which timezone and holiday calendar does weekday mode use?', a: 'It uses the browser device timezone and keeps the configured local wall-clock hours across daylight-saving transitions. It does not provide a separate timezone selector or automatically exclude public holidays and company closure days.' },
    ],
    relatedNotes: [
      {
        slug: 'eta-calculator-guide',
        title: 'How to Calculate Task Completion Time from Processing Rate',
        description: 'Estimate time remaining for a download, build or batch job from total and completed work, processing rate and an optional buffer — with a worked example and practical limits.',
        url: 'https://notes.digdevbox.com/posts/eta-calculator-guide',
        tag: 'ETA',
      },
    ],
    articleOnlySections: [
      {
        title: 'Measure throughput before trusting the finish time',
        text: 'An ETA is only as useful as the rate sample behind it. Measure completed work over a representative interval after startup, rather than timing the first few seconds while caches, warm-up, or connection setup distort throughput. Keep numerator and denominator consistent: 240 records in 8 minutes is 30 records per minute, not 30 percent complete. For a queue, count completed items rather than items merely picked up by a worker; otherwise the estimate can appear faster while unfinished work is still waiting. For parallel workers, measure aggregate completed throughput across the whole job instead of multiplying a per-worker rate unless every worker is continuously busy.',
      },
      {
        title: 'Use completed progress to estimate what is left',
        text: 'Enter the full workload and the number of units already completed; the calculator subtracts the latter before applying the observed rate. If 200 of 500 records are finished, only 300 remain. This is different from re-running the original total-work estimate, which would count finished work a second time. The start-time field describes when the remaining work is expected to run from, so it can be set to now or to a planned future start.',
      },
      {
        title: 'Add a buffer without hiding the constant-rate assumption',
        text: 'A percentage buffer extends the remaining duration to allow for expected pauses or uncertainty. It does not model retries, rate limits, variable file sizes, dependencies or traffic conditions. Re-measure throughput after a meaningful interval and compare the new projection with the previous one; a widening gap indicates that the constant-rate assumption is no longer representative. Use a buffer as a transparent planning allowance, not as a replacement for updating the rate.',
      },
      {
        title: 'Choose calendar time or a weekday work schedule',
        text: 'The default 24/7 calendar mode is appropriate for continuous downloads, servers and automated jobs that can make progress overnight and at weekends. Choose Monday-Friday working hours when the task is only expected to run during a staffed or approved window. The schedule uses the browser device’s local timezone and a same-day opening and closing time; it does not infer a public-holiday calendar, company shutdown days or a different team timezone. For example, a two-hour task started at 4:00 p.m. on Friday with a 9:00 a.m.–5:00 p.m. window uses one hour on Friday and finishes at 10:00 a.m. on Monday.',
      },
      {
        title: 'Understand what happens outside the configured window',
        text: 'If a weekday estimate starts before opening, the countdown begins at that day’s opening time. A start at or after closing moves to the next weekday opening; Saturdays and Sundays are skipped. The remaining-duration figure still represents the estimated time counted inside the selected work windows, while the projected finish date reflects the intervening evenings and weekends. The displayed work-window total includes the configured buffer and additional planned pause time, so it is the scheduled window occupancy rather than a claim that every minute is active processing.',
      },
      {
        title: 'Use the same work schedule when checking a deadline',
        text: 'The optional required-pace comparison counts only the overlap between the estimate start and target deadline that falls Monday-Friday inside the configured local opening and closing times. It subtracts planned pauses, then divides that remaining window by (1 + buffer percent / 100) to get the usable denominator for required units per working hour. A deadline before the start, entirely outside available work windows, or consumed by pauses and buffer cannot produce a positive required pace; the calculator reports that constraint instead of dividing by zero. Calendar mode continues to use continuous elapsed time, preserving the original 24/7 behavior.',
      },
      {
        title: 'Keep local work hours stable across daylight-saving changes',
        text: 'Weekdays are advanced as local calendar dates, not as fixed 24-hour blocks. The configured opening and closing times therefore remain the same local wall-clock hours when the device timezone enters or leaves daylight-saving time. A Friday-to-Monday estimate can have a different number of absolute elapsed hours across a DST weekend, but the weekday work-window hours counted remain tied to the configured local schedule. The tool uses the device timezone; it does not offer a separate timezone selector or a regional holiday list.',
      },
    ],
  },

  '/git-memo': {
    intro: 'A cheat sheet of common Git commands for when you have forgotten the exact flags.',
    steps: ['Find the scenario by category', 'Copy the command', 'Replace the placeholders with your own branch or file names'],
    notes: [
      'Square-bracketed tokens such as [name], [url] and [commit message] are placeholders — replace them before running; they are not literal arguments',
      'Several entries rewrite history or move HEAD (amend, reset). Doing that to commits you have already pushed rewrites shared history — keep them for local work, or push with --force-with-lease when you must',
    ],
    about: 'Git\'s model is simple; its flag surface is not. Everyone re-learns the same half-dozen situations: undoing a commit, squashing before a pull request, un-staging a file, pointing a branch at the right remote. This cheat sheet organises those recurring situations by category and gives one copy-paste command per scenario, with placeholders for the parts that vary (branch names, file names, commit ranges). It is deliberately a reference, not a tutorial: each entry assumes you know what the operation means and just need the exact syntax, so you can get back to work in seconds. For anything beyond the everyday cases — interactive rebase surgery, reflog archaeology, submodule workflows — the entries link the concept name you should search for next.',
    faqs: [
      { q: 'Do I need to change anything before pasting a command?', a: 'Usually yes — the placeholders. Commands are shown with tokens like your-branch or file-name standing in for the values that differ per situation. Replace them with your own branch, file or commit range; the surrounding flags are already correct.' },
      { q: 'Is this a Git tutorial?', a: 'No, and that is on purpose. Each entry is one command for one recognised situation, assuming you already know what the operation does. If you are unsure what a command will change, run it with --dry-run where available or check the linked concept in the official documentation first.' },
      { q: 'I ran a command from the list and want to undo it — is that covered?', a: 'The undo scenarios (un-staging, amending, resetting a commit, restoring a file) are their own category precisely because they get forgotten. For anything else, git reflog records where HEAD has been, which is the general escape hatch when a listed command did something unexpected.' },
    ],
  },

  '/hash-text': {
    intro: 'Computes MD5, SHA-1, SHA-256, SHA-512, SHA-3, RIPEMD-160 and more digests of a text, in hex or binary — for verifying content integrity or producing fingerprints.',
    steps: ['Paste the text', 'Choose the algorithm in the result area', 'Copy the corresponding digest'],
    notes: ['MD5 and SHA1 are no longer collision-resistant; do not use them for passwords or signatures'],
    about: 'A hash function turns input of any size into a fixed-length digest: the same input always gives the same digest, but you cannot get the input back from it. This tool computes all of the widely used algorithms at once — MD5, RIPEMD-160, the SHA-1/2/3 families — and shows each digest as hex plus binary, so a single paste replaces running openssl dgst per algorithm. Hashes of text are not hashes of files: an extra trailing newline silently changes every digest, which is the most common reason two "identical" texts disagree. For signatures and message authentication you need HMAC instead (see Related Tools); for passwords you need a slow, salted scheme like bcrypt — neither a plain SHA-256 nor this page\'s output is acceptable there.',
    faqs: [
      { q: 'Which hash algorithm should I use?', a: 'For integrity checks and general fingerprints today, SHA-256 or SHA-512. MD5 and SHA-1 still work for detecting accidental corruption but must not be used where an adversary can craft collisions — signatures, certificates, password storage.' },
      { q: 'Why do MD5 and SHA-1 hashes differ between tools for the same text?', a: 'Usually the input is not identical: a trailing newline, CRLF versus LF line endings, or a BOM all change the bytes and therefore every digest. Paste again without the hidden characters and they will match.' },
      { q: 'Can I recover the original text from a hash?', a: 'No. Hashing is one-way by design. A hash "database" only matches precomputed inputs — a strong, unique input such as a random password will not be found in one.' },
    ],
    example: { label: 'Fill in sample text', text: 'hello world' },
  },

  '/hmac-generator': {
    intro: 'Computes an HMAC with MD5, SHA-1, SHA-2, SHA-3 or RIPEMD-160 from a message and a shared key — for API request signing and verifying a message origin.',
    steps: ['Enter the message', 'Enter the key', 'Choose a hash algorithm to get the HMAC'],
    notes: ['HMAC depends on the key: a different key gives a completely different result, so both sides must agree on it'],
    about: 'A hash tells you something is intact; an HMAC tells you the right person made it. That difference is why webhook signatures, API request signing and cookie integrity all use HMAC instead of a plain SHA: the computation mixes a secret key with the message, so only someone holding the same key can reproduce the tag. Three practical rules fall out of the construction. One: the key must match on both sides byte-for-byte — trailing newlines and spaces copied from a dashboard are the number-one cause of "my signature never matches", so paste exactly, not loosely. Two: compare signatures in constant time on the server; a naive string comparison leaks how early the first wrong byte is, and that is an oracle. Three: order matters — HMAC covers the exact bytes you feed it, so JSON that re-serializes with different key order produces a different tag; sign the raw body, not the reparsed object. The algorithm choice is usually boring: SHA-256 is the default for good reason, SHA-512 is marginally faster on 64-bit CPUs, and SHA-1 HMAC is not broken for the MAC construction but no one should be choosing it in new systems. Nothing here is stored or transmitted; the secret stays in the tab while you compute.',
    faqs: [
      { q: 'Why not just hash the message?', a: 'A plain hash proves integrity but not authorship — anyone can recompute it for a tampered message. HMAC mixes in a shared secret, so only key holders can produce a valid tag.' },
      { q: 'My signature differs from the server every time — common causes?', a: 'Key copied with an extra newline or space, signing the re-serialized JSON instead of the raw body bytes, or hashing the hex string instead of the text. Match byte-for-byte against the raw payload.' },
      { q: 'Is HMAC-SHA1 still safe?', a: 'As a MAC, no practical break is known, but it signals outdated defaults. Use SHA-256 for new systems; it is the boring correct answer.' },
      { q: 'Should the server compare with ==?', a: 'No — use a constant-time comparison. Ordinary equality leaks the position of the first differing byte through timing, which over many requests becomes an attack surface.' },
    ],
    example: { label: 'Fill in a sample message', text: 'hello world' },
  },

  '/html-entities': {
    intro: 'Converts characters such as <, > and & into HTML entities (or back), and doubles as a searchable reference table of common HTML character entities.',
    steps: ['Paste the original text, then click escape or unescape and copy the result', 'Or use the reference table below: search by character, entity name or meaning', 'Each table row gives the character with its named, decimal and hex forms'],
    example: { label: 'Fill in sample text', text: '<div class="box">Hello & "World"</div>' },
    notes: [
      'Only &amp; &lt; &gt; " and \' are converted by the escape box — named and numeric entities pass through unchanged.',
      'Escaping already-escaped text produces &amp;amp;amp; — the classic double-escape bug, which this tool makes easy to spot.',
      'Escaping is not sanitising: it stops markup being broken, it does not make untrusted HTML safe to render.',
      'The reference table lists ~38 common named entities with their decimal and hex forms, so you can look up a character instead of converting a whole string.',
    ],
    about: 'Two jobs in one page. The escape/unescape boxes handle the five characters that break markup: &amp; &lt; &gt; &quot; and &#39; are what &, <, >, a double quote and an apostrophe turn into, and the reverse pass puts them back — the scope is deliberately the minimal set that stops a string breaking out of an attribute or text node, not a full conversion (named entities like &eacute; pass through untouched). Below that sits a searchable reference of common HTML character entities — quotation marks, dashes, currency and math symbols, Greek letters — each row showing the character with its named, decimal (&#NNN;) and hex (&#xNN;) forms, so when you only need "what is the entity for an em dash" you look it up rather than round-tripping a string.',
    faqs: [
      { q: 'When must I escape HTML?', a: 'Whenever untrusted text becomes part of markup — comments, form values, rich-text imports. Skipping it is how XSS happens; escaping turns a payload into visible text.' },
      { q: 'How do I write an em dash or © as an entity?', a: 'Look it up in the reference table on this page: &mdash; for the em dash, &copy; for copyright. Each entry also gives the decimal and hex numeric forms (&#8212; / &#x2014; and &#169; / &#xA9;), which you can use when a named entity is not supported.' },
      { q: 'What is the difference between named and numeric entities?', a: 'Named ones (&amp;, &lt;) are readable; numeric ones (&#38;, &#x26;) work for every character, including those without a name. Both decode to the same character, and the reference table shows the three forms side by side.' },
      { q: 'Why does &amp; appear inside URLs?', a: 'An ampersand that separates query parameters is itself a live entity, so escaping it as &amp; is the correct encoding for HTML attribute or text contexts — but the raw & is what the server parses. Escape for the document, not for the request line.' },
    ],
  },

  '/html-wysiwyg-editor': {
    intro: 'A WYSIWYG rich-text editor whose HTML source you can grab once you are done editing.',
    steps: ['Type or paste into the editing area', 'Use the toolbar to adjust formatting', 'Copy the generated HTML from the panel below'],
    notes: [
      'Tables, images and links are outside the loaded schema — they will not appear, however you paste them in.',
      'The HTML panel is read-only output: copy from it, do not type into it.',
      'The draft is stored in this browser only, so it survives a reload but not a different device.',
    ],
    about: 'A rich-text editor in the browser with the generated HTML shown beside it, run through Prettier so the source stays readable. It is Tiptap with the StarterKit bundle, which means the toolbar covers the paragraph-level building blocks: bold, italic, strikethrough, inline code, code blocks, headings 1–4, bullet and ordered lists, blockquote, horizontal rule, clear formatting and undo/redo. Your draft is kept in browser storage so a reload does not lose it, and nothing is uploaded anywhere.',
    faqs: [
      { q: 'How clean is the generated HTML?', a: 'Cleaner than most. StarterKit renders marks and nodes as plain semantic elements — <strong>, <em>, <h2>, <ul><li>, <pre><code> — without the inline style attributes that Word and page builders leave behind. Prettier then re-indents the result. Review it anyway when the HTML goes into a template with its own CSS.' },
      { q: 'Can I paste from Word or a web page?', a: 'You can, but the editor does not keep what it does not understand. Content is parsed against the loaded schema, so spans, classes and empty paragraphs from Word are dropped rather than carried over — which is usually what you want. Formatting that survives is the subset the toolbar can produce.' },
      { q: 'Does it support tables and images?', a: 'No. Only Tiptap StarterKit is loaded, and it has no table, image or link node, so there is no button for them and pasted tables or images are discarded on the way in. For those elements you need hand-written HTML in an editor whose schema includes them.' },
      { q: 'Can I edit the HTML directly?', a: 'No. The HTML panel is a formatted, copy-only view of what the editor produced — typing there does not feed back into the document. Format with the toolbar, then copy the source out.' },
      { q: 'Will my text survive a refresh?', a: 'Yes. The document is saved to this browser\'s local storage under the tool\'s own key, so it is still there when you come back. Clearing site data, or switching browser or machine, starts from the default sample text.' },
    ],
  },

  '/http-status-codes': {
    intro: 'A searchable reference for HTTP response status codes, their registered names and the next practical step.',
    steps: ['Search by status code, name or category', 'Read the protocol meaning and the recommended next check'],
    notes: [
      'A status code exists only when an HTTP response is received. DNS, connection, TLS and timeout failures can happen before a response exists; CORS can also prevent JavaScript from reading a response even when a network exchange occurred.',
      'This is a reference, not a live URL, DNS, TLS or origin-availability checker.',
      'The 4xx and 5xx class names describe response semantics, not guaranteed fault ownership. The response does not always originate at the end server; proxies and gateways can generate HTTP responses too.',
    ],
    example: { label: 'Fill in a sample query', text: '404' },
    about: 'Look up the registered meaning of an HTTP response status code and decide what to inspect next. Search by code, name or category across informational responses, successful responses, redirects, client-error responses and server-error responses. This is a protocol reference—not a URL or network diagnostic.',
    faqs: [
      { q: '401 vs 403 — what is the protocol difference?', a: 'A 401 response means the request lacks valid authentication credentials for the target resource, and the server MUST send at least one applicable WWW-Authenticate challenge. A 403 means the server understood the request but refuses to fulfill it. The reason may be unrelated to credentials, so 403 does not prove that the user is authenticated. As a mnemonic only: 401 asks for an authentication challenge; 403 refuses the request.' },
      { q: 'How do 301, 302, 303, 307 and 308 differ?', a: '301 is a permanent redirect and 302 is a temporary redirect; for historical compatibility, a user agent may change POST to GET when following either one. 303 directs the client to retrieve an indirect response at another URI, typically with GET or HEAD. 307 is temporary and 308 is permanent; both require the user agent to preserve the request method. Use 307 or 308 when method preservation matters.' },
      { q: 'Does 301 mean clients cache the redirect forever?', a: 'No. 301 is heuristically cacheable unless cache controls say otherwise. A cache still follows its freshness and validation rules; "permanent" describes the redirect semantics, not an instruction to cache forever.' },
      { q: 'Does a 4xx always mean the client is at fault?', a: 'No. The 4xx and 5xx labels classify the response; they do not establish who caused it. An intermediary such as a proxy or gateway can generate a response. Use the individual code and request context: validate input for 400, inspect the authentication challenge for 401, review access policy for 403, reconcile resource state for 409, correct semantic content for 422, and respect Retry-After or backoff for 429.' },
      { q: 'Can a network error have an HTTP status code?', a: 'Not always. DNS lookup, TCP connection, TLS negotiation or a timeout can fail before any HTTP response is received, so there may be no HTTP status code. CORS can also prevent browser JavaScript from exposing a response even if the network exchange happened.' },
    ],
    relatedNotes: [
      {
        slug: 'http-status-codes-guide',
        title: 'HTTP Status Codes Guide: 2xx, 3xx, 4xx, 5xx and How to Respond',
        description: 'What each HTTP status class means, why 301 and 302 behave differently, and how to handle 429 rate limiting and 503 outages on both sides of the request.',
        url: 'https://notes.digdevbox.com/posts/http-status-codes-guide',
        tag: 'HTTP',
      },
    ],

  },

  '/iban-validator-and-parser': {
    intro: 'Validates an IBAN’s country-specific structure and checksum, then extracts its country code, check digits and BBAN.',
    steps: ['Enter the IBAN (spaces are fine)', 'Read the validation result', 'Read the parsed country code and account parts below'],
    notes: ['An IBAN carries its own check digits, so a malformed one is rejected outright — first check you did not mistype it'],
    example: { label: 'Fill in a sample IBAN', text: 'DE89 3704 0044 0532 0130 00' },
    about: 'Validate an IBAN and break it into its parts: country code, check digits, BBAN and a space-grouped friendly format for display. The validator implements the ISO 13616 mod-97 check, so a mistyped digit is caught instantly — exactly what you want before wiring money or storing the number in a CRM.',
    faqs: [
      { q: 'How does IBAN validation work?', a: 'The check digits are computed over the rearranged account number with a mod-97 operation (ISO 13616). If the whole number does not satisfy the check, at least one character is wrong — though validity does not guarantee the account exists.' },
      { q: 'What is a QR-IBAN?', a: 'A Swiss variant with an alternative check-digit calculation, reserved for QR-bill invoicing. This tool flags whether an IBAN is one, which matters if you process Swiss payments.' },
      { q: 'Why is the friendly format grouped in fours?', a: 'IBANs are officially printed in four-character blocks because grouped digits are dramatically easier to read aloud and transcribe. The grouping is presentation only — systems store it without spaces.' },
    ],
  },

  '/ipv4-address-converter': {
    intro: 'Converts an IPv4 address into decimal, binary and hexadecimal forms — useful when writing scripts or reading packet dumps.',
    steps: ['Enter the IPv4 address', 'Read the results in each base', 'Copy the format you need'],
    example: { label: 'Fill in a sample address', text: '192.168.1.1' },
    notes: [
      'Validation is strict dotted-quad: partial forms like 10.1 or leading-zero octets are rejected rather than silently reinterpreted.',
      'The decimal form is the 32-bit integer, so 192.168.0.1 and 3232235521 are the same address written differently — some resolvers and browsers accept the numeric form.',
      'The IPv6 output is the IPv4-mapped representation, not a real IPv6 allocation.',
    ],
    about: 'An IPv4 address is really just a 32-bit number, and the dotted form you know (192.168.1.1) is only one way to write it. This tool converts an address into its decimal integer, binary, hexadecimal and IPv6-mapped forms at once, which is exactly what you need when reading flags and masks in packet captures, building a reverse-DNS or PTR name, or debugging a parser that accepted one notation and rejected another. Input is validated as a dotted quad before anything is computed, so a typo produces a complaint rather than a plausible-looking wrong number.',
    faqs: [
      { q: 'Why does 192.168.0.1 equal 3232235521?', a: 'The four octets are one 32-bit number: 192×256³ + 168×256² + 0×256 + 1 = 3232235521. Dotted notation is a convenience for humans; many systems store the plain integer.' },
      { q: 'What is the IPv6 form of an IPv4 address?', a: 'IPv4 addresses can be represented inside IPv6 as a mapped address like ::ffff:c0a8:1 (192.168.0.1). You will meet this form in dual-stack logs and transition mechanisms.' },
      { q: 'Can I open a decimal IP in my browser?', a: 'Often yes — http://3232235521 works in most browsers because the OS resolves it to 192.168.0.1. Some browsers restrict it, so treat it as a debugging trick, not a production pattern.' },
      { q: 'Why does 10.0.0.256 fail instead of wrapping?', a: 'Because each octet is range-checked before conversion. 256 does not fit in 8 bits, so the tool refuses the input rather than quietly producing a different address — a silent modulo would be far more dangerous than a rejection.' },
      { q: 'Which forms do network tools actually accept?', a: 'It varies, which is the reason the conversions exist. Command-line tools and resolvers commonly accept the decimal integer and the 0xAABBCCDD hexadecimal form; browsers have historically accepted several notations in the address bar. Application code and modern parsers usually insist on the dotted quad, so treat the other forms as debugging aids rather than as something to publish.' },
    ],
  },

  '/ipv4-range-expander': {
    intro: 'Given a start and end IP, computes the minimal list of CIDR blocks covering that range — very practical when tidying firewall rules.',
    steps: ['Enter the start IP', 'Enter the end IP', 'Read the generated CIDR list'],
    notes: ['If the range is not a contiguous block it is split into several CIDRs — that is expected'],
    example: { label: 'Fill in a sample start IP', text: '10.0.0.1' },
    about: 'Given a start and an end address, this tool finds the smallest CIDR block (or a minimal set of blocks) that covers the whole range. Useful when a firewall, cloud security group or routing table only accepts CIDR notation but your list of machines was defined by two endpoints.',
    faqs: [
      { q: 'Why is the result larger than my range?', a: 'CIDR blocks must start on a boundary and have a power-of-two size. If your start and end are not aligned, the covering block necessarily includes extra addresses on both sides — the tool picks the smallest such block.' },
      { q: 'Why did my range split into several CIDRs?', a: 'Some ranges cannot be covered by a single block without huge waste. The tool then returns the minimal set of contiguous blocks that exactly covers your endpoints, which is still valid for firewall rules.' },
      { q: 'What does /32 mean here?', a: '/32 is a block of exactly one address — start and end are the same. It is the tightest possible rule and often what you want when whitelisting a single host.' },
    ],
  },

  '/ipv4-subnet-calculator': {
    intro: 'Parses a CIDR network and works out the full set of details: usable hosts, first and last address, mask and more.',
    steps: ['Enter the CIDR (e.g. 192.168.1.0/24)', 'Read the results below', 'Copy whichever field you need'],
    notes: ['The network address and broadcast address normally cannot be assigned to a host'],
    example: { label: 'Fill in a sample network', text: '192.168.1.0/24' },
    about: 'Paste a CIDR block like 192.168.1.0/24 and get everything a subnet plan needs: network and broadcast addresses, first and last usable host, usable host count, netmask and wildcard mask. Handy for VLAN planning, DHCP scope sizing or double-checking an assignment before you apply it.',
    faqs: [
      { q: 'How many addresses are in a /24?', a: '256 total. Subtracting the network and broadcast addresses leaves 254 usable hosts — this is the most common home-lab and small-office subnet.' },
      { q: 'Why do two addresses disappear from the usable count?', a: 'The lowest address identifies the network itself and the highest is reserved for broadcast, so neither can be assigned to a host. The calculator shows them explicitly so nothing surprises you.' },
      { q: 'What is a wildcard mask for?', a: 'It is the inverted netmask (0.0.0.255 for /24). Access control lists on routers and some firewalls are written with wildcards instead of netmasks, and mixing the two up breaks matching.' },
      { q: 'How do I calculate a subnet mask from CIDR?', a: 'Paste the CIDR (192.168.1.0/24) and the netmask, wildcard, host range and usable count are all derived at once — no manual binary math. /24 → 255.255.255.0, /26 → 255.255.255.192, and so on.' },
    ],
  },

  '/ipv6-ula-generator': {
    intro: 'Generate RFC 4193 IPv6 Unique Local Address prefixes for private networks, with a cryptographically random 40-bit Global ID or a manually supplied ID.',
    steps: [
      'Choose Secure random to create one or more prefixes, or Manual Global ID to reproduce a known 10-digit hexadecimal value',
      'Generate the /48 ULA prefix and review its first and last /64 subnets',
      'Copy one prefix or copy the whole batch for your network plan',
    ],
    notes: [
      'Locally assigned ULAs use fd00::/8 and a 40-bit Global ID; each /48 contains 65,536 /64 subnets.',
      'Random Global IDs reduce collision risk but do not guarantee uniqueness; check existing allocations before joining networks.',
      'ULA prefixes are intended for private routing and should not be advertised on the public internet; they are not a firewall or security boundary.',
      'Generation happens in your browser using Web Crypto; no MAC address is required or uploaded.',
    ],
    example: { label: 'Use a sample 40-bit Global ID in Manual mode', text: '0123456789' },
    about: 'A Unique Local Address (ULA) is IPv6 private address space for communication inside an organization, lab or VPN. Locally assigned ULAs use fd00::/8: a 40-bit Global ID identifies the site prefix, followed by a 16-bit subnet ID and a 64-bit interface ID. This tool generates one or up to 20 /48 prefixes with the browser cryptographic random generator, or accepts a manually supplied 10-hex-digit Global ID for reproducible plans. No MAC address is needed and generation stays in the browser.',
    articleOnlySections: [
      {
        title: 'Understand the RFC 4193 prefix layout',
        text: 'A locally assigned ULA begins with fd00::/8. The next 40 bits form the Global ID, and the final 16 bits of a /48 are available for the subnet ID. Each /48 therefore contains 65,536 distinct /64 subnets. Random Global IDs help reduce collisions when networks may later be connected, such as during a site merger or VPN rollout.',
      },
      {
        title: 'Choose random or manual Global ID generation',
        text: 'Random mode uses Web Crypto to produce five random bytes (40 bits) for each prefix. It can create up to 20 unique prefixes in one batch and avoids asking for a device MAC address. Manual mode accepts exactly 10 hexadecimal characters, optionally preceded by 0x, so an existing network plan can be reproduced. Neither mode proves global uniqueness: compare the generated prefix with existing network allocations before joining sites.',
      },
    ],
    faqs: [
      { q: 'How many /64 subnets fit in a /48 ULA?', a: 'There are 65,536 /64 subnets. The 16 bits between the /48 site prefix and each /64 network ID provide that range.' },
      { q: 'Does a random Global ID guarantee there will never be a collision?', a: 'No. A random 40-bit Global ID makes accidental collisions unlikely, but it cannot guarantee uniqueness. Check existing prefixes before connecting previously separate sites or VPNs.' },
      { q: 'ULA vs public IPv6 — what is the difference?', a: 'Public IPv6 addresses are globally routable. ULAs are intended for private internal routing and should not be advertised on the public internet.' },
      { q: 'Can I reproduce a previously chosen prefix?', a: 'Yes. Switch to Manual Global ID and enter the same 10 hexadecimal characters. The tool rebuilds the corresponding fd00::/8 /48 prefix and its first and last /64 subnet examples.' },
      { q: 'Does the tool need my MAC address?', a: 'No. Random mode uses Web Crypto in your browser. The manual mode needs only the 40-bit Global ID you choose.' },
      { q: 'Is a ULA a security boundary?', a: 'No. ULA addressing does not replace firewall rules, access controls or other network security measures.' },
    ],
  },

  '/json-diff': {
    intro: 'Compare JSON documents structurally, inspect nested changes by path, import local files and choose how arrays should match.',
    steps: ['Paste JSON or open a local JSON/JSON5 file on each side', 'Choose index, ignore-order or stable-ID array matching', 'Review changed paths and before/after values, then download a local report'],
    notes: [
      'Object key order and whitespace do not matter; arrays use index matching by default.',
      'Ignore-order mode compares exact values as a multiset, preserving duplicate counts.',
      'ID mode requires every array item to have a unique, non-empty string or finite numeric ID; invalid IDs fall back to index comparison.',
      'Ignore exact JSON Pointer paths, one per line, to exclude subtrees from both documents. Escape / as ~1 and ~ as ~0; wildcards are not supported, with a maximum of 100 paths and 8 KB total.',
      'Files are read locally and are limited to 5 MB each. Combined inputs above 150,000 characters are parsed and compared in a dedicated Web Worker; users can cancel the work, and it times out after 15 seconds.',
    ],
    example: { label: 'Fill in sample JSON', text: '{ "name": "DigDevBox", "version": 1, "tags": ["a", "b"] }' },
    about: 'A structural JSON diff for API responses, configuration files and data snapshots. Compare pasted text or local JSON/JSON5 files, see nested changes as JSONPath-like locations, and download a change report without uploading the input. Object key order is ignored. Arrays compare by index by default, can be compared as an order-independent multiset that preserves duplicates, or can match objects by a stable ID key.',
    articleOnlySections: [
      {
        title: 'Choose the right array comparison mode',
        text: 'Index mode is the default and preserves the meaning of ordered lists: position 0 is compared with position 0. Ignore-order mode is useful for sets or result collections where order is irrelevant; it matches exact values and preserves multiplicity, so [1, 1, 2] is not equal to [1, 2, 2]. ID mode matches objects by a selected stable key such as id, then compares the remaining fields. It is applied only when every item in that array has a unique, non-empty string or finite numeric ID; arrays with missing or duplicate IDs fall back to index mode rather than guessing.',
      },
      {
        title: 'Import files and review changes by path',
        text: 'Open one JSON or JSON5 file on each side, or paste content directly. Each file is limited to 5 MB and is read in the browser tab; no file content is uploaded. The change list reports JSONPath-like locations with before and after values. Select a path to jump to and highlight the corresponding node in the structural comparison; the report download contains the changed paths and values. Small documents are compared on the main thread. When the combined input exceeds 150,000 characters, parsing and comparison move to a dedicated Web Worker; users can cancel the job, and a 15-second timeout stops unresponsive work.',
      },
      {
        title: 'Ignore volatile fields with exact JSON Pointers',
        text: 'Use one RFC 6901 JSON Pointer per line to ignore a subtree on both sides, such as /meta/requestId or /items/0/updatedAt. A slash inside an object key is escaped as ~1 and a tilde as ~0. Matching is exact: there are no wildcard expressions, and the input is limited to 100 paths and 8 KB. Array-order matching evaluates ignored child paths relative to the original left-side item position.',
      },
      {
        title: 'Structural comparison and data precision',
        text: 'Object member order and whitespace do not create differences. A missing property is different from an explicit null, and the number 1 is different from the string "1". Parsing uses JSON5, so comments and trailing commas are accepted even though the comparison is performed on parsed values, not source formatting. JavaScript numbers may lose precision for integers above 2^53 - 1; represent long identifiers as strings.',
      },
    ],
    faqs: [
      { q: 'Does object key order affect the result?', a: 'No. JSON objects are unordered key-value pairs, so changing key order or whitespace does not create a difference.' },
      { q: 'Which array comparison modes are available?', a: 'Index is the default. Ignore-order matches exact values without relying on position and preserves duplicate counts. ID mode matches objects by the selected key when every item has a unique, non-empty string or finite numeric ID; otherwise that array falls back to index mode.' },
      { q: 'Can I compare JSON files directly?', a: 'Yes. Open a local JSON or JSON5 file on either side. Files are read in the browser, are limited to 5 MB each and are not uploaded.' },
      { q: 'Can I compare very large files?', a: 'Small documents are compared on the browser main thread. When the combined input exceeds 150,000 characters, parsing and comparison move to a dedicated Web Worker to keep the interface responsive. You can cancel the job; it also stops automatically after 15 seconds. Each local file is still limited to 5 MB, and very large inputs remain bounded by available browser memory.' },
      { q: 'Can I ignore timestamps or request IDs?', a: 'Yes. Enter exact JSON Pointer paths, one per line, such as /meta/requestId or /items/0/updatedAt. Escape / as ~1 and ~ as ~0. Wildcards are not supported; up to 100 paths and 8 KB are accepted.' },
      { q: 'Can I export JSON Patch?', a: 'No. You can download a JSON change report with paths and before/after values. RFC 6902 JSON Patch generation is not currently provided.' },
      { q: 'Is a missing property the same as null?', a: 'No. Missing properties are added or removed; null is an explicit JSON value. Different types such as number 1 and string "1" are also treated as different.' },
    ],
  },

  '/json-minify': {
    intro: 'Strips the whitespace and newlines out of JSON, compressing it onto one line to save transfer size.',
    steps: ['Paste the formatted JSON', 'Get the minified result', 'Copy and use it'],
    example: { label: 'Fill in sample JSON', text: '{\n  "name": "DigDevBox",\n  "list": [1, 2, 3]\n}' },
    notes: [
      'Input is parsed as JSON5, so comments and trailing commas survive — but they are gone in the output, because JSON has nowhere to put them.',
      'Key order is preserved as written; minification does not sort keys.',
      'Unparsable input yields an empty result, so an empty output means the input was invalid, not that it was already minimal.',
    ],
    about: 'Minifying JSON strips everything the machine does not need: indentation, padding spaces and newlines. The parsed value stays exactly the same, but the file gets smaller and fits on one line — useful for embedding a payload in an environment variable, a query parameter or a commit. The input side is more forgiving than the output side: parsing goes through JSON5, so comments, trailing commas, single quotes and unquoted keys are all accepted on the way in, and what comes out is strict, compact JSON. If the input cannot be parsed at all, the result is empty rather than a stack of error text.',
    faqs: [
      { q: 'How much smaller does the file get?', a: 'For formatted JSON typically 20-40%: whitespace is pure overhead. Minifying does not shorten keys or values the way a binary format would — for transfer size, gzip on the transport layer is the next step.' },
      { q: 'Is minified JSON still valid?', a: 'Yes. Whitespace between tokens is not part of the JSON data model. Minifying requires parsing first, so invalid input errors out instead of producing broken output.' },
      { q: 'How do I get it back into readable form?', a: 'Paste it into the JSON formatter and it is re-indented. Minify and format are inverse operations at the presentation level — the data itself never changes.' },
      { q: 'Does it also prettify, or only minify?', a: 'Only minify — the output is deliberately one line with no indentation. For the readable form there is a separate JSON formatter; keeping the two directions in separate tools makes each one\'s output predictable.' },
      { q: 'My file had comments in it — where did they go?', a: 'They were accepted on input (JSON5 allows them) and dropped on output, because standard JSON has no comment syntax. If the comments are load-bearing, keep the annotated copy as the source of truth and minify only when shipping.' },
    ],
    relatedNotes: [
      {
        slug: 'json-formatting-guide',
        title: 'JSON Formatter Guide: Format, Validate and Compare JSON Online',
        description: 'How to format, validate, minify and compare JSON online — a practical guide to cleaning up API responses, spotting syntax errors and diffing config files.',
        url: 'https://notes.digdevbox.com/posts/json-formatting-guide',
        tag: 'JSON',
      },
    ],
  },

  '/json-prettify': {
    intro: 'Formats cramped JSON into a readable indented structure — essential when reading logs and API responses.',
    steps: ['Paste the minified JSON', 'Get the formatted result', 'Adjust the indentation if you need to'],
    notes: ['JSON only allows double quotes; single quotes fail to parse'],
    about: 'Prettifying JSON is a parse-print round trip, and that fact carries three consequences people discover the hard way. First, key order is preserved but nothing is sorted — if the input came from a system that emits keys in arbitrary order, formatting will not fix your diffs. Second, everything JSON does not have stays gone: comments are rejected at parse (not stripped — rejected), duplicate keys collapse to the last occurrence, and number precision can change when very large integers pass through a double. Third, the error message is the actual product: a column pointer into "Unexpected token , at position 412" is what makes this tool useful for config files, because hand-edited JSON breaks in predictable places — trailing commas, unquoted keys, single quotes, and the classic Chinese IME full-width comma that looks identical at a glance. Validation and formatting are the same operation here; if it formats, it parsed, which means the output is provably well-formed JSON even when the input was not.',
    faqs: [
      { q: 'Why does my file with comments fail?', a: 'Standard JSON has no comments — the parser rejects them rather than stripping them. Use JSONC or YAML where comments belong, or remove them before pasting.' },
      { q: 'Did formatting change my data?', a: 'Structure is preserved, but two edge cases exist: duplicate keys collapse to the last value, and integers beyond 2^53 may lose precision through the number type. Compare sizes if that matters.' },
      { q: 'Why is my diff still huge after prettifying both sides?', a: 'Because key order comes from the input, not the formatter. Sort keys explicitly (many editors offer a sort option) when comparing machine-generated JSON.' },
      { q: 'What are the most common syntax errors in hand-edited JSON?', a: 'Trailing commas, unquoted keys, single quotes, and full-width punctuation from Chinese input methods. The error position pointer usually lands right on one of these.' },
    ],
    example: { label: 'Fill in sample JSON', text: '{"name":"DigDevBox","tools":["toolbox","devtools"],"count":2}' },
    relatedNotes: [
      {
        slug: 'json-formatting-guide',
        title: 'JSON Formatter Guide: Format, Validate and Compare JSON Online',
        description: 'How to format, validate, minify and compare JSON online — a practical guide to cleaning up API responses, spotting syntax errors and diffing config files.',
        url: 'https://notes.digdevbox.com/posts/json-formatting-guide',
        tag: 'JSON',
      },
    ],
  },

  '/api-debugger': {
    intro: 'Test and debug REST API requests in one workspace: import cURL, OpenAPI 3.x or a Postman v2.1 collection, send requests through a first-party edge relay, inspect responses, add assertions and run collections with a bounded subset of Postman-style scripts and CSV/JSON data files.',
    steps: [
      'Import a cURL command in Import cURL command and parse it. You can also import an OpenAPI 3.x JSON/YAML spec or a Postman collection v2.1 JSON file when you already have a request definition.',
      'Review the generated request before sending. Check the method, URL, query parameters, headers, authentication fields and body, then click Send. For a new request, enter these fields manually instead.',
      'Inspect the response status, timing, headers and body. In Tests, add status, JSONPath, header or response-time assertions; assertions run again after each successful send and their individual results appear with the response.',
      'Use Variables to define Global, Collection or Environment values. Insert {{name}} in the URL, headers or body; an Environment value overrides a Collection value, which overrides a Global value.',
      'In Scripts, add a pre-request script or response test. A supported subset of pm.* APIs runs in a dedicated Worker; this is not a full Postman/Newman runtime. The documented pm.sendRequest helper is routed through the first-party relay.',
      'In Collection, choose a CSV file or a JSON file containing a top-level array of flat objects. The file is read and previewed in your browser; CSV uses RFC 4180 parsing. Nested JSON values are rejected.',
      'Set Iterations to a positive integer, or leave it blank to run once per data row. A smaller count uses the first N rows; a larger count cycles through the rows. Without a data file, the runner makes one pass. Then click Run collection.',
      'Extract a response value into a variable with a JSONPath such as $.access_token when you need to pass a token to a later request. Review each request result, assertion and script-test outcome after the run.',
    ],
    example: { label: 'Fill in sample cURL', text: 'curl https://httpbin.org/get -H \'Accept: application/json\'' },
    notes: [
      'The first-party relay applies SSRF validation: private and reserved IPs, internal hostnames and redirects into private networks are rejected. Request bodies are capped at 256 KiB and response bodies at 1 MiB.',
      'Credentials (Authorization, Cookie, API keys and URL passwords) are stripped from shared cURL by default, but the request body is NOT sanitized — review it before sharing. History and saved collections keep raw headers in browser localStorage so requests can be replayed; this is not encrypted storage and does not protect against XSS or browser-profile access.',
      'Data files are parsed locally with FileReader; the raw file is not uploaded. When a row value is referenced in a URL, header, body or pm.sendRequest call, that value becomes part of the outgoing request and is sent through the relay to the selected destination. Row values are excluded from iteration summaries, logs and reports. The local preview shows up to five rows and truncates displayed field values at 40 characters.',
      'Data-file limits are 5 MiB per file, 5,000 data rows, 50 columns and 1 MiB per field. Invalid CSV/JSON, nested JSON values and limit violations are rejected before the run; input is not silently repaired or truncated.',
      'The script runtime supports a tested pm.* subset, including pm.test, common pm.expect assertions, variable scopes, pm.request, pm.response, pm.iterationData and pm.sendRequest. pm.cookies, pm.cookieJar, pm.execution and pm.request.authorize are unsupported and fail explicitly; this is not complete Postman or Newman compatibility.',
      'Scripts run in a dedicated Worker with runtime guards, but this is a developer scripting environment, not a security boundary for hostile code. Run only scripts you trust. Direct fetch/XHR access is not the supported network path; pm.sendRequest is handled by the host through the relay.',
      'Variables use {{name}} placeholders in URL, headers and body; "Extract → variable" pulls a JSONPath value from the response so a login token can feed the next request.',
    ],
    about: 'Most browser API clients stop at the response body, which is exactly where the real work starts: pulling a token out of a login response, reshaping a payload, comparing two environments. This workspace keeps the request, response, assertions and repeatable collection checks together. cURL, OpenAPI and Postman v2.1 imports give you a starting point; the collection runner adds a tested subset of pm.* scripts and CSV/JSON data iterations. Requests pass through the first-party relay, while history and collections stay in browser localStorage — useful for replay, but not encrypted storage.',
    articleOnlySections: [
      {
        title: 'Worked workflow: authenticate, extract a token and call the next endpoint',
        text: 'Start with a test API and create a POST request to its login endpoint. Add the JSON body expected by that API, then add a status assertion and a JSONPath assertion for the token field in the response. After the response arrives, enter a path such as $.access_token in Extract → variable and name the value token. Create the next request with a URL such as {{baseUrl}}/profile and an Authorization header such as Bearer {{token}}. Keep baseUrl and token in the narrowest suitable variable scope, and use a separate environment for staging and production. The runner does not automatically extract a response value between requests; extract the token first, then send or run the next request.',
      },
      {
        title: 'Run a data-driven collection with scripts',
        text: 'Save a request whose URL contains a placeholder such as https://api.example.com/users/{{userId}}. In Collection, choose a CSV with a userId column or a JSON top-level array of flat objects; review the local preview and the planned iteration count before starting. Leave Iterations blank for one run per row. An explicit count below the row count uses the first N rows; a count above the row count cycles through the rows. A pre-request or response script can read pm.iterationData and use pm.test/pm.expect for checks. Only a tested subset of pm.* is implemented: pm.cookies, pm.cookieJar, pm.execution and pm.request.authorize are unsupported. The data file itself is read locally, but values used in an outgoing request are sent to the selected API through the relay. Row values are excluded from run summaries and reports.',
      },
      {
        title: 'Understand the relay, browser storage and script boundary',
        text: 'A request is not sent directly from the browser to the API origin. When you click Send or run a collection, DigDevBox forwards each request through its first-party edge relay, which validates destinations and enforces request and response size limits. Saved history and collections use browser localStorage and may retain the headers you entered, so they are not an encrypted password vault. Secret variables are masked in the interface and exported as empty strings, but the stored values still substitute into requests. Scripts run in a dedicated Worker with runtime guards; this improves isolation from the page but is not a security boundary for hostile code. Run only scripts you trust. Sharing removes common authentication headers and URL user information, but does not sanitize the request body; inspect it before sharing.',
      },
    ],
    faqs: [
      { q: 'Are API requests sent directly from my browser to the API?', a: 'No. When you click Send or run a collection, the request passes through a first-party DigDevBox edge relay. It validates target addresses and applies request/response size limits before forwarding. Treat it as a relayed request, not a direct-to-origin or fully local request.' },
      { q: 'Does the collection runner support Postman scripts and data files?', a: 'It supports CSV data files, JSON top-level arrays of flat objects, iterations and a tested subset of pm.* APIs. It is not a full Postman/Newman runtime: pm.cookies, pm.cookieJar, pm.execution and pm.request.authorize are unsupported and fail explicitly.' },
      { q: 'Does uploading a data file send all of its contents to the API?', a: 'The file is read and parsed in your browser; the raw file is not uploaded. Values referenced by a request or pm.sendRequest are sent as part of that outgoing request through the relay. Row values are omitted from iteration summaries, logs and reports.' },
      { q: 'Are saved credentials protected like a password vault?', a: 'No. History and collections use browser localStorage and can retain the headers you entered. Secret variables are masked in the interface and exported as empty strings, but localStorage is not encrypted storage.' },
    ],
  },
  '/json-workspace': {
    intro: 'A browser-based JSON processing pipeline for formatting, inspecting, querying, converting and comparing data without rebuilding the same input in separate tools.',
    steps: [
      'Paste JSON, type it, or import/drop a local file. Imported files are limited to 5 MiB.',
      'Start with Format / Validate to read the document with consistent indentation, or use Minify to produce compact JSON.',
      'Use Tree to inspect nested objects and arrays. Use Query with a supported JSONPath expression such as $.store.book[*].title to extract values.',
      'Use Infer Schema to create a JSON Schema Draft 7 starting point from the sample. Use Transform to convert JSON to YAML, CSV, XML or TOML.',
      'Choose Parse when the input is YAML, CSV, XML, TOML or .env and you need JSON output.',
      'Choose Generate Types to create TypeScript, C#, Java or Go models, or Diff to compare the current input with a second JSON document.',
      'Select → Add next step to extend the pipeline. Results update automatically as you edit inputs or settings; there is no separate Run button. A step uses the output from the preceding step unless you pin its input. If that step fails, downstream steps show their own input errors until it is fixed.',
      'Copy or download a step result. Import state and Export state move the whole workflow between files; Reset restores the default pipeline.',
    ],
    notes: [
      'Formatting, Minify, Tree, Query, Transform, Schema inference and Diff accept JSON5 syntax (including comments and trailing commas) where those steps parse JSON. Generate Types uses strict JSON.parse and requires standard JSON input.',
      'Query supports $, .key, [\'key\'], [n] (negative indices count from the end), [start:end:step] slices, .* and [*] wildcards, and ..key recursive descent. Filter expressions such as ?(@.price) and script expressions are not supported; the step reports an error for unsupported syntax.',
      'Parse converts YAML, CSV, XML, TOML or .env text to JSON. Transform converts JSON to YAML, CSV, XML or TOML. CSV output requires an array of objects; XML output requires an object or array at the top level, and TOML output requires a top-level object.',
      'The schema is inferred from the supplied sample. It is a JSON Schema Draft 7 starting point, not a verified API contract; review required fields, optional properties and inferred types before using it.',
      'Generate Types supports TypeScript, C#, Java and Go. Diff requires a second JSON document in the Other JSON field.',
      'Imported files are read in this browser tab and are limited to 5 MiB. The current workflow is automatically saved in this site\'s localStorage for this browser; it is not cloud sync, and this tool does not encrypt the stored data.',
      'Export state files include workflow inputs and settings. Share links also include the inputs and settings in the URL fragment. The payload uses reversible Base64URL encoding, not encryption; anyone with the link can read it. The full URL is limited to 8,192 characters. Do not include credentials, access tokens or private production data in a share link or exported state.',
    ],
    about: 'JSON work usually involves more than formatting: inspect nested data, extract fields, convert formats, infer a schema, generate model types and compare revisions. This workspace keeps those operations in one live pipeline. Each step receives the output from the preceding step unless you pin an independent input. If an upstream step fails, dependent steps show their own input errors until it is fixed; the pipeline state is retained. The available operations are Format / Validate, Minify, Tree, JSONPath Query, Transform, Infer Schema, Generate Types, Diff and Parse to JSON. Processing and imported-file reading happen in the browser tab. Workflow state is saved in this browser\'s localStorage, while state exports and share links contain the document data you put into the pipeline. Share links are encoded for transport, not encrypted, so treat them as data exports.',
    faqs: [
      { q: 'Which operations are available?', a: 'Format / Validate, Minify, Tree, JSONPath Query, Transform, Infer Schema, Generate Types, Diff and Parse to JSON. Add steps to build a sequence around the same input.' },
      { q: 'Do I need to press Run after changing a step?', a: 'No. The pipeline recalculates when you edit the input or step settings. Each step uses the output from the preceding step unless its input is pinned. Fix an upstream error to restore its dependent steps.' },
      { q: 'Which formats can I import or convert?', a: 'Parse accepts YAML, CSV, XML, TOML and .env and outputs JSON. Transform converts JSON to YAML, CSV, XML or TOML. CSV output requires an array of objects; TOML output requires a top-level object.' },
      { q: 'Which JSONPath expressions are supported?', a: 'The supported subset includes $, .key, [\'key\'], array indices (including negative indices), slices, .* and [*] wildcards, and ..key recursive descent. Filter expressions ?() and script expressions are not supported.' },
      { q: 'Can I use the inferred schema as an API contract?', a: 'Not without review. The JSON Schema Draft 7 document is inferred from one sample. Check required fields, optional properties and types against the real API contract.' },
      { q: 'Where is my workflow saved?', a: 'The current pipeline is automatically saved in this site\'s localStorage in your browser. It is not synced to a cloud account, and the tool does not encrypt the stored data.' },
      { q: 'What is included in a share link or exported state?', a: 'Both include the workflow inputs and step settings. A share link stores the payload in the URL fragment using reversible Base64URL encoding, not encryption. Anyone with the link can read it. The full URL limit is 8,192 characters; keep credentials and private data out of both links and state files.' },
    ],
    example: { label: 'Fill in sample JSON', text: '{"store":{"book":[{"title":"Sayings of the Century","price":8.95},{"title":"Moby Dick","price":8.99}],"bicycle":{"color":"red","price":19.95}}}' },
    relatedNotes: [
      {
        slug: 'json-formatting-guide',
        title: 'JSON Formatter Guide: Format, Validate and Compare JSON Online',
        description: 'How to format, validate, minify and compare JSON online — a practical guide to cleaning up API responses, spotting syntax errors and diffing config files.',
        url: 'https://notes.digdevbox.com/posts/json-formatting-guide',
        tag: 'JSON',
      },
    ],
  },

  '/csv-to-json': {
    intro: 'Paste CSV and get a JSON array of objects, one per data row, keyed by the header row. Quoted fields, commas and real line breaks inside a cell, doubled quotes, a leading BOM and CRLF endings are all handled.',
    steps: [
      'Paste the CSV text into the input box.',
      'Leave "First row holds the column names" on when the first row is a header; turn it off to get column_1, column_2 keys instead.',
      'Copy the JSON result.',
    ],
    notes: [
      'Every value becomes a string. Numbers, dates and booleans are not guessed, so 30 stays "30" instead of becoming the number 30.',
      'A row with more values than the header is not dropped: the extra values are kept under __extra_1, __extra_2 and the row number is reported above the output.',
      'Duplicate column names are renamed (a, a__2) instead of overwriting each other, and the rename is listed so you can fix the source.',
      'An empty header cell becomes column_N so no column is lost.',
      'An unterminated quote is reported as an error with its line number rather than producing a truncated result.',
    ],
    about: 'CSV has more conventions than rules. RFC 4180 defines quoted fields, doubled quotes as the escape and CRLF line breaks, but real exports from spreadsheets use semicolons, a UTF-8 BOM or bare LF depending on locale. A converter that just splits on commas quietly corrupts any cell containing a comma or a newline, which is why this tool parses character by character.',
    faqs: [
      { q: 'Why are all my numbers strings in the output?', a: 'CSV carries no type information, so guessing that 30 is a number would break values like 007 or a zip code with a leading zero. Every cell stays a string and typing is left to your code.' },
      { q: 'Can it read an Excel .xlsx file?', a: 'No. An .xlsx is a zipped workbook, not CSV. Save or export as CSV first, then paste the text here.' },
      { q: 'My file uses semicolons instead of commas.', a: 'Replace the semicolons with commas in a text editor, or export from your spreadsheet app with a comma separator.' },
      { q: 'What happens to a row with too few values?', a: 'Missing cells become empty strings and the row numbers are listed above the output, so ragged rows stay visible instead of being silently normalised.' },
    ],
    example: {
      label: 'Load an example CSV',
      text: 'name,role,joined\nAda,engineer,2021-03-02\nGrace,lead,2019-07-11\n',
    },
  },

  '/json-to-csv': {
    intro: 'Converts a JSON array into a CSV table for Excel or a data-analysis tool.',
    steps: ['Paste the JSON array', 'Check the auto-detected column headers', 'Copy or download the CSV'],
    notes: ['Nested objects are flattened or stringified; for deeply structured JSON it helps to tidy it first'],
    about: 'CSV is still the common language of spreadsheets. This tool takes a JSON array of objects — the shape most APIs return — and maps each object to a row, with the keys becoming column headers. Data moves from an API response into Excel, Numbers or a BI tool without writing a conversion script.',
    faqs: [
      { q: 'What happens to nested objects and arrays?', a: 'CSV has only flat rows. Nested values are flattened or stringified (an object becomes JSON text inside the cell). For deeply nested data, reshape the JSON first — the formatter helps you see the structure before converting.' },
      { q: 'How are the column headers decided?', a: 'From the keys of the objects in the array. If objects have different keys, the union is used and missing cells stay empty.' },
      { q: 'Will Excel open the result correctly?', a: 'For normal text, yes. Watch out for values starting with = (Excel treats them as formulas) and very long numbers turning into scientific notation. Importing the downloaded file is safer than copy-paste.' },
    ],
    example: { label: 'Fill in sample JSON', text: '[\n  { "id": 1, "name": "Alice", "score": 92 },\n  { "id": 2, "name": "Bob", "score": 88 }\n]' },
  },

  '/json-to-toml': {
    intro: 'Converts JSON into TOML, a common format for configuration files.',
    steps: ['Paste the JSON', 'Get the TOML result', 'Copy and use it'],
    example: { label: 'Fill in sample JSON', text: '{ "title": "demo", "server": { "port": 8080 } }' },
    about: 'TOML (Tom\'s Obvious Minimal Language) was designed as a readable config format that maps cleanly onto a hash table — and, crucially, onto JSON as well. This tool walks a JSON value and emits the equivalent TOML: objects become tables, nested objects become dotted keys or sub-tables, and arrays become TOML arrays. The reverse direction is handled by the TOML-to-JSON tool, so you can move between the two formats without hand-editing. This is the bridge most teams need when a project\'s config started as JSON but the surrounding tooling (Cargo, pyproject.toml, Hugo) expects TOML.',
    faqs: [
      { q: 'Do JSON and TOML represent the same data?', a: 'Mostly. TOML was deliberately designed so a TOML document maps onto a JSON object, and JSON is a subset of what TOML can express. The conversion is lossless for the common cases: strings, numbers, booleans, arrays and nested tables.' },
      { q: 'How are nested JSON objects written in TOML?', a: 'A nested object becomes either a [table] section or a dotted key. { "server": { "port": 8080 } } can be written as [server] followed by port = 8080, or as server.port = 8080 — both are valid TOML. This tool uses dotted keys for shallow nesting and full tables for deeper structures.' },
      { q: 'What is lost when converting?', a: 'Nothing in the data model, but TOML has stricter key rules than JSON: keys holding certain characters must be quoted, and duplicate keys across tables are an error. JSON allows arbitrary string keys, so if yours contain dots or square brackets, expect them to be quoted in the TOML output.' },
    ],
  },

  '/json-to-xml': {
    intro: 'Converts JSON into XML, for integrating with older systems that only accept XML.',
    steps: ['Paste the JSON', 'Get the XML result', 'Copy and use it'],
    notes: ['XML has no concept of arrays, so lists become repeated tags'],
    example: { label: 'Fill in sample JSON', text: '{ "user": { "id": 1, "name": "Alice" } }' },
    about: 'XML is still the interchange format for a lot of enterprise, payment and SOAP-style systems, even though JSON won. This tool maps a JSON value onto an XML document: objects become elements with a child element per key, arrays become repeated elements sharing the same tag name, and scalar values become text content. Because XML and JSON model data differently — XML has no native array or boolean type — the conversion makes a set of reasonable choices (booleans and numbers become string text, for instance), and the XML-to-JSON tool reverses it when you receive XML back.',
    faqs: [
      { q: 'How are arrays represented in XML?', a: 'An array of values becomes several sibling elements that share the same tag name. [1, 2, 3] under the key "item" becomes <item>1</item><item>2</item><item>3</item>. There is no XML array type, so the repeated-tag convention is the standard way to round-trip a list.' },
      { q: 'What happens to the root element?', a: 'XML documents need exactly one root element, but top-level JSON may be an object, array or scalar. This tool wraps the output in a root element (commonly <root>) so the result is always well-formed XML; rename it to match the schema your consumer expects.' },
      { q: 'Is the conversion reversible?', a: 'With caveats. Converting XML back to JSON again loses the distinction XML never had — there is no native boolean or number, everything is text — so 1 may come back as the string "1". Keep the original JSON if you need exact types round-tripped.' },
    ],
  },

  '/json-to-yaml-converter': {
    intro: 'Converts JSON into YAML, widely used for Kubernetes manifests and other configuration files.',
    steps: ['Paste the JSON', 'Get the YAML result', 'Copy and use it'],
    example: { label: 'Fill in sample JSON', text: '{ "name": "devbox", "services": ["web", "api"] }' },
    about: 'YAML is a superset of JSON — any valid JSON is also valid YAML — which is why it is so common for configuration: it preserves everything JSON can express while adding a cleaner, indentation-based syntax and comments. This tool re-emits a JSON value as idiomatic YAML: nested objects become indented blocks, arrays become dash lists, and quoting is added only where YAML would otherwise misinterpret the value (a bare yes or 1.0, for example). The companion YAML-to-JSON tool does the reverse when you need to feed a YAML config into a JSON API.',
    faqs: [
      { q: 'Is the result valid YAML?', a: 'Yes — YAML is a superset of JSON, so the emitted text parses as both. Indentation is added with spaces (never tabs, which YAML rejects), and values that look like other YAML types are quoted so they stay strings.' },
      { q: 'Why did my number get quoted?', a: 'YAML infers types: a value like 1.0 or 2024 may be read back as a number, and yes/no/on/off as booleans. To keep the data identical to the source JSON, this tool quotes values that would otherwise be reinterpreted, so "1.0" stays the string "1.0".' },
      { q: 'Can I convert this back to JSON?', a: 'Yes, with the YAML-to-JSON tool. Because YAML is a JSON superset the round trip is lossless for the data model; you only lose the YAML comments, which JSON has no place to store.' },
    ],
    relatedNotes: [
      {
        slug: 'yaml-vs-json-guide',
        title: 'YAML vs JSON: Syntax Differences, Trade-offs and Parser Traps',
        description: 'How YAML and JSON differ in syntax and intent, which one to pick for a given file, and the parser traps — indentation, yes/no dates — that break otherwise valid YAML.',
        url: 'https://notes.digdevbox.com/posts/yaml-vs-json-guide',
        tag: 'YAML',
      },
    ],

  },

  '/jwt-parser': {
    intro: 'Inspect a three-part compact JWT/JWS. This tool decodes the JOSE Header and Claims Set Payload, and shows the original signature segment without verifying it.',
    steps: [
      'Paste a three-part compact JWT into the input. Keep it on one line; spaces and line breaks change the token.',
      'Inspect the JOSE Header for the token type and declared signing algorithm.',
      'Review the Claims Set Payload, including iss (issuer), sub (subject), aud (audience) and time claims when present.',
      'Inspect the third segment as encoded signature text. It is not decoded into JSON and is not verified here.',
      'For an authentication decision, verify the signature and validate issuer, audience and time claims in your trusted server-side application.',
    ],
    notes: [
      'JWT compact JWS uses three Base64URL segments separated by dots: Header.Payload.Signature. This tool decodes only the first two segments; the third is displayed unchanged.',
      'Base64URL is an encoding, not encryption. Anyone who obtains a typical signed JWT can read its Header and Payload. Do not place passwords, API keys or sensitive personal data in a signed-only token.',
      'The tool does not verify the signature, enforce exp or nbf, or decide whether iss, sub or aud are trusted. Those checks belong to the application that consumes the token.',
      'exp, nbf and iat are NumericDate values in seconds since the Unix epoch. The friendly date uses the browser local time zone and is display-only.',
      'Five-part compact JWE tokens are encrypted JWTs and are not supported by this three-part decoder.',
      'Use a test or sanitized token. Do not paste production credentials or bearer tokens on shared devices.',
    ],
    about: 'Need to inspect a token without pretending to authenticate it? Paste a compact JWT to read its JOSE Header and Claims Set Payload. The third segment stays in its original Base64URL form. This page is a decoder, not a signature verifier: a readable payload does not prove who issued the token, whether it was changed, or whether an application should accept it. Check those decisions in the trusted service that owns the signing keys and validation policy.',
    faqs: [
      { q: 'Does a successful decode mean the JWT is valid?', a: 'No. Decoding only reads the Header and Payload. Your application must verify the signature with the correct key and validate the expected issuer, audience, expiry and other policy requirements before trusting the claims.' },
      { q: 'Why is the signature shown as encoded text?', a: 'The third compact JWS segment contains the signature bytes encoded with Base64URL. This tool preserves and displays that segment; it does not decode it as JSON or verify the cryptographic signature.' },
      { q: 'What do exp, nbf and iat mean?', a: 'They are NumericDate claims measured in seconds since the Unix epoch: exp is the expiration time, nbf is the time before which the token must not be accepted, and iat is the issued-at time. This page formats numeric values using your browser local time zone but does not enforce them.' },
      { q: 'Are iss, sub and aud enough to identify a trusted token?', a: 'No. They mean issuer, subject and audience. Their expected values depend on your application. A claim being present or readable does not make it authentic or trusted.' },
      { q: 'Can I decode an encrypted JWT (JWE)?', a: 'No. This page accepts three-part compact JWS input. Compact JWE uses five segments and requires decryption with the appropriate key.' },
      { q: 'Why does the token fail to decode?', a: 'Check that it has exactly three dot-separated segments, contains no spaces or line breaks, and has not had Base64URL characters changed during copying or URL handling. A malformed Header or Payload cannot be parsed as JSON.' },
    ],
    example: { label: 'Fill in a test JWT', text: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IllRSCIsImlhdCI6MTUxNjIzOTAyMn0.4Adcj3UFYzPUVaVF43FmMab6RlaQD8A9V8wFzzht-KQ' },
    relatedNotes: [
      {
        slug: 'jwt-decoder-guide',
        title: 'JWT Decoder Explained: How to Inspect and Debug JSON Web Tokens',
        description: 'Understand the JOSE Header, Claims Set Payload, registered claims and the difference between decoding a JWT and verifying its signature.',
        url: 'https://notes.digdevbox.com/posts/jwt-decoder-guide',
        tag: 'JWT',
      },
      {
        slug: 'base64-encoding-guide',
        title: 'Base64 Encoding Guide: Padding, URLs and Binary-Safe Data',
        description: 'Learn how Base64 and Base64URL represent data, and why encoding is not encryption.',
        url: 'https://notes.digdevbox.com/posts/base64-encoding-guide',
        tag: 'Base64URL',
      },
    ],
  },

  '/keycode-info': {
    intro: 'Press any key to see its keyCode, code, location and other details — useful when wiring up keyboard shortcuts.',
    steps: ['Focus the page', 'Press the key you want to inspect', 'Read the details shown below'],
    notes: ['keyCode is deprecated; prefer event.code or event.key in new code'],
    about: 'Press any key and see everything the browser tells you about the event: the legacy keyCode, the modern code (physical key), key (produced character), location and active modifiers. The fastest way to resolve "which value do I compare against" while wiring a keyboard shortcut or a game control scheme.',
    faqs: [
      { q: 'Is keyCode deprecated?', a: 'Yes — the spec marks it legacy and new code should use KeyboardEvent.code for physical keys or KeyboardEvent.key for characters. It is kept here because countless existing libraries and tutorials still compare against it.' },
      { q: 'What is the difference between key and code?', a: 'key is what the character produces and changes with layout and modifiers (Shift+1 gives "!"); code is the physical button regardless of layout (Digit1 in both cases). Shortcuts belong on code; text input belongs on key.' },
      { q: 'Why do some keys differ between platforms?', a: 'Physical layouts vary (ISO vs ANSI Enter, Mac Command vs Windows key) and location distinguishes left/right modifiers. Testing the real key on the target platform avoids surprises.' },
    ],
  },

  '/list-converter': {
    intro: 'Sorts, de-duplicates, adds prefixes/suffixes and reverses multi-line text in one go — a big time saver when tidying data.',
    steps: ['Paste the data, one item per line', 'Tick or select the operations you need', 'Copy the processed result'],
    example: { label: 'Fill in a sample list', text: 'banana\napple\ncherry\napple' },
    notes: [
      'No transpose and no truncation: the unit of work is the whole line.',
      'Duplicate removal runs before trimming, so "apple" and "apple " are still two different items.',
      'Sorting is applied after reversing — with both enabled the sorted order wins.',
    ],
    about: 'Clean up a list of items, one per line, without opening a spreadsheet: lowercase everything, drop duplicate lines, reverse the order, sort ascending or descending, trim whitespace off each item, wrap every item with a prefix and suffix (quotes, commas, markup), wrap the finished list once with its own prefix and suffix, choose what separates the values, and decide whether each item keeps its own line. Paste a column out of a spreadsheet, reshape it, paste it back — the text-level alternative to fighting with formulas.',
    faqs: [
      { q: 'How do I remove duplicate lines?', a: 'Tick remove duplicates. It runs before trimming, so "apple" and "apple " still count as two different lines. If your data carries stray spaces, expect near-duplicates to survive unless you clean them first.' },
      { q: 'Do blank lines stay in the output?', a: 'No. After trimming, empty items are dropped, so blank lines and lines that contained only whitespace disappear from the result.' },
      { q: 'What is the difference between the item prefix and the list prefix?', a: 'The item prefix goes in front of every value; the list prefix goes in front of the finished result once. To build a quoted array, use the item prefix for the quotes and comma, and the list prefix for the opening bracket.' },
      { q: 'I turned on reverse and sorting — why is the order still sorted?', a: 'Sorting is applied after reversing, so with both enabled the sort wins and the reverse has no visible effect. Pick one of the two.' },
      { q: 'Can I keep everything on one line?', a: 'Yes — turn off keep line breaks and the separator becomes the only thing between items, so the list collapses into a single line such as "a, b, c".' },
    ],
  },

  '/lorem-ipsum-generator': {
    intro: 'Generates placeholder text to fill out layouts and visual mockups.',
    steps: ['Choose paragraphs or a word count', 'Click generate', 'Copy the text'],
    notes: [
      'Every sentence is exactly the configured word length and words are chosen at random, so the output has no grammar or meaning — it imitates the rhythm of prose, not its structure',
      'Turn on HTML output to get each paragraph wrapped in a paragraph tag; the default output is plain text with blank lines between paragraphs',
    ],
    about: 'Generate lorem ipsum placeholder paragraphs, sentences or words to fill a layout with realistic-looking text. Lorem ipsum has been the printing industry\'s dummy text since the 1500s because its letter distribution resembles natural language — the layout reads as "text" without anyone getting distracted by meaning.',
    faqs: [
      { q: 'What is lorem ipsum?', a: 'Lorem ipsum is the standard placeholder text used in publishing and web design since the 1500s: scrambled pseudo-Latin that fills a layout with realistic-looking words so the design can be judged without real copy distracting the reviewer.' },
      { q: 'Why not just use "text text text" as filler?', a: 'Uniform filler hides typography problems. Lorem ipsum has varied word lengths and rhythm, which exposes cramped spacing, bad measure and weak hierarchy exactly like real copy does.' },
      { q: 'Is lorem ipsum real Latin?', a: 'It derives from a scrambled passage of Cicero\'s "De Finibus Bonorum et Malorum" (circa 45 BC), truncated and garbled over centuries. It looks like Latin; it does not parse as Latin.' },
      { q: 'Should placeholder ship to production?', a: 'No. It is for design and layout review only. A surprising number of "lorem ipsum" screenshots in the wild started as an unfinished page that got deployed.' },
    ],
  },

  '/mac-address-generator': {
    intro: 'Generates MAC addresses in bulk for testing network gear or fabricating test data.',
    example: { label: 'Fill in quantity 10', text: '10' },
    steps: ['Enter how many you need', 'Add a prefix if required', 'Click generate and copy'],
    notes: [
      'The first octet is random unless you pin it, so the generated address may set the multicast or globally-unique bits — it is not forced to be locally-administered unicast.',
      'A prefix longer than six groups yields more than six octets; the tool does not trim to six.',
      'These are random values, not allocated addresses: they are safe as fixtures, but they are not reserved by any standard.',
    ],
    about: 'Generate random MAC addresses, optionally anchored to a prefix you supply. Type an OUI or the first few octets and the remaining bytes are filled with random values, then joined with your chosen separator and cased the way you want — handy for test fixtures, documentation examples, mock device inventories and UI state that needs a plausible-looking hardware address without reusing a real one. Prefix bytes are used exactly as written and left-padded to two hex digits, so “A” becomes 0A rather than A0.',
    faqs: [
      { q: 'What does the prefix option do?', a: 'The first three bytes (OUI) encode the manufacturer. Setting a prefix makes the generated addresses look like they belong to a given vendor — handy when your system parses or routes on OUI.' },
      { q: 'Are these safe to use in documentation?', a: 'Yes for examples and tests. Do not reuse them to spoof devices on networks you do not own — MAC filtering and logging exist for a reason.' },
      { q: 'Why upper versus lower case?', a: 'IEEE records use colon-separated lower case, while many Windows tools print upper case. The bytes are identical; pick the convention your target system expects to avoid string-comparison bugs.' },
      { q: 'Why does my prefix of A come back as 0A?', a: 'Because prefix bytes are left-padded to two hex digits, not right-padded: a lone “A” is read as the byte 0x0A. If you meant the address to start with A0, write the prefix as “A0”. The same rule applies to any odd-length prefix, which is why pasting a half-written OUI silently shifts every nibble.' },
      { q: 'Does the generator keep the address unicast?', a: 'No. Only the bytes you supply as a prefix are controlled; the rest are uniform random over 0-255, which means the least-significant bit of the first octet (multicast) and the second-least-significant bit (locally administered) are decided by chance. Pin the first octet if either property matters to you.' },
    ],
  },

  '/mac-address-lookup': {
    intro: 'Looks up the vendor behind a MAC address — useful for identifying unknown devices on a network.',
    steps: ['Enter the MAC address', 'Click look up', 'Read the vendor information'],
    notes: ['The first 24 bits identify the vendor and the last 24 can be rewritten, so this locates a vendor, not a device'],
    example: { label: 'Fill in a sample MAC', text: '00:1A:2B:3C:4D:5E' },
    about: 'Every network interface carries a MAC whose first three bytes identify its manufacturer. Enter an address and this tool resolves that OUI prefix to the vendor name using a bundled offline copy of the IEEE registry — the lookup runs entirely in your browser and works without a network connection.',
    faqs: [
      { q: 'Why is my vendor shown as unknown?', a: 'The address may use a locally administered format (the second hex digit is 2, 6, A or E) — those are assigned by software, not IEEE, so no vendor exists for them. Randomised MACs from phones also have no meaningful vendor.' },
      { q: 'Where does the vendor data come from?', a: 'From the IEEE OUI registry, bundled into the page as static data. Nothing is sent to a server, so the lookup also works offline.' },
      { q: 'Which part of the MAC is the vendor?', a: 'The first three bytes, e.g. 00:1A:2B in 00:1A:2B:3C:4D:5E. The remaining three bytes are the device-specific serial the vendor assigns.' },
    ],
  },

  '/markdown-to-html': {
    intro: 'Converts Markdown into HTML, for writing docs or generating page content.',
    steps: ['Write or paste Markdown on the left', 'The right side previews it live and shows the HTML', 'Copy the HTML, or click print to save it as a PDF'],
    example: { label: 'Fill in sample Markdown', text: '# Heading\n\nThis is a **bold** paragraph.\n\n- First item\n- Second item\n\n[Link](https://digdevbox.com)' },
    about: 'Convert Markdown to clean HTML in the browser, with a built-in print view for saving as PDF. Useful for turning notes, READMEs or release notes into a shareable page or a printable document without pasting content into an online converter you cannot audit.',
    faqs: [
      { q: 'Which Markdown flavour is supported?', a: 'The common core: headings, lists, tables, code blocks, links, images and emphasis. GitHub-flavoured extras like task lists generally render too; exotic extensions (footnotes, math) may not.' },
      { q: 'How does save-as-PDF work?', a: 'The tool renders your Markdown to HTML and opens the browser print dialog, where "Save as PDF" is a destination. Styling follows the print preview — page breaks land where the HTML puts them.' },
      { q: 'Is my content uploaded anywhere?', a: 'No — conversion happens in your browser. That is the practical reason to use a local converter for internal notes instead of pasting them into a random web service.' },
    ],
  },

  '/math-evaluator': {
    intro: 'Evaluates mathematical expressions with functions such as sqrt, sin, cos and abs — handier than a system calculator.',
    steps: ['Type the expression', 'The result updates live, or after you click evaluate', 'For long expressions, verifying the steps separately is worthwhile'],
    example: { label: 'Fill in a sample expression', text: 'sqrt(16) + 3 * (2 + 4)' },
    about: 'Evaluate mathematical expressions directly — arithmetic, parentheses, and functions like sqrt, cos, sin and abs. Faster than opening a spreadsheet for a one-off calculation, and it keeps the full expression visible so you can check the formula, not just the result.',
    faqs: [
      { q: 'Which functions can I use?', a: 'The common math set: sqrt, abs, trigonometric functions (sin, cos, tan), logarithms and more. Type the expression as you would write it — the standard precedence rules apply.' },
      { q: 'Why does 0.1 + 0.2 not equal exactly 0.3?', a: 'Floating-point arithmetic: binary cannot represent 0.1 exactly, so the result is 0.30000000000000004. It is a property of every IEEE 754 calculator, not a bug in this one.' },
      { q: 'Are angles in degrees or radians?', a: 'The trig functions follow the JavaScript convention and use radians — convert with deg * pi / 180 first if your data is in degrees.' },
    ],
  },

  '/mime-types': {
    intro: 'Look up MIME types by extension or extension lists by MIME type, then copy ready-to-paste Nginx, Apache or static-hosting header rules.',
    steps: ['Search for a MIME type such as application/json or choose a file extension such as .woff2', 'Review the matching extensions or MIME type', 'Copy the generated server configuration for Nginx, Apache .htaccess or a static _headers file'],
    notes: [
      'The mapping is the curated mime-types dataset, not the full IANA registry — brand-new or proprietary types may be missing, so confirm official types against the IANA Media Types registry',
      'Generated snippets use the selected mapping only. Review placement and existing MIME rules in your server configuration before deploying',
      'Rows stay hidden until you type a query or turn on "show all": the full table is hundreds of entries, so the default view is empty by design',
    ],
    about: 'Look up which MIME type matches a file extension and vice versa, then turn the mapping into server configuration without retyping it. The tool generates Nginx types blocks, Apache AddType directives and static-hosting _headers rules for each mapped extension. It is useful when configuring Content-Type responses, upload handlers or debugging files that download instead of rendering.',
    faqs: [
      { q: 'Which server formats are generated?', a: 'Nginx types blocks, Apache AddType directives for .htaccess, and static-hosting _headers rules. The snippet reflects the selected mapping; you still need to place it in the correct server context.' },
      { q: 'Is the result the complete IANA registry?', a: 'No. The tool uses the curated mime-types package dataset. Confirm new, private or security-sensitive media types against the IANA Media Types registry.' },
      { q: 'Why does one extension map to several MIME types?', a: 'Formats accumulate aliases over time (.mp3 maps to audio/mpeg while older stacks expect audio/mp3). Use the canonical mapping required by your server and application.' },
      { q: 'What happens if I send the wrong Content-Type?', a: 'Browsers may refuse to execute scripts (strict MIME checking), render text as plain text, or trigger a download. API clients also pick their parser from the Content-Type, so wrong types cause silent parse failures.' },
      { q: 'What is the difference between text/plain and application/octet-stream?', a: 'text/plain tells the client the bytes are human-readable text; octet-stream means "opaque binary, save it". Sending octet-stream for something renderable is the classic cause of forced downloads.' },
    ],
  },

  '/numeronym-generator': {
    intro: 'Generates numeronyms from words, phrases and pasted lists, counts Unicode letters, and looks up established short forms.',
    steps: ['Paste one word or known short form; separate multiple items with spaces, commas, semicolons or newlines', 'Review the letter count and generated form for each item', 'Copy all successful results or look up established forms such as i18n, a11y and o11y'],
    example: { label: 'Fill in a sample word', text: 'internationalization' },
    about: 'A numeronym keeps the first and last letters of a word and replaces the middle letters with their count. This generator counts Unicode letter clusters, normalizes canonically equivalent accented text, preserves the case of the first and last letters, and ignores hyphens or apostrophes inside compounds. Familiar technical forms include i18n (internationalization), l10n (localization), a11y (accessibility), k8s (Kubernetes), g11n (globalization), c14n (canonicalization), t9n (translation), m17n (multilingualization), p13n (personalization) and o11y (observability). It only reverse-looks up entries in a curated reference list and never invents meanings for unknown strings. Words with three letters or fewer are returned unchanged. This is a mechanical letter-count rule, not translation or language-aware word analysis.',
    articleOnlySections: [
      {
        title: 'Paste a list or phrase — separators are flexible',
        text: 'You can paste a space-, comma-, semicolon- or newline-separated list. Each extracted word or numeronym is shown in its own row with the letter count when it is generated. Successful outputs can be copied together; unsupported tokens remain visible in the table and are not silently included in the copied result. Duplicate inputs remain separate rows, so repeated terms are not lost.',
      },
      {
        title: 'Unicode letters and compounds are counted literally',
        text: 'The generator counts Unicode letters and attached combining marks, normalizes canonically equivalent text to NFC, and preserves the case of the first and last letters. Hyphens and straight or curly apostrophes are ignored for the letter count, so cross-platform becomes c11m and don\'t becomes d2t. This is a mechanical character rule; it does not transliterate scripts, infer pronunciation or apply language-specific morphology. Words of three letters or fewer remain unchanged.',
      },
      {
        title: 'The reference list is curated, not guessed',
        text: 'The lookup table includes i18n, l10n, a11y, k8s, g11n, c14n, n7m, t9n, m17n, p13n and o11y with their listed expansions and typical contexts. A numeronym-shaped input that is not in the table displays an explicit not-in-reference-list message. Pattern abbreviations such as e2e and b2b use different conventions and are not treated as generated first-letter / middle-count / last-letter numeronyms.',
      },
    ],
    faqs: [
      { q: 'How is the number in a numeronym calculated?', a: 'It is the number of letters between the first and last letters. Internationalization has 18 middle letters, so it becomes i18n; accessibility has 11, so it becomes a11y.' },
      { q: 'Can I paste multiple words at once?', a: 'Yes. Separate words or known short forms with spaces, commas, semicolons or newlines. The result table keeps each input visible and provides a copyable list of successful outputs.' },
      { q: 'Are accented and Unicode words supported?', a: 'Yes. Unicode letters and combining marks are counted as letter clusters, and the output preserves the case of the first and last letters. The rule is mechanical and does not translate or transliterate the word.' },
      { q: 'Are hyphenated words supported?', a: 'Yes. Hyphens and straight or curly apostrophes are ignored for counting. For example, cross-platform becomes c11m and don\'t becomes d2t.' },
      { q: 'Can every numeronym be decoded?', a: 'No. The same letter-number-letter shape can have many possible meanings. This tool only expands entries in its curated reference list and does not guess unknown forms.' },
      { q: 'Does the tool support e2e or b2b?', a: 'Those are established abbreviations, but they do not follow the first-letter / middle-letter-count / last-letter rule used by this generator. They are not included in its numeronym lookup list.' },
      { q: 'What happens with very short words?', a: 'Words with three letters or fewer are returned unchanged because a generated abbreviation is usually not useful.' },
    ],
    relatedNotes: [
      {
        slug: 'what-is-a-numeronym',
        title: 'What Is a Numeronym? Examples: i18n, a11y, k8s and t9n',
        description: 'Learn the first-letter, omitted-letter count and last-letter rule with developer examples such as i18n, a11y, k8s and t9n — and when not to invent one.',
        url: 'https://notes.digdevbox.com/posts/what-is-a-numeronym',
        tag: 'Numeronyms',
      },
    ],
  },

  '/og-meta-generator': {
    intro: 'Generates copyable Open Graph and Twitter Card HTML meta tags for social share metadata.',
    steps: ['Enter the page title, description, URL and social image details', 'Choose the website, article, book, profile, music or video metadata type and Twitter Card options', 'Copy the generated HTML meta tags into your page head'],
    notes: ['This tool generates markup only; it does not render a live social-card preview or validate how a platform will display the card', 'Platforms cache share cards, so you may need their debug tool to refresh the cache after a change'],
    example: { label: 'Fill in a sample site title', text: 'My Awesome Site' },
    about: 'Fill in a page title, description, URL and image, and get ready-to-paste Open Graph and Twitter meta tags. Social platforms read these tags to build share cards, so the difference between a bare link and an inviting preview is usually just this handful of meta tags in your page head.',
    faqs: [
      { q: 'What is the minimum set of OG tags?', a: 'og:title, og:description, og:image and og:url cover every major platform. The Twitter tags (twitter:card in particular) refine how the card looks on X.' },
      { q: 'Why does my share card still show old text?', a: 'Platforms cache card data aggressively. After changing tags you usually need the platform\'s debugger (e.g. the Facebook Sharing Debugger or X Card Validator) to force a re-scrape.' },
      { q: 'What image size should og:image be?', a: 'Around 1200×630 pixels is the widely supported sweet spot. Keep text large and centred — cards are often cropped or shown small on mobile.' },
    ],
  },

  '/otp-generator': {
    intro: 'Generates six-digit TOTP codes from a Base32 secret, shows previous/current/next time windows and displays an authenticator setup QR URI.',
    steps: ['Enter a Base32 secret or refresh to generate a new one', 'Read the current six-digit code and its 30-second countdown', 'Scan the QR code or open the otpauth URI to add the secret to an authenticator app'],
    notes: ['Generated secrets use the browser Web Crypto API; treat the secret as a credential and never share it', 'This page generates codes but has no submitted-code verification form or account integration', 'TOTP depends on the device clock — too large a time difference makes codes fail to match indefinitely'],
    example: { label: 'Paste a sample Base32 secret', text: 'JBSWY3DPEHPK3PXP' },
    about: 'Generate six-digit TOTP codes from a Base32 secret — the same time-based HMAC-SHA1 scheme used by many authenticator apps. This page shows previous/current/next 30-second codes and creates an otpauth URI QR code for enrollment; it does not connect to accounts or verify a submitted code.',
    faqs: [
      { q: 'How does the 6-digit code get calculated?', a: 'The secret plus the current time (in 30-second steps) go through HMAC, and a slice of the result becomes the code. Same secret + same time window = same code, which is why phone and server agree.' },
      { q: 'Why did my code stop matching?', a: 'Clock drift. TOTP depends on the device clock — too large a difference from the server makes codes fail indefinitely. Re-sync the device time or re-enrol the secret.' },
      { q: 'Is the base32 secret sensitive?', a: 'Completely — anyone holding it can generate your codes forever. Store it like a password, and enrol it in an authenticator app rather than pasting it around.' },
    ],
  },

  '/password-strength-analyser': {
    intro: 'Estimates password strength and approximate cracking time, to judge whether a password is good enough.',
    steps: ['Enter the password to evaluate', 'Read the strength bar and estimated cracking time', 'Lengthen it or add character classes as suggested'],
    notes: ['The calculation runs entirely in your browser; the password is never sent anywhere'],
    about: 'Analyse a password\'s strength entirely in your browser — entropy, common-pattern checks and a crack-time estimate. Nothing is submitted anywhere, so it is safe to probe the passwords you actually use; the point is to see which weaknesses (length? reuse? predictable structure?) dominate your risk.',
    faqs: [
      { q: 'How is "time to crack" estimated?', a: 'It models an attacker guessing at some rate (billions per second for offline attacks on a stolen hash). The estimate is orders-of-magnitude, not a prophecy — relative comparisons between passwords are what matter.' },
      { q: 'Is a complex short password better than a long simple one?', a: 'Usually not. Length dominates: a four-word passphrase outruns a 9-character symbol soup because entropy grows with every added character of vocabulary, not only with symbol variety.' },
      { q: 'Does the tool store or transmit my password?', a: 'No — the analysis runs client-side and the input never leaves the page. Still, measuring a password on any shared machine carries some risk; prefer your own device.' },
    ],
  },

  '/image-crop': {
    intro: 'Drag a selection over an image and crop it to that exact region, exporting at the source resolution rather than a scaled-down copy of what you saw on screen.',
    steps: ['Pick an image', 'Drag inside the box to move it, or drag a corner to resize; optionally lock a ratio', 'Choose the format and crop'],
    notes: [
      'The crop is taken from the original pixels, not from the on-screen preview — a 640px-wide preview of a 4000px photo still crops at full resolution.',
      'The selection is always clamped inside the image, so you cannot accidentally crop a region that does not exist.',
      'Available output formats are probed from the browser at runtime; formats a browser cannot genuinely encode are not offered.',
    ],
    about: 'Crop a photo to the region you actually want, in the browser, and get back a file whose dimensions are the crop\'s dimensions in the original image. That last part is the difference between this and a naive cropper: the box you drag lives in image coordinates, and the export calls drawImage with a source rectangle on the untouched bitmap, so shrinking the preview to fit your window never shrinks the result. Lock a ratio when the destination demands one — 1:1 for avatars, 4:3 or 3:2 for print crops, 16:9 for social embeds — and the box keeps its proportions while you drag. Re-encoding is unavoidable when you export to JPEG or WebP, so quality is exposed as a slider; PNG export stays lossless and keeps transparency.',
    faqs: [
      { q: 'Does cropping reduce image quality?', a: 'The crop itself does not: it selects a rectangle of existing pixels. Quality loss only enters at export, and only for lossy formats. Choose PNG if the crop must stay pixel-exact, and JPEG or WebP when file size matters more.' },
      { q: 'Why is the exported file smaller than the image I see?', a: 'Because the export is the size of your selection, not of the whole image. The readout next to the box shows the exact output dimensions before you commit.' },
      { q: 'Can I crop to an exact size like 800×600?', a: 'Crop to the region you want and check the reported selection size, then fine-tune. The preview is scaled to fit the window, so the numbers shown are always the real image pixels, not the on-screen size.' },
      { q: 'Does it keep transparency?', a: 'Yes when you export to PNG or WebP. Exporting to JPEG flattens transparency onto an opaque background, because JPEG has no alpha channel at all.' },
      { q: 'Why can I not pick my phone photo?', a: 'If the browser cannot decode the file, nothing can be drawn from it. HEIC from iPhone and most TIFF files fall into that category — convert those first, or use a tool that ships a dedicated decoder.' },
    ],
  },

  '/image-color-picker': {
    intro: 'Click any pixel in an image and read back its exact colour as HEX, RGB and HSL, sampled from the original file rather than from a screenshot of the page.',
    steps: ['Pick an image', 'Click the pixel you want (the cursor readout shows the coordinate)', 'Copy the HEX value, or read the RGB and HSL forms'],
    notes: [
      'The sample is a 1×1 read of the original bitmap, so display scaling never changes the answer.',
      'Alpha is not reported: a fully transparent PNG pixel returns whatever RGB the file happens to store there, which is often black.',
      'The image is decoded by the browser, so formats the browser cannot read cannot be sampled.',
    ],
    about: 'Find out what colour a pixel in a picture actually is. You click, the tool reads that single pixel out of the decoded original and reports it three ways — HEX for CSS, RGB for design tools, HSL when you are reasoning about the colour as hue and lightness. Because the sample comes from the source bitmap and not from a screenshot of the page, the result is unaffected by how large or small the image happens to be displayed, and it is not contaminated by browser colour management on screen capture. This is the version of an eyedropper that answers a factual question about a file: what is the brand colour in this logo screenshot, what background does this texture use, which hex is that gradient endpoint. Everything happens locally — the image is never uploaded, which matters when the picture is a design mockup that has not shipped.',
    faqs: [
      { q: 'Why does the colour I pick look different from what I see?', a: 'You are seeing the pixel through your display profile, gamma and any CSS filters on the page; the tool reports the file\'s stored value. For a single image on a plain page those agree closely, but a colour-managed viewer can shift them.' },
      { q: 'Why is a transparent area reported as black?', a: 'PNG stores red, green and blue even where alpha is zero, and this tool reads those channels without compositing. A transparent pixel therefore often reports 0,0,0. Composite it over a background first if you need the visible colour.' },
      { q: 'Can I get the colour at an exact coordinate?', a: 'The coordinate readout shows where you clicked in image pixels, so you can aim deliberately. Very fine targets are easier when you zoom the browser, since the click still maps back to the original pixel grid.' },
      { q: 'Does it work on photos with compression artefacts?', a: 'Yes, but neighbouring pixels differ: JPEG ringing means a 1×1 sample on a noisy edge is only one sample. Pick a flat area, or average a region if you need a representative colour.' },
      { q: 'Is my image uploaded anywhere?', a: 'No. The file is decoded in your browser and sampled from the resulting bitmap; there is no network request in this tool.' },
    ],
  },

  '/favicon-generator': {
    intro: 'Turn one square-ish image into a real favicon.ico with 16, 32 and 48px sizes inside it, plus an apple-touch-icon and a 512px PNG, all resized in your browser.',
    steps: ['Pick an image', 'Choose whether to keep transparency or fill white', 'Generate, then download the .ico and PNGs and paste the HTML snippet'],
    notes: [
      'A non-square source is centre-cropped to a square before resizing, so it is never stretched into a distorted icon.',
      'Sizes above 128px are exported as separate PNGs rather than packed into the .ico, because the ICO width field is a single byte.',
      'The .ico embeds PNG payloads (the Vista-and-later form), which every current browser accepts.',
    ],
    about: 'One picture in, a working icon set out. The tool centre-crops your image to a square, resamples it down to 16, 32 and 48 pixels, and packs all three into a single favicon.ico using the PNG-in-ICO container that modern browsers expect — so a browser picks the size that fits instead of scaling one bitmap and going blurry. It also emits a 180px apple-touch-icon for iOS home screens and a 512px PNG for Android shortcuts and PWA manifests, plus the three lines of HTML that wire them up. Everything is done with the browser\'s own image pipeline and a hand-written ICO header, so nothing is uploaded and there is no server queue: useful exactly when the icon belongs to a project that is not public yet. Resampling uses high-quality smoothing, which is the difference between a legible 16px favicon and a smear.',
    faqs: [
      { q: 'Why does my 16px favicon look blurry?', a: 'Usually because a large icon was scaled to 16px in the browser rather than being supplied at 16px. This tool writes real 16, 32 and 48px bitmaps into the .ico so the browser does not have to guess. Very detailed artwork will still suffer at 16px — simplify the source if it does.' },
      { q: 'Why is 512px not inside the .ico?', a: 'The ICO width field is one byte, so 256 has to be encoded as zero and anything larger does not fit the format at all. The safe, standard route is to ship 512px as a separate PNG and reference it from the manifest.' },
      { q: 'Do I still need apple-touch-icon?', a: 'Yes if iOS users may add your site to a home screen — that icon is picked up separately from favicon.ico and 180px is the size it wants. It is a PNG, not part of the .ico.' },
      { q: 'Should my source be square?', a: 'It should be roughly square. A non-square source is centre-cropped here, which protects you from distortion but will cut off whatever sits near the edges. Keep the mark centred with breathing room.' },
      { q: 'Which HTML do I actually need?', a: 'The snippet shown covers the common case: favicon.ico for tabs and bookmarks, apple-touch-icon for iOS, and the 512px PNG for Android and PWA install prompts. Add a manifest file if you are building an installable app.' },
    ],
  },

  '/image-to-pdf': {
    intro: 'Put one or more images into a single PDF, each on its own page sized to that image, with JPEG carried over unchanged and PNG kept lossless.',
    steps: ['Pick one or more images', 'Set a page margin if you want white space around the picture', 'Create the PDF and download it'],
    notes: [
      'A JPEG goes into the document as its own compressed stream, byte for byte — no second generation of compression.',
      'A PNG loses no pixels either, but it is re-wrapped in the PDF image encoding, so its share of the output size can differ from the source. WebP, BMP and GIF are converted to PNG in the browser first, which is lossless and often larger.',
      'Each page takes the pixel dimensions of its image, so a portrait photo and a landscape screenshot end up on differently sized pages.',
    ],
    about: 'Combine photos, scans and screenshots into one PDF without a server seeing them. The design choice that matters is what happens to quality: a JPEG is carried into the document unchanged, so a 3MB scan does not come out as a 3MB file with fresh compression artefacts laid on top. A PNG is not lossy-recompressed either — it is decoded and stored in the PDF\'s own lossless image encoding, which costs nothing in quality but can change how many bytes it ends up as. Page geometry follows the image — a page is the image\'s pixel size, one point per pixel — which is what you want for scans and screenshots, and an optional margin adds white space when the document is going to be printed. The whole thing is a single in-browser operation, so a folder of receipts or a batch of whiteboard photos never leaves the machine; the resulting PDF is assembled locally and handed to you as a download.',
    faqs: [
      { q: 'Are my images compressed?', a: 'A JPEG is not touched: its compressed bytes are embedded as they are, so output quality equals input quality exactly. A PNG loses nothing either, it is merely stored in a different lossless encoding. Only images that need a format change (WebP, BMP, GIF) go through a re-encode, and that step is lossless.' },
      { q: 'Why is my PDF much bigger than I expected?', a: 'Because the PDF contains the full-resolution originals rather than thumbnails. That is deliberate — it is what preserves quality — but if you need a small file, resize or compress the images first and then combine them.' },
      { q: 'Can I make every page the same size, like A4?', a: 'Not in this tool: pages follow each image\'s own dimensions so nothing is stretched or letterboxed. If you need uniform pages, place the images into a document editor and export, or use a print-to-PDF step.' },
      { q: 'Does the order of images matter?', a: 'Yes — pages appear in the order the files were selected. Check the list shown after picking to confirm the sequence before generating.' },
      { q: 'Is a scanned document still searchable?', a: 'No. This produces a PDF whose pages are pictures; there is no text layer, so search and copy will not find words. Optical character recognition is a separate step.' },
    ],
  },

  '/image-resize': {
    intro: 'Resize an image to exact pixel dimensions in the browser, with step-down scaling that keeps detail instead of smearing it.',
    steps: ['Pick an image', 'Enter the target width and height (or keep the aspect ratio locked)', 'Choose the output format and download the result'],
    notes: [
      'Downscaling is done by repeated halving rather than one big jump — a single canvas scale throws away pixels and leaves aliasing.',
      'Enlarging beyond the original resolution cannot add detail; the result will be softer, not sharper.',
      'Only formats the browser can genuinely encode are offered — see the question about formats below.',
    ],
    about: 'Resize an image to the exact width and height you need, entirely in your browser — the file never leaves your machine. The important part is how the shrinking is done: a canvas will happily scale 4000×3000 straight down to 400×300 in one step, and the browser\'s bilinear sampling simply discards most of the pixels, which shows up as jagged edges and moire on patterns and text. This tool instead halves the image repeatedly until it is within two steps of the target, then does the final adjustment, which is the closest thing to a proper resampling filter you can get without a native library. Output is PNG (lossless), or JPEG/WebP where you control the quality. Formats are offered only if the browser actually encodes them: the spec says an unsupported type should make toBlob return null, but Chrome, Safari and Firefox quietly return a PNG instead, so the option list is probed at runtime rather than assumed.',
    faqs: [
      { q: 'Why is my resized photo sharper than one from another resizer?', a: 'Because shrinking happens in repeated halving steps instead of one jump. A single large downscale makes the browser sample too sparsely and drop detail; halving keeps each step close to 2:1 so information is averaged rather than skipped.' },
      { q: 'Can I make a small image bigger without losing quality?', a: 'No tool can invent detail that was never captured. Enlarging here resamples the existing pixels, so the result is larger but no sharper — expect it to look softer. The exception is pixel art, where nearest-neighbour style scaling keeps hard edges.' },
      { q: 'Which output formats are available?', a: 'PNG always, plus JPEG and WebP when your browser genuinely encodes them. Formats the browser cannot really produce are not listed at all, rather than being listed and silently producing a different file type.' },
      { q: 'Why should I resize locally instead of using an online converter?', a: 'Because an ID card, a contract scan or a private photo does not need a second home on someone\'s server. Nothing is uploaded here, so there is no retention policy to trust and no breach to worry about.' },
      { q: 'What are the size limits?', a: 'The practical ceiling is your device memory, not a server quota. Very large images (roughly beyond 8000 pixels on a side as capped in the fields) can fail in the browser, and the tool reports the failure instead of returning a truncated file.' },
    ],
  },

  '/image-compress': {
    intro: 'Compress a JPEG or WebP image to a quality level you set, or straight down to a target file size, without uploading it anywhere.',
    steps: ['Pick an image', 'Choose JPEG or WebP and either a quality level or a target size in KB', 'Compress, compare the before and after numbers, and download'],
    notes: [
      'This is lossy re-encoding: each pass discards data. Start from the original file rather than re-compressing an already-compressed one.',
      'PNG output is not offered here because lossless re-encoding rarely shrinks a photo — use the resizer or convert to JPEG/WebP instead.',
      'A target size that cannot be reached is reported as a failure rather than quietly returning a file that ignores your limit.',
    ],
    about: 'Shrink a photo to the size you actually need — either by picking a quality level, or by naming a target file size and letting the tool search for the quality that gets there. Everything runs on your own machine: the image is decoded, re-encoded and handed back without a network request, which matters exactly when the file is the thing you least want copied — documents, receipts, photos of a whiteboard, anything with a face in it. Under the hood it is the browser\'s own JPEG and WebP encoders driven by a quality search: for a target size, the tool bisects the quality range (up to seven attempts) and keeps the highest quality that still fits. That is the same shape of algorithm a desktop "save for web" dialog uses, minus the upload. Expect the honest limits of lossy compression: text and sharp edges start to look noisy before a photograph does, and re-compressing an already-compressed JPEG compounds the damage.',
    faqs: [
      { q: 'How much smaller can I make it?', a: 'Photos typically drop to a fraction of their original size at quality 70-80 with little visible change, and further if you accept softer edges. The tool shows before and after numbers so you can judge the trade instead of guessing.' },
      { q: 'Why is my PNG not getting smaller?', a: 'PNG is lossless, so re-encoding a photo as PNG cannot throw information away — it usually grows. For photographs, convert to JPEG or WebP. PNG is the right choice for flat-colour graphics, screenshots of text and anything needing transparency.' },
      { q: 'Does the target-size mode always hit my number?', a: 'It returns the highest quality that fits the limit, or fails visibly when even the lowest quality is too large — which usually means the image itself needs resizing first. It will not hand you an oversized file with a reassuring label.' },
      { q: 'Will compressing damage my image?', a: 'Yes, lossy compression discards data permanently. Keep the original, and avoid re-compressing a file that was already a JPEG — each pass adds its own artefacts on top of the last.' },
      { q: 'Is it safe for documents with personal information?', a: 'For this tool, yes in the sense that nothing is uploaded: the file is read and rewritten locally by your browser. What you should still not do is paste a sensitive file into an unknown online converter that sends it to a server and tells you to trust its retention policy.' },
    ],
  },

  '/pdf-merge': {
    intro: 'Combines multiple PDF files into one document, preserving upload order.',
    steps: ['Select two or more PDF files', 'Click merge', 'Download the combined PDF'],
    notes: ['The output page order is exactly the order you added the files — drag to reorder before merging if needed'],
    about: 'PDF merge concatenates documents: every page of the first file, then every page of the second, and so on. Because the merge happens by copying the original page objects (not re-rendering), text stays selectable, fonts stay embedded, and page dimensions keep their original sizes — a landscape A3 page stays landscape A3 next to a portrait A4. Typical uses: assembling scanned receipts into one expense file, combining report chapters written separately, or attaching a cover letter to a CV.',
    faqs: [
      { q: 'Does merging change the page quality?', a: 'No. Pages are copied as objects, not re-rendered or re-encoded — text, fonts and images are carried over byte-for-byte into the merged file.' },
      { q: 'Is there a file size or count limit?', a: 'The browser is the only limit: it needs to hold all input files and the output in memory at once. Dozens of typical documents merge fine; hundreds of multi-hundred-megabyte scans may exhaust the tab.' },
      { q: 'Are my PDFs uploaded anywhere?', a: 'No. Parsing and merging run entirely in your browser — nothing leaves the page, which matters when the documents are contracts or scans of IDs.' },
    ],
  },

  '/pdf-split': {
    intro: 'Splits a PDF into single pages, or extracts a page range into a new document.',
    steps: ['Select a PDF file', 'Pick a mode — one file per page, or a page range', 'Download the results'],
    notes: ['Page count is read from the file before you choose a mode, so the range inputs can never go out of bounds'],
    about: 'PDF split has two common shapes. Split-to-pages turns an N-page document into N single-page PDFs — useful when only one page of a report needs to go to a client, or when a scanner produced a batch that must be filed separately. Extract-range keeps pages X to Y as one new document — the shape for "give me chapter 2" or trimming a signed contract to the pages that matter. Both copy original page objects, so quality is unchanged.',
    faqs: [
      { q: 'Why is each split page larger than the original divided by pages?', a: 'Every output file carries its own copy of shared resources (fonts, images on that page) plus a fresh document structure. The per-file overhead is small but real — splitting a 1 MB 50-page scan into 50 files yields slightly more than 1 MB total.' },
      { q: 'Can I split an encrypted PDF?', a: 'Files with an owner password (restrictions on copy or print) load with restrictions ignored. Files requiring a user password to open cannot be processed — the browser never sees the decrypted content.' },
      { q: 'How do I reassemble pages in a different order?', a: 'Split to single pages first, then feed the pages into the merge tool in the order you want — the two tools are designed to be used together this way.' },
    ],
  },

  '/pdf-watermark': {
    intro: 'Adds a text watermark to every page of a PDF, with adjustable size, opacity, angle and layout.',
    steps: ['Select a PDF file', 'Type the watermark text and tune the style', 'Apply and download the result'],
    notes: ['The source file is never modified — a new PDF is generated with the watermark layer on top'],
    about: 'A watermark is a semi-transparent text layer stamped over the page content, typically used to mark documents as DRAFT, CONFIDENTIAL, or to credit the recipient ("Prepared for ACME Corp") before distribution. Single-line mode draws one centered rotated line per page — the classic look. Tile mode repeats the text in a grid across the whole page, which survives cropping and partial screenshots better. The watermark is drawn above existing content, so it is visible on top of images and text but, at low opacity, does not prevent reading.',
    faqs: [
      { q: 'Can the watermark be removed?', a: 'A text watermark drawn this way is a page annotation like any other content — a determined user with a PDF editor can remove it. It deters casual reuse; it is not DRM.' },
      { q: 'What opacity should I use?', a: 'The default 0.18 is readable on white without hiding content. For photo-heavy pages, 0.25-0.35 with tile mode keeps the mark visible; above 0.5 the underlying text becomes hard to read.' },
      { q: 'Does the watermark work on rotated pages?', a: 'The text is placed in page coordinate space, so on a page stored in landscape rotation the watermark follows the page itself — it may appear rotated relative to the viewer. Verify on one page before batch-marking a mixed-orientation document.' },
    ],
  },

  '/pdf-compress': {
    intro: 'Shrinks a PDF by recompressing its embedded photos and rebuilding the file structure, with before/after sizes and a never-larger guarantee.',
    steps: ['Select a PDF file', 'Pick balanced or strong compression', 'Run it and compare the sizes', 'Download the result'],
    notes: ['If nothing can be saved the original file is returned unchanged — the output is never larger than the input', 'Text-only PDFs are already compact; the savings come from photos', 'Files stay on your device — nothing is uploaded'],
    about: 'There are two levers behind every PDF size. The image layer: scans, camera shots and inserted photos are usually stored as full-resolution JPEGs, so the tool decodes each one and re-encodes it at lower quality (and, on strong mode, a lower pixel cap). The structural layer: PDFs that went through several edit-save cycles, printer drivers or email forwards accumulate orphaned objects and bloated cross-reference tables — rebuilding the file drops that overhead. What the tool deliberately does not touch: the text and vector layer stays untouched, so letters remain selectable and sharp at any zoom, and lossless screenshots keep their quality. That is also why a text-heavy PDF may shrink only a little — there was simply little fat to cut, and in that case you get your original file back.',
    faqs: [
      { q: 'Why did my PDF barely shrink?', a: 'Text and vector drawings are already extremely compact — one page of an article can be a few KB. Size accumulates in images, so a PDF without photos has almost nothing to squeeze. If you are fighting an upload or mailbox limit, splitting the document by page ranges is the alternative.' },
      { q: 'Will compression make my document look bad?', a: 'Balanced mode keeps images at screen quality and is fine for everyday documents. Strong mode softens photos noticeably at around 1200px — good for scans and receipts, not for print-ready work. Text never degrades, because it is not re-rendered.' },
      { q: 'Is it safe for confidential PDFs?', a: 'Yes. The whole pipeline runs inside your browser; the file never leaves the device and there is no upload step that could be intercepted.' },
    ],
  },

  '/pdf-signature-checker': {
    intro: 'Checks supported PDF digital signatures and reports each signature’s cryptographic integrity, certificate-chain trust and validity window — a technical check, not a legal opinion.',
    steps: ['Choose or drag in a PDF file', 'Wait for it to be parsed', 'Read the number of signatures and the per-signature result'],
    notes: ['Supported signature subfilters are adbe.pkcs7.detached and ETSI.CAdES.detached; other formats are reported as unsupported', 'Having a signature only means a signature field exists — trustworthiness also depends on the certificate chain', 'It does not check certificate revocation (CRL / OCSP) or a trusted signing timestamp, and a passing "verified" is never the same as a legally binding signature'],
    about: 'Verify the digital signatures inside a PDF file: who signed it and whether the content has been altered since signing. The file is processed locally, so confidential contracts can be checked without uploading them to a third party — useful when a counterparty\'s PDF arrives and you need to trust it before acting.',
    faqs: [
      { q: 'What does a valid signature actually prove?', a: 'Two separate things this tool reports independently: cryptographic integrity (the bytes covered by the signature still match the hash embedded in it) and certificate-chain trust (the signer certificate chains to a root the tool trusts). Neither alone means "legally valid", and without a trusted timestamp it cannot confirm the certificate was valid at the moment of signing.' },
      { q: 'The document opens fine — why is the signature invalid?', a: 'Any edit after signing breaks the byte-range digest, including saving with "print to PDF", annotating, or a converter that rewrites the file. A clean-looking page does not mean untouched bytes.' },
      { q: 'Where can I get a signed PDF to test with?', a: 'Many tax authorities, banks and certification bodies publish sample signed documents. Signing one yourself requires a certificate — the checker is happy with either as input.' },
    ],
  },

  '/percentage-calculator': {
    intro: 'Solves seven common percentage tasks—part-of, part-to-whole, percentage change, applying or reversing a rate, symmetric comparison and percentage-point change—and adds an optional step-by-step workflow for sequential discounts and adjustments.',
    // example 已移除：requires-pair (G-02j): X 单独填入无可见结果，example=死按钮
    steps: ['Pick the mode matching your question', 'Enter the known values', 'Read the result', 'For repeated discounts or increases, open sequential adjustments to see every intermediate amount', 'For a list, open batch mode and paste one row per line'],
    notes: [
      'When reversing a discount, divide the sale price by 1 minus the discount rate; adding the same percentage back to the sale price is not the inverse.',
      'For percentage change, use the starting value as the denominator. Reversing the direction changes the base and can produce a different rate.',
      'Percentage change uses the signed starting value as its denominator. If that starting value is negative, the result sign may not match whether the new value is numerically higher or lower; compare the two values directly.',
      'Batch mode uses two numeric columns per row (or a text label followed by two values); one invalid row does not stop the other calculations.',
      'Sequential adjustments apply each rate to the previous intermediate amount. Do not add discount percentages together: 20% off followed by 10% off is 28% off overall, not 30%. Displayed values use up to 12 significant digits; no currency-specific rounding is applied.',
    ],
    articleOnlySections: [
      {
        title: 'Choose the denominator before you calculate',
        text: 'Every percentage question has a base: the amount that represents 100%. Write that base down before choosing a formula. If the question asks for a part of a whole, the whole is the base; if it asks for a change, the starting amount is the base; if it asks for tax or a discount, the base is the pre-tax or original price. A rate change is different: subtract the old rate from the new rate to get percentage points, then divide by the old rate only if you also need relative growth.',
      },
      {
        title: 'Worked examples: discounts, bills and rates',
        text: 'An item marked $72 after a 10% discount had an original price of $80: $72 ÷ 0.90 = $80. Adding 10% to $72 gives $79.20, not $80, because the discount was taken from the original price. If a monthly bill moves from $48 to $54, the increase is $6 ÷ $48 = 12.5%. If a conversion rate moves from 4% to 5%, it rose by 1 percentage point and by 25% relative to its starting rate. A $120 pre-tax amount with a hypothetical 15% tax adds $18, producing a $138 total.',
      },
      {
        title: 'Reverse a change and choose the right comparison',
        text: 'If a final value is known after a rise, divide it by 1 plus the rate as a decimal; after a discount, divide it by 1 minus the rate. For two values with equal standing, symmetric percentage difference divides the absolute gap by the average of their absolute magnitudes. For two rates, subtract the old rate from the new one to get percentage points; only divide by the old rate when the question asks for relative growth. Keep these answers distinct in a report: a 2-percentage-point move is an absolute rate movement, while 40% is relative growth from 5% to 7%.',
      },
      {
        title: 'Apply stacked discounts to the current price',
        text: 'A second discount is calculated from the price left after the first discount, not from the original amount. Starting at $100, 20% off gives $80; another 10% off gives $72. The combined reduction is $28, or 28% of the original amount—not 30%. The formula is 100 × 0.80 × 0.90 = 72. The same multiplier method works for sequential increases and mixed increases/decreases.',
      },
      {
        title: 'Understand step order and the final total',
        text: 'The step list shows the intermediate amount after each adjustment, which is useful for auditing a sequence of promotions or rate changes. For simple percentage multipliers applied without conditional rules or intermediate rounding, in exact arithmetic the final amount is independent of the order because multiplication is commutative; changing the order still changes the intermediate values shown in the breakdown. The effective percentage is calculated by comparing the final amount with the original starting amount.',
      },
    ],
    about: 'Percentage mistakes in reports rarely come from arithmetic — they come from mixing up which base you divided by. Revenue going from 80 to 100 is a 25% increase because the original 80 is the base; comparing 80 and 100 without choosing a starting point is a different question. This calculator keeps seven questions separate: part of a whole, part-to-whole percentage, directional change, applying a rate, reversing a rate, symmetric difference, and percentage-point change. Reverse percentage divides the final value by the multiplier that was applied; symmetric percentage difference uses the average magnitude of both values rather than choosing a starting point. Percentage points subtract one rate from another, while relative percentage change divides by the starting rate. For price and salary math, remember the classic trap: a 20% rise followed by a 20% fall leaves you 4% below the start, because the second percentage divides by the raised base. The fields recalculate together, so you can compare these formulas without silently swapping denominators. For repeated calculations, optional batch mode accepts two values per row (or a label plus two values), shows each substituted formula and result, and lets you copy or download CSV/TSV; recent runs are saved only in this browser and can be cleared. The optional sequential workflow shows every intermediate amount when discounts or increases are applied one after another.',
    faqs: [
      { q: 'Why does a 20% increase then a 20% decrease not return to the original?', a: 'Because the decrease is computed on the larger value. Going from 100 to 120 and back down by 20% gives 96 — a net 4% loss. Percentage changes are not symmetric.' },
      { q: 'What is the difference between percent change and percentage-point change?', a: 'If a rate moves from 5% to 7%, that is a 2-percentage-point change but a 40% relative increase. Reports mix these up constantly; state which one you mean.' },
      { q: 'How do I calculate a percentage off a price or add sales tax?', a: 'For a discount, use the decrease mode: multiply the original price by 1 − (discount ÷ 100). A $80 item with 20% off saves $16 and costs $64. For VAT or sales tax, use the increase mode with the tax rate.' },
      { q: 'How do I increase or decrease a value by a percentage?', a: 'Multiply the starting value by 1 + (rate ÷ 100) to increase it, or by 1 − (rate ÷ 100) to decrease it. For example, increasing 80 by 15% gives 92; decreasing it by 15% gives 68.' },
      { q: 'How do I find the original value before a percentage increase or discount?', a: 'Divide the final value by 1 plus the increase rate, or by 1 minus the decrease rate. For example, $80 after a 20% discount came from $80 ÷ 0.80 = $100. Adding 20% back to $80 is not the inverse.' },
      { q: 'How do I calculate percentage difference between two values?', a: 'Divide the absolute gap by the average of the absolute magnitudes of both values, then multiply by 100. This is symmetric, so swapping the two values produces the same percentage difference.' },
      { q: 'Why are there separate fields instead of one formula?', a: 'Each question has a different unknown in a different position. Separating them avoids the most common error: rearranging the formula and dividing by the wrong base.' },
      { q: 'Can I calculate a list of percentage problems at once?', a: 'Yes. Open optional batch mode, choose one of the seven calculations, and paste one row per case with two tab- or comma-separated values. Add a text label as the first column if useful. Each row shows its substituted formula and result or its own validation error; copy one row or export all rows as CSV. Recent runs stay in this browser and can be cleared.' },
      { q: 'How do stacked discounts work?', a: 'Each discount applies to the amount remaining after the previous step. Starting at $100, 20% off leaves $80; taking another 10% off leaves $72. That is 28% off overall, not 30%, because the second discount is calculated from $80.' },
      { q: 'Does changing the order of percentage steps change the final amount?', a: 'Mathematically, the same percentage multipliers produce the same final amount when reordered. The intermediate amounts and step-by-step explanation do change, so keep the displayed order when it represents a real promotion or pricing sequence.' },
    ],
    relatedNotes: [
      {
        slug: 'percentage-change-vs-percentage-points',
        title: 'Percentage Change vs Percentage Points: Which Formula Should You Use?',
        description: 'Learn when to use percent change, percentage points, percent difference and reverse-percentage formulas, with worked examples for rates, prices and discounts.',
        url: 'https://notes.digdevbox.com/posts/percentage-change-vs-percentage-points',
        tag: 'Percentages',
      },
    ],
  },

  '/phone-parser-and-formatter': {
    intro: 'Parse, validate and format international phone numbers. Inspect country, number type and E.164 details for one number, or process a list of up to 200 numbers and export a CSV locally.',
    steps: ['Choose the default country for numbers written without a calling code', 'Enter one phone number for detailed inspection, or paste up to 200 numbers on separate lines in the batch formatter', 'Review valid and possible status, country and number type, then copy a single format or download the batch as CSV'],
    notes: ['A number without a country code depends on the selected default region', 'Valid means the number matches numbering-plan metadata; it does not prove assignment, reachability or SMS capability'],
    example: { label: 'Fill in a sample number', text: '+1 650-253-0000' },
    about: 'The parser uses libphonenumber-js metadata to identify country calling codes, possible and valid number patterns, and number types. The single-number view provides national, international, E.164 and RFC 3966 formats. The batch view applies the same local parsing to up to 200 non-empty lines and exports a CSV for QA, CRM cleanup or migration checks. Phone numbers stay in the browser; validity is a numbering-plan check, not a live carrier or reachability lookup.',
    faqs: [
      { q: 'What is E.164 and why do APIs ask for it?', a: 'E.164 is the international storage and interchange format: a plus sign, country calling code and national number with no formatting spaces, such as +16502530000.' },
      { q: 'Can I format multiple phone numbers at once?', a: 'Yes. Paste one number per line into the batch formatter. It processes up to 200 non-empty lines in your browser and lets you download the results as CSV.' },
      { q: 'Does a valid number mean it is active?', a: 'No. The library checks whether the number fits known numbering-plan metadata. It cannot confirm ownership, current service, call reachability or SMS delivery.' },
      { q: 'Why does the result change when I add a country code?', a: 'Without one, the parser must assume the selected default country for local notation; with one, the number is interpreted using its international calling code.' },
      { q: 'What does the number type mean?', a: 'It classifies a number using metadata, for example mobile, fixed line, toll-free or premium rate. Not every region exposes every number type.' },
    ],
  },

  '/qrcode-generator': {
    intro: 'Turns a URL or text into a QR code with customisable foreground and background colours and error correction, ready to download as a PNG.',
    steps: ['Enter the URL or text to encode', 'Choose the foreground and background colours and an error-correction level', 'Download the generated PNG image'],
    notes: ['Longer content makes a denser code; if it will not scan, shorten the content or increase the size'],
    example: { label: 'Fill in a sample link', text: 'https://digdevbox.com' },
    about: 'A QR code is a choice you make three times: what data goes in, how much damage it must survive, and how big it must print. The data determines the version (the 21×21 to 177×177 module grid) — a URL under 100 characters lands in versions 3–5, while pasting a full vCard pushes toward version 10 and denser modules. Error correction is the dial most people never touch: level H survives about 30% of the code area being destroyed, which is exactly what a logo overlay needs, but it costs capacity — the same string at level H can jump two full versions. Print size has a physical floor: roughly 4 pixels per module on the target printer, and a version-4 code at 33 modules needs about 132 pixels minimum before it stops being scannable at arm\'s length. These three choices trade against each other, which is why "just paste a longer link" fails silently on posters. Static codes generated here encode exactly what you type — no redirect layer, no third-party hop. If you need to change the destination later, that is a different product shape (a short redirect URL you control); if you need one code that never breaks, the static one you can print and archive is the right tool.',
    faqs: [
      { q: 'Why did my longer text suddenly produce a much denser code?', a: 'Length crosses version boundaries. Each version holds a fixed capacity per error-correction level; one extra character can push the symbol up a full grid size.' },
      { q: 'Which error-correction level should I pick?', a: 'L for clean indoor prints, M as default, Q for documents that will crease, H when overlaying a logo — H survives roughly 30% damage but costs the most capacity.' },
      { q: 'How small can I print a QR code?', a: 'A practical floor is about 4 pixels per module on the output device. For typical URLs (version 3–4), keep at least 2×2 cm on paper and test-scan at the real viewing distance.' },
      { q: 'Can I change where the code points after printing?', a: 'Not a static QR code — it encodes the literal text. Changing destinations later requires a short redirect URL you control, printed as the code content.' },
    ],
  },

  '/random-port-generator': {
    intro: 'Generates a random port number above 1024, for starting local services or writing tests.',
    steps: ['Click generate to get a port', 'Copy and use it', 'Generate again if you need several'],
    notes: [
      'The range is 1024-65535 inclusive, so 1024 and 65535 can both come back.',
      'It does not check availability: a random port is unlikely to be in use, but “unlikely” is not “free” — bind and handle the error, or use port 0 to let the OS choose.',
      'Registered service ports above 1024 (3306 MySQL, 5432 PostgreSQL, 6379 Redis, and so on) are inside the range and can be returned.',
    ],
    about: 'Pick a random TCP/UDP port number in the range 1024 to 65535, inclusive — the unprivileged space, deliberately excluding the well-known 0-1023 range that on Unix-like systems requires root to bind. Useful when a local dev server, a test harness, a proxy config or a demo needs a port that will not collide with SSH, HTTP or DNS, and when you want a number you can paste rather than one you have to invent. Refresh for a new value; nothing is checked against your machine, because the tool cannot see it.',
    faqs: [
      { q: 'Why exclude ports 0–1023?', a: 'The well-known range is reserved for system services (SSH 22, HTTP 80…) and binding to it usually requires administrator rights. Random picks there would mostly fail or shadow real services.' },
      { q: 'Does a random port guarantee it is free?', a: 'No — nothing else on your machine claimed it at generation time, but you should still check with netstat or your runtime before binding. The tool gives you a sane candidate, not a reservation.' },
      { q: 'Which range do the numbers come from?', a: 'The registered/ephemeral range above 1023 (up to 65535). For services exposed to others, the conventional registered range is 1024–49151.' },
      { q: 'Should I just bind port 0 instead?', a: 'When the port genuinely has to be available, yes: binding port 0 asks the kernel to allocate an unused one and you read the number back from the socket. Use this generator when you want a plausible, stable-looking number to paste into a config file or a screenshot, and port 0 when correctness at bind time is what matters.' },
      { q: 'Why is my database port a possible answer?', a: 'Because 1024-65535 contains both ephemeral/client space and the registered service ports that modern databases live on. If you need a port that will not be mistaken for a service, narrow the search yourself (for example 20000-29999) and re-roll until it lands where you want.' },
    ],
  },

  '/regex-memo': {
    intro: 'A cheat sheet of common regular expressions for when you have forgotten the syntax.',
    steps: ['Find the syntax you need by category', 'Copy the fragment', 'Verify it in the Regex Tester'],
    notes: [
      'Syntax is JavaScript-flavoured (the \\d, \\w and [...] classes, and groups). Features such as lookbehind and named capture are engine-specific — test in the Regex Tester before assuming another language behaves the same',
      'This is a construct reference, not a full grammar: less common features such as atomic groups or possessive quantifiers are intentionally out of scope',
    ],
    about: 'Regex syntax is easy to forget precisely because it is dense: character classes, quantifiers, anchors and groups are all written in punctuation. This cheat sheet collects the constructs you actually reach for — ready-made patterns for emails, URLs and dates, the common character classes, and lookahead examples — so you copy a working starting point instead of rebuilding it from memory.',
    faqs: [
      { q: 'Are these patterns production-ready?', a: 'They are solid starting points for common cases. The classic example: fully RFC-compliant email validation is practically impossible in pure regex — the patterns here cover the pragmatic 99%, not the adversarial 1%.' },
      { q: 'Will these patterns work in every language?', a: 'The core syntax (classes, quantifiers, groups, anchors) is nearly universal. Advanced features like lookbehind or named groups vary by engine — verify JavaScript behavior in the Regex Tester.' },
      { q: 'How do I adapt a pattern to my case?', a: 'Copy it into the Regex Tester, paste a sample of your real text, then tighten the pattern until only the parts you want are highlighted.' },
    ],
    relatedNotes: [
      {
        slug: 'regex-testing-guide',
        title: 'Regex Testing Guide: How Developers Debug Regular Expressions',
        description: 'A practical workflow for testing and debugging regular expressions online — live matches, flags, capture groups and a cheat sheet for the syntax you forget.',
        url: 'https://notes.digdevbox.com/posts/regex-testing-guide',
        tag: 'Regex',
      },
    ],
  },

  '/regex-tester': {
    intro: 'Test JavaScript regular expressions online with live match and capture details, replacement preview, and named positive and negative test cases that report pass or fail.',
    steps: ['Write the JavaScript pattern in the top field (without the surrounding slashes)', 'Enter text to inspect live matches and capture groups', 'Add named test cases, choose whether each should match, move cases up or down to organize the suite, and review the PASS/FAIL summary with match offsets', 'Use replacement preview to verify JavaScript replacement tokens'],
    notes: ['Add the g flag for global matching, otherwise only the first match is reported'],
    about: 'The single most useful fact about testing regular expressions in a browser: JavaScript regex is not PCRE. Python-flavored constructs like named groups with single quotes, atomic groups or possessive quantifiers either fail to parse or mean something different here. Everything else follows the same engine the browser itself uses at runtime, which is exactly what makes this tester worth using — the match you see is the match your code will get, no translation layer. Two behaviors surprise people: the global flag changes what the result list means (all matches versus the first with capture groups), and an empty capture group and a group that did not participate are different things the plain text view flattens. Catastrophic backtracking is real — a nested-quantifier pattern against long input can hang the tab, which is why input length is bounded here. When a pattern works in another tool but not here, check flavor first, flags second, and escaping inside the character class third.',
    faqs: [
      { q: 'Why does my regex work in Python but not here?', a: 'Different engines. JavaScript does not support atomic groups, possessive quantifiers or Python-style named-group syntax; lookbehind is supported in modern engines but was not in older browsers.' },
      { q: 'What do the flags actually change?', a: 'g collects all matches instead of the first; i ignores case; m makes ^ and $ match line boundaries inside multiline text. The tester shows matches per the flags you set, same as runtime.' },
      { q: 'Can a regex freeze the page?', a: 'Yes — nested quantifiers on long strings cause catastrophic backtracking. If the tester stops responding, simplify the pattern; this is a property of backtracking engines, not a bug.' },
      { q: 'Why does a group match empty?', a: 'A group that participated with zero width and one that did not participate are different. The highlighted match list shows positions; check group capture separately when debugging alternations.' },
      { q: 'Can I save positive and negative examples as regression tests?', a: 'Yes. Add named test cases, mark each as expected to match or not match, and review an individual PASS/FAIL result plus the aggregate summary. Cases run locally in an isolated Web Worker with the same JavaScript regex flags as the live tester.' },
      { q: 'Which regex flavors are supported by the test suite?', a: 'The tester and its test cases use the browser JavaScript RegExp engine. PCRE, Python, Go and .NET syntax are not emulated.' },
    ],
    example: { label: 'Fill in a sample pattern', text: '\\d{3}-\\d{4}' },
    relatedNotes: [
      {
        slug: 'regex-testing-guide',
        title: 'Regex Testing Guide: How Developers Debug Regular Expressions',
        description: 'A practical workflow for testing and debugging regular expressions online — live matches, flags, capture groups and a cheat sheet for the syntax you forget.',
        url: 'https://notes.digdevbox.com/posts/regex-testing-guide',
        tag: 'Regex',
      },
    ],
    articleOnlySections: [
      {
        title: 'JavaScript replacement tokens, not just match highlighting',
        text: 'The replacement preview follows JavaScript String.prototype.replace semantics, so it is useful to test the output that browser code will produce rather than only checking whether a pattern matches. The token $& inserts the complete matched substring, while $1 inserts the first numbered capture and $<name> inserts a named capture such as $<word>. Use $$ when the replacement should contain a literal dollar sign. The tokens $` and $\' insert the text before and after the current match respectively; they can repeat large parts of the input and unexpectedly expand the output. Without the global flag g, replacement affects only the first match; with g, it applies to each non-overlapping match.',
      },
      {
        title: 'Read match positions and handle expensive patterns',
        text: 'The d flag exposes capture indices as zero-based JavaScript string offsets, which count UTF-16 code units rather than user-perceived characters; an emoji can therefore occupy two positions. A global pattern that can match an empty string needs careful advancement, or it can keep finding the same position; this tester advances by one Unicode code point after an empty match. Each evaluation runs in a dedicated Web Worker and is terminated after 300 milliseconds, allowing the interface to recover from catastrophic backtracking and create a fresh worker for the next edit. A timeout is a safety boundary, not proof that a pattern is efficient, so simplify nested quantifiers and test against realistic long inputs before shipping a pattern.',
      },
    ],
  },

  '/roman-numeral-converter': {
    intro: 'Converts between Roman numerals and Arabic numbers — useful for ordinals and copyright years.',
    steps: ['Enter a number or a Roman numeral on either side', 'The other side updates automatically', 'Copy and use it'],
    example: { label: 'Fill in a sample number', text: '2024' },
    notes: [
      'The supported range is 1 to 3999. Beyond that, classical notation needs a vinculum (overline) to multiply by 1,000, which has no ASCII form.',
      'Out-of-range numbers return an empty result rather than an error — a blank output can mean “too big”, not “broken”.',
      'Validation is canonical-form only: IIII is a legitimate historical engraving but not a valid modern numeral.',
    ],
    about: 'Convert between Roman numerals and Arabic numbers in both directions, with strict validation on the Roman side. Reading years on buildings and film credits (MCMXCIV), parsing chapter or monarch numbering, or generating stylistic numerals for a design — all from one field. The Roman input is checked against the canonical subtractive form, which means it has to be a numeral this tool itself could have produced: MMMCMXCIX passes, while IIII and VX do not, even though both appear on real clocks and monuments.',
    faqs: [
      { q: 'Why is 4 written IV and not IIII?', a: 'Subtractive notation: a smaller numeral before a larger one subtracts (IV = 5-1, CM = 900). Clock faces traditionally break this rule and print IIII, but standard Roman numerals use subtraction.' },
      { q: 'What is the largest number this handles?', a: 'Standard notation tops out around 3999 (MMMCMXCIX) because there is no classical symbol above M. Anything larger needs vinculum or archaic forms that no modern convention agrees on.' },
      { q: 'Why does my Roman input fail validation?', a: 'Likely an illegal pattern like IC for 99 (must be XCIX) or repeated V, L, D. The validator enforces classical rules so you do not engrave a typo in stone.' },
      { q: 'Is IIII ever correct?', a: 'On clocks, watch dials and some monuments, yes — IIII is the traditional engraved form, often said to be chosen for visual symmetry with VIII opposite it. It is simply not the subtractive form this tool validates, so treat it as decoration rather than as input.' },
      { q: 'How would I write 5,000 or 100,000?', a: 'You cannot in plain ASCII. The classical extension places an overline (vinculum) over a numeral to multiply it by 1,000, so V with a bar means 5,000. With no way to render or parse a bar, the tool stops at 3,999.' },
    ],
  },

  '/rsa-key-pair-generator': {
    intro: 'Generates an RSA public/private key pair in PEM format, for applications that accept RSA keys.',
    steps: ['Choose a key length from 256 to 16,384 bits in multiples of 8 (2048 bits is the default)', 'Click refresh key-pair to generate the keys', 'Copy and store the public and private PEM outputs separately'],
    notes: ['A lost private key cannot be recovered, so store it safely — and never commit it to a repository'],
    example: { label: 'Fill in a sample key size', text: '4096' },
    about: 'Generate an RSA key pair — private and public key in PEM format, in the key size you choose — directly in the browser. Useful for SSH keys, TLS client certificates, JWT RS256 signing setups, or anywhere you need a fresh pair without installing OpenSSL.',
    faqs: [
      { q: 'Which key size should I generate?', a: '2048 bits is the floor for compatibility; 4096 if the extra signing/verification cost is acceptable and longevity matters. Everything below 2048 exists in the tool only for testing legacy systems.' },
      { q: 'How do I keep the private key private?', a: 'Never share it, never commit it, and prefer generating it on the machine that will use it. This tool runs locally so the key is not transmitted — but anything pasted into a browser context deserves the same care as a password.' },
      { q: 'Can I use these keys for SSH?', a: 'Yes — an RSA PEM private key converts to OpenSSH format with ssh-keygen. Generate here, then run ssh-keygen -y against it to derive the public line for authorized_keys.' },
      { q: 'How do I generate an RSA key without OpenSSL?', a: 'Right here — choose a key size (2048+) and click generate; the private and public keys come out in PEM format, ready for SSH, TLS or JWT RS256, without installing anything.' },
    ],
  },

  '/safelink-decoder': {
    intro: 'Decode a list of Microsoft Outlook Safe Links in one pass. Paste one HTTPS wrapper per line; blank lines are ignored, each row succeeds or fails independently, and successful destinations can be copied together.',
    steps: [
      'Copy the complete Microsoft Outlook Safe Links URL from the email message. This decoder accepts Outlook Safe Links HTTPS wrappers, not unrelated security-gateway formats.',
      'Paste one wrapper URL per line. Leave blank lines wherever convenient; the result keeps each non-empty URL’s original line number.',
      'Choose Decode links. Each row is processed independently, so one malformed wrapper does not block other valid rows.',
      'Review the destination URL together with its scheme, host and number of Outlook wrapper layers. Copy the successful destinations when you need a plain-text list.',
      'For a single URL, expand the optional single-link decoder below the batch workflow.',
    ],
    notes: [
      'The parser unwraps up to five nested Microsoft Outlook Safe Links layers and requires the final destination to be an absolute HTTP or HTTPS URL.',
      'The displayed scheme, host and wrapper depth describe URL structure only. They are not domain reputation, malware scanning or a safety verdict.',
      'The tool parses pasted text in your browser. It does not fetch or open wrapper URLs or destinations, and it does not replace or bypass Microsoft click-time protection.',
      'Blank rows are ignored. Invalid rows show their original input line number and an error; successful results are copied without failed rows.',
      'Do not paste links containing credentials or one-time access tokens into tools unless your organization permits it. Follow your organization’s reporting and security process for suspicious email.',
    ],
    example: {
      label: 'Paste one Outlook Safe Links URL (one per line)',
      text: 'https://nam.safelinks.protection.outlook.com/?url=https%3A%2F%2Fexample.com%2Fdocs',
    },
    about: 'The Outlook Safe Links Batch Decoder extracts the destination embedded in each Microsoft Outlook Safe Links wrapper. Paste one wrapper per line to process a list locally, keep original line numbers, see independent row errors and copy successful destinations together. Each decoded row also shows the destination scheme, host and nested-wrapper depth so you can inspect the address structure before deciding what to do. The parser accepts HTTPS Outlook Safe Links wrappers, unwraps up to five layers and requires a final HTTP or HTTPS URL. It never requests or opens the wrapper or destination, does not assess domain reputation, and does not replace or bypass Microsoft time-of-click protection; follow your organization’s approved security workflow.',
    faqs: [
      { q: 'Can I decode multiple Outlook Safe Links URLs at once?', a: 'Yes. Paste one Microsoft Outlook Safe Links HTTPS wrapper per line. Blank lines are ignored, each non-empty row is processed independently, original line numbers are kept, and successful destinations can be copied together.' },
      { q: 'What do scheme, host and wrapper depth mean?', a: 'Scheme is the destination protocol, host is the destination hostname and optional port, and wrapper depth is the number of Outlook Safe Links layers removed. These fields describe URL structure; they are not reputation checks or a safety verdict.' },
      { q: 'How many nested Outlook Safe Links layers are supported?', a: 'The decoder accepts up to five nested Microsoft Outlook Safe Links HTTPS wrappers. It reports an error when the nesting exceeds that limit.' },
      { q: 'Does the decoder open or scan the destination?', a: 'No. It parses the pasted URL text in your browser and displays the extracted destination as text. It does not fetch, open, scan or certify the destination.' },
      { q: 'Does decoding bypass Microsoft Safe Links protection?', a: 'No. Microsoft Safe Links can perform click-time checks according to your organization’s configuration. This decoder does not replace, disable or bypass those checks.' },
      { q: 'Can it decode Proofpoint or other email security gateways?', a: 'No. This version is intentionally limited to Microsoft Outlook Safe Links wrappers. Other security gateways use different URL formats and are not claimed as supported.' },
    ],
    articleOnlySections: [
      {
        title: 'Read the destination host, not only the visible link text',
        text: 'An email client can display friendly anchor text that differs from the URL stored in the link target. In the decoded address, inspect the complete hostname between the scheme and the first path, query or fragment delimiter. Do not trust a familiar brand name that appears only inside a subdomain or later path segment. For example, \`microsoft.com.login-check.example\` is a host under \`login-check.example\`, not under \`microsoft.com\`. If a URL contains user information before an at sign, the hostname begins after that separator; text before it is not the destination host. Internationalized domain names can be represented with Unicode characters or punycode, so compare the full hostname against a known-good address using your organization’s approved process.',
      },
      {
        title: 'Troubleshoot malformed or incomplete rows',
        text: 'A failed row means the pasted text did not match this decoder’s supported Outlook wrapper format or did not contain a valid destination; it does not establish that the destination is malicious. Email clients sometimes copy visible link text instead of the actual hyperlink target, and a copied address can also be truncated. When an HTML source contains the entity \`&amp;\`, the parser normalizes that separator before reading the query parameter. For nested links, every inner layer must itself be a valid HTTPS Outlook Safe Links wrapper, and the total chain cannot exceed five layers. Preserve the original row and message context when investigating a failure instead of editing the URL until it appears to decode.',
      },
      {
        title: 'Make batch results useful for a security handoff',
        text: 'For an incident queue, paste only the URLs that your organization permits you to process and keep the input list as the source record. The copy action intentionally includes successful destinations only, so it is not a complete audit log of both successes and failures. Compare each extracted hostname with the expected service domain and the message sender context; scheme, host and wrapper depth are descriptive URL fields, not a risk score. Do not automatically open extracted addresses or treat a successful parse as permission to visit them. Route suspicious messages through your organization’s approved reporting or security-analysis process.',
      },
    ],
    relatedNotes: [
      {
        slug: 'url-encoding-guide',
        title: 'URL Encoding Guide: Percent-Encoding, encodeURIComponent and Form Traps',
        description: 'How percent-encoding works, where encodeURIComponent and encodeURI differ, and why a plus sign can quietly turn into a space in your form data.',
        url: 'https://notes.digdevbox.com/posts/url-encoding-guide',
        tag: 'URL',
      },
      {
        slug: 'outlook-safelinks-decoder-guide',
        title: 'Outlook Safe Links Decoder: Reveal the Original URL Without Opening It',
        description: 'Learn how Outlook Safe Links wraps email URLs, how to reveal a destination without opening it, and what decoding does not verify or replace.',
        url: 'https://notes.digdevbox.com/posts/outlook-safelinks-decoder-guide',
        tag: 'Safe Links',
      },
    ],
  },

  '/slugify-string': {
    intro: 'Turn one title or a whole list of titles into readable, URL-safe slugs. Choose a separator, preserve or lowercase letter case, split camelCase, remove common English stop words, avoid duplicate slugs and preview the final URL.',
    steps: [
      'Enter one page title or phrase per line. Blank lines are ignored and each result keeps its original line number.',
      'Choose hyphens, underscores or dots. Keep lowercase enabled for a consistent URL style, and leave camelCase splitting on when converting developer identifiers.',
      'Optionally remove a small built-in list of common English stop words. This does not translate Chinese to Pinyin or rewrite the meaning of a title.',
      'Set a maximum length only when your own CMS or URL policy requires it. Truncation stops at a complete word; if no complete word fits, the row shows an error instead of cutting a word in half.',
      'Enable duplicate protection when generating a group of pages, then copy all slugs or download TXT/CSV results.',
    ],
    notes: [
      'The current input safety limit is 100,000 characters and the batch limit is 1,000 non-empty lines. Oversized batches are rejected rather than silently dropping rows.',
      'The optional stop-word list is English-only and can be too aggressive for some phrases. Review the output before publishing.',
      'A slug is not guaranteed to be unique across your whole website or CMS. The duplicate option only makes entries unique within the current batch.',
      'Changing an existing URL can break bookmarks and external links. Keep established URLs stable or add a permanent redirect when a route must change.',
      'There is no universal character count that guarantees a better Google ranking. Prefer concise, descriptive URLs that match your site structure.',
    ],
    example: { label: 'Try a small batch', text: 'How to Build a Better API\nThe Complete Guide to URL Slugs\nDéjà Vu and Unicode' },
    about: 'A URL slug is the readable final part of a web address. This tool turns titles into URL-friendly strings and makes common publishing tasks repeatable across many pages. It uses the project’s pinned slugify library for Unicode transliteration and word normalization, then adds practical batch controls: separator choice, optional English stop-word removal, duplicate handling, whole-word length limits and a base URL preview. It runs in your browser and does not submit your title list to a server.',
    articleOnlySections: [
      {
        title: 'How to choose a URL slug that stays useful',
        text: 'Start with the words that identify the page topic and remove punctuation that does not help a reader understand the destination. Hyphens are a familiar default, while underscores or dots may be required by an existing publishing convention. A short slug is not automatically better: preserve the important subject words, avoid repeated filler and keep the path consistent with the site hierarchy. Do not change an established URL only to shave off a few characters; update internal links and add a permanent redirect if a route genuinely needs to move.',
      },
      {
        title: 'Should you remove stop words or set a maximum length?',
        text: 'Treat both as editorial options rather than ranking rules. Removing words such as “the” or “and” can make some English titles cleaner, but it may also change a phrase’s meaning or readability. Maximum length is useful when a CMS or your team has a documented constraint; this generator truncates at a word boundary so it does not cut a word in half. Google does not publish a universal slug character limit that guarantees rankings, so choose clarity and URL stability over an arbitrary number.',
      },
    ],
    faqs: [
      { q: 'Can I generate slugs for many titles at once?', a: 'Yes. Put one title per line. The tool ignores blank lines, shows each result with its source line number and supports copy-all, TXT and CSV output.' },
      { q: 'Which separator should I use: hyphen, underscore or dot?', a: 'Hyphens are a familiar, readable default for web paths. Use underscores or dots when your product, router or publishing convention specifically calls for them, and keep the choice consistent across related pages.' },
      { q: 'Does a shorter slug automatically rank higher?', a: 'No. There is no universal character-count threshold that guarantees a ranking improvement. Use a concise, descriptive path, include the topic naturally and avoid changing URLs without a redirect plan.' },
      { q: 'What does stop-word removal do?', a: 'It optionally removes a small built-in set of common English words such as “the”, “and” and “to”. It does not remove words from other languages, and if every word would be removed the original generated slug is kept.' },
      { q: 'Will the duplicate option make every site URL unique?', a: 'No. It adds numeric suffixes to duplicates within the current input batch. A site-wide CMS or database must still enforce uniqueness against existing routes.' },
      { q: 'Does this tool translate Chinese titles into Pinyin?', a: 'No Pinyin conversion is claimed. The underlying slugify dependency transliterates supported scripts according to its own language rules; review non-Latin output before publishing.' },
      { q: 'What happens when I set a maximum length?', a: 'The tool keeps complete words up to the selected limit. If even the first word is longer than the limit, it reports that no complete word fits instead of cutting the word in the middle.' },
    ],
  },

  '/sql-prettify': {
    intro: 'Formats SQL that is crammed onto one line into a clearly indented structure — very useful for reading slow-query logs.',
    steps: ['Paste the SQL', 'Pick a dialect (optional)', 'Copy the formatted result'],
    example: { label: 'Fill in sample SQL', text: 'select id,name,created_at from users where status=1 order by created_at desc limit 10' },
    about: 'Paste a SQL query and get it formatted — keywords upper-cased, joins and clauses indented, one field per line — with dialect-aware parsing for PostgreSQL, MySQL, T-SQL, PL/SQL, SQLite, BigQuery, Redshift, Hive, Spark, MariaDB, DB2 and N1QL. A formatted query is the fastest way to review a 40-line join before running it.',
    faqs: [
      { q: 'Why should I pick the right dialect?', a: 'Dialects differ in keywords, quoting and comment syntax. Formatting with the engine you actually run keeps identifiers like backtick-quoted names or @variables recognised and placed correctly.' },
      { q: 'Does formatting change how my query executes?', a: 'No — whitespace and case are irrelevant to the SQL engine. Formatting is purely for humans; the query plan stays identical.' },
      { q: 'Can it minify SQL back to one line?', a: 'Prettifying is the core job. For a compact form, most developers keep the formatted version as the source of truth and let their tools strip whitespace on deploy.' },
      { q: 'How do I make a slow-query log readable?', a: 'Paste the whole one-line statement and let the formatter expand it — the JOIN structure and WHERE conditions become visible at a glance, which is usually where the slow part hides.' },
    ],
  },

  '/string-obfuscator': {
    intro: 'Masks part of a string by rule — for showing order numbers or tokens while protecting the content.',
    steps: ['Enter the original string', 'Set how many leading and trailing characters to keep', 'Copy the masked result'],
    notes: ['This is display-level masking, not encryption. Do not rely on it to protect genuinely sensitive data'],
    example: { label: 'Fill in a sample string', text: 'my-secret-token-123456' },
    about: 'Mask a string so it stays recognisable and comparable without revealing its content — show the first and last few characters and blank out the middle. Built for sharing examples safely: paste a token, an IBAN or a client ID into a bug report or screenshot without leaking the real value.',
    faqs: [
      { q: 'Can the masked value be recovered?', a: 'No — it is redaction for display. The masked value cannot be recovered, which is the point: the output is safe to share precisely because the middle is gone.' },
      { q: 'How much should I keep visible?', a: 'Enough for recognition, not enough for reconstruction. A common convention is first 4 and last 4 for long tokens; shorter secrets deserve fewer visible characters or none.' },
      { q: 'Why not just delete the secret from the screenshot?', a: 'Because you usually need to show that a value was there — length, shape, distinctness between two values. Masking preserves that evidence while removing the secret itself.' },
    ],
  },

  '/svg-placeholder-generator': {
    intro: 'Generates an SVG placeholder of a given size — faster and more reliable than an external placeholder service when building skeleton screens.',
    example: { label: 'Fill in width 800', text: '800' },
    steps: ['Enter the width and height', 'Set the text and colours as needed', 'Copy the SVG or its data URI'],
    about: 'Generate SVG placeholder images — set dimensions, colours and optional text, and embed the URL or markup in your layout while real assets are still in flight. SVG stays crisp at any size and the file is a few hundred bytes, so mockups stop breaking on missing images.',
    faqs: [
      { q: 'Why SVG instead of a PNG placeholder service?', a: 'No network dependency and no fixed resolution: an inline SVG data URI renders instantly and stays sharp at any DPI. For wireframes and CI screenshots, self-hosted placeholders are also more private.' },
      { q: 'How do I embed the result?', a: 'Either as an image src pointing to the generated SVG URL/data URI, or inline as markup so you can style it with CSS. The tool gives you both forms.' },
      { q: 'Can I customise the label text?', a: 'Yes — the placeholder can carry text (dimensions by default, or your own label), which makes it obvious in review which slot each image belongs to.' },
    ],
  },

  '/temperature-converter': {
    intro: 'Converts between Celsius, Fahrenheit, Kelvin and other temperature scales.',
    steps: ['Enter a value on any scale', 'The other scales update automatically', 'Copy the result you need'],
    example: { label: 'Fill in a sample temperature', text: '100' },
    about: 'Convert a temperature across eight scales at once: Celsius, Fahrenheit, Kelvin, Rankine, Delisle, Newton, Réaumur and Rømer. Type a value on any scale and the others update live — whether you are checking an oven setting from a European recipe or decoding historical scientific data that used Réaumur.',
    faqs: [
      { q: 'Why are there so many scales?', a: 'Celsius, Fahrenheit and Kelvin are the everyday and scientific standards; Rankine is Kelvin\'s Fahrenheit-based sibling; Delisle, Newton, Réaumur and Rømer are historical European scales you meet in old records and period instruments.' },
      { q: 'Why can temperature go negative in some scales but not Kelvin?', a: 'Kelvin is absolute — 0 K is the physical floor — while Celsius and Fahrenheit place zero at convenient reference points (freezing water, brine). Negative degrees just mean "below that reference", not "less than no heat".' },
      { q: 'Which scale should I use in code?', a: 'Kelvin for physics and thermodynamics (ratios are meaningful), Celsius or Fahrenheit for user-facing display. Converting at the boundary once is cheaper than mixing scales through your logic.' },
    ],
  },

  '/text-diff': {
    intro: 'Compares two blocks of text line by line to see exactly what changed.',
    steps: ['Paste the original text on the left', 'Paste the new text on the right', 'Review the highlighted additions and removals'],
    example: { label: 'Fill in sample text', text: 'First line\nSecond line\nThird line' },
    notes: [
      'The two panes are read-only for comparison purposes; edit the source files, not the diff view, unless you intend the diff view to be your scratch space.',
      'Because Monaco is a full editor component, this page loads more JavaScript than most tools here — expect a slower first paint on a weak connection.',
      'Whitespace differences are shown, not ignored: a trailing space or a tab-versus-spaces change registers as a real difference.',
    ],
    about: 'Paste two texts and see their differences side by side. The comparison runs in the Monaco diff editor — the same component that powers VS Code — so you get line alignment, inline highlighting of what actually changed inside a line, moved-block detection and familiar keyboard shortcuts, rather than a hand-rolled line-by-line equality check. It is the no-install way to compare config exports, log excerpts, two versions of a paragraph, or a proposed file against the one in production before you commit to either.',
    faqs: [
      { q: 'How does the diff decide lines changed?', a: 'It aligns matching lines and reports the rest as added or removed, in the classic diff style. Rewritten lines usually show as a removal plus an addition rather than a special "changed" marker.' },
      { q: 'Why does a tiny edit show the whole paragraph changed?', a: 'Because the diff is line-based: one changed character makes the whole line differ. Diffing on smaller units (split the paragraph into lines) gives a tighter result.' },
      { q: 'Does whitespace matter?', a: 'Yes — trailing spaces and line-ending differences (CRLF vs LF) count as changes and are a common source of "nothing changed but everything is red". Normalise line endings before comparing if that noise is not what you are hunting.' },
      { q: 'Does it compare words or lines?', a: 'Both, at different levels. Lines are aligned and classified as added, removed or changed, and changed lines get inline markers showing the exact spans inside them. That is why a one-word edit highlights the word rather than the whole paragraph.' },
      { q: 'Is anything uploaded to make the comparison?', a: 'No. Both texts stay in your browser and the diff is computed locally, which is the main reason to reach for a web diff tool instead of pasting proprietary config into some random site that offers the same feature.' },
    ],
  },

  '/text-statistics': {
    intro: 'Counts Unicode characters, words, sentences, paragraphs and UTF-8 bytes, then adds locale-aware top-term frequency plus reading and speaking-time estimates.',
    steps: [
      'Paste or type text into the analyzer',
      'Choose the language used for word and sentence segmentation',
      'Review Unicode metrics, reading and speaking time, and the top-term table; optionally exclude common English stop words',
      'Copy the complete statistics summary',
    ],
    notes: [
      'Grapheme counts follow browser Intl.Segmenter when available; older browsers fall back to code-point counts, which can differ for joined emoji and combining marks.',
      'Word segmentation in older browsers is approximate and does not provide dictionary-based CJK segmentation.',
      'Reading and speaking times are estimates using separate user-selected words-per-minute rates; they are not measurements of an individual.',
      'Top-term shares use the analyzed token count as the denominator. The optional stop-word filter is English-only and does not change the headline word count.',
      'Term frequency describes this input only. It is not search volume, keyword demand, keyword difficulty or a Google ranking signal.',
    ],
    example: { label: 'Fill in sample text', text: 'The quick brown fox jumps over the lazy dog. 👋' },
    about: 'A browser-based text analyzer with explicit Unicode metrics and text-frequency analysis. It reports visible grapheme clusters, Unicode code points, JavaScript UTF-16 code units, UTF-8 bytes, words, unique words, sentences, paragraphs, lines, non-empty lines and the longest line. Choose a segmentation language, inspect the top ten normalized terms with occurrence counts and token shares, optionally filter common English stop words, and estimate reading and speaking time at separate rates. The input is processed locally in your browser.',
    articleOnlySections: [
      {
        title: 'Visible characters, code points and code units',
        text: 'These counters answer different questions. A grapheme cluster is what a reader usually perceives as one character: an accented letter may combine a base letter and a mark, and a family emoji can contain several Unicode code points joined together. Code points count Unicode values. UTF-16 code units count the 16-bit units used by JavaScript strings. UTF-8 bytes measure encoded storage size. A single emoji can therefore count as one visible grapheme, multiple code points, multiple UTF-16 units and several UTF-8 bytes.',
      },
      {
        title: 'Word counts and reading-time estimates',
        text: 'Word and sentence counts use the browser Intl.Segmenter API with the selected language when available. Older browsers use an approximate Unicode-aware fallback; it does not promise dictionary-based word boundaries for Chinese, Japanese or Thai. Reading time is calculated from the current word count and your selected words-per-minute rate, rounded up to a whole minute. Treat it as a planning estimate, not a universal reading-speed benchmark.',
      },
      {
        title: 'How top-term frequency and token shares are calculated',
        text: 'The top-term table reuses the same locale-selected word segmentation as the headline word count. Terms are normalized to lowercase for counting, ordered by occurrence count and then alphabetically, and limited to the ten most frequent terms. Each share is the term count divided by the analyzed token total shown above the table. When the English stop-word option is enabled, the denominator is the remaining tokens after those common words are removed; the headline word count is not changed. This is a descriptive analysis of the pasted text, not keyword search volume or ranking evidence.',
      },
      {
        title: 'Use the English stop-word filter carefully',
        text: 'The filter is available only when English is selected. It removes a built-in list of common English function words such as “the”, “and” and “of” from the term-frequency table so repeated content words are easier to inspect. It does not alter the source text, the main word count or the reading/speaking estimates. The filter is not applied to Chinese, Japanese, Thai, Spanish, French or German because an English stop list would distort those languages.',
      },
      {
        title: 'Estimate reading and speaking time separately',
        text: 'Reading time and speaking time use separate adjustable words-per-minute rates. The default reading rate is 200 words per minute and the default speaking rate is 150 words per minute; both can be changed to better fit a document, presentation or script. Each duration is rounded up to a whole minute and is only a rough planning estimate. Pauses, reading complexity, speaking style and language can make the actual duration different.',
      },
    ],
    faqs: [
      { q: 'Why do visible characters, code points and UTF-16 units differ?', a: 'They count different layers of Unicode text. A joined emoji sequence can be one grapheme cluster but several code points and UTF-16 units. The browser grapheme counter is the closest of these metrics to what a person sees as one character.' },
      { q: 'Why is UTF-8 byte size larger than the character count?', a: 'UTF-8 uses one to four bytes per Unicode code point. ASCII letters use one byte, many CJK characters use three, and many emoji use four bytes per code point. Joined emoji sequences contain several code points.' },
      { q: 'How are words counted?', a: 'When supported, Intl.Segmenter uses the selected language for word boundaries. The fallback is an approximation based on Unicode letters and numbers; it may not split languages that do not use spaces between words.' },
      { q: 'How are top terms and their percentages calculated?', a: 'The tool uses the selected language segmenter, normalizes terms to lowercase, counts occurrences and divides each count by the analyzed token total shown above the table. The English stop-word filter changes only this table denominator.' },
      { q: 'Does term frequency show which keywords rank in Google?', a: 'No. It describes repeated words in the text you pasted. It does not query search engines and is not search volume, keyword difficulty, intent or ranking data.' },
      { q: 'How is speaking time estimated?', a: 'The tool divides the word count by your selected speaking rate (150 words per minute by default) and rounds up to a whole minute. It is a planning estimate, not an acoustic measurement.' },
      { q: 'Why can another website show a different character limit?', a: 'Platforms may count graphemes, code points, UTF-16 units, UTF-8 bytes or weighted units. Use the receiving platform’s documented rule when a limit is important.' },
      { q: 'Is my text uploaded?', a: 'No. The analyzer runs in your browser and does not send the text to a server.' },
    ],
  },

  '/text-to-binary': {
    intro: 'Converts basic ASCII text to and from 8-bit binary groups — for inspecting low-level representations or teaching.',
    steps: ['Enter the text or the binary', 'The other side updates automatically', 'Copy and use it'],
    notes: ['Binary is grouped in 8-bit blocks; spaces between them are tolerated'],
    example: { label: 'Fill in sample text', text: 'Hi' },
    about: 'Convert text into its ASCII binary representation and back — each character becomes one 8-bit byte, so "Hi" is 01001000 01101001. Useful in teaching contexts, protocol debugging, and any moment you want to see what a string really is under the hood.',
    faqs: [
      { q: 'Why 8 bits per character?', a: 'Basic ASCII characters fit in one 8-bit byte. UTF-8 encodes non-ASCII characters as one or more bytes, which this tool does not produce; use the Unicode tool for decimal character references or code-point lists.' },
      { q: 'How do I convert back without losing data?', a: 'Split the binary into groups of 8 bits and map each to its character code. Groups that are not multiples of 8 indicate truncated or corrupted input.' },
      { q: 'Can binary text keep a message secret?', a: 'Not at all — it is a faithful encoding with no key. Anyone can decode it, which makes it great for illustration and useless for secrecy.' },
    ],
  },

  '/text-to-nato-alphabet': {
    intro: 'Turns text into the NATO phonetic alphabet, so spelling something out over the phone is not misheard.',
    steps: ['Enter the text', 'Read the corresponding words', 'Copy them, or just read them out'],
    example: { label: 'Fill in sample text', text: 'SOS' },
    notes: [
      'Only A–Z is converted; digits, punctuation and spaces are copied through unchanged.',
      'Codewords are joined with single spaces, so a space in your input shows up as a wider gap.',
      'Spelling follows the English convention (Alpha, Juliet), not the strict ICAO forms (Alfa, Juliett).',
    ],
    about: 'Transcribe letters into the NATO / ICAO spelling alphabet so that reading a reference out loud survives the trip: A becomes Alpha, S becomes Sierra, B becomes Bravo. The mapping covers the 26 Latin letters only — digits, punctuation and spaces are copied through unchanged, so "Call 911" comes out as "Charlie Alpha Lima Lima 9 1 1". Use it for ticket IDs, licence plates, serial numbers, flight codes and support scripts, the places where B/P, M/N and E/I confusion costs a callback.',
    faqs: [
      { q: 'Why not just say the letters louder?', a: 'Because the problem is not volume — it is that B, C, D, E, G, P, T, V, Z all rhyme. Distinct codewords remove the ambiguity entirely, which is why the alphabet is international and standardised.' },
      { q: 'Are digits converted into words?', a: 'No. Only the 26 letters have codewords in this tool, so a digit is copied through as itself — 9 stays "9" rather than becoming "niner". If your channel needs spoken digits, add those words yourself.' },
      { q: 'What happens to punctuation and spaces?', a: 'They pass through unconverted. Every output item is joined with a single space, so a space in your input produces a wider gap in the result. Nothing is lost: the extra gap is the space itself.' },
      { q: 'Why does it print "Alpha" and "Juliet"?', a: 'The strict ICAO/NATO spellings are Alfa and Juliett. This table uses the common English forms for those two words; the other 24 codewords match the standard exactly.' },
      { q: 'Is this the alphabet aviation actually uses?', a: 'Yes for the codewords — Alpha through Zulu is the international spelling alphabet used by aviation, maritime and military radio. What varies between organisations is how digits are spoken (niner vs nine, woe vs one), and this tool does not touch digits at all.' },
    ],
  },

  '/text-to-unicode': {
    intro: 'Converts text to decimal HTML numeric character references and back, and separately converts text to and from decimal Unicode code-point lists.',
    steps: ['Enter text in the HTML-reference or decimal-code-point section, or paste values into its reverse field', 'Read the corresponding decimal references, code-point list or decoded text', 'Copy the result you need'],
    example: { label: 'Fill in sample text', text: 'Hello 你好' },
    notes: [
      'The numbers are UTF-16 code units, not Unicode code points: characters outside the Basic Multilingual Plane (most emoji) come out as a pair of surrogate references.',
      'ASCII is escaped too — every character gets a reference, so the output is far longer than the input.',
      'This tool neither emits nor parses \\uXXXX escapes or &#xNN; hexadecimal forms; only decimal &#NN; is understood.',
    ],
    about: 'Turn text into numeric character references and back. Each character becomes &#NN; holding its UTF-16 code-unit value, so “Hello” turns into &#72;&#101;&#108;&#108;&#111;, and the reverse field takes a run of those references and gives the text back. This is the form that survives systems which mangle non-ASCII bytes: paste it into HTML and the browser renders the original characters regardless of the file\'s encoding. Note what it is not — the numbers are code units rather than code points, and the only syntax either direction understands is decimal &#NN;.',
    faqs: [
      { q: 'Why does my "duplicate" username fail a comparison?', a: 'It very likely contains invisible characters — zero-width spaces, joiners or look-alike homoglyphs. Inspecting the code points exposes them; a character that should not be there will stand out immediately.' },
      { q: 'What is the difference between U+ notation and \\u escapes?', a: 'This tool does not parse U+ notation or \\uXXXX escapes. Its first mode uses decimal HTML numeric references such as &#128512; (with UTF-16 code-unit behavior), while the separate code-point mode accepts decimal numbers such as 128512. Use a dedicated Unicode escape converter if you need hexadecimal U+ or \\u forms.' },
      { q: 'What are combining characters?', a: 'Accents and marks that attach to the previous character instead of standing alone. "é" can be one code point or "e" plus a combining accent — both display the same but compare differently, and this tool shows which one you have.' },
      { q: 'Why does my emoji turn into two numbers?', a: 'Because it sits outside the Basic Multilingual Plane, so JavaScript stores it as a surrogate pair — two UTF-16 code units. The tool reports both, and reading them back reassembles the emoji correctly. A tool that claims to emit code points would show one larger number instead.' },
      { q: 'Can it read \\u0048 or &#x48; style escapes?', a: 'No. The reverse pass matches decimal references only. Hexadecimal references mean the same character in HTML and \\uXXXX belongs to JavaScript string syntax rather than HTML, but neither is parsed here.' },
    ],
  },

  '/password-generator': {
    intro: 'Generates strong random passwords with a cryptographic random source — length and character sets under your control.',
    steps: ['Set the length (8–128)', 'Tick the character classes you need', 'Click refresh until you like one, then copy'],
    notes: [
      'Uses the browser crypto.getRandomValues source — suitable for real account passwords, not just placeholders',
      'Visually ambiguous characters (I l 1 O 0 o) are excluded by default so passwords stay readable when transcribed',
      'Everything is generated locally; nothing is transmitted or logged',
    ],
    about: 'A password generator creates random strings strong enough to use as real account credentials. This one draws from the browser cryptographic random source (crypto.getRandomValues, the same class of source behind Web Crypto), so the output is unpredictable rather than merely unique. You control the length (8–128 characters) and the character classes — uppercase, lowercase, digits, symbols — and visually ambiguous characters (I l 1 O 0 o) are excluded by default so the password survives being read off a screen or written down. For accounts that matter, the usual guidance applies: longer is stronger (a 16+ character random password outperforms any clever short one), every account gets its own password, and a password manager is the practical way to hold them all.',
    faqs: [
      { q: 'What makes a password strong?', a: 'Length and randomness. A 16+ character random password is outside practical brute-force range; complexity rules (add a symbol, add a digit) matter far less than length. A random 20-character password from this tool is stronger than any human-memorable phrase.' },
      { q: 'Is this password generator safe to use?', a: 'Yes — the passwords are generated in your browser from the Web Crypto random source and never transmitted. The practical risk of a generated password is not the generator, it is where you store it: use a password manager rather than a note file.' },
      { q: 'How long should my password be?', a: '16 characters is a sensible floor for accounts you care about; 20+ for email, banking and password-manager unlock. This tool caps at 128, far beyond any realistic need.' },
      { q: 'Why exclude characters like I, l and 0?', a: 'They are easily confused when reading a password off a screen, printing it, or saying it over the phone. Excluding them removes transcription errors without meaningfully shrinking the search space. Toggle them back on if your system requires specific characters.' },
    ],
  },

  '/token-generator': {
    intro: 'Generates a random string from a chosen character set for non-security-sensitive labels, sample data and placeholder values.',
    steps: ['Set the length', 'Tick the character classes you need', 'Click generate and copy'],
    notes: ['This uses JavaScript Math.random, not a cryptographic random source; never use its output for passwords, API secrets, session IDs or recovery codes'],
    example: { label: 'Show a sample token', text: 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8S9t0U1v2W3x4Y5z6a7B8c9D0e1F2g3H4i5J6k7' },
    about: 'This generator uses JavaScript Math.random and is intended for non-security-sensitive strings such as test data or temporary labels. It lets you choose a length from 1–512 and character groups; the output is not cryptographically secure and must not be used for passwords, API credentials, session IDs or recovery codes. For secrets, use a cryptographic random source such as Web Crypto.',
    faqs: [
      { q: 'Is this different from just rolling random numbers?', a: 'Yes — it reads from the browser cryptographic RNG (CSPRNG), not a predictable generator. Predictable ones have produced guessable session tokens in real incidents.' },
      { q: 'How long should my token be?', a: 'Count entropy bits: length × log2(alphabet size). Security values want at least 128 bits, which is roughly 22 characters from a 64-set or 32 from lowercase+digits.' },
      { q: 'Why do some tokens contain characters that break URLs?', a: 'Base64 uses + / =, which are reserved in URLs. For URL or cookie use, pick the alphanumeric set or URL-safe base64 so no escaping layer can corrupt the value.' },
      { q: 'Can I reuse the same token generator for passwords?', a: 'Technically yes, practically mind the alphabet: passwords typed or read aloud need reduced character sets, while machine secrets should keep the full uniform set and more length.' },
    ],
  },

  '/toml-to-json': {
    intro: 'Converts TOML configuration into JSON, so it can be consumed in code or over an API.',
    steps: ['Paste the TOML', 'Get the JSON result', 'Copy and use it'],
    example: { label: 'Fill in sample TOML', text: 'title = "demo"\n\n[server]\nport = 8080' },
    about: 'TOML is a favourite for application config because it is human-editable and maps onto a clean data structure, but most code and APIs speak JSON. This tool parses TOML into its data model and serialises the result as JSON: tables become objects, dotted keys become nested objects, and arrays of tables become JSON arrays. The companion JSON-to-TOML tool handles the other direction, so config can flow from a TOML file into a JSON-based pipeline without manual editing.',
    faqs: [
      { q: 'Are TOML tables the same as JSON objects?', a: 'Effectively yes. A [server] table with port = 8080 becomes { "server": { "port": 8080 } }, and a dotted key server.port = 8080 produces the same structure. Arrays of tables ([[items]]) become JSON arrays of objects.' },
      { q: 'What about TOML types JSON lacks?', a: 'TOML has datetimes (local, zoned and offset) that JSON cannot represent natively. They are serialised as ISO-8601 strings so the value survives the conversion; if you need them as real dates on the other side, parse the string explicitly.' },
      { q: 'Is the conversion lossless?', a: 'For the data model, yes — nothing is dropped. The only loss is TOML-specific niceties like comments and key ordering in some serialisers; the values themselves come through unchanged.' },
    ],
  },

  '/toml-to-yaml': {
    intro: 'Converts TOML configuration into YAML, for migrating between configuration formats.',
    steps: ['Paste the TOML', 'Get the YAML result', 'Copy and use it'],
    example: { label: 'Fill in sample TOML', text: 'title = "demo"\n\n[server]\nport = 8080' },
    notes: [
      'TOML comments are not part of the parsed value model and are not copied into the YAML output. Whitespace, key formatting and quote style may also change.',
      'TOML tables become nested YAML mappings, and arrays of tables become YAML sequences of mappings. The conversion preserves parsed data values, not source formatting.',
    ],
    about: 'Convert TOML into YAML — the direction you need when a Rust or Python project file must become a CI variable file, a Kubernetes-adjacent config, or simply a format your teammates can eyeball. TOML tables map to nested YAML mappings, arrays of tables to YAML lists.',
    faqs: [
      { q: 'What happens to [tool.x] style table headers?', a: 'Each dotted header becomes the equivalent nested mapping, so [tool.pytest] turns into tool: pytest: {...}. The data hierarchy is retained, but comments and the original TOML formatting are not.' },
      { q: 'Are arrays of tables supported?', a: 'Yes — [[products]] style arrays become YAML sequences of mappings, which is the standard way to express the same records in YAML.' },
      { q: 'Why does the YAML output quote some values?', a: 'YAML has many implicit-type pitfalls (the Norway problem: "no" parses as false). Emitting quotes where a value could otherwise be interpreted as another YAML type helps retain the parsed TOML value.' },
    ],
  },

  '/nanoid-generator': {
    intro: 'Generates short, URL-safe random identifiers from a 64-character alphabet, in any length up to 256 and in batches up to 200, using crypto-grade randomness in the browser.',
    steps: [
      'Set the length — 21 characters is the default and is what most nanoid implementations use',
      'Set the quantity if you need a batch',
      'Pick an alphabet, or type your own if an upstream system restricts the character set',
      'Copy the list, or regenerate it',
    ],
    notes: [
      'IDs are generated locally; nothing is sent anywhere, so there is no server-side uniqueness guarantee — collision risk is a function of alphabet size and length, not of this page',
      'A custom alphabet collapses duplicate characters, because a repeated character silently doubles that symbol\'s probability',
      'Alphabets that are not a power of two discard out-of-range random bytes rather than wrapping them, so the sample stays unbiased',
    ],
    about: 'nanoid is an identifier scheme in the same family as UUID and ULID: a random string meant to be unique enough for keys, slugs and tokens. Compared with a UUID v4 (36 characters, hex with hyphens) a 21-character nanoid carries slightly more entropy (about 126 bits against 122) while being short enough to sit in a URL. Compared with a ULID it has no embedded timestamp, so it is not sortable — if you need ordering, use the ULID generator instead.',
    faqs: [
      { q: 'How long should an ID be?', a: '21 characters from the 64-character alphabet is the usual default: roughly 126 bits of entropy, which is comfortable for primary keys. Shorten it for user-facing codes only if you can tolerate the higher collision chance, and check the entropy line the page shows.' },
      { q: 'Are these IDs guaranteed unique?', a: 'No tool can guarantee that on its own. Uniqueness is probabilistic; the generator uses a cryptographically strong random source, which is what makes the probability math hold, but if the IDs are database keys the database still needs a unique constraint.' },
      { q: 'Why can I choose the alphabet?', a: 'Because downstream systems disagree about what is safe. A URL path, a file name, a base32 secret and a numeric OTP all want different character sets; the length and alphabet together decide how much entropy each ID carries.' },
      { q: 'Is a nanoid better than a UUID?', a: 'Different trade-off, not better. A nanoid is shorter and URL-friendly; a UUID has no collision risk discussion to redo across languages and libraries and is universally supported by database types. If you interoperate with systems that expect UUID text, keep using the UUID generator.' },
      { q: 'What is the collision risk at my size?', a: 'Roughly n^2 / 2^(bits+1) after generating n IDs. With a 21-character default that is negligible for anything short of astronomical row counts; with 6 characters from a 36-character alphabet, expect collisions once you are in the low hundreds of thousands.' },
      { q: 'Does anything get uploaded?', a: 'No. There is no network request in this tool; the page never leaves the browser for generation, and nothing is stored beyond your own local preferences for length, quantity and alphabet.' },
    ],
  },
  '/color-contrast-checker': {
    intro: 'Computes the WCAG 2.x contrast ratio between a text colour and its background, then reports whether it passes AA and AAA for normal and large text, with live previews at both sizes.',
    steps: [
      'Enter the text colour as #rgb, #rrggbb or rgb(r,g,b)',
      'Enter the background colour it will actually sit on',
      'Read the ratio and the four threshold rows — the preview shows the real thing at 16px and 24px bold',
      'Use Swap colours to check the reverse pair, which always gives the same ratio',
    ],
    notes: [
      'Large text means at least 24px, or 18.66px bold — the looser 3:1 threshold applies only at those sizes',
      'Alpha is ignored: the calculation assumes the colours are opaque, so a translucent overlay must be flattened to a solid colour first',
      'The verdict compares the unrounded ratio against 4.5 / 3 / 7; the displayed number is rounded to two decimals, which is why a 4.4996 pair fails AA even though it reads 4.50',
    ],
    example: { label: 'Fill in a near-miss grey', text: '#777777' },
    about: 'Contrast here is not an opinion about legibility but a defined quantity: each sRGB channel is linearised, combined into a relative luminance with weights 0.2126 / 0.7152 / 0.0722, and the two luminances are compared as (lighter + 0.05) / (darker + 0.05). WCAG 2.x sets the passing lines at 4.5:1 for normal text under AA, 3:1 for large text, 7:1 and 4.5:1 for the equivalent AAA levels. Two colours one byte apart can straddle a threshold — #767676 on white is 4.54:1 and passes AA, while #777777 is 4.48:1 and does not — which is exactly why eyeballing a swatch is not a review.',
    faqs: [
      { q: 'What ratio do I actually need?', a: 'For body text under AA, 4.5:1. Large text (24px, or 18.66px bold) needs 3:1. AAA raises those to 7:1 and 4.5:1. Non-text items such as input borders and icons are held to 3:1 under WCAG 2.1 SC 1.4.11.' },
      { q: 'Why does my grey fail by a hair?', a: 'Because the threshold is a hard inequality on the unrounded ratio. 4.48 is not 4.5. Nudge the darker channel down one or two steps until the displayed value clears with margin, rather than arguing about rounding.' },
      { q: 'Does black-on-white always pass?', a: 'The ratio is 21:1, which passes every threshold. What fails in practice is the middle of the range: light greys on white, muted brand colours, and white text on a mid-tone background.' },
      { q: 'What about colours with opacity?', a: 'Treat them as the solid colour they composite to. Alpha in the input is ignored on purpose — averaging two luminances while the browser blends against whatever is behind them produces a number that is not a WCAG result.' },
      { q: 'Is a passing ratio accessible?', a: 'It satisfies one requirement. Legibility also depends on font size, weight, letter spacing, and how long the text stays on screen; and colour must never be the only carrier of meaning, which this tool does not judge.' },
      { q: 'Does my colour pair leave this page?', a: 'No. Both values are computed locally, and the only thing remembered is your last two colours in this browser.' },
    ],
  },
  '/ulid-generator': {
    intro: 'Generates ULIDs: unique like a UUID, but sortable by time — friendlier as a database primary key.',
    steps: ['Click generate to get a ULID', 'Generate repeatedly for more', 'Copy and use it'],
    notes: [
      'Each ULID is minted independently, so IDs created in the same millisecond are not guaranteed to sort in generation order — use a monotonic ULID factory when strict insertion order matters',
      'The quantity field is capped at 100 per refresh; generate more by refreshing again',
    ],
    about: 'A ULID is a 128-bit identifier that is lexicographically sortable: the first 10 characters encode a millisecond timestamp, so sorting ULIDs as strings puts them in creation order. That makes them a drop-in upgrade over a random UUID when the identifier is also used as a database primary key or a sort key — new rows land at the end instead of being scattered. The remaining 16 characters are 80 bits of randomness, so collisions are not a practical concern. ULIDs use Crockford base32 (no I, L, O or U) and are conventionally written uppercase.',
    faqs: [
      { q: 'How is a ULID different from a UUID v4?', a: 'A UUID v4 is random, so its byte order carries no meaning and sorting it tells you nothing about creation time. A ULID puts a millisecond timestamp in its first 10 characters, so lexicographic order equals chronological order — which is exactly what you want from a primary or sort key.' },
      { q: 'Can two ULIDs collide?', a: 'Within a single millisecond a ULID still has 80 random bits (the last 16 characters), giving about 2^80 values before a collision is even theoretically likely. Real systems generate far fewer than that per millisecond, so collisions are not a concern in practice.' },
      { q: 'Is a ULID case-sensitive?', a: 'ULID uses Crockford base32 and is conventionally uppercase; the canonical form keeps it uppercase. Some libraries accept lowercase on input, but store and compare the canonical uppercase string to avoid mismatches.' },
    ],
    relatedNotes: [
      {
        slug: 'uuid-vs-ulid-guide',
        title: 'UUID vs ULID: Choosing the Right Identifier for Modern Applications',
        description: 'UUID or ULID for your primary keys? A practical comparison of randomness, sortability and index behavior — with live generators to produce both formats online.',
        url: 'https://notes.digdevbox.com/posts/uuid-vs-ulid-guide',
        tag: 'UUID',
      },
    ],
  },

  '/url-encoder': {
    intro: 'Encodes a string into percent-encoded form, or decodes it back — avoids the classic pitfalls when building query strings.',
    steps: ['Paste the raw or already-encoded string', 'Click encode or decode', 'Copy the result'],
    notes: ['Encoding a whole URL also escapes the :// — normally you should only encode the parameter values'],
    about: 'Percent-encoding (URL encoding) replaces characters that would break a URL — spaces, &, ?, #, +, non-ASCII text — with a % followed by the byte\'s hex value, so a space becomes %20 and 王 becomes %E7%8E%8B. This tool uses the browser\'s encodeURIComponent, the same function your backend frameworks call, so its output matches what production code produces. The single most common mistake is scope: encoding a complete URL escapes the :// and ? that make it a URL. Encode values, then concatenate them into the URL — that is what "only encode the parameter values" in the notes means.',
    faqs: [
      { q: 'What is the difference between %20 and +?', a: 'Both historically mean "space" in a query string, but they belong to different encodings: %20 comes from percent-encoding, + is an application/x-www-form-urlencoded convention. encodeURIComponent produces %20. Some servers treat + literally, so when in doubt use %20 and test against the real endpoint.' },
      { q: 'Why is my decoded string full of %EF%BF%BD or garbage characters?', a: 'That byte sequence is U+FFFD, the replacement character: the text was already corrupted before encoding, typically by being stored or transmitted in the wrong charset. Percent-encoding preserves bytes, not meaning — fixing it requires finding where the encoding was first mismatched.' },
      { q: 'Should I encode the whole URL or just the parameter values?', a: 'Only the values. Encoding a full URL turns https:// into https%3A%2F%2F and destroys its structure. Build the URL first, then encode each value you insert into it — or encode the complete URL only when it is itself a value of another parameter (a redirect target, for example).' },
    ],
    example: { label: 'Fill in sample text', text: 'https://example.com/search?q=hello world&page=1' },
    relatedNotes: [
      {
        slug: 'url-encoding-guide',
        title: 'URL Encoding Guide: Percent-Encoding, encodeURIComponent and Form Traps',
        description: 'How percent-encoding works, where encodeURIComponent and encodeURI differ, and why a plus sign can quietly turn into a space in your form data.',
        url: 'https://notes.digdevbox.com/posts/url-encoding-guide',
        tag: 'URL',
      },
    ],

  },

  '/url-parser': {
    intro: 'Breaks a URL down into its scheme, host, port, path and query parameters.',
    steps: ['Paste the full URL', 'Read the parsed fields', 'Query parameters are listed as a table for easy copying'],
    about: 'This tool applies the browser\'s native URL parser to whatever you paste and lays out every component the spec recognizes: protocol, username, password, hostname, port, pathname, query parameters (each key and value on its own row) and fragment. Using the same parser as the browser matters because URL edge cases are genuinely subtle — default ports are hidden, percent-encoding is normalized, and internationalized domain names are converted to punycode. When a redirect, an allowlist check or a routing rule is not behaving as expected, parse the exact string here first; the discrepancy between what you think the URL is and what the parser sees is usually the bug.',
    faqs: [
      { q: 'Why is the port missing from my parsed URL?', a: 'Default ports are not written in URLs: https implies 443 and http implies 80, and the browser\'s parser reports an empty port for them. The URL is not "missing" anything — the scheme determines the port automatically.' },
      { q: 'Can a URL with a username and password be safe?', a: 'Basic-auth credentials in a URL (https://user:pass@host) are visible in logs, browser history and Referer headers, and several browsers now strip or block them. The parser shows them so you can audit links — production systems should send credentials via headers instead.' },
      { q: 'What does the #fragment part mean for the server?', a: 'Nothing: the fragment is never sent to the server, it stays in the browser (for anchor jumps or, in SPA frameworks, as client-side routing). Two URLs differing only in fragment are the same request to a server.' },
    ],
    example: { label: 'Fill in a sample URL', text: 'https://user:pass@example.com:8443/path/to/page?a=1&b=2#section' },
    relatedNotes: [
      {
        slug: 'url-encoding-guide',
        title: 'URL Encoding Guide: Percent-Encoding, encodeURIComponent and Form Traps',
        description: 'How percent-encoding works, where encodeURIComponent and encodeURI differ, and why a plus sign can quietly turn into a space in your form data.',
        url: 'https://notes.digdevbox.com/posts/url-encoding-guide',
        tag: 'URL',
      },
    ],

  },

  '/user-agent-parser': {
    intro: 'Identifies the browser, engine, operating system and device type from a User-Agent string.',
    steps: ['Paste a UA string, or fill in the current browser in one click', 'Read the parsed information', 'Copy the fields you need'],
    notes: ['A UA string can be forged, so it suits statistics and display but never security decisions'],
    example: { label: 'Fill in a sample UA', text: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36' },
    about: 'Paste a user-agent string and get its structure parsed into browser, engine, OS, CPU and device fields. Essential when triaging analytics, writing UA-based routing rules, or checking what a crawler\'s UA actually declares before you trust it.',
    faqs: [
      { q: 'Can I trust the user-agent string?', a: 'No — any client can send any string, and some browsers deliberately freeze or spoof parts of it. Treat parsed UA data as a hint for statistics and routing, never as an authentication factor.' },
      { q: 'Why does the device field say "generic" on desktop?', a: 'Desktop browsers do not report a device model at all, so the parser can only say the class. Detailed device names appear mostly for mobile UAs.' },
      { q: 'How do I recognise a bot?', a: 'Bots usually announce themselves (Googlebot, bingbot) and often lack a full engine/version structure. Parse the string and check whether browser and engine fields look coherent — missing pieces are a strong bot signal.' },
    ],
  },

  '/uuid-generator': {
    intro: 'Generates UUIDs in bulk (v4 by default) for test data or unique identifiers.',
    steps: ['Choose how many you need', 'Click generate', 'Copy and use them'],
    notes: ['UUID v4 is random and not time-sortable; use ULID if you need an ordered identifier'],
    about: 'A UUID (Universally Unique Identifier) is a 128-bit label, and version 4 — the default here — is generated from random data. With about 122 random bits, the chance of two v4 UUIDs colliding is negligible, so machines can generate identifiers independently without any central coordinator. This tool can also produce v1, v3 and v5 when you need time- or name-based identifiers.',
    faqs: [
      { q: 'Can two generated UUIDs ever collide?', a: 'Theoretically yes, practically no — you would need to generate billions per second for a long time to reach even a coin-flip chance. Databases keep unique constraints as a backstop, not because you will hit it.' },
      { q: 'UUID v4 or ULID — which one do I need?', a: 'v4 is completely random, so sorting by UUID says nothing about creation order. If identifiers land in database indexes where insertion order matters, a time-ordered format such as ULID or UUID v7 performs better.' },
      { q: 'Are the generated UUIDs sent anywhere?', a: 'No. They are generated locally in your browser and never leave the page.' },
    ],
    relatedNotes: [
      {
        slug: 'uuid-vs-ulid-guide',
        title: 'UUID vs ULID: Choosing the Right Identifier for Modern Applications',
        description: 'UUID or ULID for your primary keys? A practical comparison of randomness, sortability and index behavior — with live generators to produce both formats online.',
        url: 'https://notes.digdevbox.com/posts/uuid-vs-ulid-guide',
        tag: 'UUID',
      },
    ],
  },

  '/wifi-qrcode-generator': {
    intro: 'Generates a scannable WiFi QR code for WPA, WEP, open networks or WPA2-EAP, with optional hidden-network and enterprise EAP settings.',
    steps: ['Choose the network security mode and enter the SSID', 'Enter the password and, for WPA2-EAP, choose the EAP method and identity or anonymous option', 'Customize the foreground/background colors, then scan or download the PNG'],
    notes: ['The QR payload contains the WiFi credentials in readable form — only share it with people who should be able to join the network'],
    example: { label: 'Fill in a sample SSID', text: 'Home-WiFi' },
    about: 'Turn your WiFi credentials into a QR code guests can scan to join instantly — no more reading passwords aloud. Fill in the network name (SSID), pick the security mode (WPA by default, or a no-password open network), type the password and optionally mark the SSID as hidden; then download the code as a PNG for printing.',
    faqs: [
      { q: 'How does scanning a WiFi QR code work?', a: 'The QR encodes a standard WIFI: string (SSID, password, security mode). iOS and Android both detect this format natively and offer to join the network straight from the camera.' },
      { q: 'My network has no password — which mode do I pick?', a: 'Choose the no-password/open option. Picking WPA with an empty password produces a code phones cannot use — the mode must match how the router actually broadcasts.' },
      { q: 'Does it work with a hidden SSID?', a: 'Yes — mark the SSID as hidden and the code carries that flag. Guests still need to be within radio range, and some older devices handle hidden networks less smoothly.' },
    ],
  },

  '/xml-formatter': {
    intro: 'Formats XML that has been compressed onto one line into an indented structure — very useful when reading API payloads.',
    steps: ['Paste the XML', 'Click format', 'Copy the result'],
    example: { label: 'Fill in sample XML', text: '<root><user id="1"><name>Alice</name></user></root>' },
    about: 'Turn a cramped XML string into readable, indented markup — or strip it back down when you need the compact form. Well-formed XML is validated as part of processing, so a misplaced tag surfaces immediately instead of exploding somewhere downstream in your SOAP response or Android layout.',
    faqs: [
      { q: 'Does formatting validate my XML?', a: 'Partially: the parser must read your XML successfully, so broken nesting, unclosed tags and bad entities fail loudly here. It is not a schema (XSD) validator — structure rules beyond well-formedness need a dedicated tool.' },
      { q: 'Why is my indented XML suddenly bigger?', a: 'Pretty-printing adds whitespace text nodes, which matter in XML: an element containing " text " is not the same as one containing "text". That is why round-tripping through minify can alter content-sensitive documents.' },
      { q: 'What about namespaces and attributes?', a: 'Namespaces are preserved exactly — formatting only re-arranges whitespace between tags, never renames elements or touches attribute values.' },
    ],
  },

  '/xml-to-json': {
    intro: 'Converts XML into JSON for integrating with modern APIs.',
    steps: ['Paste the XML', 'Get the JSON result', 'Copy and use it'],
    notes: ['XML attributes and text nodes are represented by different fields in JSON — check the output after converting'],
    example: { label: 'Fill in sample XML', text: '<user id="1"><name>Alice</name></user>' },
    about: 'JSON is the lingua franca of modern APIs, but plenty of systems still emit XML. This tool parses an XML document and projects it into JSON: elements become objects, repeated elements become arrays, and attributes and text are given distinct keys so neither is lost. The mapping is not unique — XML carries more structure than JSON in places (attributes, mixed content) — so the output uses a consistent convention (commonly attributes under an "@" key and text under "#text") that you can rely on when parsing it downstream.',
    faqs: [
      { q: 'Where do XML attributes go in the JSON?', a: 'This tool puts attributes under a dedicated key (typically @) and element text under another (typically #text), so <user id="1">Alice</user> becomes { "user": { "@id": "1", "#text": "Alice" } }. The exact key names follow the converter\'s convention — read one sample before trusting the shape in code.' },
      { q: 'Why did my repeated tags become an array?', a: 'JSON has real arrays; XML does not. When the same child element appears more than once, the converter groups them into an array so order and multiplicity are preserved. A single occurrence stays a single object unless the schema marks it as a list.' },
      { q: 'How do I convert back to XML?', a: 'Use the JSON-to-XML tool. Keep in mind the round trip is not perfectly symmetric: attributes that became @ keys must be re-special-cased, and any typing XML lost (everything is text) will not magically return.' },
    ],
  },

  '/yaml-prettify': {
    intro: 'Formats YAML so the indentation is consistent and easy to read and debug.',
    steps: ['Paste the YAML', 'Click format', 'Copy the result'],
    notes: ['YAML expresses hierarchy through indentation, and only spaces work — never tabs'],
    example: { label: 'Fill in sample YAML', text: 'name: devbox\nservices:\n- web\n- api' },
    about: 'Normalise a YAML document into clean, consistent indentation — the single most common source of YAML bugs. Paste your config, get it re-emitted with uniform spacing and structure, and use the parse step as a syntax check before kubectl or your CI pipeline rejects it for one stray tab.',
    faqs: [
      { q: 'Why does YAML break so easily?', a: 'Structure comes from indentation, not brackets — one wrong space changes nesting, and tabs are forbidden outright. Formatting normalises all of it and fails fast on anything unparseable.' },
      { q: 'Does the formatter fix wrong indentation?', a: 'It re-emits whatever the parser understood. If your YAML parses, the output comes out with consistent indentation; if the structure itself is ambiguous, parsing fails and points you at the line.' },
      { q: 'Will it preserve my comments and anchors?', a: 'Parse-and-rewrite loses comments in some cases, because comments are not part of the parsed model. Keep a version-controlled copy of commented configs rather than round-tripping through any formatter.' },
    ],
    relatedNotes: [
      {
        slug: 'yaml-vs-json-guide',
        title: 'YAML vs JSON: Syntax Differences, Trade-offs and Parser Traps',
        description: 'How YAML and JSON differ in syntax and intent, which one to pick for a given file, and the parser traps — indentation, yes/no dates — that break otherwise valid YAML.',
        url: 'https://notes.digdevbox.com/posts/yaml-vs-json-guide',
        tag: 'YAML',
      },
    ],

  },

  '/yaml-to-json-converter': {
    intro: 'Converts YAML into JSON, a common step when handling configuration files or API data.',
    steps: ['Paste the YAML', 'Get the JSON result', 'Copy and use it'],
    example: { label: 'Fill in sample YAML', text: 'name: devbox\nservices:\n  - web\n  - api' },
    about: 'YAML is everywhere in config and CI, but code and APIs overwhelmingly consume JSON. This tool parses YAML into its data model and writes it back as JSON. Because YAML is a strict superset of JSON, the conversion is faithful: indentation defines nesting, dash lists become arrays, and YAML\'s type inference (booleans, numbers, null) is preserved as the matching JSON values. The JSON-to-YAML tool reverses it when you need a YAML file from JSON.',
    faqs: [
      { q: 'Does the conversion keep my data types?', a: 'Yes. YAML infers booleans, integers, floats and null, and those become the correct JSON true/false/number/null. A string like "123" stays a string because it was quoted or unambiguous, so the JSON types match the YAML intent.' },
      { q: 'What happens to YAML comments?', a: 'They are dropped — JSON has no representation for comments, so there is nowhere to put them. If the comments carry meaning (for example a deprecation note), preserve the YAML source alongside the generated JSON.' },
      { q: 'Why did my value turn into a number or boolean?', a: 'YAML auto-types bare words: yes, no, true, false, on and off become booleans, and 1, 1.5 and 1e3 become numbers. If you need them as strings, quote them in the YAML; otherwise the JSON will correctly reflect YAML\'s interpretation.' },
    ],
    relatedNotes: [
      {
        slug: 'yaml-vs-json-guide',
        title: 'YAML vs JSON: Syntax Differences, Trade-offs and Parser Traps',
        description: 'How YAML and JSON differ in syntax and intent, which one to pick for a given file, and the parser traps — indentation, yes/no dates — that break otherwise valid YAML.',
        url: 'https://notes.digdevbox.com/posts/yaml-vs-json-guide',
        tag: 'YAML',
      },
    ],

  },

  '/yaml-to-toml': {
    intro: 'Converts YAML into TOML format, for configuration migrations.',
    steps: ['Paste the YAML', 'Get the TOML result', 'Copy and use it'],
    example: { label: 'Fill in sample YAML', text: 'title: demo\nserver:\n  port: 8080' },
    notes: [
      'TOML requires a top-level table and has no null value. Root scalars, root sequences and YAML null values are rejected with an input-specific validation message.',
      'YAML comments and anchor syntax are not copied into TOML. Aliases are resolved to their values, and multiline string values are retained even though quoting and formatting can change.',
    ],
    about: 'Convert YAML configuration into TOML. Typical situation: a tool or language ecosystem expects TOML (Cargo, pyproject.toml, Netlify) while your notes or templates are in YAML — paste one side, copy the other, with nested structures mapped to TOML tables.',
    faqs: [
      { q: 'How do nested YAML maps become TOML?', a: 'Nested mappings become TOML table headers ([section], [section.sub]). The output stays readable, but very deep nesting produces long dotted table names — that is the format\'s nature, not a bug.' },
      { q: 'What about YAML lists and mixed types?', a: 'Lists map to TOML arrays; supported lists of mappings become arrays of inline tables. TOML has no null value, so a YAML list or mapping containing null cannot be converted and is reported before output is generated.' },
      { q: 'Are YAML anchors, comments and multiline strings preserved?', a: 'Anchors and aliases are resolved into values during parsing, while YAML comments are discarded. Multiline string values remain text, but their source formatting and quoting are rewritten for TOML.' },
    ],
  },

  '/htpasswd-generator': {
    intro: 'Build a complete .htpasswd file with one line per user for Apache or Nginx Basic Auth, then verify an existing username:hash line locally.',
    steps: [
      'Add one or more users and enter a username and password for each row',
      'Use Add user or Remove to manage the file entries; duplicate usernames are rejected',
      'Choose bcrypt, Apache MD5 (apr1), SHA1 or the explicitly unsafe plain-text debug format',
      'For apr1, each user receives an independent random salt; for bcrypt, choose the cost to control hashing time',
      'Generate the file, then copy the complete output or download it as .htpasswd',
      'To verify an existing entry, paste one username:hash line and enter the password to check',
    ],
    notes: [
      'All passwords and hashes are processed locally in this browser; no credentials are uploaded',
      'Usernames cannot contain colons or line breaks, and duplicate usernames are rejected case-insensitively',
      'apr1 is the most portable Apache/Nginx choice; Nginx bcrypt support depends on the system crypt() implementation',
      'A higher bcrypt cost is slower and harder to brute-force, so generation takes longer',
      'SHA1 ({SHA}) and plain text are legacy/debug formats; do not choose them for a new production setup',
      'Keep the .htpasswd file outside the public web root and serve Basic Auth over HTTPS',
    ],
    example: { label: 'Fill in a sample username', text: 'admin' },
    about: 'Create a complete multi-user .htpasswd file without opening a terminal. Add a row for each account, choose bcrypt or Apache MD5 (apr1), and generate one independently salted hash line per user. Copy the complete file or download it as .htpasswd, then use the retained single-line verifier to check an existing credential. The tool runs entirely in your browser, so passwords and hashes stay on your device.',
    faqs: [
      { q: 'Can I generate a .htpasswd file for multiple users at once?', a: 'Yes. Add a row for each username and password, then generate the file. The output contains one username:hash line per valid user and can be copied or downloaded as .htpasswd. Each apr1 entry gets its own random salt, so identical passwords do not produce identical stored hashes.' },
      { q: 'Which hash format should I choose?', a: 'Use bcrypt for a new Apache setup when its cost is appropriate. apr1 is the most portable Apache/Nginx choice. Nginx bcrypt support depends on the system crypt() implementation; SHA1 and plain text are legacy/debug formats, not recommended for production.' },
      { q: 'Where should the .htpasswd file go, and how do I verify a line?', a: 'Keep the file outside the public web root and reference it from your server configuration (AuthUserFile in Apache or auth_basic_user_file in Nginx). Serve Basic Auth over HTTPS. To verify, paste an existing username:hash line and enter the password; verification reuses the salt stored in that line.' },
    ],
    articleOnlySections: [
      {
        title: 'Connect the generated file to Apache or Nginx',
        text: 'Apache and Nginx use the same line-oriented username:hash file format, but their server configuration directives differ. In an Apache protected Directory or Location block, Basic authentication is enabled with AuthType Basic, a realm with AuthName, the absolute file path with AuthUserFile, and an access rule such as Require valid-user. In an Nginx location block, use auth_basic for the challenge text and auth_basic_user_file for the absolute path to the credential file. These paths are resolved by the web server on the host; they are not browser download paths, so the service account must be able to read the file. Keep the file outside the public document root and grant only the owner and server group the access they need.',
      },
      {
        title: 'Deploy and rotate credentials without exposing the file',
        text: 'Before reloading a server, validate its configuration with apachectl configtest or nginx -t, then test the protected URL over HTTPS from a client that has no saved credentials. Keep one username:hash record per line and preserve the other users\' records when rotating a single account. Use the local verifier to check a generated entry before deploying it, but never make the credential file itself publicly downloadable. The bcrypt format emitted here uses the $2a$ prefix accepted by Apache httpd 2.4; Nginx bcrypt support depends on the host\'s system crypt implementation, while apr1 is the more portable Apache/Nginx choice. SHA1 and plain-text entries are legacy/debug formats, not suitable choices for a new production deployment.',
      },
    ],
  },

  '/rmb-uppercase': {
    intro: 'Converts an amount into the uppercase Chinese numerals required on invoices and expense forms, so you do not miscount the places by hand.',
    steps: ['Enter the amount', 'Tick the RMB prefix and the 元/圆 wording as needed', 'Copy the uppercase Chinese result'],
    notes: ['Grouping units go up to trillions; double-check the result for unusually large amounts'],
    example: { label: 'Fill in a sample amount', text: '1409.05' },
    about: 'Chinese financial numerals exist to make tampering visible. The ordinary 一百二十三 can gain a stroke and become a different number; the capital forms 壹佰贰拾叁 are drawn so that any insertion changes the character unmistakably. That is why invoices, bank drafts and contracts in China require them, and why the rules have hard edges this tool follows: the unit ladder runs 拾佰仟 within each 4-digit group and 万亿 between groups; a zero inside a group collapses to a single 零 no matter how many zeros you skipped (1005 → 壹仟零伍); trailing whole amounts end in 整, amounts with jiao or fen do not; and 贰 and 零 are the officially sanctioned variants, even though older documents sometimes show 貳/〇. The most common manual mistake is the decimal boundary: 1234.56 mixes the group units with 元角分, and people drop the 元 before 角. Paste a figure, get the compliant form, and check the rare cases — pure decimals, long numbers crossing 亿, and exactly-round amounts — against your own handwriting once before trusting either.',
    faqs: [
      { q: 'Why do financial documents use complex characters for numbers?', a: 'Anti-tampering. Simple numerals can be altered with one added stroke; the complex forms are drawn so that inserting a mark changes the character visibly.' },
      { q: 'When should the result end in 整 instead of 零分?', a: '整 marks a whole-yuan amount with no jiao or fen. If the amount has any jiao or fen, the written form ends at the last nonzero unit; adding 零分 is a style some banks accept but 整 is the standard for round amounts.' },
      { q: 'How are consecutive zeros handled?', a: 'Multiple zeros inside a number collapse to a single 零: 10005 becomes 壹万零伍, not 壹万零零零伍. The tool applies the same collapsing rule used on bank drafts.' },
      { q: 'Is 〇 acceptable instead of 零?', a: 'Official financial writing uses 零. 〇 appears in dates and informal text, and 貳 is an older variant of 贰 — follow the standard forms on documents that can be audited.' },
    ],
  },

  '/fullwidth-converter': {
    intro: 'Converts characters between full-width and half-width forms, cleaning up full-width letters, digits or punctuation that crept into mixed CJK/Latin text.',
    steps: ['Paste the text to process', 'Pick a conversion mode: half-width → full-width, full-width → half-width, or punctuation only', 'Copy the converted result'],
    notes: [
      'Punctuation-only mode leaves letters and digits alone and replaces punctuation per the mapping table',
      'Half-width and full-width spaces (U+3000) are both converted',
    ],
    example: { label: 'Fill in sample text', text: 'ＡＢＣ１２３，全角标点。' },
    about: 'Convert between full-width and half-width characters — the fixed Unicode offset 0xFEE0 maps A to Ａ, 1 to １ and so on — with an option to adjust punctuation only. Essential when cleaning data pasted from CJK documents, aligning mixed-language databases, or fixing lookups that fail because "ABC" and "ＡＢＣ" are different strings to a computer.',
    faqs: [
      { q: 'What is the difference between full-width and half-width?', a: 'Full-width characters occupy an em square (used in CJK typesetting); half-width is the narrow Latin form. Unicode places most full-width forms at a constant 0xFEE0 offset from their half-width counterparts, which is exactly what this tool exploits.' },
      { q: 'Why did my search or join fail with no visible difference?', a: 'Because ＡＢＣ and ABC are different code points even though they print identically in many fonts. Normalising width before comparing strings fixes a whole class of "invisible" data bugs.' },
      { q: 'When should I convert punctuation only?', a: 'When the letters are correct but punctuation came in full-width from a CJK editor (，vs ,). Converting only punctuation keeps identifiers intact while fixing separators.' },
    ],
  },

  '/morse-code-converter': {
    intro: 'Converts between text and Morse code (. -) in both directions.',
    steps: ['Paste the text or the Morse code', 'Pick the conversion direction', 'Copy the converted result'],
    notes: [
      'Supports A–Z, 0–9 and common punctuation; characters with no Morse mapping (such as CJK) are skipped when encoding',
      'In the encoded output, letters are separated by spaces and words by /',
      'When decoding, the word separator may also be written as | or ｜',
      'Decoding an unknown code point outputs ?',
    ],
    example: { label: 'Fill in sample text', text: 'SOS' },
    about: 'Encode text into Morse code and decode it back, with letters separated by spaces and words by slashes. Useful for radio amateur practice, escape-room props, signal-themed games — or just settling what "SOS" actually looks like in dots and dashes.',
    faqs: [
      { q: 'Why are words separated by a slash?', a: 'Morse only has dot/dash and gaps, and text has two levels of separation (letters and words). Written Morse needs a visible word gap, and the slash is the convention — a single space would be ambiguous.' },
      { q: 'Is Morse case-sensitive?', a: 'No — Morse has no case and no punctuation of its own except a few procedural signals. This encoder accepts mixed input and maps every letter to the same code regardless of case.' },
      { q: 'What is the classic SOS sequence?', a: 'Three short, three long, three short: ... --- ... It was chosen because the pattern is unmistakable even under noise, not because it abbreviates anything.' },
      { q: 'What is Morse code?', a: 'A letter-encoding system from the 1840s where each character is a sequence of dots and dashes — SOS (... --- ...) is its most famous sequence. Letters are separated by spaces and words by a slash.' },
    ],
  },

  '/px-rem-converter': {
    intro: 'Converts between px and rem in bulk against a root font size — for tuning responsive typography and spacing.',
    example: { label: 'Fill in root size 16', text: '16' },
    steps: [
      'Set the root font size — the font-size of the page html, 16px by default; adjust the decimal places as needed',
      'Choose the direction: px → rem or rem → px',
      'Enter the values (separated by spaces, commas or newlines; px and rem units are accepted)',
      'Copy the result. The relationship is rem = px ÷ root font size',
    ],
    notes: ['A wrong root font size shifts every result, so keep it in sync when you change the design baseline'],
    about: 'Convert a batch of values between px and rem against any root font size — the 16px default or whatever your design system sets. Rems keep typography and spacing accessible (users who scale their base font size get proportional layouts), and this converter handles the whole stylesheet\'s worth of values in one paste.',
    faqs: [
      { q: 'What root font size should I assume?', a: 'Browsers default to 16px, but users and design systems can change it. The tool lets you set the root explicitly — converting against the real root of your project beats assuming the default.' },
      { q: 'Why prefer rem over px at all?', a: 'Accessibility and consistency: rem values scale when a user raises their base font size, while px stays fixed. Browsers also enforce minimum font sizes, which px-based layouts handle badly.' },
      { q: 'Does it convert both directions in one go?', a: 'Yes — paste a list and see px and rem side by side. Ideal when migrating a legacy px stylesheet to rem incrementally.' },
    ],
  },

  '/text-replacer': {
    intro: 'Find and replace across text in bulk, with regex and case-insensitive support — handy for logs, SQL and config fragments.',
    steps: [
      'Paste the original text into the source field',
      'Enter what to find and what to replace it with (leaving it empty deletes the matches)',
      'Tick "use regular expression" for regex; tick "ignore case" for case-insensitive matching',
      'Check the replacement count first to confirm the number of hits, then copy the result',
    ],
    notes: [
      'An invalid pattern makes the page report an invalid regular expression rather than producing a wrong result',
      'Without regex mode, symbols such as . * ( ) in the search field are treated as literal characters',
      '$1 and $& in the replacement text are not treated as capture group references and are written literally',
    ],
    example: { label: 'Fill in sample text', text: 'name=Alice; name=Bob; name=Carol' },
    about: 'Batch find-and-replace with plain or regular-expression matching, optional case-insensitivity and a match counter so you know exactly how many substitutions happened. For renaming repeated tokens across a config, normalising log lines, or any edit that would take fifty manual replaces.',
    faqs: [
      { q: 'Plain text or regex mode — which should I use?', a: 'Plain for literal strings (it treats . and * as themselves); regex when you need patterns, anchors or capture groups. The match counter is the fastest way to sanity-check that the pattern hits exactly what you expect.' },
      { q: 'Why does case-insensitive matching still surprise me?', a: 'Because it also matches variants you did not intend — "ID", "id" and "Id" all match "id". Use it deliberately, and check the counter before pasting the result anywhere.' },
      { q: 'Can I reference the matched text in the replacement?', a: 'In regex mode, capture groups in the pattern can be reused in the replacement (e.g. reordering "Last, First" to "First Last"). Plain mode replaces with a literal string only.' },
    ],
  },

  '/json-to-get-params': {
    intro: 'Convert between JSON and URL query parameters: flatten nested objects and arrays into percent-encoded bracket notation, or rebuild JSON from a query string or full URL.',
    steps: ['Choose the direction: JSON → GET params or GET params → JSON', 'Paste the JSON or the query string', 'Copy the converted result'],
    notes: [
      'Nested object keys and array indices use bracket notation, e.g. a nested path such as a[b][0] is percent-encoded in the generated URL',
      'Null values, empty arrays and empty objects are emitted as empty values; converting back cannot distinguish these from empty strings',
      'Repeated query keys are assigned in order, so later values can replace earlier scalar values',
    ],
    example: { label: 'Fill in sample JSON', text: '{"a":1,"b":{"c":2},"list":[1,2]}' },
    about: 'HTML forms and many server frameworks encode structured data in query strings using bracket notation. This tool flattens nested JSON objects and arrays into key-value pairs, percent-encoding both keys (including bracket characters) and values with encodeURIComponent. For example, a logical path such as a[b][0] is emitted with its brackets encoded for URL use. It also accepts a query string or full URL and decodes the parameters back into a nested JSON structure. This is useful when moving structured data between a JSON payload and query-string conventions used by web frameworks.',
    faqs: [
      { q: 'How is nesting expressed in the query string?', a: 'Nested object properties and array indices use bracket notation. For example, a logical path a[b][0]=1 represents the first item in the nested array. In the generated output, the key is percent-encoded (including the square brackets), as are values that need encoding.' },
      { q: 'What happens to null or empty values?', a: 'Null values, empty arrays and empty objects are emitted as an empty value (key=). When converted back, that becomes an empty string, so the original distinction between null, an empty array, an empty object and an empty string is not preserved.' },
      { q: 'Does the tool encode the output for use in a URL?', a: 'Yes. It applies encodeURIComponent to both each key and each value. That means square brackets in nested keys are percent-encoded too (for example, [ becomes %5B and ] becomes %5D). The reverse direction decodes percent escapes and treats + as a space.' },
    ],
  },

  '/json-to-code': {
    intro: 'Turns a JSON sample into entity class definitions for TypeScript / C# / Java / Go, sparing you from hand-writing fields off an API response.',
    steps: ['Enter the root class name — the name of the generated top-level type', 'Choose the target language', 'Paste a JSON object or array of objects', 'Copy the generated code'],
    notes: [
      'Field types are inferred from the sample values, not read from a schema',
      'Fields that are null in the sample cannot be typed and fall back to the language\'s generic type',
      'Providing a few realistic records (especially several array elements) yields a more complete field set',
      'The output is only a starting point — review field names and nullability against your own domain',
    ],
    about: 'When an API returns JSON but your codebase is statically typed, the first tedious step is writing a class or interface that mirrors the response. This tool reads a JSON sample and generates that scaffolding for you in TypeScript, C#, Java or Go: each object becomes a class with typed fields, nested objects become nested types, and arrays become lists or slices. Types are inferred from the actual values you paste — a number becomes the appropriate numeric type, a string stays a string — so a good sample with a few representative records produces a far more accurate starting point than an empty schema guess.',
    example: { label: 'Fill in a sample JSON', text: '{\n  "id": 1,\n  "name": "Alice",\n  "email": "alice@example.com",\n  "active": true\n}' },
    faqs: [
      { q: 'How are field types decided?', a: 'From the sample values, not a schema. A numeric value becomes the appropriate numeric type (the tool picks int/long/double per language), a string stays a string, and a boolean becomes bool. Mixed types across records are widened to the common supertype.' },
      { q: 'What if a field is null in my sample?', a: 'A null value carries no type information, so the field falls back to the language\'s generic/any type (object in C#, interface{} in Go, any in TypeScript). To type it correctly, include at least one record where that field has a concrete value.' },
      { q: 'Will the generated code match my API exactly?', a: 'No. It is a starting point derived from one sample, so field names follow the JSON keys and nullability is guessed. Review the names, make fields nullable where the API can omit them, and add validation — the generator removes the boilerplate, it does not replace your domain knowledge.' },
    ],
  },

  '/unit-converter': {
    intro: 'Convert values across fourteen measurement categories, from length and mass to force, energy, density and temperature. Data storage keeps SI decimal units (kB, MB, GB) separate from IEC binary units (KiB, MiB, GiB).',
    steps: [
      'Choose a measurement category.',
      'Enter the value you want to convert.',
      'Choose the source unit. The source unit is marked in the results so you can distinguish the input from converted values.',
      'Read equivalent values for every supported unit in the category.',
      'Use the copy control to copy the complete conversion summary with symbols and unit names.',
    ],
    notes: [
      'The data-storage reference is the byte (B): 1 B = 8 bit. SI prefixes are decimal (1 kB = 1,000 B; 1 MB = 1,000,000 B); IEC prefixes are binary (1 KiB = 1,024 B; 1 MiB = 1,048,576 B).',
      'Mass and force are different physical quantities. Kilograms and pounds in the Mass category measure mass; newtons, kilogram-force and pound-force in the Force category measure force. Weight is a gravitational force, not another name for mass.',
      'Temperature uses affine formulas with offsets, not a shared multiplication factor. For example, 0 °C = 32 °F = 273.15 K.',
      'Time uses fixed durations for clarity: one month is 30 days and one year is 365 days. It does not model calendar months or leap years.',
      'Mach is an approximate speed ratio using 340.29 m/s as the reference speed of sound. Actual sound speed changes with temperature and the medium.',
      'Traditional Chinese units use the modern mainland definitions represented in this tool: 1 市斤 = 500 g, 1 市两 = 50 g, 1 市亩 ≈ 666.6667 m².',
    ],
    example: { label: 'Fill in 100', text: '100' },
    about: 'A unit converter is useful only when the symbol and its definition agree. This tool uses one reference unit for each linear category and converts through that reference, while temperature is handled separately because its scales include offsets. The categories distinguish mass from force and state the fixed time conventions so each result has a defined meaning. Digital storage is especially easy to misread: storage vendors use decimal SI units, while some operating systems display binary IEC units. Both systems are labelled explicitly rather than treating MB and MiB as interchangeable.',
    articleOnlySections: [
      {
        title: 'SI decimal and IEC binary storage units',
        text: 'The byte (B) is the reference unit. SI prefixes are powers of 1,000: 1 kB = 1,000 B, 1 MB = 1,000,000 B and 1 GB = 1,000,000,000 B. IEC prefixes are powers of 1,024: 1 KiB = 1,024 B, 1 MiB = 1,048,576 B and 1 GiB = 1,073,741,824 B. The symbols are not interchangeable. For example, 1 MiB is 1.048576 MB, while 1 MB is about 0.953674 MiB.',
      },
      {
        title: 'Mass, force and weight are not synonyms',
        text: 'Mass is measured here in kilograms, grams, pounds and related mass units. Force is measured in newtons and units such as kilogram-force (kgf) or pound-force (lbf). Weight is the gravitational force acting on a mass, so its value depends on the local gravitational field. Do not convert kilograms directly to newtons as if they represented the same physical dimension.',
      },
      {
        title: 'Why temperature needs a different formula',
        text: 'Celsius, Fahrenheit and Kelvin scales differ by both scale and offset. Converting through Celsius uses °F = (°C × 9/5) + 32 and K = °C + 273.15. This is an affine conversion, not a simple factor ratio. Treating temperature like length or mass would therefore produce incorrect results.',
      },
      {
        title: 'Understand approximation and fixed conventions',
        text: 'A calendar month has a variable number of days, so this converter deliberately uses 30 days per month and 365 days per year. The Mach factor uses an approximate reference sound speed of 340.29 m/s; actual sound speed depends on temperature and the medium. Some derived factors are rounded to a practical number of significant digits. Display precision does not imply that every physical measurement is exact.',
      },
    ],
    faqs: [
      { q: 'What is the difference between MB and MiB?', a: 'MB is decimal: 1 MB = 1,000,000 B. MiB is binary: 1 MiB = 1,048,576 B. The converter keeps the symbols and factors separate.' },
      { q: 'Is a kilogram the same kind of unit as a newton?', a: 'No. A kilogram measures mass; a newton measures force. Weight is a force caused by gravity, so it depends on gravitational acceleration. Use the Mass and Force categories separately.' },
      { q: 'Why does one month equal 30 days here?', a: 'A calendar month can have 28 to 31 days. The converter uses a fixed 30-day month and a 365-day year to make the assumptions explicit and repeatable.' },
      { q: 'Are all conversion factors exact?', a: 'Some definitions are exact by convention, while derived or customary factors may be rounded. The displayed twelve-significant-digit limit is a presentation choice rather than a measurement-accuracy guarantee.' },
    ],
  },
  '/ascii-table': {
    intro: 'A reference for the standard ASCII table (0–127), listing the character alongside its decimal, hexadecimal, octal and binary forms, with a short description.',
    steps: ['Type a character (e.g. A) or a code value (e.g. 65, 0x41) in the search box', 'The list filters live', 'Compare against the bases listed for each row'],
    notes: ['Search matches the character, the description, and the decimal and hexadecimal values'],
    example: { label: 'Fill in a sample query', text: 'A' },
    about: 'The standard ASCII table from 0 to 127 with decimal, hexadecimal, octal and binary values side by side, searchable by character or by code. The quickest way to resolve "what is the hex for newline" or "which character is 0x7F" without opening a full Unicode reference.',
    faqs: [
      { q: 'Why does the table stop at 127?', a: 'Classic ASCII defines 128 codes (0–127). Values 128–255 belong to extended encodings like Latin-1, which vary by convention — for those, use the Unicode tool instead.' },
      { q: 'Which codes are the invisible control characters?', a: '0–31 plus 127 (DEL). They predate screens — BEL, CR, LF and TAB are the ones you still meet daily in logs and file formats.' },
      { q: 'What is the difference between 0x30 and the digit 0?', a: 'The character "0" has code 48 (0x30); the byte value 0 is the NUL terminator. Confusing the two is a classic C-string bug, which is exactly why this table shows both views at once.' },
    ],
  },

  '/http-headers': {
    intro: 'Paste raw HTTP response headers or import a local HAR 1.2 or plain-text capture to check security-policy coverage, cookie flags, CORS configuration, caching and indexing hints. Files are processed in this browser tab and are never uploaded.',
    steps: [
      'Capture the response headers for the page you want to inspect. For a GET response, run curl -sS -D - -o /dev/null https://example.com/; in DevTools, open Network, select the document request and copy Response Headers. You can also export a HAR 1.2 capture from the Network panel.',
      'Import a .har file or a plain-text .txt response-header capture using the file picker or drop zone. HAR files can contain multiple requests; select the response you want to inspect. The file limit is 10 MiB.',
      'For a manual check, paste the raw response block including the HTTP status line. Repeated Set-Cookie lines are supported.',
      'Review the coverage checks, CSP directives, cookie findings and any CORS or X-Robots-Tag warnings.',
      'Choose Nginx, Apache, Caddy, Vercel or Cloudflare Pages to copy a configuration snippet for clearly missing, low-context headers.',
      'Test any proposed policy on staging first. The analyzer does not change your server configuration.',
    ],
    notes: [
      'This page analyzes pasted headers or a local capture; it does not fetch a URL or inspect TLS, application code or server-side behavior.',
      'HAR files can contain cookies, authorization values and personal information. Review a capture before importing it, do not share it publicly, and keep exports under 10 MiB.',
      'The importer extracts response status and response headers for analysis. Request headers and response bodies are not displayed or sent to a server.',
      'Generated configuration only adds clearly missing, low-context headers such as X-Content-Type-Options, Referrer-Policy and HSTS. It does not invent CSP, CORS, frame, Permissions-Policy or cookie rules that depend on your application.',
      'The score is a weighted header-coverage checklist, not an OWASP rating, penetration test or guarantee of application security.',
      'Send HSTS only over HTTPS. Confirm all covered subdomains support HTTPS before adding includeSubDomains; do not enable preload by default.',
      'CSP and cross-origin isolation policies can break scripts, embeds or third-party assets. Start CSP with report-only and test policy changes before enforcing them.',
    ],
    example: {
      label: 'Fill in a sample response',
      text: 'HTTP/2 200 OK\nstrict-transport-security: max-age=31536000\nx-content-type-options: nosniff\nset-cookie: session=abc; Secure; HttpOnly; SameSite=Lax',
    },
    about: 'HTTP response headers are metadata a server sends with a response. They influence browser security controls, content handling, caching, cross-origin access and sometimes search indexing. A header reference explains what each field means; an analyzer answers the next practical question: which controls are present in this captured response, which are weak or missing, and what should be checked next? This tool parses the response locally and shows its scoring rules instead of claiming that a single grade proves a site is secure.',
    articleOnlySections: [
      {
        title: 'How to capture and import a HAR file safely',
        text: 'Open your browser DevTools, select Network, reproduce the page load you want to inspect, then export the request list as a HAR file. HAR exports may include cookies or authorization values, so review the capture before sharing it. Import the file with the local file picker or drop it onto the analyzer; no upload is made. If the file contains several requests, choose the exact document or API response from the selector. The importer reads the response status and headers needed for the report; it does not display or transmit request headers or response bodies.',
      },
      {
        title: 'How the server configuration snippets are scoped',
        text: 'The generator can format missing X-Content-Type-Options, Referrer-Policy and HSTS values for Nginx, Apache, Caddy, Vercel and Cloudflare Pages. It adds only headers identified as missing and leaves present values untouched. HSTS is shown with an HTTPS warning and without includeSubDomains or preload. CSP, CORS, frame, Permissions-Policy and cookie settings are not generated automatically because their safe values depend on allowed origins, embeds, APIs and authentication behavior. Review every snippet and test it in staging before deployment.',
      },
      {
        title: 'How to capture the headers for the actual page response',
        text: 'A HEAD request from curl -I is useful for a quick check, but some servers or application routes respond differently to HEAD and GET. To inspect a GET response without printing its body, run curl -sS -D - -o /dev/null https://example.com/. Add -L to follow redirects; the command prints each response block, and this analyzer scores the final block. In browser DevTools, open Network, select the document request, then copy the raw Response Headers. Capture the document response rather than an unrelated image, script or API request when checking page-level indexing or security policy.',
      },
    ],
    faqs: [
      { q: 'Does the analyzer upload my HAR file or pasted headers?', a: 'No. HAR and text files are read and parsed locally in this browser tab. The report uses response status and headers only; the file, request headers and response bodies are not sent to DigDevBox or added to analytics. HAR files may contain cookies or tokens, so review them before importing.' },
      { q: 'How do I choose one response from a HAR capture?', a: 'Import the HAR file, then use the response selector to choose the exact request and status you want to inspect. This is useful when one capture contains a document request, API calls, redirects and static assets.' },
      { q: 'Can the tool scan a URL directly?', a: 'No. A browser page cannot freely read another origin’s response headers because of the same-origin and CORS security model. Paste headers captured with curl or DevTools, or import a HAR; this also works for private staging responses that are not publicly reachable.' },
      { q: 'Which server configuration formats can I copy?', a: 'The generator supports Nginx, Apache, Caddy, Vercel vercel.json and Cloudflare Pages _headers. It emits only selected low-context additions for missing headers and does not generate app-specific CSP, CORS or cookie policy.' },
      { q: 'Does an A grade mean my site is secure?', a: 'No. The score measures only the presence and selected characteristics of response headers. It does not test application code, authentication, dependencies, TLS configuration, server-side access control or vulnerabilities.' },
      { q: 'Should every site enable COEP, COOP and CORP?', a: 'No. These policies are useful for particular cross-origin isolation and resource-protection needs, but can block embeds and third-party resources. Enable them only when the application requires them and after compatibility testing.' },
      { q: 'Should I copy the suggested HSTS or CSP values directly?', a: 'No. HSTS can affect every subdomain when includeSubDomains is used, and CSP must match the resources an application really loads. Test changes on staging; begin CSP in report-only mode and review violations before enforcement.' },
    ],
  },

  '/linux-commands': {
    intro: 'A reference for common Linux commands covering files, text processing, processes and networking, each with an example you can adapt directly.',
    steps: ['Type a command (e.g. grep) or a scenario keyword (e.g. port, disk) in the search box', 'The list filters live', 'Adapt each example to your own paths and arguments'],
    notes: ['Search matches the command name, the description and the example command'],
    about: 'Most Linux knowledge is not syntax — it is remembering which of the hundred tools applies and which flags it takes. This reference groups the everyday commands by scenario (files and directories, text processing, processes, networking, permissions) and shows each one with a working example you can adapt, so looking up "how do I find what is listening on a port" lands you on ss with the right flags instead of a man page. The search box filters the list live and matches the command name, the description and the example command, which makes it work both ways: type grep when you know the tool, type port or disk when you only know the goal. Every entry is a starting point to adapt to your own paths and arguments — the reference teaches the pattern, not just the incantation.',
    faqs: [
      { q: 'Does the search match anything besides command names?', a: 'Yes. It matches the command name, the scenario description and the example command text. That means searching port finds ss -tlnp and lsof -i, and searching disk finds df and du, even when the command name itself contains neither word.' },
      { q: 'Are the examples safe to run as-is?', a: 'They are written to be read first, run second. Most are harmless, but some (like chmod or kill examples) contain placeholder arguments you should replace with your own values. The list adapts each example to your paths and arguments rather than pasting blindly.' },
      { q: 'Why is a command I know missing from the list?', a: 'The list covers the commands that come up in day-to-day server and shell work, curated rather than exhaustive. If a whole area feels missing, the scenario categories above the list are the intended navigation; for niche flags, the man page of the closest related command usually cross-references it.' },
    ],
    example: { label: 'Fill in a sample query', text: 'grep' },
  },

  '/whois-lookup': {
    intro: 'Looks up domain registration details: registrar, registration and expiry dates, and domain status. The data comes from RDAP, the official successor to WHOIS.',
    steps: ['Enter the domain (pasting a full URL works — only the host name is used)', 'Click lookup WHOIS or press enter', 'Copy the registration details'],
    notes: [
      'The lookup is made by this site\'s server-side endpoint, so it requires the site to be deployed; local development requests will fail',
      'The registration data is returned as the endpoint provides it; different suffixes (.com / .cn / .io …) vary in detail and may not all include an expiry date',
    ],
    example: { label: 'Fill in a sample domain', text: 'example.com' },
    about: 'Look up registration data for a domain — registrar, creation and expiry dates, status codes and nameservers — using RDAP, the official successor to classic WHOIS. RDAP returns structured, machine-readable responses instead of free-form text, so the results are consistent and easy to scan.',
    faqs: [
      { q: 'How is RDAP different from WHOIS?', a: 'Both answer the same questions, but RDAP uses standardised HTTP+JSON endpoints run by registries, replacing the fragmented plain-text WHOIS protocol. This tool speaks RDAP only, which keeps parsing reliable.' },
      { q: 'Why can some domains not be looked up?', a: 'RDAP coverage is still growing: some country-code registries do not yet expose an RDAP server, in which case the lookup fails even though the domain exists.' },
      { q: 'Why do I no longer see the owner\'s name and address?', a: 'GDPR and similar rules made registries redact personal contact data. You still get registrar, dates and status — the operational facts — but not private individuals\' details.' },
    ],
  },

  '/http-status-checker': {
    intro: 'Checks a public URL from DigDevBox\'s Cloudflare edge and shows each received redirect response, the final status and selected headers.',
    steps: [
      'Enter a public URL. HTTPS is assumed when no scheme is supplied.',
      'Choose Check URL or press Enter.',
      'Read the final upstream HTTP status separately from whether the edge lookup succeeded. A 404 or 500 is still a received response.',
      'Review the redirect trace for each response status, the method actually used and the time to receive that hop. The Edge check time covers target validation and waiting for response headers across the full trace.',
    ],
    notes: [
      'Requests originate at DigDevBox\'s Cloudflare edge with the DigDevBox/1.0 user agent, Accept: */* and no browser cookies. Results can differ from a browser or local curl because of region, firewall, user-agent and cache behavior.',
      'The checker sends HEAD first and retries with GET only if HEAD fails before a response. A returned 405 is kept as the upstream status. Each received response is listed; a redirect loop stops before requesting a repeated URL, and the fourth redirect response is shown but not followed after three redirects have been followed.',
      'Edge check time measures the edge operation through response headers, including destination revalidation and network waits. It is not browser page-load time or a separate DNS/TLS measurement. The response body is not downloaded.',
      'Response headers shown belong to the last received hop. Set-Cookie is omitted, and at most 60 response headers are returned.',
      'The endpoint is available after deployment to Cloudflare Pages; local Vite development does not provide the /api/webstatus function.',
    ],
    example: { label: 'Fill in a sample URL', text: 'example.com' },
    about: 'Check a public URL from DigDevBox\'s Cloudflare edge and inspect the response path. The trace shows each received status, the method used (HEAD or GET), the next Location target and the time to receive the response headers. Edge check time includes target validation and network waits; it is not browser page-load time and the response body is not downloaded. The tool distinguishes an upstream 404 or 500 from a failed lookup and shows the final received response headers.',
    faqs: [
      { q: 'Why does the result differ from my browser or curl?', a: 'This request comes from DigDevBox\'s Cloudflare edge, uses the DigDevBox/1.0 user agent and Accept: */*, and does not send your browser cookies or cache. Region, firewall rules, user-agent handling and your local network can all change the response. It is not a guarantee of what a crawler or every visitor sees.' },
      { q: 'The site loads for me but returns 403 here — why?', a: 'A 403 is the response received from this Cloudflare edge request. A firewall may treat a datacenter source IP, this user agent or this region differently from your browser. It does not prove that the site is unavailable to every visitor.' },
      { q: 'Does the checker show every redirect?', a: 'Yes. It records each response received, up to three followed redirects. A repeated URL stops the trace before that URL is requested again. If another redirect remains after three redirects have been followed, the last Location is shown but not followed.' },
      { q: 'What does Edge check time measure?', a: 'It measures the edge operation from target validation until response headers arrive across the trace. It includes redirect-hop network waits; it is not the time for a browser to download or render the page, and the body is not downloaded.' },
    ],
    relatedNotes: [
      {
        slug: 'http-status-codes-guide',
        title: 'HTTP Status Codes Guide: 2xx, 3xx, 4xx, 5xx and How to Respond',
        description: 'What each HTTP status class means, why 301 and 302 behave differently, and how to handle 429 rate limiting and 503 outages on both sides of the request.',
        url: 'https://notes.digdevbox.com/posts/http-status-codes-guide',
        tag: 'HTTP',
      },
    ],
  },

  '/today-in-history': {
    intro: 'Lists events that happened on this day in history, loading today\'s content automatically when the page opens.',
    steps: ['The page loads automatically when opened', 'Click reload to fetch it again'],
    notes: ['The data comes from this site\'s server-side endpoint, so the site must be deployed; local development will fail to load'],
    about: 'See what happened on today\'s date in years past — events load automatically when the page opens, fetched live from the DigDevBox API. A small daily-knowledge ritual: open it with your morning coffee, or use it as an icebreaker source for standups and classrooms.',
    faqs: [
      { q: 'Where does the event data come from?', a: 'From a curated historical-events dataset served through the site\'s own API, so the page shows fresh, structured entries rather than a static list frozen at build time.' },
      { q: 'Why do events not cover every year evenly?', a: 'Coverage reflects the source dataset\'s editorial depth — modern and Western-centric events are denser. Treat it as a browsing delight, not a complete historical index.' },
      { q: 'Does the page need a network connection?', a: 'Yes — events are fetched live when the page opens. If the request fails, the page tells you rather than showing stale data.' },
    ],
  },
  '/redirect-generator': {
    intro: 'Map old URLs to replacement destinations and generate bulk redirects for Apache, Nginx, Cloudflare, Netlify or Vercel. The validator checks your submitted mapping list before export.',
    steps: [
      'Paste a two-column CSV or tab-separated list with the old URL first and the destination second. You can also enter one old URL -> new URL pair per line, or import a CSV/TSV file.',
      'Choose the response status. Use 301 or 308 for a permanent move, and 302 or 307 for a temporary redirect.',
      'Choose Apache .htaccess, an Nginx server block, Cloudflare Bulk Redirect CSV, Netlify _redirects or Vercel vercel.json. Cloudflare requires a site origin when your mappings use relative paths.',
      'For Cloudflare, choose whether to include subdomains, match paths below each source and preserve the unmatched path suffix. Preserving the suffix requires subpath matching.',
      'Review duplicate sources, invalid paths, self-redirects, loops and redirect-chain warnings. Fix rows marked as errors before exporting.',
      'Copy the generated rules or download the file, then test the configuration on a staging host before deploying it.',
    ],
    notes: [
      'The analyzer only checks mappings you provide. It does not send requests, verify that destinations return HTTP 200, or inspect redirects already configured on your server.',
      'Chain detection is limited to paths in the current input. A destination that is redirected by a rule outside this list cannot be detected here.',
      'Cloudflare Bulk Redirect CSV has seven columns and no header row. Source URLs omit the scheme so a mapping can match both HTTP and HTTPS. Include-subdomains, subpath-matching and preserve-path-suffix are explicit options; preserving the suffix only applies when subpath matching is enabled.',
      'Netlify uses a plain-text _redirects file with one source, destination and status per line. Netlify documents 301 as the default and 302 as the temporary alternative, and explicitly notes that 307 is unsupported. This generator deliberately limits its Netlify export to 301 and 302; choose another format if you need 307 or 308. The downloaded text file must be renamed exactly to _redirects in the publish directory.',
      'Vercel output is a vercel.json redirects array with source, destination and statusCode fields. Preserve query parameters is included only when selected. Review exact paths and routing interactions in your project before deploying.',
      'Changing a permanent redirect after search engines and visitors have seen it can take time to be reflected. Keep mappings stable and avoid redirect chains where possible.',
    ],
    example: {
      label: 'Load a redirect mapping sample',
      text: 'Source URL,Target URL\n/old-product,https://example.com/products/new-product\n/legacy-guide,/guides/current-guide\n/sale,/offers',
    },
    about: 'A redirect map connects an old URL to the page that replaces it. It is commonly used during site redesigns, URL restructuring, content consolidation and domain migrations. This tool turns a batch of source and destination pairs into exact-path rules for Apache mod_alias, Nginx, Cloudflare Bulk Redirect CSV, Netlify _redirects or Vercel vercel.json. Before export it checks the submitted mappings for malformed URLs, duplicate sources, self-redirects, loops and avoidable chains. All parsing and generation run in the browser; your mapping list is not uploaded.',
    articleOnlySections: [
      {
        title: 'Choose a redirect format that matches your host',
        text: 'Apache mod_alias and Nginx server blocks produce exact-path server rules. Cloudflare Bulk Redirect CSV is a seven-column import format with explicit host and path matching options. Netlify uses a plain-text _redirects file and supports 301 or 302 in that format. Vercel reads a redirects array from vercel.json, where each entry has a source, destination and statusCode. These formats are not interchangeable: place the output in the correct project or server configuration location and verify how your host handles existing files and routes.',
      },
      {
        title: 'Configure Cloudflare matching without broadening rules by accident',
        text: 'Include subdomains expands the hostnames that a source mapping can match. Subpath matching also catches requests below the source path. Preserve path suffix forwards the remaining unmatched path segments to the destination, and only applies when subpath matching is enabled. Keep these options disabled unless the migration plan intentionally needs the broader match; test representative URLs before importing a large list.',
      },
      {
        title: 'Avoid redirect chains during a site migration',
        text: 'Point each old URL directly to its final destination rather than sending visitors through several intermediate URLs. Update internal links, canonical references and XML sitemaps to use the destination URL instead of relying on redirects forever. A generated mapping list can reveal chains and loops inside the rows you submit, but it cannot discover rules that live in a CDN, application router or another server configuration.',
      },
      {
        title: 'Build a complete source-to-destination inventory',
        text: 'Export the URLs that are actually receiving traffic or links before changing the site structure. Group them by page purpose, locale, product or content category, then assign one relevant final destination to every source that should remain useful. Separate removed pages with no replacement from pages that have moved, because a redirect is not always the right response for permanently retired content. Resolve duplicate source paths and conflicting destinations before generating production rules.',
      },
      {
        title: 'Choose a destination that preserves the original intent',
        text: 'A redirect should take a visitor to the page that best replaces the old resource, not simply to the nearest category or the home page. Google Search Central warns that redirecting many unrelated URLs to one page can confuse users and may be treated as a soft 404. When several pages have genuinely been consolidated into one useful resource, a shared destination can be appropriate. Review the destination content and its status code before approving each mapping.',
      },
      {
        title: 'Select status codes with HTTP method behavior in mind',
        text: 'Use a permanent status such as 301 or 308 when the resource has moved for good, and a temporary status such as 302 or 307 when the original location may return. The 307 and 308 codes explicitly preserve the request method, while user agents may change a POST request to GET after a 301 or 302 response. For endpoints that accept form submissions or other non-GET requests, choose the method-preserving code deliberately and test the behavior with the actual client. Do not use a permanent redirect as a temporary experiment because browsers and intermediaries may cache it.',
      },
      {
        title: 'Review host matching, path suffixes and query strings',
        text: 'A rule that matches a whole host or a broad path can affect more URLs than the migration team intended. Start with exact source paths, then enable subdomain or subpath matching only when the source inventory requires it. Decide explicitly whether query parameters should be carried to the destination; campaign tags, search filters and application parameters can have different requirements. When preserving a path suffix, verify several nested examples so that the appended destination path is correct rather than duplicated.',
      },
      {
        title: 'Test a representative migration matrix before rollout',
        text: 'Test more than the single example shown in the generator. Include the canonical host, alternate hostnames, HTTP and HTTPS variants, trailing-slash variants, nested paths, query strings, and every status code used by the mapping. Check both the response status and the Location header, then follow the chain to confirm that the final page returns the expected content. Test method-preserving redirects with a non-GET request in a staging environment before switching production traffic.',
      },
      {
        title: 'Update canonical URLs, internal links and sitemaps',
        text: 'After the redirects are active, make the destination page self-canonical and update internal links so visitors do not need to pass through an old URL. Refresh hreflang references when localized pages move, and make the XML sitemap list the new canonical URLs rather than redirecting source URLs. Submit the updated sitemap in Search Console and inspect representative source and destination URLs for indexing or crawl errors. These steps help search engines discover the new locations instead of depending on redirects as the only discovery path.',
      },
      {
        title: 'Monitor the migration and retain redirects',
        text: 'Keep a dated copy of the source mapping and the deployed configuration so unexpected changes can be traced or rolled back. After launch, monitor server logs, analytics landing pages, Search Console coverage and destination errors for old URLs that still receive meaningful visits. Fix redirect loops, unexpected 404 responses and destinations that have become irrelevant as soon as they appear. Google Search Central recommends keeping redirects in place for as long as possible and generally for at least one year after a site move.',
      },
    ],
    faqs: [
      { q: 'What input formats does the redirect generator accept?', a: 'Paste comma-separated CSV, tab-separated pairs or one “old URL -> new URL” mapping per line. You can also import a CSV or TSV file. CSV headers such as Source URL and Target URL are recognized.' },
      { q: 'Which platforms and output formats are supported?', a: 'The generator exports Apache .htaccess RedirectMatch rules, Nginx exact-match locations, seven-column Cloudflare Bulk Redirect CSV, Netlify _redirects lines and a Vercel vercel.json redirects array.' },
      { q: 'Which status code should I choose: 301, 302, 307 or 308?', a: 'Choose 301 or 308 for a permanent move and 302 or 307 for a temporary one. The 307 and 308 codes preserve the request method; use them when that distinction matters to your application. This generator limits Netlify _redirects output to 301 and 302; choose Apache, Nginx, Cloudflare or Vercel output when you need 307 or 308.' },
      { q: 'How do the Cloudflare subdomain and path options work?', a: 'Include subdomains lets a source mapping match subdomains. Subpath matching also matches URLs below the source path. Preserve path suffix forwards the remaining path segments to the destination and requires subpath matching. Keep broader matching disabled unless the migration requires it.' },
      { q: 'Does the tool check whether the new URL exists?', a: 'No. It validates URL syntax and relationships within the mapping list, but it does not make network requests or confirm that a destination responds successfully. Check target URLs separately before deployment.' },
      { q: 'How are redirect loops and chains detected?', a: 'The analyzer follows path-to-path mappings included in the current batch. It marks loops as errors and warns when one submitted destination continues through another submitted redirect. Rules outside the pasted list are not visible to the analyzer.' },
      { q: 'Does generating a 301 redirect guarantee better rankings?', a: 'No. A 301 is a technical migration signal, not a ranking guarantee. Use it when a page has permanently moved, point to the most relevant final destination and update internal links and sitemaps.' },
    ],
  },
};
