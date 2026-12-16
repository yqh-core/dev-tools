<script setup lang="ts">
import convert from 'xml-js';
import JSON5 from 'json5';
import { jsonNumberPrecisionError } from '@/utils/json-number-precision';
import { withDefaultOnError } from '@/utils/defaults';
import type { UseValidationRule } from '@/composable/validation';
import CInputText from '@/ui/c-input-text/c-input-text.vue';

const defaultValue = '{"a":{"_attributes":{"x":"1.234","y":"It\'s"}}}';
const rootElementName = ref('');
const arrayItemName = ref('');

const xmlNamePattern = /^[\p{L}_][\p{L}\p{Nd}._-]*$/u;
const xmlReservedNames = new Set(['_attributes', '_cdata', '_comment', '_declaration', '_doctype', '_instruction', '_text']);
function isXmlNameValid(value: string) {
  if (value === '') {
    return true;
  }

  return value === value.trim() && xmlNamePattern.test(value) && !xmlReservedNames.has(value);
}

const xmlNameRules: UseValidationRule<string>[] = [
  {
    validator: isXmlNameValid,
    message: 'Use a letter or underscore first, then letters, numbers, dots, dashes or underscores. Do not use converter-reserved names such as _text or _attributes.',
  },
];

function renameArrayItems(value: unknown, itemName: string): unknown {
  if (Array.isArray(value)) {
    return value.map(item => renameArrayItems(item, itemName));
  }

  if (value === null || typeof value !== 'object') {
    return value;
  }

  // xml-js 1.6.11's compact serializer calls hasOwnProperty() on each node,
  // so retain Object.prototype while defining untrusted keys as own data properties.
  const result = {} as Record<string, unknown>;

  for (const [key, child] of Object.entries(value)) {
    const renamedKey = itemName && !key.startsWith('_') && Array.isArray(child) ? itemName : key;
    const renamedValue = renameArrayItems(child, itemName);

    if (itemName && renamedKey === itemName && Object.prototype.hasOwnProperty.call(result, renamedKey)) {
      const current = result[renamedKey];
      Object.defineProperty(result, renamedKey, {
        configurable: true,
        enumerable: true,
        value: [
          ...(Array.isArray(current) ? current : [current]),
          ...(Array.isArray(renamedValue) ? renamedValue : [renamedValue]),
        ],
        writable: true,
      });
    }
    else {
      // defineProperty avoids invoking Object.prototype.__proto__ when JSON contains that key.
      Object.defineProperty(result, renamedKey, {
        configurable: true,
        enumerable: true,
        value: renamedValue,
        writable: true,
      });
    }
  }

  return result;
}

function escapeXmlAttributeValues(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(escapeXmlAttributeValues);
  }

  if (value === null || typeof value !== 'object') {
    return value;
  }

  const result = {} as Record<string, unknown>;
  for (const [key, child] of Object.entries(value)) {
    let nextValue = escapeXmlAttributeValues(child);

    if (key === '_attributes' && child !== null && typeof child === 'object' && !Array.isArray(child)) {
      const escapedAttributes: Record<string, unknown> = {};
      for (const [attributeName, attributeValue] of Object.entries(child)) {
        const safeValue = typeof attributeValue === 'string'
          ? attributeValue.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
          : attributeValue;
        Object.defineProperty(escapedAttributes, attributeName, {
          configurable: true,
          enumerable: true,
          value: safeValue,
          writable: true,
        });
      }
      nextValue = escapedAttributes;
    }

    Object.defineProperty(result, key, {
      configurable: true,
      enumerable: true,
      value: nextValue,
      writable: true,
    });
  }

  return result;
}

function normalizeRootArrayItem(value: unknown, itemName: string): unknown {
  if (Array.isArray(value)) {
    return { [itemName]: value.map(item => normalizeRootArrayItem(item, itemName)) };
  }

  if (value === null) {
    return {};
  }

  if (typeof value === 'object') {
    return value;
  }

  return { _text: String(value) };
}

function applyRootElementName(value: unknown, name: string, itemName: string): unknown {
  if (!name) {
    return value;
  }

  if (Array.isArray(value)) {
    const elementName = itemName || 'item';
    return {
      [name]: {
        [elementName]: value.map(item => normalizeRootArrayItem(item, elementName)),
      },
    };
  }

  if (value === null) {
    return { [name]: {} };
  }

  if (typeof value !== 'object') {
    return { [name]: { _text: String(value) } };
  }

  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    const entries = Object.entries(value);

    // Preserve one-key scalar/object shapes, but keep a repeated child element beneath the custom document root.
    if (entries.length === 1 && !entries[0][0].startsWith('_')) {
      const [childName, childValue] = entries[0];
      return {
        [name]: Array.isArray(childValue) ? { [childName]: childValue } : childValue,
      };
    }
  }

  // Multiple top-level keys, arrays and scalar values need one XML document element.
  return { [name]: value };
}

function transformer(value: string) {
  if (!isXmlNameValid(rootElementName.value) || !isXmlNameValid(arrayItemName.value)) {
    return '';
  }

  if (value.trim() === '' || jsonNumberPrecisionError(value) !== '') {
    return '';
  }

  return withDefaultOnError(() => {
    const parsed = JSON5.parse(value);
    const withArrayNames = renameArrayItems(parsed, arrayItemName.value.trim());
    const withEscapedAttributes = escapeXmlAttributeValues(withArrayNames);
    const withRootName = applyRootElementName(withEscapedAttributes, rootElementName.value.trim(), arrayItemName.value.trim());
    return convert.js2xml(withRootName as any, { compact: true });
  }, '');
}

const rules: UseValidationRule<string>[] = [
  {
    validator: (v: string) => v.trim() === '' || jsonNumberPrecisionError(v) === '',
    message: '{0}',
    getErrorMessage: value => jsonNumberPrecisionError(value),
  },
  {
    validator: (v: string) => v === '' || JSON5.parse(v),
    message: 'Provided JSON is not valid.',
  },
];
</script>

<template>
  <div class="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
    <CInputText
      v-model:value="rootElementName"
      label="Root element name (optional)"
      placeholder="Keep the source root name"
      test-id="root-element-name"
      :validation-rules="xmlNameRules"
      raw-text
    />
    <CInputText
      v-model:value="arrayItemName"
      label="Array item name (optional)"
      placeholder="Keep each array's source key"
      test-id="array-item-name"
      :validation-rules="xmlNameRules"
      raw-text
    />
  </div>

  <format-transformer
    input-label="Your JSON content"
    :input-default="defaultValue"
    input-placeholder="Paste your JSON content here..."
    output-label="Converted XML"
    output-language="xml"
    downloadable
    download-filename="converted"
    :transformer="transformer"
    :input-validation-rules="rules"
  />
</template>
