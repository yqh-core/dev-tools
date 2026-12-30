# DigDevBox 主站 SEO 执行方法与竞品研究 SOP

> 本方法仅适用于 `yqh-core/dev-tools` / `digdevbox.com` 主站。  
> 对应总计划：[MASTER-PLAN.md](MASTER-PLAN.md)；逐工具队列：[TOOL-COMPETITOR-MATRIX.md](TOOL-COMPETITOR-MATRIX.md)。

## 1. 先确认边界，再开始一项任务

开始前核对：
- 当前分支基于最新 Main，PR 没有继承过期 head 的旧验证结果。
- 任务 URL 属于现有 121 个主站工具路由或现有主站静态页面。
- 本次改变的是哪个层：产品代码、构建/SEO 工程、指南数据、受保护文案、生产配置、账户设置。
- 不触碰用户明确禁止的 Analytics/traffic/rankings、Adsense review/consent/CMP、DNS/Cloudflare/Pages/Worker/billing 或其他网站。
- 如涉及受保护 title/H1/meta/FAQ/About/Privacy/Terms，先准备 brief，不直接改 public copy。

不确定是否能改的内容：先做 source audit 和 brief，保持 `PREPARED / NOT AUTHORIZED`，不擅自发布。

## 2. 单工具研究：从真实任务开始

每条工具路线单独填写一张记录，避免只写“竞品功能很多，我们也要加”。

### A. 产品真实性（先读代码）

| 项目 | 需要记录 |
|---|---|
| 实际任务 | 用户为什么打开这页，完成后的产物是什么 |
| 输入 | 输入类型、可选参数、文件格式、大小/数量边界 |
| 输出 | 结果格式、复制/下载/导出、是否可再编辑 |
| 处理位置 | 浏览器、localStorage、同源 Function/relay、第三方 API/CDN |
| 标准/算法 | RFC / WHATWG / Unicode / 算法库 / 数学公式版本 |
| 不支持项 | 不支持的方言、编码、文件类型、外部服务、边界 |
| 错误路径 | 空输入、无效输入、异常响应、超时、取消、恢复 |
| 任务证据 | E2E、单元测试、人工可复现用例、生产截图/trace |

必须先弄清当前实际产品能力。页面描述、H1、FAQ、JSON-LD 不得超过真实实现。

### B. 竞品研究（每个工具逐页执行）

1. 用矩阵中的主查询，必要时加入 2–4 个精准长尾变体；地区固定记录为 English / United States（如有必要对 UK 等市场另做单独快照）。
2. 搜索日期、查询、语言、地区、设备类型与登录状态一并记录。不同地区的结果不可以混成同一个结论。
3. 打开 3–5 个直接工具竞品的真实产品页面，再打开 1–2 个替代方案（如命令行、官方参考、浏览器开发者工具）。
4. 对每个竞品只记录可核对事实：输入输出、真正支持的功能、文件/批量限制、error handling、运行方式、数据处理披露、注册/付费门槛、移动端行为。
5. 只记录功能和页面结构，不复制文案、示例、图片、代码或 FAQ。不要把竞品页面的 FAQ 当作 Google PAA。
6. 为每个机会打决策标签：
   - `PARITY_REQUIRED`：用户完成基本任务所必需、DigDevBox 目前缺失。
   - `DIFFERENTIATION`：与当前产品定位一致，且能证明真实价值的差异。
   - `LOW_VALUE`：只有装饰性选项、极少使用的功能、缺乏维护价值。
   - `NOT_APPLICABLE`：竞品面向不同用户/不同服务模型。
   - `DO_NOT_BUILD`：会破坏隐私、免费/本地优先、安全或现有产品边界。
7. 用当前代码、可复现输入和真实用户任务验证候选改动。没有复现的竞品宣称不直接写成 DigDevBox 缺陷。

**注意：** 矩阵中的网站名称是候选研究起点，不是“当前 Google Top 5”或排名结论。逐页审查应记录 URL 和日期；不做流量估算、排名跟踪或流量推测。

### C. 每个工具要写出的差异化结论

- 我们为哪一类用户/任务服务？
- 哪些竞品能力已足够，用户为什么仍有必要用本页？
- DigDevBox 当前最值得改的一项任务问题是什么？
- 改进后如何证明任务更可靠/更清楚/更快/更安全？
- 有什么明确不做？
- 需要代码改动、内容解冻，还是不采取行动？

如果最终只有“加更多 FAQ”“增加关键词密度”“写长一点”，没有具体任务证据，这份研究不算完成。

## 3. 单工具优化检查清单

### 3.1 搜索意图与关键词映射
- 一条 URL 对应一个明确的主任务。
- 次级词是同一任务的自然变体，不能把不同任务硬塞到一页。
- 识别同站现有 URL 是否争抢同一任务；先判断意图是否真的不同。
- 不从词面相近推断搜索量；keyword map 的 P0/P1/P2/P3 只是内部工作排序。
- 新增关键词记录必须经过真实 SERP 核对与产品能力审核，并更新唯一 keyword map。

### 3.2 Title / H1 / meta / snippet
- 准确说明功能和最关键的区别。
- 不出现页面不支持的版本、格式、算法、结果、认证或“100% secure”承诺。
- 现有 88 条 locked titles 不随意修改。
- 28 条 `landed:false` 只是待落地建议；正式执行要同步 EN title、keyword map lock 和相关语言/回归测试，并先经 S1′ 内容许可。
- 不按第三方 crawler 的字符数阈值机械裁剪；以清晰、准确、独特为先。Google 可能从页面可见文字生成 snippet。

### 3.3 Tool guide / 页面说明
- 说明必须来自真实 UI，步骤可复现。
- 示例应覆盖常见任务和关键边界，不以模板句子凑数量。
- 明确浏览器处理、localStorage、edge relay、third-party request 的区别。
- FAQ 要回答真正问题，不假设 FAQ rich result，不声称来自 PAA 除非确有真实采样证据。
- 双语内容的功能含义与数据流一致，不要求逐字机翻。

### 3.4 功能、可靠性与无障碍
- 覆盖正常/异常/边界/大输入/移动端/键盘。
- 检查错误提示和恢复；用户必须知道输入为什么失败以及怎么继续。
- 复制/下载导出的结果需验证实际内容，不仅检查按钮存在。
- 有安全敏感功能时，明确算法和保证的边界。
- 任何第三方 CDN、Worker、relay 和浏览器权限依赖都要纳入回归。

### 3.5 页面结构化数据与内部链接
- 数据必须与页面可见真实内容相符。
- 不加虚假 Review、AggregateRating、Organization rating 或重复 FAQ。
- 使用现有工具簇和页面模板；不新造平行导航。
- 首屏 HTML 中应有真实 href，重要路由不能仅依赖客户端点击发现。
- 内链锚文本描述目标任务，不重复堆关键词。

## 4. 技术 SEO 验收

每批影响 HTML / SEO 输出的变更至少核查：

- initial HTML 的 title / description / H1 / robots / canonical。
- prerender HTML 与水合后 DOM 的 canonical 一致。
- 一页仅有预期的 canonical；重定向源不得同时生成独立 indexable 页面。
- Indexable route 在原始 HTML 不含误加的 noindex。
- APP shell / legacy noindex 保持原状，不能因统一模板误变成 indexable。
- sitemap 只含符合现有政策的 canonical URL；检查重复、redirect source、noindex、404 和未登记路径。
- Sitemap URL 可通过真实 HTML 链接到达，重点路由不会成为 orphan。
- 关键 JS/CSS/Worker/字体资源可加载；不能只验证 HTML 200。
- 不把第三方工具的性能分数、heading 或“security score”启发式规则当成 Google 官方排序规则。
- Crawl 只跑 Main；新版本验收时用新 commit 新 artifact，不重复用历史 artifact。

## 5. 性能与体验测量

建议测量：
- LCP / INP / CLS（如有可用的真实或合适 synthetic 证据，注明数据类型和采样窗口）。
- 关键页面首屏 JS/CSS 体积、worker / wasm 初始化、第三方资源等待。
- 用户任务完成步骤、错误态可见性、移动端溢出、焦点和键盘路径。

Google 当前建议的 Core Web Vitals 良好目标是 LCP ≤ 2.5s、INP < 200ms、CLS < 0.1；这是用户体验指导，不是排名保证。不要为了一个完美分数牺牲工具正确性或安全性。此主站阶段不查看流量、排名、GSC/GA4 或广告收入；合成测试需明确标注为 synthetic。

## 6. PR / GitHub 协作方法

推荐工作闭环：
1. 先更新 issue 的当前事实与验收条件。
2. 以最新 Main 创建分支；确认路径和影响范围。
3. 先完成同一主题的 source + test + docs，再跑验证，不拆成大量小 PR。
4. 本地先跑目标单测、typecheck、build、关键 E2E 与新增检查。
5. PR head CI、独立 Verify、Preview、Main merge checks 必须按当前 head SHA 追踪；旧 SHA 的绿色检查不能复用。
6. 合并后区分应用提交与 docs-only 后续提交。记录实际生产部署 SHA。
7. 生产 Smoke、Browser、Main-only crawl、quality gate 各自独立记录 PASS / FAIL / SKIPPED / UNKNOWN。
8. 有未解决问题就保持 OPEN，标明唯一 owner 与 next evidence；不要为了“清空 issue”而关单。

不要重复触发已知被 runner/账单挡住的 CI；先确认 workflow 状态和阻塞证据，禁止无意义轮询。不要为了求一个 PASS 而跳过门禁。

## 7. 逐工具研究记录模板

将下面模板复制到对应的 issue 或研究 Markdown；矩阵状态完成后同步回本主表。

### Tool review — `/tool-path/`

- **Primary intent / query:**
- **Search locale / language / device:**
- **Research date:**
- **Current implementation SHA:**
- **True capability / non-goals:**
- **Input / output / limits:**
- **Processing model / data flow:**
- **Direct competitor URLs (3–5):**
- **Alternative workflow references (1–2):**
- **Observed facts per competitor:**
- **DigDevBox parity:**
- **User-task gaps:**
- **Accessibility / mobile / error-path findings:**
- **SEO/content mismatch:**
- **Keyword cannibalization risk:**
- **Decision:** PARITY_REQUIRED / DIFFERENTIATION / LOW_VALUE / NOT_APPLICABLE / DO_NOT_BUILD
- **Proposed change:**
- **Tests / acceptance:**
- **Editorial status:** PREPARED / S1′ CLEARANCE REQUIRED / AUTHORIZED
- **Production evidence:**
- **Related issue / PR:**

## 8. 竞品研究的第一批样本来源

下面只作为公开产品页面核对起点，不能当作“Google top results”或流量结论：

| 工具簇 | 公开对标对象（候选） | 可核查切入点 |
|---|---|---|
| JSON | [JSONLint](https://jsonlint.com/tools), [JSON Editor Online](https://jsoneditoronline.org/), [JSON Crack](https://jsoncrack.com/), [JSONFormatter.org](https://jsonformatter.org/), [CodeBeautify](https://codebeautify.org/) | 校验错误、树形视图、diff、JSONPath、转换和数据处理披露 |
| JWT | [jwt.io](https://jwt.io/), [token.dev](https://token.dev/), [jwt.ms](https://jwt.ms/) | Header/claims、签名验证说明、算法警示、key/JWKS 边界 |
| Password | [Bitwarden Generator](https://bitwarden.com/password-generator/) | 密码学随机源、可配置字符集、密码生成与密码库定位 |
| Regex | [regex101](https://regex101.com/), [RegExr](https://regexr.com/) | JavaScript flavor、flags、match group、解释、测试集 |
| UUID / ID | [uuid.tools](https://uuid.tools/) | v4/v7/ULID/Nano ID 覆盖、批量、格式选择、本地处理披露 |
| SQL | [SQLFormat](https://sqlformat.org/), [PoorSQL](https://poorsql.com/) | SQL 方言、格式化准确性、注释/字符串安全、浏览器运行 |
| Network | [Subnetools](https://subnetools.com/), [NetworkTools.io](https://networktools.io/) | CIDR 边界、/31 /32、范围展开、IPv6 和解释 |
| Cron | [Crontab.guru](https://crontab.guru/), [Cron Guru](https://cronguru.com/) | 5 字段语法、下一次运行、时区、DST 和格式方言 |
| Docker | [Decomposerize](https://www.decomposerize.com/), [Docker Compose CLI](https://docs.docker.com/reference/cli/docker/compose/convert/) | 反向转换完整性、复杂参数、不可表达配置 |
| PDF | [iLovePDF](https://www.ilovepdf.com/), [Smallpdf](https://smallpdf.com/), [Adobe Acrobat Online](https://www.adobe.com/acrobat/online.html), [PDF24](https://tools.pdf24.org/) | 本地/服务器处理、文件限制、页面顺序、输出兼容 |
| Image | [TinyPNG](https://tinypng.com/), [Squoosh](https://squoosh.app/), [iLoveIMG](https://www.iloveimg.com/) | 格式支持、压缩质量、EXIF、批量、目标大小、处理位置 |
| QR | [QRCode Monkey](https://www.qrcode-monkey.com/), [goqr.me](https://goqr.me/), [QRServer](https://goqr.me/api/) | Static QR、Wi-Fi payload、logo/error correction、下载和隐私 |
| API client | [Postman API Client](https://www.postman.com/product/api-client/), [ReqBin](https://reqbin.com/), [Hoppscotch](https://hoppscotch.io/) | Collection/environment、CORS relay、response inspection、tests、数据保存 |
| Timestamp | [EpochConverter](https://www.epochconverter.com/) | 秒/毫秒/微秒/纳秒、UTC、范围和 Y2038 |

### 已确认的 Google 官方依据

- [Search Central documentation updates](https://developers.google.com/search/updates)：2026-12-15 JavaScript/noindex 与 2026-12-17 JavaScript canonicalization 属于 **2025 年 12 月**，不是 2026 年；2026 年 12 月的适用更新包括 Dec 7 Sitemap `lastmod` 时区要求。Dec 11 的 UGC Fresh Data Program 与 Dec 9 的 explicit-video 抓取说明不适用于当前开发者工具站。
- [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)：scaled content abuse、doorway abuse、misleading functionality。
- [Sitemap overview](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)：Sitemap 帮助发现，不保证爬取/索引。
- [Page experience](https://developers.google.com/search/docs/appearance/page-experience)：没有单一页面体验排名信号；CWV 是体验指标之一。
- [Structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)：正确标记不保证展示富结果。

## 9. 完成定义

一个工具的竞品研究完成，不等于工具改造完成；一个代码 PR 合并，也不等于生产接受。每条路由分别管理 `RESEARCHED`、`DECIDED`、`IN_PROGRESS` 和 `PRODUCTION_ACCEPTED` 状态。不要把 121 条路由的研究进度汇总成虚假的“SEO 100% 完成率”。


## 10. 最新 Google Search Central 规则核对（截至 2026-12-30）

本方法应按 Google Search Central 官方更新调整，不按第三方 SEO 传闻调整：

- **2025-12-17 JavaScript canonicalization**：原始 HTML canonical 与渲染后 canonical 应一致；无法保证时，不要在原始 HTML 先输出随后由 JS 改为其他地址的 canonical。
- **2025-12-15 JavaScript noindex**：Google 遇到 `noindex` 时可能跳过渲染和 JavaScript 执行；若页面可能需要被索引，不要在原始 HTML 中预置 `noindex`。
- **2026-12-07 Sitemap `lastmod`**：使用 W3C Datetime；若提供时间必须带时区。仅页面主内容、结构化数据或重要链接发生重大更新时改变 `lastmod`，不因 copyright 年份更新。
- **2025-12-09 smaller core updates**：Google 会持续做较小的核心系统更新，持续改进内容不需要等待一次大 Core Update；不对某项修改承诺排名变化。
- **2026-12-11 UGC Fresh Data Program**：更新针对论坛/Q&A 平台的资格说明，与 DigDevBox 当前工具站无直接适用关系，不因此新增论坛或 Q&A 页面。
- **2026-12-09 explicit-video crawling**：针对托管大量 explicit video 的网站；DigDevBox 不属于该场景，不采取相关实现动作。
- **2026-12-02 AI optimization guide consolidation**：以现行 AI optimization guide 为准，保持普通 SEO 基础与非同质化任务价值，不建立独立 AEO/GEO 技术体系。
- Sitemap 帮助发现 URL 但不保证抓取或索引；重要内部链接使用可抓取的 `<a href>`，锚文本简洁且描述目标任务。
- 面向论坛/Q&A 的 UGC Fresh Data Program 不适用于 DigDevBox 工具站；Search Console AI reporting 更新也不是本阶段查看流量数据的理由。

Official references:
- https://developers.google.com/search/updates
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
