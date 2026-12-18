# DigDevBox 主站 SEO 分批执行与接手看板

> 更新日期：2026-12-18 · 唯一范围：`https://www.digdevbox.com/` / `yqh-core/dev-tools`  
> 数据来源：当前 Main 的 `src/seo/keyword-map.ts`、`src/seo/clusters.ts`、`src/tools/index.ts`。  
> 按优先级和任务簇分批，不设虚假工期；每批必须留下研究、决策、实现与验收证据。

## 1. 当前准确状态

- 总计划 PR #626 / 分批计划 PR #629 均已合并。
- 当前 Main 文档 HEAD：`5073e8fb0e1d12bbff90fc5935627a2cc5a7d5f6`（PR #634，docs-only）；最新应用 / 浏览器验收代码 SHA：`9f46e24f8bb0743f5719798ac7989d18e27dfa5`（PR #631，测试分类器 / 回归测试）。
- 最近用户可见应用发布 / Production build marker：PR #620 / `f90d9182ceab103b1d87ef25d4678f3400219694`。
- PR #631 精确 head CI、Verify（含 Main Chromium E2E）、Build、CoderKit / API Studio Preview 均 SUCCESS；合并后 Main CI #50254998789 与 Verify #50254998768 均 SUCCESS。
- **PR #631 的真实 Production 验收已通过：** [Post-deploy Smoke #50257338617](https://github.com/yqh-core/dev-tools/actions/runs/50257338617) 中 `production-smoke` 与 `production-homepage-visual` 两个 job 均实际执行并 SUCCESS；主页多视口截图 / geometry 已上传，详见 [Production acceptance record](../methodology/acceptance-2026-12-18-production-homepage-visual.md)。
- [Issue #622](https://github.com/yqh-core/dev-tools/issues/622) CLOSED / completed：route-marker Production Smoke、Phone Parser 6/6 和 fresh Main-only crawl + quality gate 通过；历史混合 marker 的 serving-layer 根因仍 UNKNOWN。
- [Issue #627](https://github.com/yqh-core/dev-tools/issues/627) CLOSED / completed：主页 320 / 360 / 390 / 1440px Production visual suite 8/8 passed；HTTP Status Checker 5/5、Unit Converter 4/4、Random Port Generator 2/2、IPv4 Subnet Calculator 6/6、Phone Parser 6/6 全部通过。
- PR #633（P0-A JSON Formatter audit）和 PR #634（P0-B JWT Parser audit）均已合并；文档只记录产品真实事实和差距，没有改 public copy 或产品代码。
- 121 个真实工具路由；116 条关键词主记录 + 5 条 JSON `alsoPaths`；EN / ZH 工具指南各 121 条。
- 主关键词优先级：P0 13 / P1 63 / P2 37 / P3 3；88 条 title 已落地锁定，28 条 `landed:false` 待评估。
- 26 个任务簇；4 条 STANDALONE_ALLOWLIST + 2 条无簇但采用受控同分类兜底的路由，共 6 条未进入任务簇；两种情况不得混为一谈。

## 2. 执行批次与顺序

### Batch 0 — Production acceptance（Foundation v1.0 的 P0 阻塞项）

**状态拆分：**
- **已完成：** [Issue #622](https://github.com/yqh-core/dev-tools/issues/622) 已 CLOSED / completed。PR #623 后的 Production Smoke route-marker gate、Phone Parser 生产浏览器测试和 fresh Main-only crawl + quality gate 已有同一主线验收证据。
- **当前阻塞：** [Issue #627](https://github.com/yqh-core/dev-tools/issues/627) OPEN，只跟踪 homepage visual lane 的根路径导航等待超时；这不是 #622 的混合 marker 缺陷复发。
- **已合入修正：** [PR #630](https://github.com/yqh-core/dev-tools/pull/630) 已合并为 9d795ded99db3063387c5b74c55e23bb1a752114。它仅将 8 次 homepage root navigation 与 3 次 reload 的等待条件改为 domcontentloaded，保留现有 UI assertions、截图、consent 测试和 percentage-calculator 路由导航，不拦截第三方域名。

**#622 的完成证据（2026-12-17）：**
1. Production Smoke [#50097825268](https://github.com/yqh-core/dev-tools/actions/runs/50097825268) 的 production-smoke job SUCCESS；fail-closed route marker parity gate 未发现不一致。
2. 同一 run 的 Phone Parser Production 浏览器回归 6/6 passed，覆盖 spreadsheet-safe / raw CSV、批量边界、超长行恢复和 320px / 390px 布局。
3. fresh Main-only crawl [#50097825249](https://github.com/yqh-core/dev-tools/actions/runs/50097825249) 的部署等待、Crawl Main 与 downstream quality gate 均 SUCCESS。
4. 同一 run 独立 homepage visual 截图步骤失败，因此另外建立 #627；不得将该失败混入 #622 的已完成范围。历史混合 marker 的根因仍 UNKNOWN，不做缓存或 Cloudflare 归因。

**#627 的剩余验收：**
1. 已确认 PR #630 合并后 Main CI #50251718097 / Verify #50251718044 均 SUCCESS；但 follow-up workflows #50251801558 / #50251801470 将 Production smoke、homepage visual 和 crawl jobs 全部 SKIPPED，原因是 E2E-only 文件被分类为不可部署，且没有触发 browser-control 路径。
2. [PR #631](https://github.com/yqh-core/dev-tools/pull/631) 已合并为 Main `9f46e24f8bb0743f5719798ac7989d18e27dfa5d`，新增 homepage visual spec / classifier 的 browser-control 触发条件。其精确 Head CI、Verify、Build 和两站 Preview 已 SUCCESS；Main push CI #50254998789 / Verify #50254998768 仍在执行。
3. Main Verify 完成后，检查正常 Post-deploy Smoke 的 `production-smoke` 与 `production-homepage-visual` 是否实际执行；它们必须完成并通过，才能关闭 #627。纯 E2E/classifier 变更不应触发新站点部署或全站 crawl。
4. Production visual 检查保留现有 hero、locale、consent、first-fold 和 320 / 360 / 390 / 1440px 截图断言。
4. 若失败发生在页面断言或截图几何，而不是等待事件，再针对实际失败证据修复；不得删用例、弱化断言、改变 consent defaults、屏蔽第三方域或修改 AdSense loader。
5. 只在产品 HTML / runtime 发生变化时，按既有主线流程做一次对应的 Production crawl + quality gate；纯 E2E 等待条件变更不得借口重跑无关的全站 SEO 审计。

**关闭条件：** #627 的合并后 Production homepage visual lane 完整通过；若另有真实 UI 断言失败，须先解决再关闭。

**禁止：** 盲目重跑工作流、重复旧 crawl、清缓存、猜测性 Cloudflare/DNS/Pages 改动、把 6/6 Phone Parser 测试或上一轮 crawl 充当 PR #630 合并后的 homepage visual PASS。PR #631 尚未通过 CI / Verify 或合并时，也不得声称已完成 #627。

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

**P0-A 初审结果（2026-12-18）：** 已完成源代码 / 直接竞品 / 双语指南 / 持久化行为核对，详见 [P0-A JSON Formatter 审查](../methodology/p0-a-json-formatter-product-truth-and-competitor-audit-2026-12-18.md)。目前判定为 KEEP 现有单文档 formatter 路由；JSON5 支持与默认排序需要补齐测试；错误行列是差异化候选；JSONL 关键词不属于此页的已实现能力；标题 / EN-ZH guide / Privacy 文案存在事实差异，但 S1′ 未 clearance，暂不更改公开内容。P0-A 仍是 discovery complete，未进入产品实现。

**P0-B 预审结果（2026-12-18）：** [JWT Parser 预审记录](../methodology/p0-b-jwt-parser-inspection-and-claim-fidelity-audit-2026-12-18.md)。KEEP 现有三段式 decode-only 边界；不增加验签、签发、JWKS 或 JWE。发现一个需回归确认的 claim fidelity 候选：`null` 值经 Lodash `toString()` 显示为空；建议后续添加 null / empty string / false / 0 的 service + browser tests。P0-B 当前只是源码与竞品预审，尚未验证并修复。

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
| `devops` | `/chmod-calculator`, `/cront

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

**P0-A 初审结果（2026-12-18）：** 已完成源代码 / 直接竞品 / 双语指南 / 持久化行为核对，详见 [P0-A JSON Formatter 审查](../methodology/p0-a-json-formatter-product-truth-and-competitor-audit-2026-12-18.md)。目前判定为 KEEP 现有单文档 formatter 路由；JSON5 支持与默认排序需要补齐测试；错误行列是差异化候选；JSONL 关键词不属于此页的已实现能力；标题 / EN-ZH guide / Privacy 文案存在事实差异，但 S1′ 未 clearance，暂不更改公开内容。P0-A 仍是 discovery complete，未进入产品实现。

**P0-B 预审结果（2026-12-18）：** [JWT Parser 预审记录](../methodology/p0-b-jwt-parser-inspection-and-claim-fidelity-audit-2026-12-18.md)。KEEP 现有三段式 decode-only 边界；不增加验签、签发、JWKS 或 JWE。发现一个需回归确认的 claim fidelity 候选：`null` 值经 Lodash `toString()` 显示为空；建议后续添加 null / empty string / false / 0 的 service + browser tests。P0-B 当前只是源码与竞品预审，尚未验证并修复。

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