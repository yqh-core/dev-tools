/**
 * 工具簇（cluster）—— 工具页「相关工具 / 工作流」内链的**唯一来源**。
 *
 * ## 为什么要有这一层
 *
 * 此前 related 的规则是「同分类、排除自身、取前 8」。分类是**数据库视角**
 * （Converter 22 / Crypto 12 / Development 17 …），不是用户视角：
 * `/json-prettify` 属于 Development，于是它的相关工具里出现了 `/git-memo`、
 * `/chmod-calculator` —— 用户是来格式化 JSON 的，这些链接对他毫无意义，
 * 而且把权重散给了不相干的页面。
 *
 * 簇按**用户任务**组织：JSON 的人想的是 format / minify / diff / 转 CSV / 转 YAML，
 * 不是「我在 Converter 分类里」。
 *
 * ## 设计约束（改动前请先读）
 *
 * 1. **一个 path 可以出现在多个簇里**（例如 `/base64-string-converter` 既是
 *    Base64 工具、也是解 JWT 的上下游）。此时**主簇 = 定义顺序上第一个包含它的簇**，
 *    取值行为因此是确定的、可测的 —— 不要把顺序当无关紧要的东西随便调整。
 * 2. **顺序即工作流**：簇内顺序表达「先做什么、再做什么」，workflow 区块按这个顺序
 *    渲染。调顺序 = 改产品语义。
 * 3. **有任务簇时只推荐簇内成员**。小簇允许输出少于 max 条，不能用宽泛分类项
 *    为了填满版面而引入弱相关链接；只有没有任何任务簇的工具才使用同分类兜底。
 * 4. 成员 path 必须是真实存在的工具路由 —— 由 `src/seo/tool-page.ts` 的
 *    `auditToolSeoData()` 在构建期校验，写错会让 `npm run build` 直接失败。
 *
 * ## 本文件不生产文案
 *
 * 只声明「哪些工具属于同一个任务」，簇的显示名走 i18n 词条 `clusters.<id>`
 * （en / zh 必须成对，`build-seo.mjs` 与真实页读同一批词条）。
 */

export interface ToolCluster {
  /** i18n 词条后缀：`clusters.<id>`，同时用于构建期报错定位。 */
  id: string
  /** 簇内工具路由，顺序 = 工作流顺序（详见文件头第 2 条）。 */
  members: string[]
}

/**
 * 簇定义。
 *
 * 顺序要点：越「专属」的簇越靠前，因为主簇取第一个匹配。
 * 例如 `/base64-string-converter` 同时属于 base64 与 jwt，base64 在前 →
 * 它的主簇是 base64（符合直觉），而 jwt 簇仍然能通过它拿到上下游关系。
 */
export const TOOL_CLUSTERS: ToolCluster[] = [
  {
    // JSON 的查看、格式化与常用导出（diff / 转 CSV·代码·URL 参数）。
    id: 'json',
    members: [
      '/json-prettify',
      '/json-workspace',
      '/json-minify',
      '/json-diff',
      '/json-to-csv',
      '/csv-to-json',
      '/json-to-code',
      '/json-to-get-params',
    ],
  },
  {
    // JSON ↔ 其它结构化标记格式（YAML / XML / TOML）。
    id: 'json-convert',
    members: [
      '/json-to-yaml-converter',
      '/yaml-to-json-converter',
      '/json-to-xml',
      '/xml-to-json',
      '/json-to-toml',
      '/toml-to-json',
    ],
  },
  {
    id: 'yaml',
    members: [
      '/yaml-prettify',
      '/yaml-to-json-converter',
      '/json-to-yaml-converter',
      '/yaml-to-toml',
      '/toml-to-yaml',
    ],
  },
  {
    // 结构化文本（XML / SQL）的「美化 / 压缩」双面手：同一件事、同一动词，
    // 归到一个任务簇。F5-02 Group B 修复：原本 /xml-formatter 只在 xml 簇内，
    // 但 xml 簇的两位 json↔xml 同侪主簇都是更早的 json-convert，导致 xml 簇
    // 无独立驱动 → /xml-formatter R=W=0（详见孤儿清单 §2）。加入 /sql-prettify
    // 让本簇有独立驱动者（两者都是本簇 first-occurrence）。
    id: 'xml',
    members: [
      '/xml-formatter',
      '/sql-prettify',
      '/json-to-xml',
      '/xml-to-json',
    ],
  },
  {
    // 「写网页内容」这件事的两种入口：Markdown 源码 → HTML，或可视化编辑器 → HTML。
    // F5-02 Group B 修复：两者此前均无簇，靠同分类兜底又排在 Converter/Web 头部 6 名之外，
    // 导致 R=W=0。放进同一小簇即互为相关工具。
    id: 'web-content',
    members: [
      '/markdown-to-html',
      '/html-wysiwyg-editor',
    ],
  },
  {
    id: 'jwt',
    members: [
      '/jwt-parser',
      '/base64-string-converter',
      '/date-converter',
      '/unix-timestamp-converter',
    ],
  },
  {
    id: 'base64',
    members: [
      '/base64-string-converter',
      '/base64-file-converter',
    ],
  },
  {
    id: 'ids',
    members: [
      '/uuid-generator',
      '/ulid-generator',
      '/nanoid-generator',
      '/token-generator',
      '/password-generator',
      '/otp-generator',
      '/bip39-generator',
    ],
  },
  {
    // 单位 / 度量换算。/unit-converter 本身已覆盖长度·重量·温度等族，
    // 这几个是各自独立的高频换算页，归到同一「换算」任务下。
    id: 'convert',
    members: [
      '/unit-converter',
      '/temperature-converter',
      '/px-rem-converter',
    ],
  },
  {
    // 数制 / 数值·字符表示换算（进制、罗马数字、人民币大写、ASCII 码表）。
    // F5-02 Group B 修复：/ascii-table 无簇、Converter 兜底够不到 → R=W=0。
    // 它给的就是「十进制 / 十六进制 / 八进制 / 二进制 ↔ 字符」，与进制换算同一任务族。
    id: 'numeric',
    members: [
      '/base-converter',
      '/roman-numeral-converter',
      '/rmb-uppercase',
      '/ascii-table',
    ],
  },
  {
    // 计算器类（表达式求值、百分比）。
    id: 'math',
    members: [
      '/math-evaluator',
      '/percentage-calculator',
    ],
  },
  {
    // 结构化标识的规范化 / 校验 / 解析（IBAN、电话、邮箱）。
    // F5-02 Group B 修复：/email-normalizer 无簇 → R=W=0，与 IBAN/电话同属
    // 「把一类标识符规整成标准形式、便于比对与清洗」。
    id: 'parse',
    members: [
      '/iban-validator-and-parser',
      '/phone-parser-and-formatter',
      '/email-normalizer',
    ],
  },
  {
    // 图片的处理与产出：缩放 / 压缩 / 裁剪 / 转 PDF / 生成占位图与图标 / 拍摄。
    id: 'image',
    members: [
      '/image-resize',
      '/image-compress',
      '/image-crop',
      '/image-to-pdf',
      '/favicon-generator',
      '/svg-placeholder-generator',
      '/camera-recorder',
    ],
  },
  {
    // 取色 / 换算 / 对比度校验：围绕「颜色」这件事。
    id: 'image-color',
    members: [
      '/image-color-picker',
      '/color-converter',
      '/color-contrast-checker',
    ],
  },
  {
    // 数据 ↔ 图像：二维码生成、文件与 base64 互转。
    id: 'image-data',
    members: [
      '/qrcode-generator',
      '/wifi-qrcode-generator',
      '/base64-file-converter',
    ],
  },
  {
    id: 'pdf',
    members: [
      '/pdf-merge',
      '/pdf-split',
      '/pdf-watermark',
      '/pdf-compress',
      '/pdf-signature-checker',
    ],
  },
  {
    id: 'devops',
    members: [
      '/chmod-calculator',
      '/crontab-generator',
      '/docker-run-to-docker-compose-converter',
      '/linux-commands',
      '/git-memo',
      '/prepare-deployment',
    ],
  },
  {
    id: 'url',
    members: [
      '/url-encoder',
      '/url-parser',
      '/safelink-decoder',
      '/slugify-string',
      '/redirect-generator',
      '/html-entities',
    ],
  },
  {
    id: 'http',
    members: [
      '/http-status-codes',
      '/http-status-checker',
      '/api-debugger',
      '/http-headers',
      '/user-agent-parser',
      '/device-information',
      '/mime-types',
      '/basic-auth-generator',
    ],
  },
  {
    id: 'ip',
    members: [
      '/ipv4-subnet-calculator',
      '/ipv4-range-expander',
      '/ipv4-address-converter',
      '/ipv6-ula-generator',
      '/mac-address-generator',
      '/mac-address-lookup',
      '/whois-lookup',
    ],
  },
  {
    id: 'hash',
    members: [
      '/hash-text',
      '/hmac-generator',
      '/bcrypt',
      '/encryption',
      '/rsa-key-pair-generator',
      '/password-strength-analyser',
      '/htpasswd-generator',
    ],
  },
  // —— 原单一 `text` 簇有 15 个成员，而 resolveRelated 按簇内顺序 slice(0, max=6)：
  //    第 7 位及以后的工具（rmb-uppercase 第15、numeronym-generator 第12、
  //    morse-code-converter 第11）在任何同簇页的「相关工具」里结构性不出现，
  //    与语义相关性无关。拆成三个 ≤6 成员的语义小簇修掉该缺陷（F5-01，2026-10-20）。
  //    三个簇互不相交 ⇒ 主簇归属唯一、workflow 顺序仍在各自任务内成立。
  {
    // 把文本转成另一种编码 / 表示形式。
    id: 'text-encoding',
    members: [
      '/text-to-unicode',
      '/text-to-binary',
      '/text-to-nato-alphabet',
      '/morse-code-converter',
      '/numeronym-generator',
      '/ascii-text-drawer',
    ],
  },
  {
    // 对文本本身做改写与统计。
    id: 'text-transform',
    members: [
      '/case-converter',
      '/fullwidth-converter',
      '/text-replacer',
      '/list-converter',
      '/string-obfuscator',
      '/text-statistics',
    ],
  },
  {
    // 正则表达式工作流：编写/验证表达式、查阅语法，再把表达式应用到文本。
    // Text Replacer 同时属于 text-transform 和 regex；它的主簇仍由 text-transform 优先决定，
    // 但 related 会聚合所有所属簇，让 Regex Tester 与实际替换工具互相可达。
    id: 'regex',
    members: [
      '/regex-tester',
      '/regex-memo',
      '/text-replacer',
    ],
  },
  {
    // 剩下的比较 / 生成类，保持 id 不变以复用既有 en/zh 词条。
    id: 'text',
    members: [
      '/text-diff',
      '/lorem-ipsum-generator',
    ],
  },
  {
    id: 'date',
    members: [
      '/date-converter',
      '/unix-timestamp-converter',
      '/eta-calculator',
      '/chronometer',
    ],
  },
];

/**
 * 显式「独立工具」白名单：这些页**故意不归入任何簇**，因为没有语义合适的近邻，
 * 硬塞进某个簇反而违反「关联入口要符合用户真实任务」的簇设计原则（见文件头）。
 *
 * 这些工具仍可向用户提供同分类的下一步入口，但当前没有其它工具页会自然地反向链接到它们；
 * 因而必须显式记录为独立页，避免孤立页门禁把「无合适近邻」误当成缺陷。
 * 列在此处的每一个 path 都要写清「为什么没有近邻」，由 `tool-page.ts` 的 F5 防回归门禁校验：
 * **白名单之外的孤立页会让 `npm run build` 直接失败。**
 *
 * 新增条目的门槛：全站工具里确实找不到同任务伙伴，而不是「暂时没想好放哪」。
 */
export const STANDALONE_ALLOWLIST: ReadonlySet<string> = new Set([
  // JS 键盘事件码实时查询器：全站唯一一件「按下一个键读 keyCode/code/修饰键」的工具，
  // 没有别的键码 / 事件调试器与之同任务。
  '/keycode-info',
  // 「历史上的今天」：联网资讯型工具，与任何开发者换算 / 转换 / 编码任务都不同源。
  '/today-in-history',
  // 随机端口号生成：当前工具集中没有端口分配、端口占用探测或端口服务发现工具；
  // IPv4 子网 / WHOIS 等网络工具解决的是不同任务，硬归入 IP 簇会制造误导性关联。
  '/random-port-generator',
  // Emoji 搜索与复制：当前没有 emoji 词典、表情检索或表情文本处理的第二个工具；
  // Unicode 编码转换虽涉及字符表示，但不是按名称/类别查找并复制 emoji 的同一任务。
  '/emoji-picker',
]);

/** 主簇索引：path → 第一个包含它的簇（多归属时的取值规则，见文件头）。 */
const PRIMARY = new Map<string, ToolCluster>();
for (const cluster of TOOL_CLUSTERS) {
  for (const path of cluster.members) {
    if (!PRIMARY.has(path)) {
      PRIMARY.set(path, cluster);
    }
  }
}

/** 取某工具的主簇；不属于任何簇时返回 undefined（调用方需按兜底处理）。 */
export function clusterOf(path: string): ToolCluster | undefined {
  return PRIMARY.get(path);
}

/** 全部簇 id，供构建期校验 i18n 词条是否齐全。 */
export const CLUSTER_IDS: string[] = TOOL_CLUSTERS.map(cluster => cluster.id);

export interface RelatedOptions<T extends { path: string; category?: string }> {
  /** 当前工具路由（不带尾斜杠）。 */
  path: string
  /** 当前工具所属分类；仅当工具没有任何任务簇时用于兜底。 */
  category: string
  /** 候选集：客户端是 store 里的 tools（当前语言），构建期是 toolsWithCategory（en）。 */
  tools: T[]
  /** 返回条数上限。 */
  max?: number
}

/**
 * 相关工具：按定义顺序聚合同一工具所属的全部簇；仅无任务簇的工具才使用同分类兜底。
 *
 * 一个工具可以有多个任务关系（例如 Text Replacer 既是文本转换工具，也能实际应用正则表达式）。
 * related 聚合这些关系，让跨任务的下一步可发现；每个簇按自己的成员顺序输出并去重。
 * 有任务簇时不以宽泛分类补齐；无任务簇时才按同分类提供兜底入口。
 * resolveWorkflow 仍只使用第一个主簇，因此多簇关系不会改变工具的主要工作流。
 */
export function resolveRelated<T extends { path: string; category?: string }>(
  { path, category, tools, max = 6 }: RelatedOptions<T>,
): T[] {
  const clusters = TOOL_CLUSTERS.filter(cluster => cluster.members.includes(path));
  const picked: T[] = [];
  const used = new Set<string>([path]);

  const push = (item: T | undefined) => {
    if (item && !used.has(item.path)) {
      used.add(item.path);
      picked.push(item);
    }
  };

  for (const cluster of clusters) {
    // 按簇定义顺序，再按簇内顺序取；一个工具的跨任务关系保持确定且可测。
    for (const memberPath of cluster.members) {
      push(tools.find(tool => tool.path === memberPath));
    }
  }

  // A task cluster is an explicit relevance contract. Do not dilute it with broad
  // category neighbours merely to fill the UI; sparse clusters are intentional.
  // Category fallback remains useful for tools that have no task-cluster membership.
  if (clusters.length === 0 && picked.length < max && category) {
    for (const tool of tools) {
      if (tool.category === category) {
        push(tool);
      }
      if (picked.length >= max) {
        break;
      }
    }
  }

  return picked.slice(0, max);
}

export interface WorkflowItem<T> {
  item: T
  /** 是否为当前工具（UI 上标记「you are here」）。 */
  current: boolean
}

/**
 * 工作流链条：当前工具所在簇的完整成员序列（含自身位置标记）。
 *
 * 与 related 的区别：related 是「你可能还需要什么」（排除自身、可兜底），
 * workflow 是「这件事的完整流程长什么样」（包含自身、只取簇内、不兜底）。
 * 两者共用同一份簇数据，所以页面上不会出现「related 说 A、workflow 说 B」的错位。
 */
export function resolveWorkflow<T extends { path: string }>(
  { path, tools, max = 8 }: { path: string; tools: T[]; max?: number },
): WorkflowItem<T>[] {
  const cluster = clusterOf(path);
  if (!cluster) {
    return [];
  }

  // 簇成员多于 max 时，以当前项为中心开窗口 —— 保证当前项一定在链条里可见，
  // 否则链条就成了「别人的工作流」，对理解当前步骤没有帮助。
  let members = cluster.members;
  const index = members.indexOf(path);
  if (members.length > max && index >= 0) {
    let start = Math.max(0, index - Math.floor((max - 1) / 2));
    const end = Math.min(members.length, start + max);
    start = Math.max(0, end - max);
    members = members.slice(start, end);
  }

  const items: WorkflowItem<T>[] = [];
  for (const memberPath of members) {
    const item = tools.find(tool => tool.path === memberPath);
    if (item) {
      items.push({ item, current: memberPath === path });
    }
  }
  return items;
}
