<script setup lang="ts">
import { computed } from 'vue';
import { jsonTreeChildren, jsonTreeKind, jsonTreePreview } from './tree-model';

defineOptions({ name: 'JsonTreeNode' });

const props = defineProps<{
  value: unknown
  keyName?: string
  path: string
  depth: number
  expandedPaths: ReadonlySet<string>
  selectedPath: string
  focusedPath: string
  matchingKeyPaths: ReadonlySet<string>
  matchingValuePaths: ReadonlySet<string>
  activeMatchPath: string
  activeMatchType: 'key' | 'value' | null
}>();

const emit = defineEmits<{
  toggle: [path: string]
  select: [path: string]
}>();

const { t } = useI18n();
const kind = computed(() => jsonTreeKind(props.value));
const children = computed(() => jsonTreeChildren(props.value, props.path, props.depth + 1));
const expandable = computed(() => children.value.length > 0);
const expanded = computed(() => props.expandedPaths.has(props.path));
const selected = computed(() => props.selectedPath === props.path);
const focused = computed(() => props.focusedPath === props.path);
const keyMatched = computed(() => props.matchingKeyPaths.has(props.path));
const valueMatched = computed(() => props.matchingValuePaths.has(props.path));
const activeKeyMatch = computed(() => props.activeMatchPath === props.path && props.activeMatchType === 'key');
const activeValueMatch = computed(() => props.activeMatchPath === props.path && props.activeMatchType === 'value');
const preview = computed(() => jsonTreePreview(props.value));

function toggle(event: MouseEvent): void {
  event.stopPropagation();
  emit('toggle', props.path);
}
</script>

<template>
  <li class="json-tree-node" role="none">
    <div
      role="treeitem"
      class="tree-item-row"
      :class="{ selected, focused, 'has-children': expandable }"
      :aria-level="depth + 1"
      :aria-expanded="expandable ? expanded : undefined"
      :aria-selected="selected"
      :tabindex="focused ? 0 : -1"
      :data-tree-path="path"
      data-test-id="tree-item"
      @click.stop="emit('select', path)"
    >
      <div class="tree-item-label">
        <button
          v-if="expandable"
          type="button"
          class="tree-caret"
          tabindex="-1"
          :aria-label="t(expanded ? 'tools.json-workspace.tree.collapseNode' : 'tools.json-workspace.tree.expandNode', { label: keyName ?? t('tools.json-workspace.tree.rootNode') })"
          @click="toggle"
        >
          <span aria-hidden="true">{{ expanded ? '▾' : '▸' }}</span>
        </button>
        <span v-else class="tree-caret tree-caret-placeholder" aria-hidden="true" />
        <span v-if="keyName !== undefined" class="tree-key">
          <mark v-if="keyMatched" :class="{ 'active-match': activeKeyMatch }">{{ keyName }}</mark>
          <template v-else>{{ keyName }}</template>
        </span>
        <span v-if="keyName !== undefined" class="tree-colon">:</span>
        <span v-if="expandable" class="tree-container-preview" :class="kind">{{ preview }}</span>
        <span v-else class="tree-value" :class="kind">
          <mark v-if="valueMatched" :class="{ 'active-match': activeValueMatch }">{{ preview }}</mark>
          <template v-else>{{ preview }}</template>
        </span>
      </div>

      <ul v-if="expandable && expanded" class="tree-children" role="group">
        <JsonTreeNode
          v-for="child in children"
          :key="child.path"
          :value="child.value"
          :key-name="child.keyName"
          :path="child.path"
          :depth="child.depth"
          :expanded-paths="expandedPaths"
          :selected-path="selectedPath"
          :focused-path="focusedPath"
          :matching-key-paths="matchingKeyPaths"
          :matching-value-paths="matchingValuePaths"
          :active-match-path="activeMatchPath"
          :active-match-type="activeMatchType"
          @toggle="emit('toggle', $event)"
          @select="emit('select', $event)"
        />
      </ul>
    </div>
  </li>
</template>

<style lang="less" scoped>
.json-tree-node { min-width: 0; list-style: none; }
.tree-item-row {
  display: block;
  align-items: flex-start;
  gap: 5px;
  width: max-content;
}
.tree-item-label { display: flex; align-items: flex-start; gap: 5px; min-height: 28px; width: max-content; max-width: 100%; padding: 3px 6px; border-radius: 5px; cursor: default; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12px; line-height: 1.6; }
.tree-item-label:hover { background: var(--tree-hover, rgba(127, 127, 127, 0.10)); }
.tree-item-row:hover > .tree-item-label { background: var(--tree-hover, rgba(127, 127, 127, 0.10)); }
.tree-item-row.selected > .tree-item-label { background: var(--tree-selected, rgba(126, 69, 239, 0.12)); }
.tree-item-row:focus-visible > .tree-item-label { outline: 2px solid var(--dd-primary, #7e45ef); outline-offset: 1px; }
.tree-caret {
  flex: 0 0 22px;
  width: 22px;
  min-height: 24px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  color: inherit;
  background: transparent;
  cursor: pointer;
  font-size: 13px;
}
.tree-caret:hover { background: rgba(127, 127, 127, 0.14); }
.tree-caret-placeholder { display: inline-block; }
.tree-key { overflow-wrap: anywhere; color: var(--dd-primary, #0f766e); }
.tree-colon { opacity: 0.65; }
.tree-container-preview { opacity: 0.72; }
.tree-value { min-width: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
.tree-value.string { color: #b45309; }
.tree-value.number { color: #2563eb; }
.tree-value.boolean { color: #7c3aed; }
.tree-value.null { color: #9ca3af; font-style: italic; }
.tree-children { min-width: 0; margin: 0 0 0 14px; padding: 0 0 0 10px; border-left: 1px solid rgba(127, 127, 127, 0.18); }
mark { padding: 0 1px; border-radius: 2px; color: inherit; background: rgba(245, 158, 11, 0.22); }
mark.active-match { outline: 1px solid rgba(217, 119, 6, 0.75); background: rgba(245, 158, 11, 0.38); }
</style>
