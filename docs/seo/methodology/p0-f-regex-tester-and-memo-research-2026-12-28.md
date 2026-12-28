# P0-F — Regex Tester / Regex Memo 产品与竞品研究

> 日期：2026-12-28  
> 研究基线：`yqh-core/dev-tools` Main，PR #656 合并后  
> 范围：仅 `/regex-tester` 与 `/regex-memo` 两个现有主站路由  
> 状态：RESEARCHED；窄范围实现候选待本地测试路径确认  
> 数据边界：未读取 GSC、GA4、Bing、流量、排名、搜索量、广告或收入数据

## 1. 研究结论

**KEEP JavaScript-only 定位，不复制 Regex101 的多引擎 IDE。** DigDevBox 的优势应是免费、轻量、明确的 JavaScript 原生语义、浏览器内处理、任务测试与错误恢复，而不是堆叠与成熟竞品重复的大型功能。

本轮找到一个低风险、明确的产品缺口：Regex Tester 的解释器已能解释 sticky `y` flag，但当前 UI 和 flags builder 没有暴露它。建议作为 P0-F 最小代码变更，补上 UI 开关、flags 组合和回归测试。

Regex Memo 的内容是有价值的速查表，但当前并非完整的现代 JavaScript RegExp 参考：未系统覆盖全部 flags（尤其 `d/g/i/m/s/u/v/y`）、Unicode property escapes、sticky 行为及现代 JS 的部分语义。其锁定标题包含 “Complete Regular Expression Reference”，需要后续内容校准；由于 S1′ 公共文案冻结，本轮只记录内部内容 Brief，不直接修改公开内容。

## 2. 当前产品事实（源码核查）

### `/regex-tester`
- 原生 JavaScript `RegExp` 引擎；界面明确显示 “JavaScript RegExp”，并对 Python 风格命名组等不兼容语法给出 Review 提示。
- 输入通过独立 Web Worker 执行；300ms 超时后终止 Worker，避免灾难性回溯长期占用主线程；有超时后恢复回归。
- 支持实时匹配、普通捕获组 / 命名组、源文本索引、替换预览、正负 named test cases、测试顺序调整、聚合 PASS/FAIL、模式解释、flag 解释、正则图形化和预置模式。
- 当前 flags builder 暴露 `g/i/m/s/u/v`，内部始终加入 `d` 以显示匹配索引；`u` 与 `v` 互斥。
- `explainRegexFlags()` 已有 `y` 的解释，但 Vue 状态、flags builder、checkbox 与 E2E 尚未提供 sticky flag 控件。这是本轮确认的窄差距。
- 正则本身通过既有 query/localStorage composable 处理；测试文本和命名 test cases 不通过服务端 API 发送。当前未发现跨站上传功能。
- E2E 已覆盖：常见语法解释、命名组与替换 token、灾难性回溯超时与恢复、非法表达式恢复、390px 键盘操作、预置模式、named test cases / captures / source ranges。

### `/regex-memo`
- 当前为静态 Markdown 速查表，覆盖常见字符、空白、字符集、转义、量词、边界、匹配、分组和反向引用。
- 外链指向 MDN JavaScript Regular Expressions 与 RegExplained。
- 当前缺少一个系统的现代 JS flags 参考表；部分语义说明需要以 MDN 的 JavaScript 具体实现为准。
- 当前锁定 title：`Regex Cheat Sheet — Complete Regular Expression Reference`。不在本轮改 title、H1、guide、FAQ、description 或其他受 S1′ 保护的公开文案。

## 3. 竞品与替代方案

| 产品 | 已核实能力 | 用户价值 / 对 DigDevBox 的启示 |
|---|---|---|
| [Regex101](https://regex101.com/) | 多种 flavor（PCRE2、JavaScript、Python、Go、Java、.NET、Rust、POSIX 等）；匹配 / 替换 / 提取、unit tests、debugger、railroad diagram、converter、AI、结果导出；部分能力标记 Pro。 | 多引擎和深度调试是强项，但也让用户必须清楚选择 flavor。DigDevBox 不应伪装支持其他引擎；应把 JS 语义边界说清楚。 |
| [RegExr](https://regexr.com/) / [开源项目](https://github.com/gskinner/regexr) | JavaScript 与 PHP/PCRE；实时结果、hover 解释、Tests、Reference、Save & Share、Community Patterns、Undo/Redo。 | 参考资料、测试和可复用模式是长期价值。DigDevBox 已有解释与正负测试；缺口更接近 test suite portability，而不是再做一份大而全编辑器。 |
| [DevToolStack Regex Tester 讨论](https://www.reddit.com/r/SideProject/comments/1vf0apd) | 作者描述为浏览器内 JavaScript 引擎、无上传/无后端、捕获组和常用 flags，并设置匹配数上限。该信息来自作者自述，未作为独立审计事实。 | “轻量、零上传、JS-only”已是可竞争定位，不能只靠口号；应以实际 Worker 隔离、超时终止、清晰语义和回归测试证明。 |
| [MDN JavaScript RegExp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/RegExp) | 权威定义 `d/g/i/m/s/u/v/y` flags；`u` 与 `v` 互斥；`d` 提供 match indices；`y` 为 sticky matching。 | 作为 JavaScript 语义正本；不要用 PCRE/Python 的规则替代 JS。 |

## 4. 公开用户反馈与痛点（定性样本，不代表统计结论）

- [Regex101 作者在 r/regex 的 2026-12 更新](https://www.reddit.com/r/regex/comments/1yn4ket/)：用户感谢长期免费可用的核心功能；有用户明确赞赏核心 debugger 未被 paywall 隔离；也有人认为订阅价格偏高、希望传统买断/长期可用许可。作者展示了离线桌面、local workspaces、多标签、多个 test strings、capture-level assertions、benchmark 和测试导出等能力。
- [r/regex 关于跨语言复用的讨论](https://www.reddit.com/r/regex/comments/1ran4ex/)：参与者强调 regex flavor 差异，建议提问时明确指定引擎；相同表达式在不同运行时可能产生不同结果。
- [r/regex 关于 `\d` 的近期讨论](https://www.reddit.com/r/regex/comments/1yvewph/)：Python 与 JavaScript 对 Unicode 数字的匹配行为不同，说明“看似通用”的模式可能在不同 flavor 下不一致。
- [r/webdev 对 Regex101 的讨论](https://www.reddit.com/r/webdev/comments/18pkxy6/)：用户提及 debugger 帮助理解回溯，也提及需要大量测试用例以避免 false positives / false negatives。
- [r/learnprogramming 的学习讨论](https://www.reddit.com/r/learnprogramming/comments/1woyfcr/)：用户常忘记语法并依赖查阅，支持保留易检索的 cheat sheet；不是增加更多模板文章的理由。

这些都是公开社区的个案反馈。只用于发现任务痛点，不作为市场份额、普遍偏好或 Google 排名证据。

## 5. DigDevBox 的竞争力判断

### 应保留并强调的真实差异
1. JavaScript 原生语义，不在其他引擎上做近似模拟。
2. Worker 隔离 + 明确超时终止与恢复，而不是让复杂表达式冻结整个页面。
3. 正负命名测试用例、捕获组与 source range、替换预览、语法解释结合成一个紧凑工作流。
4. 浏览器内执行，避免将用户粘贴的日志、代码片段或客户文本发送到服务器。
5. 免费核心功能；不要求账号、不做付费门槛。

### 窄范围实现建议
- **P0-F code candidate：** 增加 Sticky search `y` checkbox；将状态加入 computed flags 与 watcher；保留 `d` index 行为；增加 service + E2E 回归。
- **验收用例：** pattern `\d` / input `1a2`；`dg` 应匹配 index 0 和 2，`dgy` 应只匹配 index 0；同时验证 flag explanation 显示 sticky 说明、切换后结果即时更新、320/390px 和键盘操作不回归。
- **后续候选（暂不实现）：** named test cases 的显式 JSON export/import。导出必须是用户主动点击、明确告知会包含用户输入样本、不经网络；导入需校验 schema / 大小 / case 数量，并保留当前 Worker timeout。先评估真实任务价值与实现复杂度，不自动持久化敏感测试文本。
- **内容候选（BLOCKED by S1′）：** 为 Regex Memo 编制现代 JS flags / Unicode / replacement / sticky 内容 Brief；未获正式解冻前，不改公开标题、H1、guide、FAQ、description 或正文。

## 6. 不做的事情
- 不扩展 PCRE、Python、Java、.NET 等多引擎执行；不通过模拟声称兼容其他运行时。
- 不引入 AI regex generation、云端保存、账户体系、远程 API、上传或跨站同步。
- 不新增 URL，不新增近重复内容页，不改 keyword-map 主关键词、不改 title lock、不改 canonical / Sitemap。
- 不使用旧 GSC / Bing / rank / volume 记录做决策；本研究未访问这些数据。
- 不更改 AdSense、CMP、consent、广告、商业链接或 lead capture。

## 7. 验收与状态
- [x] 源码、现有 E2E 与服务测试核查
- [x] 直接竞品功能核查（Regex101 / RegExr）
- [x] 替代方案与社区反馈样本核查
- [x] JavaScript flag 语义与 MDN 核验
- [ ] Sticky `y` UI + service + E2E implementation — tracked in [Issue #664](https://github.com/yqh-core/dev-tools/issues/664)
- [ ] 本地完整测试 / CI / Verify
- [ ] Production validation（仅当变更影响可部署页面时，按既有 release gate 执行）

**结论：** P0-F 研究已完成；下一步是一个边界明确的 sticky-flag 功能修复。由于当前 GitHub 连接看不到用户所说的 WSL 仓库，且本会话不能直接执行用户设备上的 WSL，代码变更在可用本地测试/CI 路径确认前不合并。

## 8. Sources
- https://regex101.com/
- https://regexr.com/
- https://github.com/gskinner/regexr
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/RegExp
- https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
- https://www.reddit.com/r/regex/comments/1yn4ket/
- https://www.reddit.com/r/regex/comments/1ran4ex/
- https://www.reddit.com/r/regex/comments/1yvewph/
- https://www.reddit.com/r/webdev/comments/18pkxy6/
- https://www.reddit.com/r/learnprogramming/comments/1woyfcr/
- https://www.reddit.com/r/SideProject/comments/1vf0apd/

Research accessed: 2026-12-28.
