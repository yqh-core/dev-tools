# DigDevBox 主站 SEO 计划目录

本目录是 **DigDevBox 主站唯一总计划和工具研究工作区**，只覆盖 `yqh-core/dev-tools` / `https://www.digdevbox.com/`。

- [完整主计划 MASTER-PLAN.md](MASTER-PLAN.md)：项目边界、当前状态、分阶段路线图、P0/P1/P2/P3、验收标准、阻塞与商业化边界。
- [121 工具竞品矩阵 TOOL-COMPETITOR-MATRIX.md](TOOL-COMPETITOR-MATRIX.md)：全部现有工具路由、当前关键词/意图/优先级、竞品候选、逐工具比较重点和研究状态。
- [执行方法 EXECUTION-PLAYBOOK.md](EXECUTION-PLAYBOOK.md)：单工具审查、竞品研究 SOP、SEO 与产品验收、PR 协作、研究模板。
- [分批执行看板 BATCH-PLAN.md](BATCH-PLAN.md)：Batch 0 生产验收、13 个 P0 子批、63 个 P1、5 个 JSON 配套路由、37 个 P2、3 个 P3 与 6 个非任务簇路线（4 个独立 allowlist + 2 个受控分类兜底）。

## 当前执行重点

**2026-12-19 状态：** P0-D [PR #643](https://github.com/yqh-core/dev-tools/pull/643) 已以 `a716a3a7e687e2920ea67bedecdf111cb28db634` 合并；精确 PR head 的 CI、完整 Verify（596 个 Main Chromium 测试通过）、Build 和 Pages Preview 均通过。合并 SHA 的 Main CI 已通过，Main Verify 正在执行 API Studio validation；Production smoke / crawl 尚未验收，不能标记为生产完成。P0-E [Issue #645](https://github.com/yqh-core/dev-tools/issues/645) 继续等 P0-D 的 Production 门禁闭环。

旧 P0-D 说明保留为历史记录，当前以 [最新执行 checkpoint](../methodology/execution-checkpoint-2026-12-18-mainline-current.md) 为准。

**Batch 0 和 P0-C 已完成 Production acceptance；当前唯一产品代码批次为 P0-D 日期 / Epoch 转换修复。** P0-C [PR #641](https://github.com/yqh-core/dev-tools/pull/641) 已合并为 `ec43cb3ba1974d9e667da2140a5dbc7cc5505d87`。合并 SHA 的 Main CI #50315823311 / Verify #50315823410 均 SUCCESS；精确 Production marker 通过 Smoke #50318523515 和 Main-only Crawl #50318523367（260/260 HTTP 200，0 个 404、重定向跳数、爬虫传输错误和 accepted false positives；26 个 out-of-scope links skipped）。

当前 P0-D [Draft PR #643](https://github.com/yqh-core/dev-tools/pull/643) 基于该验收 SHA，只修改现有 Date Converter、Unix Timestamp Converter 及共享 datetime predicates / SEO workflow / navigation grouping：支持负秒与负毫秒、明确短负数的秒优先与手动毫秒选择，并让两路 Date workflow 与首页/侧栏任务主组成为 Date，同时保留 JWT related links。PR 精确 head CI / Verify / Preview 和人工截图复核尚待终态；不能视为已发布。

## 原有方法和架构继续有效

本目录不替代 `src/seo/routes.ts`、`src/seo/keyword-map.ts`、`src/seo/clusters.ts`、`src/seo/tool-page.ts`、双语 guide 数据和当前 build/crawl gates。若文档与当前源代码冲突，以当前 Main 源文件和最近已接受的验收记录为准，并在 PR 中修正文档。

## 维护规则

每完成一个工具研究，就更新矩阵中对应路径的状态和 Issue/PR 证据；不维护另一个重复关键词注册表，不写未经验证的竞品结论，不批量生成薄内容。
