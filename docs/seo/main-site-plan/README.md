# DigDevBox 主站 SEO 计划目录

本目录是 **DigDevBox 主站唯一总计划和工具研究工作区**，只覆盖 `yqh-core/dev-tools` / `https://www.digdevbox.com/`。

- [完整主计划 MASTER-PLAN.md](MASTER-PLAN.md)：项目边界、当前状态、分阶段路线图、P0/P1/P2/P3、验收标准、阻塞与商业化边界。
- [121 工具竞品矩阵 TOOL-COMPETITOR-MATRIX.md](TOOL-COMPETITOR-MATRIX.md)：全部现有工具路由、当前关键词/意图/优先级、竞品候选、逐工具比较重点和研究状态。
- [执行方法 EXECUTION-PLAYBOOK.md](EXECUTION-PLAYBOOK.md)：单工具审查、竞品研究 SOP、SEO 与产品验收、PR 协作、研究模板。
- [分批执行看板 BATCH-PLAN.md](BATCH-PLAN.md)：Batch 0 生产验收、13 个 P0 子批、63 个 P1、5 个 JSON 配套路由、37 个 P2、3 个 P3 与 6 个非任务簇路线（4 个独立 allowlist + 2 个受控分类兜底）。

## 当前执行重点

**Batch 0 已完成；当前唯一产品代码批次是 [PR #641 — P0-C Password / UUID v1 CSPRNG correction](https://github.com/yqh-core/dev-tools/pull/641)。** PR #638 的应用版本 2f4420b7c65a84c46e75adb1442facf451f11a61 已通过合并后 Main CI / Verify、Production Smoke、主页多视口视觉和 Main-only crawl / quality gate。生产爬取核验 260 个页面均返回 HTTP 200，未发现 404、重定向跳数或爬虫传输错误。

本批只修正现有 Password Generator 的字符池去重与逐位安全随机抽样、UUID v1 的默认 CSPRNG 初始化；ULID 保持 KEEP。待 PR #641 最终 head 的 CI / Verify / Preview 终态后，再进行独立 Production 验收。P0-D 日期转换修复排在 P0-C 之后。

## 原有方法和架构继续有效

本目录不替代 `src/seo/routes.ts`、`src/seo/keyword-map.ts`、`src/seo/clusters.ts`、`src/seo/tool-page.ts`、双语 guide 数据和当前 build/crawl gates。若文档与当前源代码冲突，以当前 Main 源文件和最近已接受的验收记录为准，并在 PR 中修正文档。

## 维护规则

每完成一个工具研究，就更新矩阵中对应路径的状态和 Issue/PR 证据；不维护另一个重复关键词注册表，不写未经验证的竞品结论，不批量生成薄内容。
