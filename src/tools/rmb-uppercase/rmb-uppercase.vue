<script setup lang="ts">
import { formatRmbUppercase } from './rmb-uppercase.model';

// Keep UI copy here so the source-locale ratchet can audit the visible language independently of the formatter.

const DIGITS = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
const UNITS = ['', '拾', '佰', '仟'];
const GROUPS = ['', '万', '亿', '万亿'];
const LEXICON = {
  digits: DIGITS,
  units: UNITS,
  groups: GROUPS,
  yuan: '元',
  round: '圆',
  negative: '负',
  prefix: '人民币',
  invalidInput: '请输入合法的数字金额，如 1234.56、107000、0.07',
  integerRange: '整数部分最多支持 16 位数字（万亿级）',
  decimalPrecision: '小数部分最多支持两位（角、分）',
  wholeUnit: '整',
  jiaoUnit: '角',
  fenUnit: '分',
};

const input = useStorage('rmb-uppercase:input', '');
const withPrefix = ref(false);
const useYuan = ref(true);

const result = computed(() => formatRmbUppercase(input.value, LEXICON, {
  withPrefix: withPrefix.value,
  useYuan: useYuan.value,
}));
</script>

<template>
  <div flex flex-col gap-3>
    <c-input-text
      v-model:value="input"
      label="金额："
      placeholder="输入金额数字，如 1234.56、107000、0.07"
      label-position="left"
      label-width="90px"
      label-align="right"
      clearable
    />

    <div class="rmb-uppercase-options">
      <n-checkbox v-model:checked="withPrefix">
        加「人民币」前缀
      </n-checkbox>
      <n-checkbox v-model:checked="useYuan">
        用「元」（不勾选则用「圆」）
      </n-checkbox>
    </div>

    <c-alert v-if="result.error" type="warning" title="输入有误">
      {{ result.error }}
    </c-alert>

    <InputCopyable v-else-if="result.text" :value="result.text" multiline label="中文大写：" label-position="left" label-width="90px" label-align="right" />
  </div>
</template>

<style scoped>
.rmb-uppercase-options {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-left: 90px;
}

@media (max-width: 480px) {
  .rmb-uppercase-options {
    align-items: stretch;
    flex-direction: column;
    gap: 0.5rem;
    padding-left: 0;
  }
}
</style>
