<script setup lang="ts">
import { stringify } from 'yaml';
import JSON5 from 'json5';
import { jsonNumberPrecisionError } from '@/utils/json-number-precision';
import type { UseValidationRule } from '@/composable/validation';
import { isNotThrowing } from '@/utils/boolean';
import { withDefaultOnError } from '@/utils/defaults';

const transformer = (value: string) => {
  if (value.trim() === '' || jsonNumberPrecisionError(value) !== '') {
    return '';
  }

  return withDefaultOnError(() => stringify(JSON5.parse(value)), '');
};

const rules: UseValidationRule<string>[] = [
  {
    validator: (value: string) => value.trim() === '' || jsonNumberPrecisionError(value) === '',
    message: '{0}',
    getErrorMessage: value => jsonNumberPrecisionError(value),
  },
  {
    validator: (value: string) => value === '' || isNotThrowing(() => stringify(JSON5.parse(value))),
    message: 'Provided JSON is not valid.',
  },
];
</script>

<template>
  <format-transformer
    input-label="Your JSON"
    input-placeholder="Paste your JSON here..."
    output-label="YAML from your JSON"
    output-language="yaml"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
