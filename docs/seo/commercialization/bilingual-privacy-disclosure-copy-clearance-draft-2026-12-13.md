# DigDevBox bilingual privacy-disclosure copy clearance package

> **Status: INTERNAL DRAFT ONLY — NOT APPROVED FOR PUBLICATION.** This document prepares coordinated EN/ZH wording from current repository source. It does not unfreeze S1′, authorize edits to About / FAQ / Privacy Policy, establish a legal conclusion, or change production behavior.

## 1. Purpose and decision

The current About page and site-wide FAQ make absolute statements that all tool inputs stay in the browser and are never stored. The current Privacy Policy says only one interface preference is stored and Google Analytics is not deployed. Those statements no longer match repository source.

The proposed wording below replaces those blanket promises with a more accurate explanation of:

- browser-local processing versus browser-local persistence;
- first-party Pages Function requests versus requests subsequently made to public data services or user-selected destinations;
- automatic first-party data retrieval versus a user-entered value leaving the browser;
- optional GA4 analytics versus AdSense advertising and its separate account-side consent configuration.

The drafts intentionally say **“examples include”**, not “the only exceptions”. The source audit did not inventory every network-capable route across all 121 tool entry directories. A complete route/data-flow inventory remains a release prerequisite before making exhaustive statements.

## 2. Release blockers — all must be cleared

1. **S1′ copy freeze:** obtain an explicit, recorded copy-clearance decision for this coordinated EN/ZH batch. This draft itself is not clearance.
2. **AdSense owner evidence:** confirm current Sites approval and ads.txt status per registered hostname; current Policy Center issues (including Regulatory / TCF); and Privacy & messaging / CMP configuration. The account-side state remains BLOCKED / UNKNOWN. Do not describe the GA4 analytics prompt as advertising consent.
3. **Network inventory:** inspect all active Main routes and shared services that make outbound requests. Confirm the examples below, check for omitted network-capable tools, and identify the relevant destination/retention behavior before publication.
4. **Data-retention verification:** re-check the API Debugger relay and hosting-provider wording against current implementation/configuration. Keep “not logged”, “not retained”, or similar claims only where the current deployed implementation and provider configuration support them.
5. **Bilingual and legal review:** review EN/ZH meaning, terminology, and the final Privacy Policy as one release. Do not update the Last updated date until the public copy is actually approved and published.

## 3. Source-backed fact matrix

| Area | Current source-backed behavior | Disclosure consequence |
|---|---|---|
| JSON Workspace | The json-workspace:pipeline-v1 key persists pipeline steps, inputs and parameters in browser localStorage. The UI says this state is not cloud-synced or encrypted. Share links and exports can include current inputs/settings; share-link data is reversible Base64URL encoding, not encryption. | Do not say all inputs are “not stored”. Warn against putting credentials or private production data into workspace state or share links. |
| API Debugger | Requests, environments, history, saved requests, assertions and scripts are stored in browser localStorage. The store source explicitly describes plaintext-at-rest credentials as a known boundary. Requests are sent through the first-party relay only when the user deliberately sends/runs them. | State that local persistence exists and is not a secure secrets vault. Distinguish local storage from the explicit request relay. |
| WHOIS | The entered domain is sent to /api/whois; the Pages Function queries RDAP infrastructure and can retrieve IANA's RDAP bootstrap data. | Describe the browser → first-party function → external RDAP path. Do not call it a direct browser-to-third-party-only request. |
| HTTP Status Checker | The entered URL is sent to /api/webstatus; the Pages Function requests the selected destination and follows/records redirects under its current implementation. | Explain that the URL leaves the browser and the destination host receives a request. |
| Today in History | The page automatically calls /api/today; the Pages Function serves a curated dataset bundled with the site. No user-entered value is sent by this feature. | Do not describe this as a typed-value upload or a third-party lookup. |
| Optional analytics | public/analytics-consent.js stores an analytics choice in browser localStorage; GA4 loads only after explicit analytics opt-in and emits page-view events. The consent UI says it does not read tool inputs, files or form values. Users can change/revoke the choice. | State this as optional analytics only. It is not proof of an advertising CMP or AdSense consent configuration. |
| Advertising | Main includes the AdSense loader and public/ads.txt includes the seller declaration. Those source files do not establish site approval, live ad serving, personalized-ad configuration or certified CMP status. | Keep approval, ad-serving and CMP claims conditional until owner-side evidence is recorded. |
| Hosting | Main is hosted on Cloudflare Pages. Hosting/network providers may process technical request information. | Avoid “we collect nothing” or absolute statements about all network metadata. |

### Source locations inspected

- locales/en.yml and locales/zh.yml — About copy; the current absolute local-only / no-storage statements.
- src/seo/site-faqs.ts — EN/ZH site FAQ privacy answers and their route examples.
- src/content/legal/privacy.en.md and src/content/legal/privacy.zh.md — stale one-preference and “Google Analytics not deployed” statements.
- src/tools/json-workspace/json-workspace.vue — localStorage workflow persistence and explicit warning that state is not cloud-synced or encrypted.
- src/tools/api-debugger/store.ts — saved request/history state and plaintext localStorage security boundary.
- functions/api/whois.js, functions/api/webstatus.js, functions/api/today.js — the distinct query and dataset request paths.
- public/analytics-consent.js and src/analytics-consent.test.ts — explicit optional analytics consent, page-view-only behavior, and revocation behavior.
- docs/seo/commercialization/privacy-data-handling-disclosure-audit-2026-12-13.md and adsense-public-disclosure-audit-2026-12-13.md — detailed source evidence and the remaining account-side gate.

## 4. Draft copy — About page

The following is a proposed replacement for the current absolute statements in the EN/ZH About page. Keep the existing project identity, free/no-account statement, upstream attribution and support boundary separate from this data-handling section.

### EN — proposed

**How your data is handled**

Many tools process data in your browser. Data handling varies by tool: some tools remember convenience inputs or save working state in this browser's local storage, while some features send data to a DigDevBox service or to a destination you choose. Browser local storage is not cloud sync, and DigDevBox does not add a separate encryption layer to values saved there. Do not store passwords, API keys or sensitive production data unless you have checked the specific tool's storage and request behavior.

Examples include:

- **JSON Workspace** saves workflow steps and inputs in this browser's local storage. Share links and exported state can include the current inputs and settings. A share link is encoded, not encrypted; anyone with the link may be able to read its contents.
- **API Debugger** keeps saved requests, environments and request history in this browser's local storage. Treat locally saved request data as browser-profile data, not as an encrypted secrets vault.
- **WHOIS lookup** sends the domain you enter to a DigDevBox endpoint, which queries public RDAP services and may use IANA's RDAP bootstrap data.
- **HTTP Status Checker** sends the URL you enter to a DigDevBox endpoint, which requests that destination. The destination website receives the resulting request.
- **Today in History** automatically requests a curated dataset from a DigDevBox endpoint; it does not send a value that you typed.

These are examples, not an exhaustive list of every tool's data path. Check the relevant tool page and the [Privacy Policy](/privacy/) before entering sensitive information.

### ZH — proposed

**你的数据如何处理**

许多工具会在你的浏览器中处理数据，但不同工具的数据处理方式并不完全相同：部分工具会记住便于下次使用的输入，或将工作状态保存在当前浏览器的本地存储中；部分功能则会把数据发送到 DigDevBox 服务，或发送到你指定的目标。本地存储不等于云端同步，DigDevBox 也不会为保存在其中的内容额外提供加密层。输入密码、API 密钥或敏感生产数据前，请先确认对应工具的存储和请求方式。

例如：

- **JSON Workspace** 会把工作流步骤和输入保存在当前浏览器的本地存储中。分享链接和导出的状态文件可能包含当前输入及步骤设置。分享链接只是编码，不是加密；获得链接的人可能读取其中的内容。
- **API Debugger** 会在当前浏览器的本地存储中保存请求、环境和请求历史。请把本地保存的请求数据视为浏览器配置文件中的数据，而不是加密的密钥保险库。
- **WHOIS 查询**会将你输入的域名发送到 DigDevBox 接口，再由该接口查询公共 RDAP 服务，并可能读取 IANA 的 RDAP 引导数据。
- **HTTP Status Checker** 会将你输入的网址发送到 DigDevBox 接口，由该接口请求对应目标网站；目标网站会收到这次请求。
- **历史上的今天**会自动请求 DigDevBox 接口提供的精选数据集，不会把你输入的某个值发送出去。

以上只是示例，并非所有工具数据路径的完整清单。输入敏感信息前，请查看对应工具页面和[隐私政策](/privacy/)。

## 5. Draft copy — site-wide FAQ

Replace only the existing EN/ZH answer to the question about whether pasted text, files or keys are sent to a server. Keep the FAQ count, route, structured-data ownership and bilingual parity unchanged.

### EN — proposed answer

Many tools process input in your browser, but storage and network behavior varies by tool. Some tools save working state or convenience values in this browser's local storage; that is not cloud sync, and values are not encrypted by DigDevBox. Other features send data to a DigDevBox endpoint or a destination you choose. For example, WHOIS sends the domain to our endpoint for an RDAP lookup, the HTTP Status Checker sends the URL to our endpoint so it can request that destination, and Today in History automatically retrieves a bundled dataset without sending a value you typed. JSON Workspace and API Debugger also retain browser-local working data. See the [Privacy Policy](/privacy/) and the individual tool notes before entering sensitive information.

### ZH — proposed answer

许多工具会在浏览器中处理输入，但不同工具的存储和联网方式并不相同。部分工具会把工作状态或便于下次使用的输入保存在当前浏览器的本地存储中；这不属于云端同步，DigDevBox 也不会为这些内容额外加密。部分功能会把数据发送到 DigDevBox 接口，或发送到你指定的目标。例如，WHOIS 会把域名发送到本站接口进行 RDAP 查询；HTTP Status Checker 会把网址发送到本站接口，再由接口请求对应目标；历史上的今天会自动读取本站打包的数据集，不会发送你输入的某个值。JSON Workspace 和 API Debugger 也会在浏览器本地保存工作数据。输入敏感信息前，请阅读[隐私政策](/privacy/)和对应工具的隐私说明。

## 6. Draft copy — Privacy Policy sections

These are replacement sections, not a complete policy. Keep the final document's jurisdictional/legal review, contact details, ad-vendor requirements and hosting-provider terms in the approved release process.

### EN — proposed sections

**Data processed in your browser**

Many tools perform their main calculation in your browser. This does not mean that every tool has identical storage or network behavior. Read the privacy note on the tool you are using, especially before entering credentials or sensitive production data.

**Information saved in browser storage**

Some tools save working state or convenience values in this browser's local storage. Examples include JSON Workspace pipeline state and API Debugger requests, environments and history. This data is stored in the browser profile rather than synchronized to a DigDevBox account or cloud workspace. The application does not provide a separate encryption layer for these saved values. Anyone who can access your browser profile may be able to access them. JSON Workspace share links and exported state may include input data; share-link encoding is not encryption.

**Requests to DigDevBox services and other destinations**

Some features send information to a DigDevBox Pages Function when you use them:

- WHOIS lookup sends the domain you entered to our endpoint. The endpoint queries public RDAP infrastructure and may retrieve IANA's RDAP bootstrap data.
- HTTP Status Checker sends the URL you entered to our endpoint, which makes a request to that destination. The destination host receives that request.
- Today in History automatically requests our endpoint for a curated dataset bundled with the service; it does not send a value you typed.
- API Debugger sends a request through the DigDevBox relay only when you explicitly choose Send or Run. The request is directed to the target you specify. Credentials included in a request may be sent to that target. Saved API Debugger state is stored locally in the browser as described above.

This list is a set of documented examples, not a complete inventory of every route or third-party dependency. The final published version must be reconciled with the completed source/data-flow inventory.

**Optional analytics**

The site offers optional Google Analytics 4 analytics. GA4 is loaded only after you explicitly accept analytics. The analytics flow records page views and is designed not to read tool inputs, files or form values. Your analytics choice is stored in this browser and can be changed or revoked through the site's analytics preferences. This analytics choice is separate from advertising consent and does not establish the site's AdSense CMP configuration.

**Advertising and hosting**

The site includes Google AdSense. Google and other advertising vendors may use cookies or similar technologies as described in their own policies and in the consent choices presented for your region. The site's actual AdSense approval, personalized-ad settings and certified CMP configuration must be verified against the current publisher-account settings before this section is approved for publication.

The site is hosted on Cloudflare Pages. Hosting and network infrastructure providers may process technical request information, such as IP address, User-Agent and request time, under their own service terms and privacy policies.

### ZH — proposed sections

**在浏览器中处理的数据**

许多工具会在浏览器中完成主要计算，但并不代表所有工具都采用相同的存储和联网方式。输入凭据或敏感生产数据前，请先阅读当前工具页面上的隐私说明。

**保存在浏览器本地的数据**

部分工具会把工作状态或便于下次使用的输入保存在当前浏览器的 localStorage 中。例如，JSON Workspace 会保存工作流状态，API Debugger 会保存请求、环境和历史记录。这些数据保存在浏览器配置文件中，不会同步到 DigDevBox 账号或云端工作区。应用不会为这些本地数据额外提供加密层。能够访问你浏览器配置文件的人可能也能访问这些数据。JSON Workspace 的分享链接和导出的状态文件可能包含输入内容；分享链接的编码不等于加密。

**发送到 DigDevBox 服务和其他目标的请求**

部分功能在使用时会向 DigDevBox Pages Function 发送信息：

- WHOIS 查询会将你输入的域名发送到本站接口。该接口会查询公共 RDAP 基础设施，并可能读取 IANA 的 RDAP 引导数据。
- HTTP Status Checker 会将你输入的网址发送到本站接口，由接口向对应目标发起请求；目标主机会收到这次请求。
- 历史上的今天会自动请求本站接口，读取随服务部署的精选数据集；它不会发送你输入的某个值。
- API Debugger 只有在你明确选择 Send 或 Run 后，才会通过 DigDevBox 中继发送请求。请求会发往你指定的目标；请求中包含的凭据可能会发送给该目标。API Debugger 保存的数据按上文所述保存在浏览器本地。

以上是已经记录的数据路径示例，并非所有路由或第三方依赖的完整清单。正式发布前，必须结合完整的源码和数据流清单再次核对。

**可选分析统计**

本站提供可选的 Google Analytics 4 分析统计。只有在你明确接受分析统计后，才会加载 GA4。该分析流程记录页面浏览事件，设计上不会读取工具输入、文件或表单值。你的分析统计选择保存在当前浏览器中，可以通过本站的分析统计偏好设置进行修改或撤回。分析统计选择与广告同意是两回事，也不能证明本站 AdSense CMP 的配置状态。

**广告与托管**

本站包含 Google AdSense。Google 和其他广告供应商可能按照其自身政策以及你所在地区显示的同意选项，使用 Cookie 或类似技术。正式批准本段文案前，必须根据当前发布商账号设置，核实 AdSense 审核状态、个性化广告设置和经过认证的 CMP 配置。

本站托管在 Cloudflare Pages。网站托管和网络基础设施服务商可能按照其服务条款和隐私政策，处理提供访问服务所需的技术请求信息，例如 IP 地址、User-Agent 和请求时间。

## 7. QA, release and SEO safeguards

Before any public-copy implementation:

- Complete the source/data-flow inventory and update this package if additional active request or persistence paths are found.
- Verify current API Debugger relay logging/retention and Cloudflare/analytics/ad configuration; remove any sentence that cannot be supported.
- Confirm owner-side AdSense Sites, ads.txt, Policy Center and Privacy & messaging / CMP evidence. Keep account-level and per-site states separate.
- Obtain explicit S1′ copy clearance for this exact EN/ZH scope.
- Update About, FAQ and Privacy Policy in one coordinated PR. Preserve all route URLs, titles, H1s, meta descriptions, canonical tags, robots directives, sitemap rows, and locale policy unless a separate approved decision says otherwise.
- Add narrow semantic regression coverage for bilingual parity and key facts (local storage, the known request paths, optional analytics, and the explicit distinction between analytics and advertising consent). Do not freeze every sentence or weaken existing title/copy-lock tests.
- Run the existing exact-head CI, Verify, Preview and affected Production acceptance gates. Do not treat a build or Preview as proof of AdSense approval, legal compliance, indexing, traffic or revenue.

## 8. Current disposition

- **Internal copy preparation:** completed in this document.
- **Public About / FAQ / Privacy Policy changes:** NOT AUTHORIZED; S1′ copy freeze remains in effect.
- **AdSense review / ad placement / CMP / consent changes:** NOT AUTHORIZED; owner-side account evidence remains missing.
- **New URLs / paid features / account / hosted storage / checkout:** not proposed by this package.
- **Traffic, GSC, GA4, Bing performance, ad performance and revenue:** not queried for this work.
- **Production deployment or configuration changes:** none.
