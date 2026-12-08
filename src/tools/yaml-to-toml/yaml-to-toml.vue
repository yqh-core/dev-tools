<script setup lang="ts">
import {
  convertYamlToToml,
  getYamlToTomlValidationMessage,
} from './yaml-to-toml.service';
import type { UseValidationRule } from '@/composable/validation';

const transformer = (value: string) => convertYamlToToml(value);

const rules: UseValidationRule<string>[] = [
  {
    validator: value => getYamlToTomlValidationMessage(value) === null,
    message: '{0}',
    getErrorMessage: value => getYamlToTomlValidationMessage(value) ?? '',
  },
];
</script>

<template>
  <format-transformer
    input-label="Your YAML"
    input-placeholder="Paste your YAML here..."
    output-label="TOML from your YAML"
    output-language="toml"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
