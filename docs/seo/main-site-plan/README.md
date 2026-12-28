# DigDevBox 主站 SEO 计划目录

本目录是 **DigDevBox 主站唯一总计划和工具研究工作区**，只覆盖 `yqh-core/dev-tools` / `https://www.digdevbox.com/`。

- [完整主计划 MASTER-PLAN.md](MASTER-PLAN.md)：项目边界、当前状态、分阶段路线图、P0/P1/P2/P3、验收标准、阻塞与商业化边界。
- [121 工具竞品矩阵 TOOL-COMPETITOR-MATRIX.md](TOOL-COMPETITOR-MATRIX.md)：全部现有工具路由、当前关键词/意图/优先级、竞品候选、逐工具比较重点和研究状态。
- [执行方法 EXECUTION-PLAYBOOK.md](EXECUTION-PLAYBOOK.md)：单工具审查、竞品研究 SOP、SEO 与产品验收、PR 协作、研究模板。
- [分批执行看板 BATCH-PLAN.md](BATCH-PLAN.md)：Batch 0 生产验收、13 个 P0 子批、63 个 P1、5 个 JSON 配套路由、37 个 P2、3 个 P3 与 6 个非任务簇路线（4 个独立 allowlist + 2 个受控分类兜底）。

## 当前执行重点（2026-12-28）

- P0-E \`/numeronym-generator/\` 已通过 [PR #650](https://github.com/yqh-core/dev-tools/pull/650) 合并；内部主关键词定位已闭环，公开标题与页面文案保持 S1′ 冻结。
- 当前下一批为 P0-F：现有 \`/regex-tester/\` 与 \`/regex-memo/\`。源码/竞品审查已记录在 [P0-F audit](../methodology/p0-f-regex-tester-and-memo-audit-2026-12-28.md)；最小空 pattern 修复见 [PR #658](https://github.com/yqh-core/dev-tools/pull/658)，等待精确 head 验证。输入上限须测量后确定，Memo 内容修订等待 S1′ 正式解冻。
- 当前 Mainline 与主站范围以 [2026-12-28 execution checkpoint](../methodology/execution-checkpoint-2026-12-18-mainline-current.md) 和 [BATCH-PLAN.md](BATCH-PLAN.md) 为准。
- 其他站点暂不启动新的 SEO 实施批次；PR #654 的九站 weekly crawl 扩展暂缓。所有工具保持免费，未来商业化必须透明披露，Lead 只能来自独立明确 opt-in，严禁出售/转发工具输入。
- 不查看 GSC、GA4、Bing、流量、排名、搜索量、广告表现或收益数据。

## 原有方法和架构继续有效

本目录不替代 `src/seo/routes.ts`、`src/seo/keyword-map.ts`、`src/seo/clusters.ts`、`src/seo/tool-page.ts`、双语 guide 数据和当前 build/crawl gates。若文档与当前源代码冲突，以当前 Main 源文件和最近已接受的验收记录为准，并在 PR 中修正文档。

## 维护规则

每完成一个工具研究，就更新矩阵中对应路径的状态和 Issue/PR 证据；不维护另一个重复关键词注册表，不写未经验证的竞品结论，不批量生成薄内容。
