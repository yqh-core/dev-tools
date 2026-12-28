# DigDevBox Mainline execution checkpoint — 2026-12-19

## 最新权威执行续记 — 2026-12-28（P0-E 已合并；生产标记一致性门禁重新开放）

**唯一实施范围：DigDevBox Main**（`yqh-core/dev-tools` / `https://www.digdevbox.com/`）。其他站点只盘点，不启动代码或 SEO 批次。

### 当前 Main 与验收状态
- 本次文档同步基线：`8343a0a6d4d8e7dd60e44dfdb98e586b46a0d33c`（PR #666，文档同步；PR #666 合并后的 Main CI #52326779687 与 Verify #52326779848 均 SUCCESS；docs-only 分类正确跳过 Main 应用验证，本次无可部署应用变更）。
- 最新部署应用 revision：`6c43250d7fca1d8e32fd69d7a08ab0ea3e3fc64f`（PR #650 / P0-E）。
- PR #650 已合并：`/numeronym-generator/` 内部主关键词调整为 `numeronym generator`，不变更公开文案、title、URL、功能、canonical、Sitemap 或 S1′；精确 PR CI / Verify、合并后 Main CI / Verify 均通过。
- PR #652 已合并：主页视觉 E2E 的导航等待采用 `domcontentloaded`，保留内容、可见性、同意状态、主题、视口和截图断言。这是测试稳定性改进，不代表新的生产部署。
- #627 保持 CLOSED：Production homepage visual #50257338617 实际运行 8/8 PASS，截图/几何证据已归档。
- [Production Smoke #52322998482](https://github.com/yqh-core/dev-tools/actions/runs/52322998482) 在 `/http-headers/` 的跨 UA / 重复探测中返回旧、新两个 build marker，**失败且 fail-closed**；根因 UNKNOWN。Issue #622 已重新 OPEN。
- [Main-only crawl #52322998438](https://github.com/yqh-core/dev-tools/actions/runs/52322998438) 及下游 quality gate 全部 SUCCESS：260/260 HTTP 200、0 404、0 redirects；SEO 表 198 个 indexable HTML rows 均有 title、description、H1，2 个 noindex 页面为预期壳/legacy 路由。Brotli/security/phone/legacy 报告中的工具启发式按证据分类，未据此改设置或内容。详情见 [P0-E Production 证据记录](methodology/p0-e-production-crawl-and-marker-mismatch-2026-12-28.md)。
- PR #666 合并后的 Main CI #52326779687 与 Verify #52326779848 均 SUCCESS；Main 应用验证因 docs-only 分类按预期跳过，不代表新生产部署。

### 当前批次决策
- P0-E 代码批次完成；**Production marker acceptance 尚未完成**，当前唯一优先阻塞为 Issue #622。
- P0-F Regex Tester / Regex Memo 暂不进入代码实现；先闭环 marker gate，避免并行产品 WIP。#627 首页视觉验收已闭环，不是当前阻塞。
- PR #654 九站 weekly crawl 扩展仍开放但暂缓，不据此开始姐妹站工作；PR #655 不计入主站 SEO 批次。旧 PR #649 过时 P0-D 记录由本续记替代。
- 不重复触发昂贵的 Smoke / Crawl 来制造证据；只在有实质修复并进入可部署 Main 后，按现有门禁做一次验证。

### 六视频方法论与 Google 最新规则
严格继续使用已合并的六视频综合方法和 SKILL v1.0.4：先核实 SERP 任务意图，再看真实竞品产品页和用户反馈，核对本产品真实代码/数据流，作出 Keep / Fix / Differentiate / Do-not-build 决策，再实施和验收；不因关键词变体扩 URL 或生产薄页。
- 2026-12-17：JS 初始 HTML 与渲染后 canonical 应一致；如无法在初始 HTML 正确提供则不要输出矛盾 canonical。
- 2026-12-15：可索引页面不可在初始 HTML 先发 `noindex` 再依赖 JS 移除。
- 2026-12-07：Sitemap `lastmod` 用带时区的 W3C Datetime，仅在重要正文/结构化数据/重要链接变化时更新，不能使用构建日期冒充。
- 2026-12-02：AI 文档合并至 AI optimization guide，普通 SEO 基础仍适用；不做 `llms.txt`、AI-only schema、强制 chunking 或 query-fanout 页面。
- Google Search Central Community 仅作为补充讨论；Sitemap 有助发现 URL，但不保证抓取或收录。不得因此访问 GSC 或流量报表。

### 免费产品和后续商业化边界
所有用户工具保持免费、浏览器本地优先。主站闭环后再逐项评估透明 affiliate / 第三方 lead referral。Lead 必须单独主动提交，明确披露接收方、用途和必要字段，并可撤回；严禁出售/转发用户粘贴进免费工具的代码、JSON、token、文件、密钥或其他输入。AdSense #196 仍 BLOCKED / UNKNOWN，不构成本次申请审核或广告/consent/CMP授权。

### WSL2 执行环境与仓库边界
WSL2 环境已定位于私有仓库 `yqh-core/digimg`，并非独立 WSL 仓库。Issue #79 最近状态为 6 queued / 0 in progress，需 owner-side runner health check；Issue #128 的网络下载超时根因仍未闭环；PR #143 有代理服务级证据但完整 WSL 重启恢复未验证；PR #218 仍 Draft。该 Runner 专用于 DigImg，不跨仓库复用。公开仓库 `yqh-core/dev-tools` 的标准 GitHub-hosted runners 免费且不限量；WSL 只替代 Actions compute，不会取消 GitHub API / 仓库存储 / Artifact 配额。参见 [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions) 与 [runner selection](https://docs.github.com/en/actions/how-tos/write-workflows/choose-where-workflows-run/choose-the-runner-for-a-job)。本次只读审查，未修改 runner / token / secrets / workflow，也未声称已在用户本机 WSL 执行。

---

## 最新权威执行续记 — 2026-12-28（覆盖下方较早快照）

**唯一当前实施范围：DigDevBox Main**（`yqh-core/dev-tools` / `https://www.digdevbox.com/`）。其他网站暂不启动新 SEO 实施批次；待主站阶段闭环后再逐站启动。不得把九站巡检 PR 误当作已授权的九站改造。

### Mainline 与已完成变更
- 当前 Main HEAD：`3459c6b568acff439d5ed90b0e2fbc93f00ba9cd`（2026-12-28）。
- [PR #629](https://github.com/yqh-core/dev-tools/pull/629) 已合并：SEO 分批计划 v1.1、121 个工具路由与 P0/P1/P2/P3 子批次、Google 2026-12 官方规则更新。
- [PR #650](https://github.com/yqh-core/dev-tools/pull/650) 已于 2026-12-28 合并：`/numeronym-generator/` 内部主关键词映射改为 `numeronym generator`；定义/参考意图仍由既有指南承接。仅内部映射与回归测试，不改变公开文案、标题、URL、功能、canonical、Sitemap 或 S1′。
- [PR #652](https://github.com/yqh-core/dev-tools/pull/652) 已于 2026-12-28 合并为当前 Main HEAD：主页视觉 E2E 的 9 处导航等待统一使用 Playwright `waitUntil: 'domcontentloaded'`；现有文本、可见性、同意状态、主题、视口和截图断言均保留。精确 PR HEAD 的 CI、Build、Main Verify、CoderKit / API Studio Pages Preview 均成功；API Studio validation 按变更范围正确跳过。
- #627 已于 2026-12-18 CLOSED：Production Smoke #50257338617 的 `production-homepage-visual` 实际执行并 8/8 PASS，320×740、360×800、390×844、1440×900 截图与几何证据已留档。PR #652 是 2026-12-28 的后续测试稳定性加固（导航等待从 `load` 改为 `domcontentloaded`，保留原断言），不重新打开 #627，也不推翻既有生产验收。#652 本身为测试代码变更，不代表新的生产部署或新的生产验收。第三方资源导致旧 `load` 超时仍是推测，不得写成已证实根因。Issue #622 也已 CLOSED，范围为独立的 route-marker / Phone Parser / crawl 验收。

### 当前待办与隔离
- [PR #654](https://github.com/yqh-core/dev-tools/pull/654) 将 weekly schedule 改为九站只读爬取，精确检查虽成功，但 PR 未合并。按 2026-12-28 主站优先决定，暂缓合并和启用九站扩展；不得据此启动姐妹站内容、SEO 或部署改造。
- [PR #655](https://github.com/yqh-core/dev-tools/pull/655) 是 API Studio UX 证据文档，不是 DigDevBox Main SEO 产品批次；不要把它计入主站 SEO 完成度。
- [PR #649](https://github.com/yqh-core/dev-tools/pull/649) 的旧 P0-D 验收说明不得作为当前最新 handoff；后续以本续记和当前 Main 证据为准。
- 不查看 GSC、GA4、Bing、流量、排名、搜索量、广告表现或收入数据。只使用代码、真实任务、生产页面、爬取技术证据、竞品公开功能与 Google 官方文档来决定本阶段工作。

### 下一步执行顺序
1. 将 #652 的 `domcontentloaded` 加固保留在 Main；下一次真正涉及可部署主站内容/运行时代码的发布，按现有 Post-deploy Smoke 运行 homepage visual lane。#627 已有 8/8 Production PASS，不为制造新证据重复触发昂贵验证，也不新增重复 workflow。
2. 只有 #627 的真实生产视觉验收闭环后，才推进 BATCH-PLAN 中下一项尚未完成的主站工具任务；保持单一产品代码 WIP，逐批验证真实用户任务、竞品差距、移动端、键盘/无障碍、数据边界、初始 HTML 与 canonical/Sitemap。
3. 每批记录精确 SHA、测试结果、生产验收阶段和未验证事项；不把 CI / Preview / 生产 HTTP 200 互相替代。

### 免费产品与商业化方向（2026-12-28 owner decision）
- 所有面向用户的工具和核心功能继续免费；不引入付费墙、订阅、付费 API 配额或付费 entitlement。
- 获客仍以 Google 自然搜索和有真实价值的工具任务页为主。主站质量闭环后，再评估广告联盟、相关 SaaS / 服务 affiliate、第三方 lead referral / lead generation 等收入渠道。
- 任何 affiliate / sponsored placement 必须清楚披露商业关系，推荐内容必须与用户任务相关，不能伪装成中立编辑推荐。
- Lead generation 仅能通过单独、明确、可撤回的用户主动提交与知情同意；必须披露接收方、用途和必要字段。严禁出售、转发用户粘贴到免费工具中的代码、JSON、token、文件、密钥或其他工具输入。
- AdSense Issue #196 继续按现有状态 BLOCKED / UNKNOWN；本续记不构成审核授权，不修改广告、CMP、consent 或账户设置。

### WSL2 执行环境与仓库边界（权威续记）
WSL2 环境已定位于私有仓库 `yqh-core/digimg`，并非独立 WSL 仓库。Issue #79 最近状态为 6 queued / 0 in progress，需 owner-side runner health check；Issue #128 的网络下载超时根因仍未闭环；PR #143 有代理服务级证据但完整 WSL 重启恢复未验证；PR #218 仍 Draft。该 Runner 专用于 DigImg，不跨仓库复用。公开仓库 `yqh-core/dev-tools` 的标准 GitHub-hosted runners 免费且不限量；WSL 只替代 Actions compute，不会取消 GitHub API / 仓库存储 / Artifact 配额。参见 [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions) 与 [runner selection](https://docs.github.com/en/actions/how-tos/write-workflows/choose-where-workflows-run/choose-the-runner-for-a-job)。本次只读审查，未修改 runner / token / secrets / workflow，也未声称已在用户本机 WSL 执行。

---

## Latest authoritative continuation — 2026-12-19 (P0-D merged; Production verification pending)

**Scope:** DigDevBox main site only — `yqh-core/dev-tools` / https://www.digdevbox.com/. No sibling site work and no traffic / Search Console / GA4 / Bing / ranking / search-volume / ad-performance / revenue reporting.

### P0-D — implementation accepted; release verification pending
- [PR #643](https://github.com/yqh-core/dev-tools/pull/643) merged 2026-12-19 as `a716a3a7e687e2920ea67bedecdf111cb28db634`.
- Exact PR head `72c9b6836119e8c11189079d09d70df9be665cd6`: CI #50329172485 SUCCESS; full Main Verify #50329172461 SUCCESS; Main Chromium cohort **596 passed**; Build #503263106255 SUCCESS; configured Cloudflare Pages Preview successful. Independent UX evidence recorded in [PR #646](https://github.com/yqh-core/dev-tools/pull/646), including the negative epoch conversion journey and 320px assertion. Preview is not Production.
- Existing Date Converter / Unix Timestamp Converter only: negative seconds/milliseconds supported within existing integer widths; ambiguous short negatives remain seconds-first with manual millisecond selection; Date is primary task workflow; JWT cross-links remain. No new routes, keyword records, public copy, title/H1/meta/guide/FAQ, canonical, sitemap, locale, or S1′ changes.
- Main merge-SHA CI #50490728556 SUCCESS. Merge-SHA Verify #50490728559 is still IN_PROGRESS in API Studio validation; Main validation is correctly skipped for docs-only classification. **Do not claim Production release yet.** Wait for terminal Verify, exact Production marker, post-deploy browser smoke and Main-only crawl / quality gate.
- PR #644 was closed as superseded after the P0-D merge changed Main. Its two-file date correction was rebased onto current Main as [PR #647](https://github.com/yqh-core/dev-tools/pull/647), exact head `4e75a24a525a4c5cc36733b226d71eff8ca9c0f6`; CI / Verify are queued. Do not reuse the old PR #644 checks.

### Next SEO batch — P0-E
- [Issue #645](https://github.com/yqh-core/dev-tools/issues/645): P0-D PR #643 merged at `a716a3a7e687e2920ea67bedecdf111cb28db634`; exact Main merge-SHA CI/Verify succeeded and Dec 19 production smoke/crawl workflows completed successfully. P0-E implementation is in [PR #650](https://github.com/yqh-core/dev-tools/pull/650) (pending exact-head validation/review).
- Internal primary keyword only: `/numeronym-generator/` → `numeronym generator`; `numeronym`, meaning and lookup terms remain secondary. The 2026-12-18 US-English desktop SERP evidence separates generator intent from definition/reference intent; the existing tool and explanatory guide already serve those tasks. No public copy, title, URL, feature, FAQ, canonical, sitemap or indexability changes; no second definition page.
- Stop before merge/deploy. Require exact-head CI + Verify SUCCESS and inspect any generated artifacts; use the existing keyword map, regression tests and audit script, with no parallel registry or paid crawler.

### Google Search Central current guidance re-check — 2026-12-19
- 2026-12-07: W3C Datetime timezone requirements for sitemap `lastmod`; update only for material page changes.
- 2026-11-27: real 404 handling, update sitemaps for removed URLs, do not redirect removed pages to homepage, and do not block 404 pages in robots.txt. Crawl-budget advice is not a priority for this 121-route site; focus on real broken internal links and correct status semantics.
- 2026-12-02: AI features documentation consolidated into the AI optimization guide. No special LLMS.txt, AI-only schema, or generated long-tail page strategy.
- Preserve initial-HTML indexability, SSR/hydrated canonical parity, crawlable anchors, accurate sitemap membership, real 404s and exact asset lineage.

Official references: https://developers.google.com/search/updates ; https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide .

### Commercialization
- Free-first remains unchanged: all user-facing features remain free; organic Search is the acquisition path; no paywall, paid API, subscription, affiliate or sponsorship path.
- AdSense [Issue #196](https://github.com/yqh-core/dev-tools/issues/196) remains BLOCKED / UNKNOWN pending owner-side Sites approval, ads.txt crawler, Policy Center Regulatory/TCF, Privacy & Messaging / certified CMP and actual consent-flow evidence. No account, CMP, consent, ad placement, Auto ads, review request or Production setting changed.
- No user action is required for the current code/documentation batches. If owner-side AdSense evidence becomes the only remaining blocker, request the exact account screenshots/exports at that time.

---

 (latest authoritative continuation above; earlier section retained as historical snapshot)

## Latest authoritative continuation — 2026-12-18 (P0-C Production accepted; P0-D active)

**Repository / scope:** `yqh-core/dev-tools` / `https://www.digdevbox.com/` only.  
**Current Main application + Production marker:** `ec43cb3ba1974d9e667da2140a5dbc7cc5505d87` (PR #641 merge).  
**Latest Production evidence:** Main CI #50315823311 and Verify #50315823410 SUCCESS. Production Smoke #50318523515 SUCCESS with exact merge-SHA marker; both production-smoke and production-homepage-visual jobs succeeded. Main-only Crawl #50318523367 and downstream quality gate SUCCESS: 260/260 HTTP 200, zero 404, redirect hops, crawler transport errors and accepted false positives; 26 out-of-scope links skipped.

### P0-C — closed / Production accepted
- PR [#641](https://github.com/yqh-core/dev-tools/pull/641) merged as `ec43cb3...`. The reviewed exact PR head `d78b2abb...` passed CI #50312213292, Verify #50312210228 (53/53), aggregate Build and both configured Cloudflare Pages Preview checks.
- Password Generator removes duplicate character slots and samples each output independently through the existing Web Crypto rejection-sampling helper. UUID v1 delegates to the locked `uuid@9.0.0` secure default initialization; ULID remains unchanged.
- Responsive screenshots after the fresh-mobile E2E correction were manually inspected. No new routes, dependency upgrade, paywall or protected public-copy change.

### P0-D — one active product-code batch
- Draft PR [#643](https://github.com/yqh-core/dev-tools/pull/643), branch `fix/p0-d-negative-epoch-date-workflow-20261218`, based on accepted Main / Production SHA `ec43cb3...`; do not mark it shipped until exact-head CI / Verify / Build / Preview and screenshot review are complete.
- Existing signed-integer epoch predicates now accept a leading minus while retaining 10-digit seconds / 13-digit milliseconds limits. No fractional / microsecond / nanosecond formats are introduced.
- Ambiguous short negative integers remain seconds-first. Browser tests prove manual selection of milliseconds remains available; Date / Unix Timestamp routes get a Date-primary workflow and retain JWT cross-task related links.
- PR #643 contains shared predicate tests, broad Date Converter and Unix Timestamp Converter model/browser regressions, cluster precedence and homepage navigation-group tests, plus rendered workflow-link assertions. Exact-head CI / Verify / Build / Preview and visual artifact review are pending; no P0-D merge or Production claim.
- Keep S1–S12 / S1′ public copy, canonical / sitemap / route inventory and all 121 existing URLs unchanged.

### Commercialization
- All user-facing products remain free. Organic Search → useful canonical task page → completed free task remains the acquisition model.
- AdSense Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) remains BLOCKED / UNKNOWN pending owner-side Sites approval, ads.txt crawler status, Policy Center (including Regulatory / TCF) and Privacy & Messaging / certified CMP / actual consent evidence. No review request, account change, ad placement, Auto ads, CMP or consent change was performed.
- No traffic, GSC, GA4, Bing performance, rankings, search volume, ad performance or revenue reports were accessed. No DNS, Cloudflare, Worker, billing or Production settings were changed.

---


**Repository:** yqh-core/dev-tools  
**唯一范围：** https://www.digdevbox.com/  
**Main docs / application HEAD:** ec43cb3ba1974d9e667da2140a5dbc7cc5505d87 (PR #641 merged)  
**Latest Main application / browser-test source:** ec43cb3ba1974d9e667da2140a5dbc7cc5505d87 (PR #641 merged)  
**Last user-visible Production application marker:** ec43cb3ba1974d9e667da2140a5dbc7cc5505d87 (PR #641; Production Smoke #50318523515 and Main-only Crawl #50318523367 accepted)

## 1. Current delivery state

### Completed and accepted
- **Batch 0 Production acceptance:** Issues [#622](https://github.com/yqh-core/dev-tools/issues/622) and [#627](https://github.com/yqh-core/dev-tools/issues/627) are CLOSED under their respective evidence. Route-marker smoke, Phone Parser Production 6/6, fresh Main-only crawl, Production homepage visual 8/8 and 320/360/390/1440px geometry checks passed.
- **P0-A JSON Formatter:** PR #636 regression suite merged; PR #638 JSON5 parser line/column diagnostics merged. Exact PR-head checks and Main merge-SHA CI #50274180771 / Verify #50274180775 passed. This is not a claim of a dedicated JSON Formatter interaction assertion in Production.
- **P0-B JWT Parser:** PR #637 merged the null-claim display correction with regression coverage. Decode-only scope, no-signature-verification warning, signature segment display and no-token-in-request checks remain.
- **Production marker:** Smoke #50276139928 confirmed exact marker 2f4420b7; production-smoke and homepage visual lanes passed. Main-only crawl #50276140185 passed deployment wait, Crawl Main and quality gate: 260/260 HTTP 200, zero 404, redirect hops, crawler transport errors or accepted false positives; 26 out-of-scope links skipped. This is technical release evidence, not organic search performance.

### Single active product-code batch — P0-C
[PR #641](https://github.com/yqh-core/dev-tools/pull/641) — Password Generator and UUID v1 correctness:
- Password character alphabet is de-duplicated at construction and sampling boundaries; every output position is independently sampled via the existing Web Crypto + rejection-sampling helper.
- UUID v1 delegates to locked uuid@9.0.0 default browser RNG rather than injecting Math.random-derived node/timestamp values; browser tests assert no Math.random use, UUID version/variant and random-node bit.
- ULID remains KEEP. No dependency upgrade, route, public copy or expanded product scope.
- Exact head f7e689e6fcaadac1cfc76d79a11addc6eadcaea9: CI #50304035345, Main Verify #50304036054 (53/53 steps), aggregate Build and configured CoderKit / API Studio Preview checks all SUCCESS. Verify uploaded 37 responsive / visual artifacts; artifact #17230642159 was downloaded and reviewed.
- Manual screenshot review found that the Password Generator 320px capture still showed the sidebar over the page's left content edge. The underlying test resized after loading at Desktop Chrome's default viewport and did not wait for the sidebar's mobile collapse transition. No application layout change is claimed from this artifact; the test has been strengthened to simulate a stored expanded desktop preference, reload at 320px, assert sider width 0 / overlay hidden, and verify the H1 and input remain in the viewport.
- The responsive-test change is committed on the PR #641 branch. Its revised exact-head verification and screenshot review are PENDING; keep the PR Draft / unmerged until terminal success. The earlier green run is not reused for the new head. The Unix Timestamp screenshot's JWT-primary workflow remains the already-audited P0-D item.
- No Production acceptance is claimed. After merge, separately verify merge-SHA Main CI / Verify, exact deployed marker, Production browser smoke and Main-only crawl / quality gate.

## 2. Next product batch — P0-D, queued behind P0-C

Audit: [P0-D Date / Epoch Converter audit](p0-d-date-and-epoch-converters-audit-2026-12-18.md).

One coherent batch after P0-C is accepted:
1. Permit a leading minus in existing Unix seconds / milliseconds matchers without expanding digit limits or adding fractional, microsecond or nanosecond formats.
2. Keep seconds-first auto-detection. Short negative values can be ambiguous; manual milliseconds selection remains available and must be tested.
3. Make the date cluster the primary workflow for Date Converter and Unix Timestamp Converter, while retaining both routes' JWT membership so JWT Parser remains a useful secondary related task.
4. Test shared predicates, exact pre-epoch values, manual ambiguous-unit selection, strict invalid dates, timezone behavior and 320/390px layouts.
5. Verify Date-primary EN/ZH rendered links, canonical targets and unchanged route inventory.

Read-only Production homepage evidence recorded in [Issue #64](https://github.com/yqh-core/dev-tools/issues/64): the Date & time homepage category currently exposes ETA Calculator and Chronometer only, while Date Converter is listed under JWT tools. This confirms that cluster precedence has a visible discovery / information-architecture consequence. No route or public-copy expansion is authorized.

## 3. Technical SEO and content system — unchanged controls

- Preserve the existing 121 routes, 116 keyword main records + 5 JSON alsoPaths, EN/ZH tool guides, 26 task clusters, keyword map, route/cluster resolution, prerender, canonical, robots, Sitemap and internal-link sources of truth.
- No parallel registry, route multiplication, thin/near-duplicate pages, translated URL multiplication or feature-count chasing.
- Keep initial HTML indexability, canonical parity, truthful structured data, static HTML task links, accessible controls and reliable real task completion.
- Keep Sitemap lastmod omitted until per-URL meaningful modification timestamps can be generated and verified; never use build/deploy time as a proxy.
- Public title/H1/description/guide/FAQ/About/Privacy/Terms remain frozen under S1–S12 / S1′. Do not edit without formal recorded clearance.

## 4. Current Google Search Central execution guidance

Google's current generative-AI Search guidance (guide last updated 2026-12-02) says normal SEO fundamentals remain the basis. Apply it as follows:
- Improve original, non-commodity value on existing pages: accurate supported formats, tested edge cases, useful explanations and complete task workflows.
- Keep pages crawlable, semantically structured, accessible and clear in rendered UI / DOM; use meaningful headings and controls.
- Do not add LLMS.txt or special AI-only markup, artificially chunk content, rewrite pages only for AI, or create long-tail/query-variant page farms. No special schema is required for AI features; keep only truthful structured data eligible for its normal features.
- Browser-agent observations of screenshots, DOM and accessibility trees reinforce the existing browser, responsive and accessibility quality gates; they do not justify special markup or routes.

Official reference: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

## 5. Commercialization and privacy state

- **Owner decision:** all DigDevBox user-facing products and features remain free. Google organic Search is the acquisition channel; AdSense is a potential publisher-revenue layer only after independent site approval and policy/consent checks.
- **AdSense:** Issue [#196](https://github.com/yqh-core/dev-tools/issues/196) remains BLOCKED / UNKNOWN pending owner-side evidence: exact Sites approval and ads.txt crawler states, Policy Center issues including Regulatory/TCF, Privacy & Messaging settings, certified CMP/TCF identity where applicable and actual consent signals.
- Do not infer approval from an ads.txt line, global AdSense loader, publisher account authentication, repository source or a successful technical crawl.
- Do not assume all 121 tool routes are automatically ad-eligible. Evaluate actual publisher content and task context; Google policy excludes no-content / low-value and navigation/behavioral surfaces and prohibits deceptive or intrusive placements. No ad units, Auto ads, CMP, consent, account, review, DNS, Cloudflare or Production setting changed.
- S1′ public disclosures remain held until data-flow inventory, platform/retention evidence and coordinated EN/ZH clearance are complete.
- No paid tier, subscription, paywall, paid API, paid download, checkout, affiliate or sponsorship route.

## 6. Measurement and operating boundaries

No traffic, Search Console, GA4, Bing performance, rankings, search volume, ad performance, earnings or revenue reports were accessed or used. Technical builds, E2E, screenshots, exact deployment lineage and crawler quality gates are implementation/release evidence only, not organic performance or revenue evidence. Main site only; no sibling-site work.

## 7. Immediate execution order

1. Finish the revised Password Generator 320px first-load responsive assertion already added to PR #641.
2. Run fresh exact-head CI / Verify / Build / Preview and review the new screenshot. Keep Draft until every applicable check is terminal SUCCESS and the screenshot confirms the sidebar is collapsed and content is visible.
3. Mark ready / merge PR #641 only after that exact-head acceptance; the earlier green run is not reused for the revised head.
4. Independently validate merge-SHA Main CI / Verify, exact Production marker, browser smoke and Main-only crawl quality gates.
5. Only then start the one coherent P0-D code batch. Continue P1 by existing task-cluster order after P0-D.
6. Keep AdSense owner-side evidence and protected disclosure work separately gated.

## Evidence links

- [SEO continuity and current operating record — Issue #64](https://github.com/yqh-core/dev-tools/issues/64)
- [AdSense owner-side readiness — Issue #196](https://github.com/yqh-core/dev-tools/issues/196)
- [P0-C implementation — PR #641](https://github.com/yqh-core/dev-tools/pull/641)
- [P0-C source and product audit](p0-c-password-and-id-generators-audit-2026-12-18.md)
- [P0-D source and product audit](p0-d-date-and-epoch-converters-audit-2026-12-18.md)
- [Production homepage visual acceptance](acceptance-2026-12-18-production-homepage-visual.md)
