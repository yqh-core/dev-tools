<script setup lang="ts">
import { withDefaultOnError } from '../../utils/defaults';
import { convertTomlToJson, isValidToml, tomlJsonConversionError } from './toml.services';
import type { UseValidationRule } from '@/composable/validation';

const transformer = (value: string) => value.trim() === '' ? '' : withDefaultOnError(() => convertTomlToJson(value, 3), '');

const rules: UseValidationRule<string>[] = [
  {
    validator: isValidToml,
    message: 'Provided TOML is not valid.',
  },
  {
    validator: (value: string) => tomlJsonConversionError(value) === '',
    message: '{0}',
    getErrorMessage: tomlJsonConversionError,
  },
];
</script>

<template>
  <format-transformer
    input-label="Your TOML"
    input-placeholder="Paste your TOML here..."
    output-label="JSON from your TOML"
    output-language="json"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
