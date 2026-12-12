<script setup lang="ts">
import { useVModel } from '@vueuse/core';
import { useCopy } from '@/composable/copy';

const props = withDefaults(defineProps<{ value: string; multiline?: boolean; compact?: boolean }>(), { multiline: false, compact: false });
const emit = defineEmits(['update:value']);

const value = useVModel(props, 'value', emit);
const { copy, isJustCopied } = useCopy({ source: value, createToast: false });
const tooltipText = computed(() => isJustCopied.value ? 'Copied!' : 'Copy to clipboard');
</script>

<template>
  <c-input-text v-model:value="value" :multiline="multiline" :rows="1" :autosize="multiline" :class="{ 'text-sm': compact }">
    <template #suffix>
      <c-tooltip :tooltip="tooltipText">
        <c-button circle variant="text" size="small" @click="copy()">
          <icon-mdi-content-copy />
        </c-button>
      </c-tooltip>
    </template>
  </c-input-text>
</template>

<style scoped lang="less">
:deep(.text-sm .input) {
  font-size: 0.75rem;
}
</style>
