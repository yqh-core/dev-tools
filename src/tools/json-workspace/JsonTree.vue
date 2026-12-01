<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { jsonPath } from './jsonpath';
import {
  collectJsonTreeExpandablePaths,
  collectJsonTreeMatches,
  flattenVisibleJsonTree,
  initialJsonTreeExpandedPaths,
  jsonTreeKind,
} from './tree-model';
import JsonTreeNode from './JsonTreeNode.vue';

const props = defineProps<{ value: unknown }>();
const { t } = useI18n();

const treeElement = ref<HTMLElement | null>(null);
const searchQuery = ref('');
const activeMatchIndex = ref(0);
const selectedPath = ref('$');
const focusedPath = ref('$');
const expandedByUser = ref<Set<string>>(new Set());
const collapsedByUser = ref<Set<string>>(new Set());
const collapsedAll = ref(false);
const feedback = ref('');

const matches = computed(() => collectJsonTreeMatches(props.value, searchQuery.value));
const activeMatch = computed(() => matches.value[activeMatchIndex.value] ?? null);
const matchingKeyPaths = computed(() => new Set(matches.value
  .filter(match => match.type === 'key')
  .map(match => match.path)));
const matchingValuePaths = computed(() => new Set(matches.value
  .filter(match => match.type === 'value')
  .map(match => match.path)));
const defaultExpandedPaths = computed(() => initialJsonTreeExpandedPaths(props.value));
const expandedPaths = computed(() => {
  const next = new Set<string>();

  if (!collapsedAll.value) {
    for (const path of defaultExpandedPaths.value) {
      if (!collapsedByUser.value.has(path)) {
        next.add(path);
      }
    }
  }

  for (const path of expandedByUser.value) {
    next.add(path);
  }
  for (const path of activeMatch.value?.ancestors ?? []) {
    next.add(path);
  }

  return next;
});
const visibleRows = computed(() => flattenVisibleJsonTree(props.value, expandedPaths.value));
const selectedValue = computed(() => {
  try {
    const values = jsonPath(props.value, selectedPath.value);
    return values.length ? values[0] : undefined;
  }
  catch {
    return undefined;
  }
});
const selectedValueText = computed(() => {
  if (selectedValue.value === undefined) {
    return 'undefined';
  }

  const formatted = JSON.stringify(selectedValue.value, null, 2);
  return formatted === undefined ? String(selectedValue.value) : formatted;
});
const selectedKind = computed(() => jsonTreeKind(selectedValue.value));
const matchCountLabel = computed(() => {
  const count = matches.value.length;

  if (!searchQuery.value.trim()) {
    return t('tools.json-workspace.tree.searchHelp');
  }
  if (count === 0) {
    return t('tools.json-workspace.tree.noMatches');
  }
  if (count === 1) {
    return t('tools.json-workspace.tree.oneMatch');
  }

  return t('tools.json-workspace.tree.manyMatches', { count });
});
const matchPositionLabel = computed(() => matches.value.length
  ? t('tools.json-workspace.tree.matchPosition', { current: activeMatchIndex.value + 1, count: matches.value.length })
  : '');

function focusPath(path: string): void {
  nextTick(() => {
    const nodes = treeElement.value?.querySelectorAll<HTMLElement>('[role="treeitem"][data-tree-path]');
    const target = nodes ? Array.from(nodes).find(node => node.dataset.treePath === path) : undefined;
    target?.focus();
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}

function scrollPathIntoView(path: string): void {
  nextTick(() => {
    const nodes = treeElement.value?.querySelectorAll<HTMLElement>('[role="treeitem"][data-tree-path]');
    const target = nodes ? Array.from(nodes).find(node => node.dataset.treePath === path) : undefined;
    target?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}

function selectPath(path: string): void {
  selectedPath.value = path;
  focusedPath.value = path;
  focusPath(path);
}

function togglePath(path: string): void {
  selectedPath.value = path;
  focusedPath.value = path;

  if (expandedPaths.value.has(path)) {
    expandedByUser.value.delete(path);
    collapsedByUser.value.add(path);
  }
  else {
    collapsedByUser.value.delete(path);
    expandedByUser.value.add(path);
  }

  focusPath(path);
}

function handleTreeKeydown(event: KeyboardEvent): void {
  const target = event.target as HTMLElement;
  const item = target.closest<HTMLElement>('[role="treeitem"][data-tree-path]');
  if (!item) {
    return;
  }

  const path = item.dataset.treePath ?? '$';
  const index = visibleRows.value.findIndex(row => row.path === path);
  const row = visibleRows.value[index];
  if (!row) {
    return;
  }

  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const offset = event.key === 'ArrowDown' ? 1 : -1;
    const next = visibleRows.value[Math.max(0, Math.min(visibleRows.value.length - 1, index + offset))];

    if (next) {
      selectPath(next.path);
    }
  }
  else if (event.key === 'Home' || event.key === 'End') {
    event.preventDefault();
    const next = event.key === 'Home' ? visibleRows.value[0] : visibleRows.value[visibleRows.value.length - 1];

    if (next) {
      selectPath(next.path);
    }
  }
  else if (event.key === 'ArrowRight') {
    event.preventDefault();

    if (row.expandable && !expandedPaths.value.has(path)) {
      togglePath(path);
    }
    else {
      const child = visibleRows.value[index + 1];

      if (row.expandable && child?.parentPath === path) {
        selectPath(child.path);
      }
    }
  }
  else if (event.key === 'ArrowLeft') {
    event.preventDefault();

    if (row.expandable && expandedPaths.value.has(path)) {
      togglePath(path);
    }
    else if (row.parentPath) {
      selectPath(row.parentPath);
    }
  }
  else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();

    if (row.expandable) {
      togglePath(path);
    }
    else {
      selectPath(path);
    }
  }
}

function goToMatch(offset: number): void {
  if (!matches.value.length) {
    return;
  }

  activeMatchIndex.value = (activeMatchIndex.value + offset + matches.value.length) % matches.value.length;
  const match = activeMatch.value;

  if (match) {
    selectPath(match.path);
  }
}

async function copyText(text: string, successMessage: string): Promise<void> {
  if (!navigator.clipboard?.writeText) {
    feedback.value = t('tools.json-workspace.tree.clipboardUnavailable');
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    feedback.value = t(successMessage);
  }
  catch {
    feedback.value = t('tools.json-workspace.tree.copyFailed');
  }
}

function copyPath(): Promise<void> {
  return copyText(selectedPath.value, 'tools.json-workspace.tree.pathCopied');
}

function copyValue(): Promise<void> {
  return copyText(selectedValueText.value, 'tools.json-workspace.tree.valueCopied');
}

function expandAll(): void {
  expandedByUser.value = new Set(collectJsonTreeExpandablePaths(props.value).map(item => item.path));
  collapsedByUser.value.clear();
  collapsedAll.value = false;
  feedback.value = t('tools.json-workspace.tree.allExpanded');
}

function collapseAll(): void {
  collapsedAll.value = true;
  expandedByUser.value.clear();
  collapsedByUser.value.clear();
  searchQuery.value = '';
  activeMatchIndex.value = 0;
  selectedPath.value = '$';
  focusedPath.value = '$';
  feedback.value = t('tools.json-workspace.tree.allCollapsed');
  focusPath('$');
}

watch(searchQuery, async () => {
  activeMatchIndex.value = 0;

  if (searchQuery.value.trim()) {
    feedback.value = '';
  }

  await nextTick();

  if (activeMatch.value) {
    // Keep typing focus in the search field; Tab can still enter the tree at this result.
    selectedPath.value = activeMatch.value.path;
    focusedPath.value = activeMatch.value.path;
    scrollPathIntoView(activeMatch.value.path);
  }
  else {
    // A deep result may be unmounted when search clears or has no matches.
    // Keep one visible treeitem as the roving keyboard entry point.
    selectedPath.value = '$';
    focusedPath.value = '$';
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
    focusedPath.value = '
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
;
  }
});
</script>

<template>
  <section class="json-tree-inspector" :aria-label="t('tools.json-workspace.tree.title')">
    <h3 class="tree-inspector-title">{{ t('tools.json-workspace.tree.title') }}</h3>
    <div class="tree-inspector-toolbar">
      <div class="tree-search">
        <label class="tree-search-label" for="json-tree-search">{{ t('tools.json-workspace.tree.searchLabel') }}</label>
        <input
          id="json-tree-search"
          v-model="searchQuery"
          type="search"
          class="tree-search-input"
          :placeholder="t('tools.json-workspace.tree.searchPlaceholder')"
          :aria-label="t('tools.json-workspace.tree.searchLabel')"
          data-test-id="tree-search"
        >
        <span class="tree-match-count" aria-live="polite" data-test-id="tree-match-count">{{ matchCountLabel }}</span>
        <span v-if="matchPositionLabel" class="tree-match-position" data-test-id="tree-match-position">{{ matchPositionLabel }}</span>
        <div class="tree-match-actions">
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-prev-match" @click="goToMatch(-1)">
            {{ t('tools.json-workspace.tree.previousMatch') }}
          </button>
          <button type="button" class="tree-action" :disabled="!matches.length" data-test-id="tree-next-match" @click="goToMatch(1)">
            {{ t('tools.json-workspace.tree.nextMatch') }}
          </button>
        </div>
      </div>
      <div class="tree-bulk-actions">
        <button type="button" class="tree-action" data-test-id="tree-expand-all" @click="expandAll">
          {{ t('tools.json-workspace.tree.expandAll') }}
        </button>
        <button type="button" class="tree-action" data-test-id="tree-collapse-all" @click="collapseAll">
          {{ t('tools.json-workspace.tree.collapseAll') }}
        </button>
      </div>
    </div>

    <p class="tree-inspector-help">{{ t('tools.json-workspace.tree.keyboardHelp') }}</p>
    <div class="tree-inspector-grid">
      <div class="tree-browser">
        <ul
          ref="treeElement"
          role="tree"
          class="json-tree"
          :aria-label="t('tools.json-workspace.tree.structureLabel')"
          data-test-id="json-tree"
          @keydown="handleTreeKeydown"
        >
          <JsonTreeNode
            :value="value"
            path="$"
            :depth="0"
            :expanded-paths="expandedPaths"
            :selected-path="selectedPath"
            :focused-path="focusedPath"
            :matching-key-paths="matchingKeyPaths"
            :matching-value-paths="matchingValuePaths"
            :active-match-path="activeMatch?.path ?? ''"
            :active-match-type="activeMatch?.type ?? null"
            @toggle="togglePath"
            @select="selectPath"
          />
        </ul>
      </div>

      <aside class="tree-node-details" :aria-label="t('tools.json-workspace.tree.selectedNode')" data-test-id="tree-node-details">
        <div class="tree-detail-heading">
          <strong>{{ t('tools.json-workspace.tree.selectedNode') }}</strong>
          <span class="tree-kind">{{ selectedKind }}</span>
        </div>
        <code class="tree-selected-path" data-test-id="tree-selected-path">{{ selectedPath }}</code>
        <div class="tree-detail-actions">
          <button type="button" class="tree-action" data-test-id="tree-copy-path" @click="copyPath">
            {{ t('tools.json-workspace.tree.copyPath') }}
          </button>
          <button type="button" class="tree-action" data-test-id="tree-copy-value" @click="copyValue">
            {{ t('tools.json-workspace.tree.copyValue') }}
          </button>
        </div>
        <pre class="tree-selected-value" data-test-id="tree-selected-value">{{ selectedValueText }}</pre>
        <p class="tree-path-boundary">{{ t('tools.json-workspace.tree.pathBoundary') }}</p>
        <p class="tree-feedback" role="status" aria-live="polite" data-test-id="tree-feedback">{{ feedback }}</p>
      </aside>
    </div>
  </section>
</template>

<style lang="less" scoped>
.json-tree-inspector { min-width: 0; }
.tree-inspector-title { margin: 0 0 10px; font-size: 14px; font-weight: 650; }
.tree-inspector-toolbar { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
.tree-search { display: grid; grid-template-columns: minmax(180px, 320px) auto auto; align-items: center; gap: 6px 10px; flex: 1 1 360px; min-width: 0; }
.tree-search-label { grid-column: 1 / -1; font-size: 12px; font-weight: 600; }
.tree-search-input { width: 100%; min-width: 0; min-height: 40px; padding: 7px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; }
.tree-search-input:focus-visible, .tree-action:focus-visible { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 2px; }
.tree-match-count, .tree-match-position { font-size: 12px; opacity: .75; white-space: nowrap; }
.tree-match-actions, .tree-bulk-actions, .tree-detail-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.tree-bulk-actions { justify-content: flex-end; }
.tree-action { min-height: 36px; padding: 6px 10px; border: 1px solid var(--n-border-color, rgba(127,127,127,.35)); border-radius: 7px; color: inherit; background: var(--n-color, transparent); font: inherit; font-size: 12px; cursor: pointer; }
.tree-action:hover:not(:disabled) { border-color: var(--dd-primary, #7e45ef); background: rgba(126,69,239,.07); }
.tree-action:disabled { cursor: not-allowed; opacity: .45; }
.tree-inspector-help, .tree-path-boundary, .tree-feedback { margin: 8px 0; font-size: 12px; line-height: 1.5; opacity: .72; }
.tree-inspector-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(220px, .85fr); gap: 12px; align-items: start; }
.tree-browser, .tree-node-details { min-width: 0; border: 1px solid var(--n-border-color, rgba(127,127,127,.25)); border-radius: 8px; padding: 10px; }
.tree-browser { max-height: 460px; overflow: auto; }
.json-tree { min-width: 0; margin: 0; padding: 0; }
.tree-node-details { position: sticky; top: 10px; }
.tree-detail-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
.tree-kind { padding: 2px 6px; border-radius: 5px; font-size: 11px; background: rgba(127,127,127,.12); }
.tree-selected-path { display: block; margin: 8px 0; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 11px; color: var(--dd-primary, #7e45ef); }
.tree-selected-value { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 8px; border-radius: 6px; background: rgba(127,127,127,.08); font-size: 11px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
.tree-feedback { min-height: 18px; margin-bottom: 0; }
@media (max-width: 640px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto auto; flex-basis: 100%; }
  .tree-match-actions { grid-column: 1 / -1; }
  .tree-bulk-actions { width: 100%; justify-content: flex-start; }
  .tree-action { min-height: 44px; }
  .tree-inspector-grid { grid-template-columns: minmax(0, 1fr); }
  .tree-node-details { position: static; }
}
@media (max-width: 360px) {
  .tree-search { grid-template-columns: minmax(0, 1fr) auto; }
  .tree-match-position { grid-column: 1 / -1; }
}
</style>
