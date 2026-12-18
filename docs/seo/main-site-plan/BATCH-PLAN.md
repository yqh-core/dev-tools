# DigDevBox 主站 SEO 分批执行与接手看板

> 更新日期：2026-12-18 · 唯一范围：`https://www.digdevbox.com/` / `yqh-core/dev-tools`  
> 数据来源：当前 Main 的 `src/seo/keyword-map.ts`、`src/seo/clusters.ts`、`src/tools/index.ts`。  
> 按优先级和任务簇分批，不设虚假工期；每批必须留下研究、决策、实现与验收证据。

## 1. 当前准确状态

- 总计划 PR #626 已合并，Main 文档合并提交：`9b8557431dcfd079d19da9f95e76f3545552f851`。
- 当前 Main HEAD（截至本计划核对）：`9b8557431dcfd079d19da9f95e76f3545552f851`。
- 最近应用/诊断代码 SHA：`8dc48a414775af9d033cbe4f6205743c05ba465`；其后的 #625 / #626 是 docs-only 主线推进。
- 121 个真实工具路由；116 条关键词主记录 + 5 条 JSON `alsoPaths` 配套路由；EN / ZH 工具指南各 121 条。
- 主关键词优先级：P0 13 / P1 63 / P2 37 / P3 3；88 条 title 已落地锁定，28 条 `landed:false` 待评估。
- 另外 5 条 `alsoPaths` 是现有 JSON 工作流配套路由，不计入 63 条 P1 主关键词行。
- 26 个任务簇；4 条 STANDALONE_ALLOWLIST + 2 条无簇但采用受控同分类兜底的路由，共 6 条未进入任务簇；两种情况不得混为一谈。
- [Issue #622](https://github.com/yqh-core/dev-tools/issues/622) 已恢复为 OPEN：PR #623 的诊断增强已经合入，但合并后完整 Production Smoke、Phone Parser 生产浏览器回归、fresh Main-only crawl + quality gate 仍缺少统一验收记录。

## 2. 执行批次与顺序

### Batch 0 — Production acceptance（Foundation v1.0 的 P0 阻塞项）

**唯一 Issue：** [#622](https://github.com/yqh-core/dev-tools/issues/622)

完成顺序：
1. 核对当前 Main Verify、部署身份和预期 workflow event；确认生产 Smoke 是否真正触发。
2. 查看 Googlebot / 普通浏览器的 response snapshots：status、final URL、build marker、body bytes、CF/cache/edge headers。
3. 如仍 mismatch，保持 fail-closed，按 PR #623 的有界探测获取证据；区分 app build、Pages 部署 lineage、Function/edge response 与 cache 行为。无证据则保持 UNKNOWN。
4. Smoke 通过后确认生产 Chromium lane 实际运行；Phone Parser 必须检查 spreadsheet-safe CSV 和 raw CSV 的真实下载内容。
5. 对同一被接受的应用版本做一次 fresh Main-only crawl + downstream quality gate；第一方 404、redirect、timeout、缺失 JS/CSS/Worker 逐项处置。
6. 更新 #622 和 [MASTER-PLAN.md](MASTER-PLAN.md)。仅在 Smoke、browser task、crawl + gate 三组证据都通过时关闭。

**禁止：** 盲目重跑工作流、重复旧 crawl、清缓存、猜测性 Cloudflare/DNS/Pages 改动、用旧 artifact 证明新版本。

### Batch 1 — P0 主意图工具（13 条）

| 子批 | 任务 | 工具路由 |
|---|---|---|
| P0-A | JSON 核心格式化 | `/json-prettify` |
| P0-B | JWT 解析 / token inspection | `/jwt-parser` |
| P0-C | 密码与 ID 生成 | `/password-generator`, `/uuid-generator`, `/ulid-generator` |
| P0-D | 日期与 Epoch 时间转换 | `/date-converter`, `/unix-timestamp-converter` |
| P0-E | 文本缩写生成 | `/numeronym-generator` |
| P0-F | Regex 测试与速查 | `/regex-tester`, `/regex-memo` |
| P0-G | HTTP Basic Auth 生成 | `/basic-auth-generator` |
| P0-H | Outlook Safe Links 解码 | `/safelink-decoder` |
| P0-I | 百分比与比例计算 | `/percentage-calculator` |

每个子批先研究再决策；没有证据的页面允许 `KEEP`，不能为达成数量而机械改动。

### Batch 2 — P1 主关键词工具（63 条，按任务簇）

P1 是主站工具竞争力的主要工作量。先做支撑开发者日常任务的簇，再处理细分长尾；同一任务簇按 workflow 关系成组研究。

| 任务簇 | P1 主关键词路由 |
|---|---|
| `json` | `/json-workspace`, `/json-diff`, `/csv-to-json`, `/json-to-get-params` |
| `json-convert` | `/yaml-to-json-converter`, `/xml-to-json`, `/json-to-toml`, `/toml-to-json` |
| `yaml` | `/yaml-prettify`, `/yaml-to-json-converter` |
| `xml` | `/sql-prettify`, `/xml-to-json` |
| `web-content` | `/markdown-to-html`, `/html-wysiwyg-editor` |
| `jwt` | `/base64-string-converter` |
| `base64` | `/base64-string-converter`, `/base64-file-converter` |
| `ids` | `/nanoid-generator`, `/token-generator`, `/otp-generator` |
| `convert` | `/temperature-converter`, `/px-rem-converter` |
| `numeric` | `/base-converter` |
| `parse` | `/iban-validator-and-parser` |
| `image` | `/image-resize`, `/image-compress`, `/image-crop`, `/image-to-pdf`, `/favicon-generator` |
| `image-color` | `/image-color-picker`, `/color-converter`, `/color-contrast-checker` |
| `image-data` | `/qrcode-generator`, `/wifi-qrcode-generator`, `/base64-file-converter` |
| `pdf` | `/pdf-merge`, `/pdf-split`, `/pdf-watermark`, `/pdf-compress`, `/pdf-signature-checker` |
| `devops` | `/chmod-calculator`, `/crontab-generator`, `/docker-run-to-docker-compose-converter`, `/git-memo`, `/prepare-deployment` |
| `url` | `/url-encoder`, `/url-parser`, `/redirect-generator`, `/html-entities` |
| `http` | `/api-debugger`, `/user-agent-parser` |
| `ip` | `/ipv4-subnet-calculator`, `/ipv4-range-expander`, `/whois-lookup` |
| `hash` | `/hmac-generator`, `/bcrypt`, `/rsa-key-pair-generator`, `/password-strength-analyser`, `/htpasswd-generator` |
| `text-encoding` | `/text-to-unicode`, `/text-to-binary` |
| `text-transform` | `/case-converter`, `/list-converter`, `/text-statistics` |
| `text` | `/text-diff` |
| `date` | `/eta-calculator` |

### Batch 2A — JSON 工作流配套路由（5 条 alsoPaths）

这些路由在 keyword map 的 `/json-diff` 条目中通过 `alsoPaths` 声明；目前没有单独主关键词定位。先确认每个 URL 是否有独立搜索任务，不允许默认和 JSON Diff / Formatter 互相蚕食。

| 路由 | 研究要求 |
|---|---|
| `/json-minify` | 对应 JSON workflow 里的独立功能；验证独立意图后再决定页面定位，保留当前关键词架构。 |
| `/json-to-csv` | 对应 JSON workflow 里的独立功能；验证独立意图后再决定页面定位，保留当前关键词架构。 |
| `/json-to-yaml-converter` | 对应 JSON workflow 里的独立功能；验证独立意图后再决定页面定位，保留当前关键词架构。 |
| `/json-to-xml` | 对应 JSON workflow 里的独立功能；验证独立意图后再决定页面定位，保留当前关键词架构。 |
| `/json-to-code` | 对应 JSON workflow 里的独立功能；验证独立意图后再决定页面定位，保留当前关键词架构。 |

### Batch 3 — P2 长尾及产品完整性（37 条，按任务簇）

优先选择能增强主站现有工具链、标准准确性、数据可靠性或用户任务完成率的路线；不为平均分配资源而每页都改。

| 任务簇 | P2 路由 |
|---|---|
| `yaml` | `/yaml-to-toml`, `/toml-to-yaml` |
| `xml` | `/xml-formatter` |
| `ids` | `/bip39-generator` |
| `convert` | `/unit-converter` |
| `numeric` | `/roman-numeral-converter`, `/rmb-uppercase`, `/ascii-table` |
| `math` | `/math-evaluator` |
| `parse` | `/phone-parser-and-formatter`, `/email-normalizer` |
| `image` | `/svg-placeholder-generator`, `/camera-recorder` |
| `devops` | `/linux-commands` |
| `url` | `/slugify-string` |
| `http` | `/http-headers`, `/device-information`, `/mime-types` |
| `ip` | `/ipv4-address-converter`, `/ipv6-ula-generator`, `/mac-address-generator`, `/mac-address-lookup` |
| `hash` | `/hash-text`, `/encryption` |
| `text-encoding` | `/text-to-nato-alphabet`, `/morse-code-converter`, `/ascii-text-drawer`, `/emoji-picker` |
| `text-transform` | `/fullwidth-converter`, `/text-replacer`, `/string-obfuscator` |
| `regex` | `/text-replacer` |
| `text` | `/lorem-ipsum-generator` |
| `date` | `/chronometer` |

### Batch 4 — P3 低投入裁定（3 条）

| 工具 | 初始处理原则 |
|---|---|
| `/http-status-codes` | 评估与官方/IANA 参考的差异化；若只是普通查表且缺少独立价值，保持低投入。 |
| `/http-status-checker` | 检查外部探测、安全、SSRF 防护、成本和滥用边界；没有架构证据前不扩功能或承诺。 |
| `/today-in-history` | 不属于核心开发者工具 acquisition 主题；验证数据完整度和独立价值，否则保持低投入。 |

## 3. 独立/allowlist 路由（6 条）

这些页面不属于 26 个既有任务簇。继续按当前 allowlist / 独立路由机制维护，不为增加 related links 而强行塞入无关簇。

| 路由 | 现有优先级 | 执行注意 |
|---|---|---|
| `/keycode-info` | P2 | 独立/allowlist 路线，不强行补任务簇；逐页确认任务与链接可达性。 |
| `/og-meta-generator` | P1 | 独立/allowlist 路线，不强行补任务簇；逐页确认任务与链接可达性。 |
| `/random-port-generator` | P2 | 独立/allowlist 路线，不强行补任务簇；逐页确认任务与链接可达性。 |
| `/benchmark-builder` | P2 | 独立/allowlist 路线，不强行补任务簇；逐页确认任务与链接可达性。 |
| `/reaction-time-test` | P2 | 独立/allowlist 路线，不强行补任务簇；逐页确认任务与链接可达性。 |
| `/today-in-history` | P3 | 独立/allowlist 路线，不强行补任务簇；逐页确认任务与链接可达性。 |

## 4. 每个工具研究必须交付的内容

矩阵中每条路由已有当前主查询、意图、内部优先级、任务簇、候选竞品和比较重点。接手时需要把候选转成真实研究证据：

1. **产品事实：** 记录当前 Main SHA；读工具实现、EN/ZH guide、相关 Worker/Function；确认真实 input/output、限制和 data flow。
2. **意图验证：** 记录查询、语言、地区、设备、采样日期；确认是否为独立任务，或只是父工具的子模式。
3. **竞品验证：** 3–5 个直接竞品产品页 + 1–2 个替代工作流；逐个记录原始 URL、访问日期、真实功能、限制和数据披露。
4. **能力对照：** 区分 parity gaps、可证明差异、无关功能与安全上不能照搬的功能。
5. **用户任务测试：** 正常、空、无效、边界、大输入/批量、复制下载、错误恢复、移动端和键盘。
6. **内容核对：** Title、H1、description、guide、FAQ 是否与真实 UI 相符；S1′ 保护文案只能出 brief，不直接改。
7. **决策：** `KEEP` / `FIX` / `DIFFERENTIATE` / `NOT_APPLICABLE` / `DO_NOT_BUILD`。
8. **验收：** 单测、typecheck/build、CI、Verify、Preview、Production 各自独立记录；生产验收必须对应精确应用 SHA。

矩阵状态使用：
`NOT_RESEARCHED` → `RESEARCHED` → `DECIDED` → `IN_PROGRESS` → `READY_FOR_VALIDATION` → `PRODUCTION_ACCEPTED`。
需要所有者外部证据的项目使用 `BLOCKED_OWNER_EVIDENCE`。

## 5. 技术 SEO 与质量验收清单

按变更范围触发，不要每次都重跑全站：

- **Indexability：** 初始 HTML robots；indexable 与 intentional noindex 分离；Googlebot / normal HTML parity。
- **Canonical / URL：** SSR 与 hydrated canonical 同值；slash variants converge；redirect sources 不进入 Sitemap。
- **Sitemap / lastmod：** 只含 canonical、indexable、符合既有内容政策的 URL；lastmod 只随重大内容/结构化数据/重要链接更新；时间戳遵循 W3C Datetime，提供时间时必须带时区偏移。
- **Discoverability：** 静态 HTML anchors、related tools、workflow links 和 guides 不依赖 JS-only discovery；保留 cluster 语义。
- **Assets / release lineage：** 重点路由 HTML 与 JS/CSS/Worker 资产身份一致；Production marker 与实际 deployed application lineage 可解释。
- **Page experience：** LCP ≤ 2.5s、INP < 200ms、CLS < 0.1 是 Google 推荐的体验参考；无真实用户数据时只写注明 synthetic 的实验结果，不声称真实 CWV。
- **Accessibility / mobile：** 标签、键盘、焦点、320/360/390px 与桌面布局；结果、复制/下载控件可见且可操作。
- **Trust / privacy：** 区分 browser-only / localStorage / first-party Function relay / third-party API or CDN / device permissions；不泛化“完全本地”。
- **Structured data：** 与页面真实可见内容一致；不标虚假评分、评论或不适用的 FAQ rich result。

## 6. 全局交付物与关闭条件

每个子批结束后，必须留下：
- 一个明确的 GitHub Issue / acceptance spec；
- 一份竞品实测研究记录（真实 URL、访问日期、对照表和决策）；
- 一个连贯 PR（source + test + docs）；
- 当前 PR head 的 CI / Verify 证据；
- 影响页面产物时的 Preview / Production 验收；
- 回写矩阵、总入口、当前执行看板和唯一 backlog。

不预设日历工期；以验收状态推进。研究完成不代表开发完成，PR 合并不代表生产验收。