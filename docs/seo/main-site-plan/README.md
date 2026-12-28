# DigDevBox 主站 SEO 计划目录

本目录是 **DigDevBox 主站唯一总计划和工具研究工作区**，只覆盖 `yqh-core/dev-tools` / `https://www.digdevbox.com/`。

- [完整主计划 MASTER-PLAN.md](MASTER-PLAN.md)：项目边界、当前状态、分阶段路线图、P0/P1/P2/P3、验收标准、阻塞与商业化边界。
- [121 工具竞品矩阵 TOOL-COMPETITOR-MATRIX.md](TOOL-COMPETITOR-MATRIX.md)：全部现有工具路由、当前关键词/意图/优先级、竞品候选、逐工具比较重点和研究状态。
- [执行方法 EXECUTION-PLAYBOOK.md](EXECUTION-PLAYBOOK.md)：单工具审查、竞品研究 SOP、SEO 与产品验收、PR 协作、研究模板。
- [分批执行看板 BATCH-PLAN.md](BATCH-PLAN.md)：Batch 0 生产验收、13 个 P0 子批、63 个 P1、5 个 JSON 配套路由、37 个 P2、3 个 P3 与 6 个非任务簇路线（4 个独立 allowlist + 2 个受控分类兜底）。

## 当前执行重点（2026-12-28）

- 当前 Main baseline 为 f425ecffd43653f5941e82709ad6c772aae109e8（PR #671 商业化政策文档更新）。最新可部署应用 revision 仍为 6c43250d7fca1d8e32fd69d7a08ab0ea3e3fc64f（PR #650 / P0-E）。
- #627 首页视觉 Production 验收保持 CLOSED；Issue #622 因 2026-12-28 Production Smoke #52322998482 在 /http-headers/ 返回旧、新 build marker 而重新 OPEN。Main-only crawl #52322998438 的 260/260 HTTP 200 不能替代 marker parity 验收。
- 当前优先工作是诊断 PR #672：比较 exact successful Cloudflare Pages check 的 deployment-pinned preview 与 Production custom domain；保持 fail-closed，不修改 Cloudflare/DNS/Worker/生产设置，不手动重复 Smoke/Crawl。CI 已 SUCCESS，Main Verify / Build 和 Pages preview 正在执行。
- P0-F Regex Tester / Regex Memo 暂停；合并后的审查和实现保存在 draft PR #662，待 #622 闭环后再刷新到最新 Main。Issue #664 sticky y flag 保持独立。
- WSL2 环境已记录在 DigImg Issues #79/#114/#128 与 PR #143；当前 Runner 队列仍有任务等待。主站 dev-tools 是公开仓库，继续使用免费的标准 Hosted runner。
- 所有产品继续免费；未来 affiliate/referral 和 lead generation 仅在流量/意图证据、合作方匹配、隐私与 consent 就绪后实施。Lead 必须单独主动提交并明确披露，严禁出售或转发免费工具输入。AdSense #196 仍 BLOCKED / UNKNOWN。
- 不查看 GSC、GA4、Bing、流量、排名、搜索量、广告表现或收益数据。
## 原有方法和架构继续有效

本目录不替代 `src/seo/routes.ts`、`src/seo/keyword-map.ts`、`src/seo/clusters.ts`、`src/seo/tool-page.ts`、双语 guide 数据和当前 build/crawl gates。若文档与当前源代码冲突，以当前 Main 源文件和最近已接受的验收记录为准，并在 PR 中修正文档。

## 维护规则

每完成一个工具研究，就更新矩阵中对应路径的状态和 Issue/PR 证据；不维护另一个重复关键词注册表，不写未经验证的竞品结论，不批量生成薄内容。
