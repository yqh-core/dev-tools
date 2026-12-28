# DigDevBox 主站 SEO 计划目录

本目录是 **DigDevBox 主站唯一总计划和工具研究工作区**，只覆盖 `yqh-core/dev-tools` / `https://www.digdevbox.com/`。

- [完整主计划 MASTER-PLAN.md](MASTER-PLAN.md)：项目边界、当前状态、分阶段路线图、P0/P1/P2/P3、验收标准、阻塞与商业化边界。
- [121 工具竞品矩阵 TOOL-COMPETITOR-MATRIX.md](TOOL-COMPETITOR-MATRIX.md)：全部现有工具路由、当前关键词/意图/优先级、竞品候选、逐工具比较重点和研究状态。
- [执行方法 EXECUTION-PLAYBOOK.md](EXECUTION-PLAYBOOK.md)：单工具审查、竞品研究 SOP、SEO 与产品验收、PR 协作、研究模板。
- [分批执行看板 BATCH-PLAN.md](BATCH-PLAN.md)：Batch 0 生产验收、13 个 P0 子批、63 个 P1、5 个 JSON 配套路由、37 个 P2、3 个 P3 与 6 个非任务簇路线（4 个独立 allowlist + 2 个受控分类兜底）。

## 当前执行重点（2026-12-28）

- P0-E /numeronym-generator/ 已通过 PR #650 合并；内部关键词映射闭环，公开标题与文案保持 S1′ 冻结。
- 当前 P0-F 是现有 /regex-tester/ 与 /regex-memo/。Unicode flags / u-v 互斥、空 pattern replacement preview 回归和源码/竞品审查已整合在 PR #662 与本目录 BATCH-PLAN / audit 中；精确 head CI / Verify / Build / Preview 终态前不得合并。
- 下一独立产品任务为 sticky y flag（Issue #664）；输入长度上限须实测后确定；Regex Memo 公开内容修订等待 S1′ 正式解冻。
- 主站优先；其他网站不启动并行 SEO 批次。所有工具保持免费；未来广告/affiliate 需透明披露，lead 仅能来自独立明确 opt-in，严禁出售/转发免费工具输入。AdSense #196 仍 BLOCKED / UNKNOWN。
- WSL2 Runner 用于私有 DigImg；主站 dev-tools 为公开仓库，继续使用免费公共 Hosted runner。不得查看 GSC、GA4、Bing、流量、排名、搜索量、广告表现或收益数据。
## 原有方法和架构继续有效

本目录不替代 `src/seo/routes.ts`、`src/seo/keyword-map.ts`、`src/seo/clusters.ts`、`src/seo/tool-page.ts`、双语 guide 数据和当前 build/crawl gates。若文档与当前源代码冲突，以当前 Main 源文件和最近已接受的验收记录为准，并在 PR 中修正文档。

## 维护规则

每完成一个工具研究，就更新矩阵中对应路径的状态和 Issue/PR 证据；不维护另一个重复关键词注册表，不写未经验证的竞品结论，不批量生成薄内容。
