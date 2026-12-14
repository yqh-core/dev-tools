<script setup lang="ts">
/**
 * 工具页「SEO 骨架」—— 构建期预渲染专用，**不参与客户端渲染**。
 *
 * 为什么不用真实的工具页组件（`src/layouts/tool.layout.vue` + 工具组件）做预渲染：
 * tool.layout 外层是 base.layout，其导航栏用到 naive-ui 的 Follower（vueuc + css-render），
 * 在 setup 阶段就访问 `document`，Node 下必崩（STEP 1 实测）。而 101 个工具组件
 * 各自的浏览器 API 依赖（canvas / localStorage / WebRTC / FileReader）无法一次性验证完，
 * 逐个踩坑的成本远大于收益。
 *
 * 因此这里渲染的是**与页面主题一致的正文骨架**：H1、工具简介、一句话描述、
 * 真实使用说明、所属分类、同类工具互链。文字全部来自既有真实数据
 * （见 `src/seo/tool-page.ts` 的内容来源说明），不新增任何臆断文案。
 *
 * 客户端挂载时 `createApp().mount('#app')` 会**替换** `#app` 的内容，
 * 用户看到的是真实工具页；骨架只对「不执行 JS 的抓取器」和首屏渲染前的一瞬间可见。
 * 因此骨架里的文字必须与真实页面一致 —— 不写任何真实页面上没有的内容，
 * 否则就构成「给爬虫看一套、给用户看另一套」。
 */
// 一律用相对路径导入：`defineProps<{ entry: ToolSeoEntry }>()` 的类型需要被
// @vue/compiler-sfc 静态解析，别名路径在部分版本下会解析失败（Unresolvable type reference）。
import { useI18n } from 'vue-i18n';
import type { ToolSeoEntry } from './tool-page';
import { usePageSeo } from './use-page-seo';

// href 与 tool.layout.vue 用同一个函数：两侧不允许各写一份 /guides/<slug>/ 字面量
import { guideArticleHref } from './guide-links';

const props = defineProps<{ entry: ToolSeoEntry }>();

const { entry } = props;
const { t } = useI18n();
// entry.name is normalized from locales/<default>.yml by entry-server.ts during SSG.
const pageToolTitle = entry.name;

usePageSeo(entry.path, `${pageToolTitle} - ${t('site.name')}`, entry.description);

/**
 * 第 2 项「工具用途简介」。
 *
 * 优先用人工编写的 guide.intro（当前 101/101 全覆盖，逐工具独有）；
 * 万一将来新增了还没写说明的工具，**不编造**用途，退回一句只陈述既有事实的分类说明。
 *
 * 骨架是给「不执行 JS 的抓取器」看的，所以这里的文案必须走 i18n 并落在**默认语言
 * （en）**上 —— 写死中文字面量会让英文页面的正文混进中文（与 guides 同一类问题）。
 */
const lead = entry.guide?.intro
  ?? t('seo.leadFallback', { name: pageToolTitle, category: entry.category });

// 样式由 index.html 预先加载的同源 dd-tool-seo.css 提供，确保禁用 JS 时首屏骨架仍有样式。
</script>

<template>
  <article class="dd-tool-seo">
    <nav class="dd-tool-breadcrumb">
      <a href="/">{{ t('home.home') }}</a>
      <span> / </span>
      <span>{{ entry.category }}</span>
      <span> / </span>
      <span class="dd-tool-breadcrumb-current">{{ pageToolTitle }}</span>
    </nav>

    <h1 class="dd-tool-heading">
      {{ entry.h1 }}
    </h1>

    <p class="dd-tool-lead">
      {{ lead }}
    </p>

    <!-- 与首段不同来源：这句是 tools.<key>.description 的原文 -->
    <p v-if="lead !== entry.description" class="dd-tool-description">
      {{ entry.description }}
    </p>

    <!--
      第 4 项「基本使用说明」。
      用 <details> 而非默认展开 —— 真实页面上说明也是默认折叠的（tool.layout 的 guide 面板），
      折叠起来既不遮挡内容、也不会出现「先展开再收起」的跳动，而文字确实存在于
      HTML 源码里，能被不执行 JS 的抓取器读到。
      工具的用途简介（guide.intro）不在这里，它已作为上方可见的首段输出。
    -->
    <details v-if="entry.guide" class="dd-tool-guide">
      <summary class="dd-tool-guide-summary">
        {{ t('seo.guideSummary') }}
      </summary>
      <!--
        about / faqs 与真实工具页（tool.layout 的 guide 面板）读同一份 guides 数据、
        同一批 i18n 词条：骨架侧多输出的任何一句话，都必须在用户展开面板后逐字可见。
      -->
      <section v-if="entry.guide.about" class="dd-tool-about">
        <h2 class="dd-tool-about-heading">
          {{ t('seo.aboutTitle', { name: pageToolTitle }) }}
        </h2>
        <p class="dd-tool-about-copy">
          {{ entry.guide.about }}
        </p>
      </section>
      <ol class="dd-tool-steps">
        <li v-for="(step, index) in entry.guide.steps" :key="index">
          {{ step }}
        </li>
      </ol>
      <ul v-if="entry.guide.notes?.length" class="dd-tool-guide-notes">
        <li v-for="(note, index) in entry.guide.notes" :key="index">
          {{ note }}
        </li>
      </ul>
      <section v-if="entry.guide.faqs?.length" class="dd-tool-faqs">
        <h2 class="dd-tool-faq-heading">
          {{ t('seo.faqTitle') }}
        </h2>
        <dl class="dd-tool-faq-list">
          <template v-for="(faq, index) in entry.guide.faqs" :key="index">
            <dt class="dd-tool-faq-question">
              {{ faq.q }}
            </dt>
            <dd class="dd-tool-faq-answer">
              {{ faq.a }}
            </dd>
          </template>
        </dl>
      </section>
      <!--
        工具页 → 指南文章页的入口（F1 补的那条边）。
        与真实面板（tool.layout.vue）用同一个 i18n 键 + 同一个 href 函数，
        构建期门禁（build-seo 的 scanToolEntryLinks）逐页核这条链接在不在。
        不做 {name} 插值：骨架恒按 en 渲染，插值会让两侧在非英文界面下逐字不一致。
      -->
      <p v-if="entry.guide" class="dd-tool-guide-article">
        <a :href="guideArticleHref(entry.path)">
          {{ t('seo.guideArticleLink') }}
        </a>
      </p>
    </details>

    <p class="dd-tool-category">
      {{ t('seo.categoryLine', { category: entry.category }) }}
      <span v-if="!entry.guide">{{ t('seo.guideMissing') }}</span>
    </p>

    <!--
      工作流链条：与真实工具页的 workflow 区块读同一份簇数据（src/seo/clusters.ts），
      链接集合与顺序逐字一致 —— 骨架不写任何真实页面上没有的内容。
      「当前工具」在真实页上是高亮态，这里用 <strong> 表达同一事实。
    -->
    <section v-if="entry.workflow.length" class="dd-tool-workflow">
      <h2 class="dd-tool-section-heading">
        {{ t('tool.workflowTitle', { cluster: t(`clusters.${entry.cluster}`) }) }}
      </h2>
      <p class="dd-tool-workflow-links">
        <template v-for="(node, index) in entry.workflow" :key="node.path">
          <span v-if="index > 0" class="dd-tool-workflow-separator"> → </span>
          <strong v-if="node.current" class="dd-tool-workflow-current">{{ node.name }}</strong>
          <a v-else :href="`${node.path}/`">{{ node.name }}</a>
        </template>
      </p>
    </section>

    <section v-if="entry.related.length" class="dd-tool-related">
      <h2 class="dd-tool-section-heading">
        {{ t('tool.relatedTitle') }}
      </h2>
      <ul class="dd-tool-link-list">
        <li v-for="item in entry.related" :key="item.path">
          <a :href="`${item.path}/`">{{ item.name }}</a>
        </li>
      </ul>
    </section>

    <!--
      站群互链 + 信任声明：与真实页 base.layout footer 读同一批 i18n 词条、
      同一组外链 —— 骨架与真实页逐字一致，不构成 cloaking。
    -->
    <section v-if="entry.guide?.relatedNotes?.length" class="dd-tool-notes">
      <h2 class="dd-tool-section-heading">
        {{ t('tool.notesTitle') }}
      </h2>
      <ul class="dd-tool-link-list">
        <li v-for="note in entry.guide.relatedNotes" :key="note.slug">
          <a :href="note.url">{{ note.title }}</a>
        </li>
      </ul>
    </section>

    <footer class="dd-site-footer">
      <p class="dd-tool-footer-links">
        {{ t('network.label') }}
        <a href="https://ip.digdevbox.com/">{{ t('network.ip') }}</a> ·
        <a href="https://play.digdevbox.com/">{{ t('network.play') }}</a> ·
        <a href="https://draw.digdevbox.com/">{{ t('network.draw') }}</a> ·
        <a href="https://img.digdevbox.com/">{{ t('network.img') }}</a> ·
        <a href="https://ttsreader.digdevbox.com/">Text to Speech</a> ·
        <a href="https://notes.digdevbox.com/">{{ t('network.notes') }}</a>
      </p>
      <p class="dd-tool-footer-trust">
        {{ t('trust') }}
      </p>
    </footer>
  </article>
</template>
