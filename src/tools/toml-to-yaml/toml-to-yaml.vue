<script setup lang="ts">
import {
  convertTomlToYaml,
  getTomlToYamlValidationMessage,
} from './toml-to-yaml.service';
import type { UseValidationRule } from '@/composable/validation';

const transformer = (value: string) => convertTomlToYaml(value);

const rules: UseValidationRule<string>[] = [
  {
    validator: value => getTomlToYamlValidationMessage(value) === null,
    message: '{0}',
    getErrorMessage: value => getTomlToYamlValidationMessage(value) ?? '',
  },
];
</script>

<template>
  <format-transformer
    input-label="Your TOML"
    input-placeholder="Paste your TOML here..."
    output-label="YAML from your TOML"
    output-language="yaml"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
