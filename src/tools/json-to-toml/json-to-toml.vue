<script setup lang="ts">
import JSON5 from 'json5';
import { convertJsonToToml } from './json-to-toml.service';
import { assertSafeJsonNumbers, jsonNumberPrecisionError } from '@/utils/json-number-precision';
import type { UseValidationRule } from '@/composable/validation';
import { withDefaultOnError } from '@/utils/defaults';

const transformer = (value: string) => value.trim() === '' ? '' : withDefaultOnError(() => convertJsonToToml(value), '');

function hasSafeNumbers(value: string): boolean {
  if (value.trim() === '') {
    return true;
  }
  try {
    assertSafeJsonNumbers(value, { allowNonFinite: true, allowNegativeZero: true });
    return true;
  }
  catch {
    return false;
  }
}

const rules: UseValidationRule<string>[] = [
  {
    validator: hasSafeNumbers,
    message: '{0}',
    getErrorMessage: value => jsonNumberPrecisionError(value, { allowNonFinite: true, allowNegativeZero: true }),
  },
  {
    validator: (value: string) => value === '' || JSON5.parse(value),
    message: 'Provided JSON is not valid.',
  },
];
</script>

<template>
  <format-transformer
    input-label="Your JSON"
    input-placeholder="Paste your JSON here..."
    output-label="TOML from your JSON"
    output-language="toml"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
