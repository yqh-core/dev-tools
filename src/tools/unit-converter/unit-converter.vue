<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import {
  CATEGORIES,
  CATEGORY_BASE_UNITS,
  CATEGORY_LABEL_KEYS,
  UNIT_LABEL_KEYS,
  convertRow,
  unitSymbol,
  unitsOf,
} from './unit-converter.service';
import type { Category } from './unit-converter.service';

const { t, locale } = useI18n();
const category = ref<Category>('Length');
const amount = ref<number | null>(1);
const fromUnit = ref(CATEGORY_BASE_UNITS.Length);

const categoryOptions = computed(() => CATEGORIES.map(value => ({
  value,
  label: t(['tools.unit-converter.categories.', CATEGORY_LABEL_KEYS[value]].join('')),
})));

const unitOptions = computed(() => unitsOf(category.value).map(value => ({
  value,
  label: [unitSymbol(category.value, value), ' — ', t(['tools.unit-converter.units.', UNIT_LABEL_KEYS[category.value][value]].join(''))].join(''),
})));

const numberFormatter = computed(() => new Intl.NumberFormat(
  locale.value === 'zh' ? 'zh-CN' : 'en',
  { maximumSignificantDigits: 12, useGrouping: false },
));

watch(category, (nextCategory) => {
  fromUnit.value = CATEGORY_BASE_UNITS[nextCategory];
});

function formatNumber(value: number): string {
  if (!Number.isFinite(value)) {
    return '—';
  }
  const absolute = Math.abs(value);
  if (absolute !== 0 && (absolute < 1e-6 || absolute >= 1e15)) {
    return value.toExponential(6);
  }
  return numberFormatter.value.format(value);
}

function formatCopyNumber(value: number): string {
  return Number.isFinite(value) ? String(Number(value.toPrecision(12))) : '—';
}

const rows = computed(() => {
  if (typeof amount.value !== 'number' || !Number.isFinite(amount.value)) {
    return [];
  }
  const converted = convertRow(category.value, amount.value, fromUnit.value);
  return Object.entries(converted).map(([unit, value]) => ({
    unit,
    symbol: unitSymbol(category.value, unit),
    name: t(['tools.unit-converter.units.', UNIT_LABEL_KEYS[category.value][unit]].join('')),
    value: formatNumber(value),
    copyValue: formatCopyNumber(value),
    isInput: unit === fromUnit.value,
  }));
});

const copyText = computed(() => {
  if (!rows.value.length || amount.value === null || !Number.isFinite(amount.value)) {
    return '';
  }
  const inputUnit = unitSymbol(category.value, fromUnit.value);
  const inputLine = [formatCopyNumber(amount.value), ' ', inputUnit, ' (', t('tools.unit-converter.inputMarker'), ')'].join('');
  return [
    inputLine,
    ...rows.value.map(row => [row.symbol, ' (', row.name, '): ', row.copyValue].join('')),
  ].join('\n');
});
</script>

<template>
  <section class="unit-converter" data-test-id="unit-converter">
    <div class="unit-converter__controls">
      <div class="unit-converter__category" data-test-id="unit-converter-category">
        <c-select
          id="unit-converter-category-control"
          v-model:value="category"
          :aria-label="t('tools.unit-converter.category')"
          :options="categoryOptions"
          :label="t('tools.unit-converter.category')"
          :placeholder="t('tools.unit-converter.categoryPlaceholder')"
          :search-placeholder="t('tools.unit-converter.searchCategories')"
          :no-results-text="t('tools.unit-converter.noOptions')"
          label-position="top"
          searchable
        />
      </div>

      <div class="unit-converter__fields">
        <div class="unit-converter__value" data-test-id="unit-converter-value">
          <label class="unit-converter__value-label">
            <span>{{ t('tools.unit-converter.value') }}</span>
            <n-input-number
              v-model:value="amount"
              :placeholder="t('tools.unit-converter.valuePlaceholder')"
              :show-button="false"
              w-full
            />
          </label>
        </div>

        <div class="unit-converter__source" data-test-id="unit-converter-source-unit">
          <c-select
            id="unit-converter-source-control"
            v-model:value="fromUnit"
            :aria-label="t('tools.unit-converter.sourceUnit')"
            :options="unitOptions"
            :label="t('tools.unit-converter.sourceUnit')"
            :placeholder="t('tools.unit-converter.sourceUnitPlaceholder')"
            :search-placeholder="t('tools.unit-converter.searchUnits')"
            :no-results-text="t('tools.unit-converter.noOptions')"
            label-position="top"
            searchable
          />
        </div>
      </div>

      <p class="unit-converter__privacy">
        {{ t('tools.unit-converter.localCalculation') }}
      </p>
    </div>

    <div v-if="rows.length" class="unit-converter__results" data-test-id="unit-converter-results">
      <div class="unit-converter__results-heading">
        <h2>{{ t('tools.unit-converter.resultTitle') }}</h2>
        <p>{{ t('tools.unit-converter.resultDescription') }}</p>
      </div>

      <p id="unit-converter-table-scroll-hint" class="unit-converter__table-hint">
        {{ t('tools.unit-converter.tableScrollHint') }}
      </p>
      <div
        class="unit-converter__table-wrap"
        role="region"
        tabindex="0"
        :aria-label="t('tools.unit-converter.tableLabel')"
        aria-describedby="unit-converter-table-scroll-hint"
      >
        <table class="unit-converter__table">
          <thead>
            <tr>
              <th scope="col">
                {{ t('tools.unit-converter.unitSymbol') }}
              </th>
              <th scope="col">
                {{ t('tools.unit-converter.unitName') }}
              </th>
              <th scope="col">
                {{ t('tools.unit-converter.resultValue') }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in rows"
              :key="row.unit"
              data-test-id="unit-converter-result-row"
              :data-unit="row.symbol"
              :data-input="row.isInput ? 'true' : 'false'"
            >
              <td>
                <code class="unit-converter__symbol">{{ row.symbol }}</code>
                <span v-if="row.isInput" class="unit-converter__input-marker">
                  {{ t('tools.unit-converter.inputMarker') }}
                </span>
              </td>
              <td>{{ row.name }}</td>
              <td class="unit-converter__number" data-test-id="unit-converter-result-value">
                {{ row.value }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="unit-converter__copy">
        <div class="unit-converter__copy-heading">
          <strong>{{ t('tools.unit-converter.copyTitle') }}</strong>
          <span>{{ t('tools.unit-converter.copyDescription') }}</span>
        </div>
        <TextareaCopyable
          :value="copyText"
          :copy-message="t('tools.unit-converter.copyMessage')"
          language="txt"
        />
      </div>
    </div>

    <p v-else class="unit-converter__empty" role="status" data-test-id="unit-converter-empty">
      {{ t('tools.unit-converter.noResult') }}
    </p>
  </section>
</template>

<style lang="less" scoped>
.unit-converter {
  display: grid;
  gap: 18px;
  width: 100%;
  min-width: 0;
  color: var(--n-text-color, inherit);
}

.unit-converter__controls,
.unit-converter__results {
  min-width: 0;
  border: 1px solid var(--n-border-color, #d1d5db);
  border-radius: 12px;
  padding: 16px;
  background: var(--n-card-color, transparent);
}

.unit-converter__category {
  min-width: 0;
}

.unit-converter__fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 14px;
}

.unit-converter__value,
.unit-converter__source {
  min-width: 0;
}

.unit-converter__value-label {
  display: grid;
  gap: 6px;
  color: var(--n-text-color, inherit);
  font-size: 0.875rem;
  font-weight: 500;
}

.unit-converter__privacy {
  margin: 12px 0 0;
  color: var(--n-text-color-3, #64748b);
  font-size: 0.875rem;
  line-height: 1.5;
}

.unit-converter__results-heading {
  margin-bottom: 12px;
}

.unit-converter__results-heading h2 {
  margin: 0;
  font-size: 1rem;
  font-weight: 650;
}

.unit-converter__results-heading p,
.unit-converter__copy-heading span {
  display: block;
  margin: 4px 0 0;
  color: var(--n-text-color-3, #64748b);
  font-size: 0.875rem;
  line-height: 1.5;
}

.unit-converter__table-wrap {
  width: 100%;
  overflow-x: auto;
  border-radius: 4px;
}

.unit-converter__table-wrap:focus-visible {
  outline: 2px solid var(--n-primary-color, var(--dd-primary, #2563eb));
  outline-offset: 3px;
}

.unit-converter__table-hint {
  display: none;
  margin: -4px 0 8px;
  color: var(--n-text-color-3, #64748b);
  font-size: 0.78rem;
  line-height: 1.45;
}

.unit-converter__table {
  width: 100%;
  min-width: 0;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 0.925rem;
}

.unit-converter__table th,
.unit-converter__table td {
  padding: 10px 8px;
  border-bottom: 1px solid var(--n-divider-color, #e5e7eb);
  text-align: left;
  vertical-align: middle;
  overflow-wrap: anywhere;
}

.unit-converter__table th {
  color: var(--n-text-color-3, #64748b);
  font-size: 0.8rem;
  font-weight: 600;
}

.unit-converter__table th:first-child,
.unit-converter__table td:first-child {
  width: 27%;
}

.unit-converter__table th:last-child,
.unit-converter__table td:last-child {
  width: 30%;
  text-align: right;
}

.unit-converter__symbol {
  font-size: 0.9em;
  font-weight: 650;
  white-space: nowrap;
}

.unit-converter__input-marker {
  display: inline-block;
  margin-left: 5px;
  color: var(--n-text-color-3, #64748b);
  font-size: 0.7rem;
  white-space: nowrap;
}

.unit-converter__number {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow-wrap: normal;
}

.unit-converter__table th:last-child {
  white-space: nowrap;
}

@media (max-width: 380px) {
  .unit-converter__table {
    min-width: 305px;
  }

  .unit-converter__table-hint {
    display: block;
  }
}

@media (max-width: 480px) {
  .unit-converter__table th:first-child,
  .unit-converter__table td:first-child {
    width: 18%;
    padding-right: 4px;
    padding-left: 4px;
    white-space: nowrap;
  }

  .unit-converter__table th:first-child {
    font-size: 0.72rem;
  }

  .unit-converter__table th:nth-child(2),
  .unit-converter__table td:nth-child(2) {
    width: 36%;
  }

  .unit-converter__table th:last-child,
  .unit-converter__table td:last-child {
    width: 46%;
  }

  .unit-converter__table th:last-child {
    font-size: 0.72rem;
  }

  .unit-converter__number {
    font-size: 0.82rem;
  }
}

.unit-converter__copy {
  margin-top: 16px;
}

.unit-converter__copy-heading {
  margin-bottom: 8px;
}

.unit-converter__copy-heading strong {
  font-size: 0.9rem;
}

.unit-converter__empty {
  margin: 0;
  color: var(--n-text-color-3, #64748b);
  font-size: 0.9rem;
}

@media (max-width: 520px) {
  .unit-converter__controls,
  .unit-converter__results {
    padding: 12px;
  }

  .unit-converter__fields {
    grid-template-columns: minmax(0, 1fr);
  }

  .unit-converter__table th,
  .unit-converter__table td {
    padding: 9px 6px;
    font-size: 0.82rem;
  }

  .unit-converter__table th:first-child,
  .unit-converter__table td:first-child {
    width: 26%;
  }

  .unit-converter__table th:last-child,
  .unit-converter__table td:last-child {
    width: 32%;
  }
}
</style>
