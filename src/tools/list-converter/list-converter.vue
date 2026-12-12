<script setup lang="ts">
import { useStorage } from '@vueuse/core';
import { convert } from './list-converter.models';
import type { ConvertOptions, SortOrder } from './list-converter.types';

const sortOrderOptions: { label: string; value: SortOrder; disabled: boolean }[] = [
  { label: 'Sort ascending', value: 'asc', disabled: false },
  { label: 'Sort descending', value: 'desc', disabled: false },
];

const conversionConfig = useStorage<ConvertOptions>('list-converter:conversionConfig', {
  lowerCase: false,
  trimItems: true,
  removeDuplicates: true,
  keepLineBreaks: false,
  itemPrefix: '',
  itemSuffix: '',
  listPrefix: '',
  listSuffix: '',
  reverseList: false,
  sortList: null,
  separator: ', ',
});

function setReverseList(value: boolean) {
  conversionConfig.value.reverseList = value;
  if (value) {
    conversionConfig.value.sortList = null;
  }
}

function setSortList(value: SortOrder) {
  conversionConfig.value.sortList = value;
  if (value !== null) {
    conversionConfig.value.reverseList = false;
  }
}

function transformer(value: string) {
  return convert(value, conversionConfig.value);
}
</script>

<template>
  <div style="flex: 0 0 100%">
    <div style="margin: 0 auto; max-width: 600px">
      <c-card>
        <div class="list-converter-option-groups">
          <div class="list-converter-option-group">
            <n-form-item label="Trim list items" label-placement="left" label-width="150" :show-feedback="false" mb-2>
              <n-switch v-model:value="conversionConfig.trimItems" />
            </n-form-item>
            <n-form-item label="Remove duplicates" label-placement="left" label-width="150" :show-feedback="false" mb-2>
              <n-switch v-model:value="conversionConfig.removeDuplicates" data-test-id="removeDuplicates" />
            </n-form-item>
            <n-form-item label="Convert to lowercase" label-placement="left" label-width="150" :show-feedback="false" mb-2>
              <n-switch v-model:value="conversionConfig.lowerCase" />
            </n-form-item>
            <n-form-item label="Keep line breaks" label-placement="left" label-width="150" :show-feedback="false" mb-2>
              <n-switch v-model:value="conversionConfig.keepLineBreaks" data-test-id="keepLineBreaks" />
            </n-form-item>
            <n-form-item label="Reverse list" label-placement="left" label-width="150" :show-feedback="false" mb-2>
              <n-switch :value="conversionConfig.reverseList" data-test-id="reverseList" @update:value="setReverseList" />
            </n-form-item>
          </div>
          <div class="list-converter-option-group">
            <c-select
              :value="conversionConfig.sortList"
              label="Sort list"
              label-position="left"
              label-width="120px"
              label-align="right"
              class="list-converter-mobile-stack"
              mb-2
              :options="sortOrderOptions"
              w-full
              data-test-id="sortList"
              placeholder="Sort alphabetically"
              @update:value="setSortList"
            />
            <c-input-text v-model:value="conversionConfig.separator" label="Separator" label-position="left" label-width="120px" label-align="right" class="list-converter-mobile-stack" mb-2 placeholder="," />
            <n-form-item label="Wrap item" label-placement="top" :show-feedback="false" mb-2 class="list-converter-wrapper-field">
              <c-input-text v-model:value="conversionConfig.itemPrefix" placeholder="Item prefix" test-id="itemPrefix" />
              <c-input-text v-model:value="conversionConfig.itemSuffix" placeholder="Item suffix" test-id="itemSuffix" />
            </n-form-item>
            <n-form-item label="Wrap list" label-placement="top" :show-feedback="false" mb-2 class="list-converter-wrapper-field">
              <c-input-text v-model:value="conversionConfig.listPrefix" placeholder="List prefix" test-id="listPrefix" />
              <c-input-text v-model:value="conversionConfig.listSuffix" placeholder="List suffix" test-id="listSuffix" />
            </n-form-item>
          </div>
        </div>
      </c-card>
    </div>
  </div>
  <format-transformer
    input-label="Your input data"
    input-placeholder="Paste your input data here..."
    output-label="Your transformed data"
    :transformer="transformer"
  />
</template>

<style scoped>
.list-converter-option-groups {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.list-converter-option-group {
  flex: 1 1 250px;
  min-width: 0;
}

/*
 * On narrow screens the label + fixed label column + control cannot fit in
 * the card. Stack the two single-value controls and make wrapper inputs share
 * two minmax(0, 1fr) columns so the right-hand field remains fully visible.
 */
@media (max-width: 480px) {
  .list-converter-option-group :deep(.list-converter-mobile-stack) {
    flex-direction: column;
    align-items: stretch;
  }

  .list-converter-option-group :deep(.list-converter-mobile-stack > label) {
    flex: 0 0 auto !important;
    width: auto !important;
    text-align: left !important;
    padding-right: 0;
    margin-bottom: 4px;
  }

  .list-converter-option-group :deep(.list-converter-wrapper-field .n-form-item-blank) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .list-converter-option-group :deep(.list-converter-wrapper-field .n-form-item-blank > *) {
    min-width: 0;
    width: 100%;
  }
}
</style>
