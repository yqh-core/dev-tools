# DigDevBox 主站 SEO 计划目录

本目录是 **DigDevBox 主站唯一总计划和工具研究工作区**，只覆盖 `yqh-core/dev-tools` / `https://www.digdevbox.com/`。

- [完整主计划 MASTER-PLAN.md](MASTER-PLAN.md)：项目边界、当前状态、分阶段路线图、P0/P1/P2/P3、验收标准、阻塞与商业化边界。
- [121 工具竞品矩阵 TOOL-COMPETITOR-MATRIX.md](TOOL-COMPETITOR-MATRIX.md)：全部现有工具路由、当前关键词/意图/优先级、竞品候选、逐工具比较重点和研究状态。
- [执行方法 EXECUTION-PLAYBOOK.md](EXECUTION-PLAYBOOK.md)：单工具审查、竞品研究 SOP、SEO 与产品验收、PR 协作、研究模板。
- [分批执行看板 BATCH-PLAN.md](BATCH-PLAN.md)：Batch 0 生产验收、13 个 P0 子批、63 个 P1、5 个 JSON 配套路由、37 个 P2、3 个 P3 与 6 个非任务簇路线（4 个独立 allowlist + 2 个受控分类兜底）。

## 当前唯一最高优先级

完成 [Issue #627 — homepage visual Production browser lane](https://github.com/yqh-core/dev-tools/issues/627)。[#622](https://github.com/yqh-core/dev-tools/issues/622) 的 route-marker Production Smoke、Phone Parser browser 6/6、fresh Main-only crawl + quality gate 已通过并按 completed 关闭。PR #630 已合并为 Main 9d795ded99db3063387c5b74c55e23bb1a752114，但 post-merge production visual job 因 E2E-only 路径分类而 SKIPPED，并非验收通过。[PR #631](https://github.com/yqh-core/dev-tools/pull/631) 正在补齐触发条件：homepage visual spec / release classifier 变更时运行当前 Production browser lane，不等待部署、不触发全站 crawl。待其 CI / Verify、合并后的真实 Production visual suite 通过后再关闭 #627。

## 原有方法和架构继续有效

本目录不替代 `src/seo/routes.ts`、`src/seo/keyword-map.ts`、`src/seo/clusters.ts`、`src/seo/tool-page.ts`、双语 guide 数据和当前 build/crawl gates。若文档与当前源代码冲突，以当前 Main 源文件和最近已接受的验收记录为准，并在 PR 中修正文档。

## 维护规则

每完成一个工具研究，就更新矩阵中对应路径的状态和 Issue/PR 证据；不维护另一个重复关键词注册表，不写未经验证的竞品结论，不批量生成薄内容。
