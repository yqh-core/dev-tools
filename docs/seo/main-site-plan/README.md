## Latest authoritative continuation — 2026-12-29 (P0-F exact-head validation)

**Scope:** DigDevBox Main only — `https://www.digdevbox.com/` / `yqh-core/dev-tools`. No GSC, GA4, Bing performance, visits, impressions, clicks, rankings, search-volume, ad-performance or revenue data was accessed.

- **Main baseline:** `74ac77b88ec7acbc841a7ad031de5f67ba33f027` (PR #683, docs-only; Main CI #52337426425 and Verify #52337426582 passed). The accepted Production application marker remains `b682438a83d03ab97f7ee9c9743ce983a74689f6`; docs-only Main commits do not imply a new deployment.
- **Batch 0 closed:** Issue #622 is CLOSED. Production Smoke #52335555227 passed browser/Googlebot marker parity on 32 priority routes and homepage visual 8/8. Main-only Production crawl #52335555095 passed 260/260 HTTP 200, zero 404, redirects, crawler transport errors or accepted false positives; 26 out-of-scope links were intentionally skipped. This is technical crawl/release evidence, not Google indexation or ranking evidence. Historical serving-layer cause remains UNKNOWN.
- **P0-F code candidate:** Draft PR #682, branch `fix/p0-f-regex-current-main-20261229`. The code-only candidate head `319f5a59cac7fa132ab6d9fb5aee02a4e84685a0` was 17 commits ahead / 0 behind current Main. Exact-head CI #52339585901 and Verify #52339585869 both completed SUCCESS; Verify's Main validation and build jobs passed, while the separate API Studio validation was correctly skipped. The CI workflow's product build step is manual-only and was skipped; the Verify build job is the applicable successful build evidence.
- **Implementation scope:** existing Regex Tester only — validate against active JavaScript RegExp flags, mutually exclude `u` and `v`, preserve empty-pattern replacement preview, and add focused service / Playwright regressions. The 300 ms Worker timeout and recovery behavior remain unchanged. No new route, engine selector, public copy, keyword map, title/H1/meta, canonical, Sitemap, locale, account, cloud sync or paid feature.
- **Documentation reconciliation:** this update changes the PR head after the above code-only checks. Those earlier checks are not final acceptance of the new combined head; rerun exact-head CI and Verify after all documentation edits. Keep PR #682 Draft until the new head's required checks are terminal and successful and the final diff is reviewed. The separate Cloudflare `apistudio` check is not a DigDevBox Main Preview and must not be counted as one.
- **Next queue:** P0-G Basic Auth Generator (`/basic-auth-generator`) has a research-only source/competitor review. It is not authorized to overlap P0-F; proceed only after P0-F is merged and its Main handoff is reconciled. Sticky `y` remains separate Issue #664 and should be re-evaluated independently.
- **PR #685:** the consolidated Google guidance / Search Central Community / Main WSL2 runbook remains a separate documentation PR. Its exact-head CI #52339988157 passed; Verify #52339988053 was still IN_PROGRESS at the last check. Keep that branch frozen until terminal; then reconcile it onto the resulting Main and rerun its final exact-head checks.
- **WSL visibility:** the connected inventory contains 18 `yqh-core` repositories but does not expose the newly mentioned standalone WSL project. DigImg's `digimg-wsl2-01` runner remains private-repository scoped and is not reusable by public `dev-tools`. No local WSL execution, runner registration/routing, token, secret, billing, workflow, Production, DNS or Cloudflare change is claimed. The exact WSL repository URL is needed before that separate project can be inspected.
- **Commercialization:** all user-facing tools remain free and local-first. Future affiliate / relevant advertising / lead referrals require partner fit, transparent disclosures and privacy readiness. Any lead must be a separate, optional, user-initiated, informed and revocable submission that discloses recipient, purpose and required fields. Never sell or forward free-tool inputs. AdSense #196 remains BLOCKED / UNKNOWN.

---

## 最新权威续记 — 2026-12-29 00:25 JST（#622 已闭环，P0-F 恢复）

## 最新状态校正 — 2026-12-29 00:39 JST（Production crawl 已终态；旧检查不复用）

- 独立 Main-only Production crawl [#52335555095](https://github.com/yqh-core/dev-tools/actions/runs/52335555095) 已完成 SUCCESS：260/260 HTTP 200、0 个 404、0 个重定向、0 个 crawler transport errors、0 个 accepted false positives；26 个 out-of-scope links 按策略跳过。所有 indexable pages 具备 title、meta description 和 canonical；两条 noindex 页面按预期排除。该证据只证明技术爬取与质量门通过，不代表 Google 已收录或排名。
- Production marker Issue [#622](https://github.com/yqh-core/dev-tools/issues/622) 已 CLOSED：Smoke [#52335555227](https://github.com/yqh-core/dev-tools/actions/runs/52335555227) 在 32 个 priority routes 上通过 browser/Googlebot marker parity，homepage visual 8/8。历史 serving-layer 根因仍 UNKNOWN。
- P0-F 当前代码候选仍为 [PR #682](https://github.com/yqh-core/dev-tools/pull/682)。旧精确 head `cc762bb03daea23291e45b1592a267f15ee74e2d` 的 CI #52337436220 已 SUCCESS；Verify #52337436121 在本次校正前仍 IN_PROGRESS。**本校正会产生新 PR head；旧 head 的 CI/Verify 不得作为新 head 的最终验收**。保持 Draft，直到新精确 head 的 CI、Verify、Build 和适用 Preview 全部终态成功。
- Main 已通过 docs-only PR #683 前进到 `74ac77b88ec7acbc841a7ad031de5f67ba33f027`；P0-F branch 基于其父提交 `0ffb3ea`，应用代码基线未被 #683 改动。合并前仍须核对 README 合并结果与最新 Google guidance pointer。
- WSL2 Main runbook、最新 Main README 和 Search Central Community field notes 统一由 [PR #685](https://github.com/yqh-core/dev-tools/pull/685) 承载；旧 PR #680 / #684 已关闭为 superseded。DigImg 的 WSL 环境及 runner 仍限于 `yqh-core/digimg`，不与公开 `dev-tools` 共用；本轮没有实际执行 WSL，也没有改 runner 路由。
- 继续不访问 GSC、GA4、Bing、traffic、ranking、search volume、ad performance 或 revenue。保持 S1–S12 / S1′ 冻结、全免费与 local-first，不扩 URL、不动生产配置。

---


**唯一实施范围：DigDevBox Main**（yqh-core/dev-tools / https://www.digdevbox.com/）。其他网站继续暂缓；不查看 GSC、GA4、Bing、流量、排名、搜索量、广告表现或收益。

- Main HEAD 基线：0ffb3ea03267e23f57f14808f2b56432704b8f81（PR #679 docs-only 合并；PR 精确 CI #52335420357 / Verify #52335420368 均 SUCCESS）。最新部署应用 revision 仍是 6c43250d7fca1d8e32fd69d7a08ab0ea3e3fc64f。
- Batch 0 marker gate [#622](https://github.com/yqh-core/dev-tools/issues/622) 已 CLOSED：单次 post-merge Production Smoke [#52335555227](https://github.com/yqh-core/dev-tools/actions/runs/52335555227) 的 fail-closed marker 检查在 32 个优先页面上对比 Googlebot 与普通浏览器，均与已接受的 Production homepage build 一致；接受 build marker 为 b682438a83d03ab97f7ee9c9743ce983a74689f6。Production homepage visual 8/8 PASS。历史 serving-layer 根因仍 UNKNOWN，不归因于缓存/DNS/Cloudflare。
- 独立 Main-only crawl [#52335555095](https://github.com/yqh-core/dev-tools/actions/runs/52335555095) 在 00:25 JST 仍运行中；不得提前写成 PASS。它是单独的 crawl/quality gate。
- P0-F [Issue #657](https://github.com/yqh-core/dev-tools/issues/657) 已解除 #622 阻塞。旧 Draft PR #662 的 head 0ca87ba44e99791b0c23a439143a6309cd293a5a 相对当前 Main 为 32 ahead / 11 behind，禁止合并或复用旧检查。当前候选代码已逐文件移植到新分支 fix/p0-f-regex-current-main-20261229，以当前 Main 为精确基线；变更只涉及 Regex Tester 的 active flags、u/v 互斥、empty-pattern preview 与对应 service/E2E tests。
- 保持 /regex-tester（JS RegExp 调试）与 /regex-memo（语法查询）独立；不增加路由、引擎选择器或付费功能；不改 S1′ 保护文案；sticky y 仍单独由 #664 跟踪。
- WSL2 边界：DigImg #79 最新快照为 6 queued / 0 running；#143 的动态 NAT proxy 有服务级证据，但 PR 未合并、完整 WSL 重启验证缺失。DigImg runner 是私有仓库专属，不能转给公开的 dev-tools；主站继续用现有公共仓库 runner。PR #674 本地 runbook 基于旧 Main，需另行重整后才能使用；本次未声称执行本机 WSL。

当前详细证据：[2026-12-29 00:25 execution checkpoint](../methodology/execution-checkpoint-2026-12-29-0025.md)；[P0-F Regex audit](../methodology/p0-f-regex-tools-audit-2026-12-29.md)。

---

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
