<script setup lang="ts">
import { decodeMorse, encodeMorse } from './morse-code-converter.model';

type Direction = 'encode' | 'decode';

const input = useStorage('morse-code-converter:input', '');
const direction = ref<Direction>('encode');

const directionOptions: { label: string; value: Direction }[] = [
  { label: 'Text → Morse code', value: 'encode' },
  { label: 'Morse code → Text', value: 'decode' },
];

const result = computed(() => direction.value === 'encode'
  ? encodeMorse(input.value)
  : decodeMorse(input.value));
</script>

<template>
  <div flex flex-col gap-3>
    <c-input-text
      v-model:value="input"
      label="Input:"
      placeholder="Type letters/digits, or Morse code such as ... --- ..."
      multiline
      :rows="6"
      raw-text
      label-position="left"
      label-width="90px"
      label-align="right"
    />

    <c-buttons-select
      v-model:value="direction"
      :options="directionOptions"
      label="Direction:"
      label-position="left"
      label-width="90px"
      label-align="right"
    />

    <div v-if="result.error" role="alert" data-test-id="morse-code-error">
      <c-alert type="warning" title="Invalid input">
        {{ result.error }}
      </c-alert>
    </div>

    <div v-else-if="result.output" mt-1>
      <div mb-1 text-13px op-70>
        Result:
      </div>
      <div data-test-id="morse-code-output">
        <TextareaCopyable :value="result.output" />
      </div>
    </div>
  </div>
</template>
