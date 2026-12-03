# Postman Collection v2.1 导入字段矩阵（终审 P1-06 · G3 树模型 v1.2）

实现双路径（G3）。**本页前半部分的通用字段表按 flat 遗留路径记录；认证字段的 tree 标准路径以文末独立章节为准。两条路径能力不可混写：**
- **tree 标准路径** `collection.ts` `importCollectionTree` / `exportCollectionTree` + `collection-tree.ts`：
  嵌套 folder **保形**为有稳定 ID 的结构化节点，事件留在各节点 `scripts`（不在导入期展平/拼接）。认证支持 Collection / Folder / Request 继承，详见文末。
- **flat 遗留路径** `collection.ts` `importCollection` / `exportCollection`：folder 递归**展平**为「父 / 子」名，
  事件在导入期并入每请求执行链（口径与 G3 前一致，供回归锁）。认证仅保留 request-local 语义，不承载 Collection/Folder 继承。

状态词与 pm.* 矩阵一致：
`SUPPORTED`（有实现+测试）/ `PARTIAL`（子集，边界注明）/ `UNSUPPORTED`（不导入，**必须进 warning 列表**——未知条目不静默跳过）。

> **维护规则：** 看到某字段时，必须同时注明它适用于 flat 遗留路径还是 tree 标准路径。Collection / Folder / Request 认证以文末 tree 标准路径章节为现行权威；本表中的 UNSUPPORTED 不代表标准 tree 路径不支持。

## Collection 层

| 字段 | 状态 | 处理 |
|---|---|---|
| `info.name` / `info.schema` | PARTIAL | 不校验 schema；tree 路径 `info.name` → 集合根节点 name（flat 路径不进模型，用导入标签） |
| `_postman_id` / `info._postman_id` | SUPPORTED | tree 路径作节点稳定 ID（缺失用「祖先路径/名」确定性哈希，重导入幂等）；导出写回 `_postman_id` |
| `item[]`（请求/folder 递归） | SUPPORTED | tree 路径**保形**嵌套 folder（有稳定 ID 的结构化节点）；flat 路径递归展平为「父 / 子」名 |
| `auth`（Folder 层） | UNSUPPORTED（flat 遗留路径） | flat 不保留 Folder 级认证；tree 标准路径按每层节点保存并参与最近父级继承，见文末 |
| `event[]`（集合级 prerequest/test） | SUPPORTED | tree 路径留集合根节点 `scripts`（运行期作用每个请求）；flat 路径并入每请求链；均 warning 如实提示 |
| `event[].listen` 非 prerequest/test | PARTIAL | 忽略并 warning（不静默丢弃） |
| `variable[]`（集合变量） | UNSUPPORTED | 不导入（内部模型变量层由 Runner/环境面板承载） |
| `auth`（集合级） | UNSUPPORTED（flat 遗留路径） | flat 不保存集合认证；tree 标准路径支持，见文末认证章节 |
| `protocolProfileBehavior` | UNSUPPORTED | 不导入 |
| 非对象 item 条目 | — | warning + 跳过（不静默） |
| 无 request 且无 item 的条目 | — | warning + 跳过（不静默） |

## Request 层

| 字段 | 状态 | 处理 |
|---|---|---|
| `name` | SUPPORTED | 请求名（缺失回退 'item'） |
| `method` | SUPPORTED | 缺失默认 GET（Postman 同口径） |
| `url` 字符串 / `{raw}` | SUPPORTED | raw 原样保留（含 `{{var}}` 与相对 URL） |
| `url` 结构分解（host/path/query/variable） | PARTIAL | 不分解——以 raw 字符串整体承载，语义不失 |
| `header[]`（key/value） | SUPPORTED | 描述(description)字段丢弃 |
| `body.mode=raw` + `body.raw` | SUPPORTED | 字符串体导入 |
| `body.mode=urlencoded/formdata/file/binary/graphql` | UNSUPPORTED | **不静默丢弃**：warning 提示「仅 raw 体导入，请手动重录」 |
| `event[]`（请求级 prerequest/test） | SUPPORTED | tree 路径留请求节点 `scripts`，运行期按契约 v1.2 与祖先链拼接；flat 路径导入期即拼接 |
| `auth`（请求级） | SUPPORTED / PARTIAL（flat request-local） | No Auth、Bearer、Basic、API Key Header/Query 按请求本地配置导入；不支持或格式错误的 scheme warning 并 blocked，绝不静默应用/继承凭据；tree 路径的继承/override 见文末 |
| `description` | PARTIAL | 丢弃（无 warning——噪声控制；矩阵此处如实声明） |
| folder `event[]`/嵌套 folder | SUPPORTED | tree 路径 folder 事件留 folder 节点、只作用后代（兄弟隔离）；flat 路径展平后按契约 v1.1 拼接 |

## 导出（往返）

- **flat `exportCollection`**：SavedRequest[] → v2.1 item（展平名）；scriptEvents → `event[{listen,script:{exec}}]`；
  手动集合脚本 → doc 级事件。默认剔除认证头（分享脱敏边界，可关）。导入 → 导出 → 再导入逐字节一致（`a1-closure.test.ts` 锚定）。
- **tree `exportCollectionTree`**：CollectionNode → 递归嵌套 item，folder 结构 + 节点 `_postman_id` + 各层事件保形写回。
  **导出 → 导入 → 再导出 round-trip 保留嵌套结构与节点 ID**（`collection-tree.test.ts` 树互操作断言锚定）。

## v3 适配

Postman v3 Collection 适配作为独立层预留（任务书口径）；本矩阵不把内部模型写死 v2.1——
G3 起内部标准模型 = **`CollectionNode` 树（有稳定 ID 的 Collection/Folder/Request）**；
flat `SavedRequest + ScriptEvents` 保留为迁移源与回归锁。导入/导出是适配层。

## UI 呈现

导入 warning 列表在 API Studio 页面导入区展示（`postmanWarnings`），与 OpenAPI 导入
warning 同一展示面；未知条目不静默跳过（本矩阵每行即判据）。


## 认证字段 — tree 标准路径（2026-12-02）

| Postman v2.1 字段 / 层级 | 处理 | API Studio 行为 |
|---|---|---|
| Collection `auth` | SUPPORTED / PARTIAL | 保留 No Auth、Bearer、Basic、API Key Header/Query；未声明则不设置集合默认认证 |
| Folder `auth` | SUPPORTED / PARTIAL | 每层独立保存，未声明时继续向父级继承 |
| Request `auth` omitted | SUPPORTED | 新导入请求设为 `inherit`，继承最近的 Folder 或 Collection |
| Request `auth.type = noauth` | SUPPORTED | 显式 No Auth，切断父级认证 |
| Request 声明受支持的 auth | SUPPORTED / PARTIAL | 设为请求级 override；凭据留在本地配置，不在被动读取时发送 |
| 声明不支持的 auth type / malformed auth shape | UNSUPPORTED / BLOCKED | 记录 warning，并在对应 Collection/Folder/Request 设为 blocked；绝不静默降级为未配置并继承父级凭据 |

支持的认证配置：No Auth、Bearer Token、Basic Auth、API Key（Header / Query）。OAuth 及其他 Postman 类型在本产品当前版本中不支持；导入后必须由用户显式替换为受支持配置或 No Auth。

### 导出与迁移边界
- 完整 Postman 导出保留 Collection、Folder、Request 认证层级和显式 No Auth。
- Safe export 剔除字面量凭据，同时保留完整的 `{{VARIABLE}}` 引用；它不是完整秘密保管库。
- Unsupported auth 以明确的 DigDevBox 扩展标记导出，以便再次导入时继续 blocked，而不是意外继承。
- 新备份格式 v4 支持 root/folder auth、request `authMode` 和 blocked 状态；v1–v3 继续按旧 request-local 语义恢复。
- 任何读取/预览/编辑都不发送请求。只有用户明确点击 Send 或 Run 才创建带认证的出站请求。
