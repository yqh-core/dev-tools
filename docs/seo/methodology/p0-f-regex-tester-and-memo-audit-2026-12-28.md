# P0-F — Regex Tester / Regex Memo 产品与竞品审查（2026-12-28）

- 状态：源码审查与竞品研究已完成；最小代码修复已在独立 PR #658 中实施，等待精确 head 验证。
- 范围：DigDevBox Main，现有路由 \`/regex-tester\` 与 \`/regex-memo\`。
- 基线：Main SHA \`b682438a83d03ab97f7ee9c9743ce983a74689f6\`。
- 边界：不看 GSC、GA4、Bing、流量、排名、搜索量、广告表现或收益；不新增 URL；S1′ 标题与公开文案保持冻结。

## 1. 用户任务与页面职责

| 路由 | 主要任务 | 现有关键词定位 | 结论 |
|---|---|---|---|
| \`/regex-tester\` | 在真实文本上调试 JavaScript 正则，检查匹配、捕获、替换和回归样例 | P0 / \`regular expression tester\` / debug | 保留独立交互工具 |
| \`/regex-memo\` | 快速查找常见 JavaScript 正则语法并复制片段 | P0 / \`regex cheat sheet\` / lookup | 保留独立参考页 |

两页承担不同用户任务，不合并，也不新增语言/引擎变体页。

## 2. 当前产品能力（源码核实）

### Regex Tester
- 直接使用浏览器 JavaScript \`RegExp\`；当前实现不是 PCRE、Python、Go 或 .NET 模拟器。
- 支持 \`d/g/i/m/s/u/v\` 标志；默认启用 global、dotAll、Unicode。
- 展示匹配位置、半开区间、编号捕获组、命名组及其范围。
- 提供 JavaScript replacement preview、示例文本生成、四个验证预设、命名正/负测试用例及 PASS/FAIL 汇总。
- 有 best-effort token/flag 解释和正则图示；未识别语法会标记 Review，不冒充完整解析器。
- 匹配和替换在独立 Web Worker 中执行；300ms 超时后终止 Worker，允许下一次输入重新执行。
- 已有 E2E 覆盖：解释器、命名组、替换 token、灾难性回溯超时恢复、无效语法恢复、键盘、390px、预设和测试用例；服务单测覆盖匹配/捕获/标志/解释器。
- 输入控件与服务当前未发现工具专属最大长度限制；共享 \`c-input-text\` 也没有 maxlength 属性。300ms Worker 终止是执行时间上限，不等于输入长度上限。

### Regex Memo
- 当前为 JavaScript 风格参考表，覆盖字符、空白、字符集、转义、量词、边界、匹配、分组/捕获。
- 现有 E2E 验证章节、表格、MDN/RegExplained 外链，并检查 320px / 390px 页面级无横向溢出。
- 当前页面标题锁定为 \`Regex Cheat Sheet — Complete Regular Expression Reference\`；公开标题和内容受 S1′ 冻结约束，本批不改。

## 3. 竞品与用户反馈

### regex101
- 当前公开产品支持 PCRE2、JavaScript、Python、Go、Java、.NET、Rust、POSIX 等多种 flavor；Match、Substitution、Extraction、Unit Tests、捕获组/命名组、替换、解释、调试器、图示、转换和导出等能力。
- 官方隐私文档明确：匹配、替换、Unit Tests、debugging、benchmark 和 file extraction 在浏览器本地执行；只有保存/发布 workspace 或调用 API/MCP 等操作才会发送相应字段。**因此“浏览器本地执行”本身不是 DigDevBox 独有卖点。**
- Unit Tests 属于 Free；桌面 App 与本地 workspace 属于 Pro。桌面端可离线打开本地文件、恢复多标签和草稿，workspace 可保存为文件并纳入 Git；AI、Library 和云保存需要连接。
- Debugger 有 Free 的 50-event PCRE2 preview，完整 trace/captures/details 属于 Pro。网站本身仍可免费使用。
- 来源：
  - https://regex101.com/
  - https://support.regex101.com/application/privacy/
  - https://support.regex101.com/editor/unit-tests/
  - https://docs.regex101.com/application/desktop-tabs/
  - https://support.regex101.com/application/regex101-pro/regex-debugger/

### RegExr
- 当前公开功能包括 JavaScript 与 PHP/PCRE、实时匹配、悬停解释、测试套件、Replace/List/Details/Explain、参考手册、撤销/重做及社区 pattern 保存/分享。
- 来源：https://regexr.com/

### 社区反馈（定性，不代表总体用户调查）
- 2026-12-17 regex101 作者发布桌面端/离线 workspace 后，Reddit 评论中有长期用户表示多年持续使用、日常依赖调试功能；用户特别认可本地草稿、可恢复多标签和 Git workspace。也有评论者表示希望本地工具不必先创建账户，说明账户门槛仍是部分用户的摩擦点。该帖约 630 个赞，但点赞/评论不是代表性用户调查，不应外推为市场份额或普遍需求。
- 其他开发者讨论反复提到 regex flavor 差异、语法学习曲线，以及测试样例/解释对排错的帮助。
- 来源：
  - https://www.reddit.com/r/SideProject/comments/1yn4wn5/i_built_regex101_as_a_side_project_over_a_decade/ (Dec 17, 2026)
  - https://www.reddit.com/r/webdev/comments/18pkxy6

### 竞品结论
不要复制 regex101 的付费 AI、跨引擎转换、社区云库或完整调试器，也不要为了功能数量追平 RegExr。regex101 已有本地执行、免费单测和强大的多 flavor 能力；DigDevBox 应聚焦更轻量的无账号浏览器工作流、JavaScript-only 语义准确性、清晰的安全超时、无需 workspace 账户的快速一次性任务，以及把正/负测试样例、捕获结果和 replacement preview 放在同一页面。不得宣称“独有本地处理”或未经 Network 验证的“绝不上传”。

## 4. 已发现的具体问题与证据

### P0-F1 — 空 pattern 的替换预览与匹配结果语义不一致（已在 PR #658 修复，待验证）
- \`matchRegex()\` 将空 pattern 视为 unset 并返回空结果。
- 但原 \`evaluateRegex()\` 仍无条件执行 \`text.replace(new RegExp(regex, flags), replacement)\`。
- 当 pattern 为空且 global 默认开启时，JavaScript 的空正则替换会在字符串边界插入 replacement；因此页面可能同时显示 “No match” 和被插入字符的替换预览。
- PR #658 将空 pattern 定义为 idle：返回空匹配、原样 replacement preview、空 sample；增加服务单测和浏览器 E2E。非空 pattern 的 JavaScript replace 语义保持不变。

### P0-F2 — 输入长度限制说明与实现不一致（源码确认到当前组件边界）
- \`src/tools/guides.en.ts\` 的 Regex Tester 说明称输入长度受到限制。
- Regex Tester 的输入组件没有传入 maxlength；\`c-input-text\` 没有 maxlength prop；当前 Regex Tester service 未发现长度上限校验。
- 现有 300ms Worker timeout 只限制一次执行时长，不限制传入 Worker 的文本长度或结构化克隆成本。
- 修复方向：先为输入长度制定可验证上限，补充超限提示和边界测试；上限值必须由真实浏览器/移动端验收确定，不凭空指定。公开 guide 文案仍受 S1′ 冻结，不在本批直接修改。

### P0-F3 — Regex Memo 的点号说明不完整（源码 + MDN 核实）
- 现有说明将 \`.\` 的默认排除项写为 LF/CR，但 ECMAScript line terminator 还包括 U+2028 LINE SEPARATOR 与 U+2029 PARAGRAPH SEPARATOR。
- \`s\` flag 会改变点号对这些 line terminator 的匹配行为；Regex Tester 当前默认启用 \`s\`，而 Memo 没有在该表项中解释这一点。
- MDN 明确列出四种 line terminator，并说明 \`s\` / dotAll 的影响：
  - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Cheatsheet
  - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/dotAll
- 修复方向：准备准确的内容修订与回归断言；由于 S1′ 冻结，本批不直接改公开 Memo 内容或锁定标题。

### P0-F4 — 移动端覆盖不对称
- Regex Memo 已覆盖 320px 与 390px。
- Regex Tester 当前专属 E2E 覆盖 390px，未见 320px 专项断言。
- 修复方向：在现有 Regex Tester E2E 增加 320px 输入、控制项、匹配表和替换预览可用性/横向溢出检查；不新增重复测试框架。

## 5. 建议实施顺序

1. [PR #658](https://github.com/yqh-core/dev-tools/pull/658)：修复空 pattern replacement preview，并增加服务/浏览器回归；精确 head CI / Verify / Build / Preview 尚待终态。
2. 为 P0-F2 做边界设计和真实浏览器测量，再确定上限；不要直接采用未经测量的数字。
3. 在现有 E2E 增加 320px 视口覆盖，并补充零宽匹配、Unicode/UTF-16 offsets 的边界测试。
4. 为 P0-F3 准备内容准确性修订；等待 S1′ 正式解冻后再改公开内容。
5. 每个代码批次只做同一类、可验收的改动；精确 SHA 跑 CI / Verify / Build / Preview，合并后再按可部署变更规则做 Production 验收。

## 6. Google Search Central 方法约束（2026-12-28 复核）

- 2025-12-17：JavaScript canonical 必须与原始 HTML canonical 保持一致；若无法在原始 HTML 正确设置，应避免先输出冲突 canonical。
- 2025-12-15：如果页面可能需要被索引，不要在原始 HTML 放置可能被 JavaScript 移除的 noindex；Google 对这种行为不作稳定保证。
- 2025-12-09：Google 会持续推出较小的核心算法更新；内容质量改进不需要等下一次大型核心更新。
- 2026-12-07：Sitemap \`lastmod\` 使用有效 W3C Datetime，且只在页面有实质更新时更新。
- 2026-12-02：AI 功能指导已整合进 AI optimization guide；继续以普通 SEO、真实产品价值和清晰内容为基础，不新增 AI-only schema、LLMs.txt 或模板化长尾页。
- 官方更新日志：https://developers.google.com/search/updates
- 官方 AI optimization guide：https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- 近期 Search Central 社区案例讨论了博客页较快被发现、交互式考试工具页却未被索引的情况。社区回复建议区分“已发现未抓取”和“已抓取未收录”，检查工具页的独立服务端内容、与模板页的差异及上下文内链；这是个案和专家建议，不是 Google 对 DigDevBox 的诊断，也不构成索引保证。对主站的可迁移结论是：工具页必须在初始 HTML 中呈现具体任务价值，不能只依赖重复的交互组件。不要因此查看或刷新本项目的 Search Console 数据。
- 社区案例：https://support.google.com/webmasters/thread/482333549/new-next-js-site-blog-pages-indexing-quickly-but-interactive-exams-tool-pages-are-not-indexed?hl=en

- 2026-12-27 Search Central Community 讨论了 sitemap 状态仍 pending、URL live test 可访问和手动 Request indexing quota。Product Expert 的建议是不要把手动请求当作批量提交机制；优先维护 sitemap 与可发现的内部链接，并让常规抓取推进。此为社区建议，不替代 Google 官方文档，也不意味着本项目需要查看 GSC 或重复请求收录。
- 社区案例：https://support.google.com/webmasters/thread/482916468/indexing-and-crawling?hl=en
- Google JavaScript SEO 基础文档：https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics

## 7. 决策

- 保留两个独立 URL、现有 P0 关键词映射、S1′ 标题和现有 SEO 注册架构。
- 当前可立即实施的最小代码修复已在 PR #658 中提交；输入上限需要测量后定值；Memo 文案修订等待 S1′ 解冻。
- 不创建新目录页、不新增关键词注册系统、不引入付费爬虫、不做广告/consent/AdSense 设置变更。
- 本审查不声称带来排名、流量或收益提升。
