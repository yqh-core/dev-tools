<script setup lang="ts">
import { parse as parseYaml } from 'yaml';
import { parseYamlToJsonValue, yamlJsonPrecisionError } from '@/utils/yaml-json-precision';
import type { UseValidationRule } from '@/composable/validation';
import { isNotThrowing } from '@/utils/boolean';
import { withDefaultOnError } from '@/utils/defaults';

function transformer(value: string) {
  return withDefaultOnError(() => {
    const obj = parseYamlToJsonValue(value);
    return obj === null || obj === undefined ? '' : JSON.stringify(obj, null, 3);
  }, '');
}

const rules: UseValidationRule<string>[] = [
  {
    validator: (value: string) => isNotThrowing(() => parseYaml(value)),
    message: 'Provided YAML is not valid.',
  },
  {
    validator: (value: string) => yamlJsonPrecisionError(value) === '',
    message: '{0}',
    getErrorMessage: yamlJsonPrecisionError,
  },
];
</script>

<template>
  <format-transformer
    input-label="Your YAML"
    input-placeholder="Paste your yaml here..."
    output-label="JSON from your YAML"
    output-language="json"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
