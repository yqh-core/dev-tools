<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import cronstrue from 'cronstrue';
import 'cronstrue/locales/zh_CN';
import { getNextCronRuns, parseCronExpression } from './cron-schedule';

const { t, locale } = useI18n();
const cron = ref('*/5 * * * *');
const browserTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
const timeZone = ref(browserTimeZone);
const now = ref(new Date());
const copied = ref(false);
const copyFailed = ref(false);
const verbose = ref(true);
const use24HourTimeFormat = ref(true);
const fieldDraft = reactive<Record<string, string>>({
  minute: '*/5',
  hour: '*',
  dayOfMonth: '*',
  month: '*',
  dayOfWeek: '*',
});
let clockTimer: ReturnType<typeof setInterval> | undefined;
let copyTimer: ReturnType<typeof setTimeout> | undefined;

onMounted(() => {
  clockTimer = setInterval(() => {
    now.value = new Date();
  }, 60_000);
});

onBeforeUnmount(() => {
  if (clockTimer) {
    clearInterval(clockTimer);
  }
  if (copyTimer) {
    clearTimeout(copyTimer);
  }
});

const parsed = computed(() => parseCronExpression(cron.value));
const expressionFields = computed(() => (parsed.value.normalizedExpression || cron.value).trim().split(/\s+/));
const fieldRows = computed(() => [
  { key: 'minute', label: t('tools.crontab-generator.fieldMinute'), range: t('tools.crontab-generator.rangeMinute') },
  { key: 'hour', label: t('tools.crontab-generator.fieldHour'), range: t('tools.crontab-generator.rangeHour') },
  { key: 'dayOfMonth', label: t('tools.crontab-generator.fieldDayOfMonth'), range: t('tools.crontab-generator.rangeDayOfMonth') },
  { key: 'month', label: t('tools.crontab-generator.fieldMonth'), range: t('tools.crontab-generator.rangeMonth') },
  { key: 'dayOfWeek', label: t('tools.crontab-generator.fieldDayOfWeek'), range: t('tools.crontab-generator.rangeDayOfWeek') },
].map((field, index) => ({ ...field, value: expressionFields.value[index] || '—' })));

watch(cron, (value) => {
  const result = parseCronExpression(value);
  if (!result.valid || !result.fields || !result.normalizedExpression) {
    return;
  }
  const fields = result.normalizedExpression.split(/\s+/);
  fieldDraft.minute = fields[0];
  fieldDraft.hour = fields[1];
  fieldDraft.dayOfMonth = fields[2];
  fieldDraft.month = fields[3];
  fieldDraft.dayOfWeek = fields[4];
}, { immediate: true });

function applyFieldDraft() {
  cron.value = [
    fieldDraft.minute,
    fieldDraft.hour,
    fieldDraft.dayOfMonth,
    fieldDraft.month,
    fieldDraft.dayOfWeek,
  ].map(value => value.trim()).join(' ');
}

const description = computed(() => {
  if (!parsed.value.valid) {
    return '';
  }
  try {
    return cronstrue.toString(cron.value, {
      verbose: verbose.value,
      dayOfWeekStartIndexZero: true,
      use24HourTimeFormat: use24HourTimeFormat.value,
      throwExceptionOnParseError: true,
      locale: locale.value === 'zh' ? 'zh_CN' : 'en',
    });
  }
  catch {
    return '';
  }
});

const intlWithZones = Intl as typeof Intl & { supportedValuesOf?: (key: 'timeZone') => string[] };
const timeZoneNames = computed(() => {
  const available = intlWithZones.supportedValuesOf?.('timeZone') || [
    'Asia/Shanghai', 'Asia/Taipei', 'Asia/Tokyo', 'Europe/London',
    'Europe/Paris', 'America/Los_Angeles', 'America/New_York',
  ];
  return [...new Set([timeZone.value, 'UTC', ...available])].sort((a, b) => a.localeCompare(b));
});
const timeZoneOptions = computed(() => timeZoneNames.value.map(value => ({ label: value, value })));

const nextRuns = computed(() => {
  if (!parsed.value.valid || !parsed.value.fields) {
    return [];
  }
  try {
    return getNextCronRuns(cron.value, timeZone.value, now.value, 5);
  }
  catch {
    return [];
  }
});

const runRows = computed(() => {
  const language = locale.value === 'zh' ? 'zh-CN' : 'en-US';
  const localFormatter = new Intl.DateTimeFormat(language, {
    timeZone: timeZone.value,
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const utcFormatter = new Intl.DateTimeFormat(language, {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZoneName: 'short',
  });
  return nextRuns.value.map((date, index) => ({
    id: date.toISOString(),
    number: index + 1,
    local: localFormatter.format(date),
    utc: utcFormatter.format(date),
  }));
});

const presets = [
  { id: 'every-minute', label: 'presetEveryMinute', expression: '* * * * *' },
  { id: 'every-five', label: 'presetEveryFiveMinutes', expression: '*/5 * * * *' },
  { id: 'every-fifteen', label: 'presetEveryFifteenMinutes', expression: '*/15 * * * *' },
  { id: 'hourly', label: 'presetHourly', expression: '0 * * * *' },
  { id: 'weekdays', label: 'presetWeekdays', expression: '0 9 * * 1-5' },
  { id: 'weekly', label: 'presetWeekly', expression: '0 9 * * 1' },
  { id: 'monthly', label: 'presetMonthly', expression: '0 0 1 * *' },
  { id: 'daily', label: 'presetDaily', expression: '0 0 * * *' },
];

async function copyExpression() {
  copied.value = false;
  copyFailed.value = false;
  try {
    await navigator.clipboard.writeText(cron.value.trim());
    copied.value = true;
    if (copyTimer) {
      clearTimeout(copyTimer);
    }
    copyTimer = setTimeout(() => {
      copied.value = false;
    }, 1800);
  }
  catch {
    copyFailed.value = true;
  }
}
</script>

<template>
  <section class="cron-tool" data-test-id="cron-tool">
    <header class="cron-tool__intro">
      <div>
        <p class="cron-tool__eyebrow">
          {{ t('tools.crontab-generator.formatEyebrow') }}
        </p>
        <h2>{{ t('tools.crontab-generator.editorTitle') }}</h2>
        <p>{{ t('tools.crontab-generator.editorDescription') }}</p>
      </div>
      <n-tag round type="success">
        {{ t('tools.crontab-generator.localOnly') }}
      </n-tag>
    </header>
    <p class="cron-tool__local-note">{{ t("tools.crontab-generator.localOnlyDescription") }}</p>

    <section class="cron-tool__panel cron-tool__editor">
      <label class="cron-tool__label" for="cron-expression">
        {{ t('tools.crontab-generator.expressionLabel') }}
      </label>
      <div class="cron-tool__expression-row">
        <n-input
          v-model:value="cron"
          data-test-id="cron-expression"
          :input-props="{ 'id': 'cron-expression', 'aria-label': t('tools.crontab-generator.expressionLabel') }"
          :placeholder="t('tools.crontab-generator.expressionPlaceholder')"
          size="large"
          spellcheck="false"
          autocomplete="off"
          class="cron-tool__expression"
        />
        <n-button
          type="primary"
          size="large"
          :disabled="!parsed.valid"
          data-test-id="cron-copy"
          @click="copyExpression"
        >
          {{ copied ? t('tools.crontab-generator.copied') : t('tools.crontab-generator.copyExpression') }}
        </n-button>
      </div>
      <p v-if="copyFailed" class="cron-tool__feedback" role="status">
        {{ t('tools.crontab-generator.copyFailed') }}
      </p>

      <div class="cron-tool__presets">
        <span class="cron-tool__label">{{ t('tools.crontab-generator.presetsTitle') }}</span>
        <div class="cron-tool__preset-list">
          <n-button
            v-for="preset in presets"
            :key="preset.id"
            size="small"
            :type="cron === preset.expression ? 'primary' : 'default'"
            secondary
            :data-test-id="`cron-preset-${preset.id}`"
            @click="cron = preset.expression"
          >
            {{ t(`tools.crontab-generator.${preset.label}`) }}
          </n-button>
        </div>
      </div>

      <n-alert v-if="!parsed.valid" type="error" :show-icon="true" data-test-id="cron-validation-error">
        {{ parsed.errorField !== undefined ? t('tools.crontab-generator.invalidField', { field: fieldRows[parsed.errorField]?.label }) : t('tools.crontab-generator.invalidExpression') }}
      </n-alert>
    </section>

    <n-collapse class="cron-tool__field-editor-collapse">
      <n-collapse-item :title="t('tools.crontab-generator.fieldEditorTitle')" name="field-editor">
        <p class="cron-tool__note">{{ t('tools.crontab-generator.fieldEditorDescription') }}</p>
        <div v-if="parsed.fields" class="cron-tool__field-editor">
          <div v-for="field in fieldRows" :key="field.key" class="cron-tool__field-input">
            <label :for="`cron-field-${field.key}`">{{ field.label }}</label>
            <n-input
              v-model:value="fieldDraft[field.key]"
              :input-props="{ 'id': `cron-field-${field.key}`, 'aria-label': field.label }"
              :data-test-id="`cron-field-${field.key}`"
              size="small"
              spellcheck="false"
              autocomplete="off"
            />
            <small>{{ field.range }}</small>
          </div>
        </div>
        <p v-else class="cron-tool__note">
          {{ parsed.macro === '@reboot' ? t('tools.crontab-generator.eventBasedNoFields') : t('tools.crontab-generator.fieldEditorInvalidNote') }}
        </p>
        <n-button
          v-if="parsed.fields"
          type="primary"
          size="small"
          data-test-id="cron-apply-fields"
          @click="applyFieldDraft"
        >
          {{ t('tools.crontab-generator.applyFields') }}
        </n-button>
      </n-collapse-item>
    </n-collapse>

    <section v-if="parsed.valid && parsed.fields" class="cron-tool__panel" data-test-id="cron-valid-result">
      <div class="cron-tool__section-heading">
        <div>
          <h3>{{ t('tools.crontab-generator.meaningTitle') }}</h3>
          <p>{{ t('tools.crontab-generator.meaningDescription') }}</p>
        </div>
        <n-tag type="success" round>{{ t('tools.crontab-generator.validBadge') }}</n-tag>
      </div>
      <p class="cron-tool__meaning" data-test-id="cron-meaning" aria-live="polite">
        {{ description }}
      </p>

      <div class="cron-tool__fields" role="group" :aria-label="t('tools.crontab-generator.fieldBreakdown')">
        <div v-for="field in fieldRows" :key="field.key" class="cron-tool__field">
          <span>{{ field.label }}</span>
          <code>{{ field.value }}</code>
          <small>{{ field.range }}</small>
        </div>
      </div>
    </section>

    <section v-if="parsed.valid && parsed.fields" class="cron-tool__panel" data-test-id="cron-next-runs">
      <div class="cron-tool__section-heading">
        <div>
          <h3>{{ t('tools.crontab-generator.nextRunsTitle') }}</h3>
          <p>{{ t('tools.crontab-generator.nextRunsDescription') }}</p>
        </div>
        <div class="cron-tool__timezone">
          <label for="cron-timezone">{{ t('tools.crontab-generator.timeZoneLabel') }}</label>
          <n-select
            id="cron-timezone"
            v-model:value="timeZone"
            data-test-id="cron-timezone"
            :aria-label="t('tools.crontab-generator.timeZoneLabel')"
            :options="timeZoneOptions"
            filterable
            size="small"
          />
        </div>
      </div>

      <ol v-if="runRows.length" class="cron-tool__runs">
        <li v-for="run in runRows" :key="run.id" data-test-id="cron-run">
          <span class="cron-tool__run-number">{{ run.number }}</span>
          <div class="cron-tool__run-times">
            <strong>{{ run.local }}</strong>
            <span>{{ t('tools.crontab-generator.utcTimeLabel') }} · {{ run.utc }}</span>
          </div>
        </li>
      </ol>
      <p v-else class="cron-tool__feedback">
        {{ t('tools.crontab-generator.noUpcomingRuns') }}
      </p>

      <p class="cron-tool__note">
        {{ t('tools.crontab-generator.hostTimeZoneNote') }}
      </p>
      <p class="cron-tool__note">
        {{ t('tools.crontab-generator.dstNote') }}
      </p>
    </section>

    <section v-if="parsed.valid && parsed.macro === '@reboot'" class="cron-tool__panel" data-test-id="cron-event-based">
      <h3>{{ t('tools.crontab-generator.eventBasedTitle') }}</h3>
      <p class="cron-tool__meaning">{{ description }}</p>
      <p class="cron-tool__note">{{ t('tools.crontab-generator.eventBasedNote') }}</p>
    </section>

    <section class="cron-tool__panel cron-tool__reference">
      <div class="cron-tool__section-heading">
        <div>
          <h3>{{ t('tools.crontab-generator.syntaxTitle') }}</h3>
          <p>{{ t('tools.crontab-generator.syntaxDescription') }}</p>
        </div>
      </div>
      <div class="cron-tool__syntax">
        <code>* * * * *</code>
        <span>{{ fieldRows.map(field => field.label).join(' · ') }}</span>
      </div>
      <ul class="cron-tool__symbols">
        <li>{{ t('tools.crontab-generator.syntaxAny') }}</li>
        <li>{{ t('tools.crontab-generator.syntaxList') }}</li>
        <li>{{ t('tools.crontab-generator.syntaxRange') }}</li>
        <li>{{ t('tools.crontab-generator.syntaxStep') }}</li>
      </ul>
      <p class="cron-tool__note">
        {{ t('tools.crontab-generator.macroNote') }}
      </p>
      <p class="cron-tool__note">
        {{ t('tools.crontab-generator.dayRule') }}
      </p>
      <p class="cron-tool__note">
        {{ t('tools.crontab-generator.dialectNote') }}
      </p>
    </section>

    <n-collapse class="cron-tool__advanced-collapse">
      <n-collapse-item :title="t('tools.crontab-generator.advancedOptionsTitle')" name="display-options">
        <p class="cron-tool__note">{{ t('tools.crontab-generator.advancedOptionsDescription') }}</p>
        <div class="cron-tool__advanced-options">
          <label class="cron-tool__switch-label">
            <n-switch v-model:value="verbose" data-test-id="cron-verbose-switch" />
            <span>{{ t('tools.crontab-generator.verboseDescription') }}</span>
          </label>
          <label class="cron-tool__switch-label">
            <n-switch v-model:value="use24HourTimeFormat" data-test-id="cron-24-hour-switch" />
            <span>{{ t('tools.crontab-generator.use24HourTime') }}</span>
          </label>
        </div>
      </n-collapse-item>
    </n-collapse>
  </section>
</template>

<style scoped>
.cron-tool {
  display: grid;
  gap: 16px;
  min-width: 0;
  color: var(--n-text-color);
}

.cron-tool__intro,
.cron-tool__section-heading,
.cron-tool__expression-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.cron-tool__intro {
  padding: 4px 2px 8px;
}

.cron-tool__intro h2,
.cron-tool__section-heading h3 {
  margin: 0;
  font-weight: 650;
  letter-spacing: -0.025em;
}

.cron-tool__intro h2 {
  font-size: clamp(1.25rem, 3vw, 1.65rem);
}

.cron-tool__intro p,
.cron-tool__section-heading p {
  margin: 6px 0 0;
  color: var(--n-text-color-2);
  line-height: 1.55;
}

.cron-tool__eyebrow {
  margin: 0 0 8px !important;
  color: var(--n-primary-color);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.11em;
}

.cron-tool__panel {
  min-width: 0;
  padding: clamp(14px, 2.4vw, 22px);
  border: 1px solid var(--n-border-color);
  border-radius: 14px;
  background: var(--n-color);
}

.cron-tool__local-note {
  margin: -8px 2px 0;
  color: var(--n-text-color-2);
  font-size: 0.82rem;
  line-height: 1.5;
}

.cron-tool__label,
.cron-tool__timezone label {
  display: block;
  margin-bottom: 8px;
  color: var(--n-text-color-2);
  font-size: 0.86rem;
  font-weight: 600;
}

.cron-tool__expression-row {
  align-items: stretch;
}

.cron-tool__expression {
  flex: 1;
  min-width: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 1.15rem;
}

.cron-tool__presets {
  display: grid;
  gap: 10px;
  margin-top: 18px;
}

.cron-tool__preset-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cron-tool__section-heading {
  align-items: center;
}

.cron-tool__section-heading h3 {
  font-size: 1.05rem;
}

.cron-tool__meaning {
  margin: 16px 0;
  font-size: clamp(1.05rem, 2.3vw, 1.25rem);
  font-weight: 600;
  line-height: 1.5;
}

.cron-tool__fields {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}

.cron-tool__field {
  display: grid;
  gap: 5px;
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--n-border-color);
  border-radius: 10px;
  background: rgba(127, 127, 127, 0.045);
}

.cron-tool__field span,
.cron-tool__field small {
  color: var(--n-text-color-2);
  font-size: 0.78rem;
}

.cron-tool__field code {
  overflow-wrap: anywhere;
  font-size: 1.05rem;
  font-weight: 650;
}

.cron-tool__field-editor {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px;
  margin: 12px 0;
}

.cron-tool__field-input {
  display: grid;
  gap: 6px;
  min-width: 0;
}

.cron-tool__field-input label,
.cron-tool__field-input small {
  color: var(--n-text-color-2);
  font-size: 0.78rem;
}

 .cron-tool__switch-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.cron-tool__advanced-options {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  padding: 8px 0;
}

.cron-tool__timezone {
  width: min(280px, 42%);
  min-width: 180px;
}

.cron-tool__runs {
  display: grid;
  gap: 8px;
  margin: 18px 0;
  padding: 0;
  list-style: none;
}

.cron-tool__runs li {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--n-border-color);
  border-radius: 10px;
}

.cron-tool__run-number {
  display: grid;
  flex: 0 0 28px;
  width: 28px;
  height: 28px;
  place-items: center;
  border-radius: 50%;
  background: rgba(127, 127, 127, 0.12);
  font-size: 0.8rem;
  font-weight: 700;
}

.cron-tool__run-times {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.cron-tool__run-times strong {
  overflow-wrap: anywhere;
  font-size: 0.93rem;
}

.cron-tool__run-times span,
.cron-tool__note,
.cron-tool__feedback {
  color: var(--n-text-color-2);
  font-size: 0.83rem;
  line-height: 1.55;
}

.cron-tool__note {
  margin: 8px 0 0;
}

.cron-tool__feedback {
  margin: 8px 0 0;
}

.cron-tool__syntax {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 14px 0;
  padding: 14px;
  border-radius: 10px;
  background: rgba(127, 127, 127, 0.08);
}

.cron-tool__syntax code {
  font-size: 1.25rem;
  letter-spacing: 0.16em;
}

.cron-tool__syntax span {
  color: var(--n-text-color-2);
  font-size: 0.85rem;
}

.cron-tool__symbols {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.cron-tool__symbols li {
  padding: 10px;
  border: 1px solid var(--n-border-color);
  border-radius: 8px;
  font-size: 0.84rem;
}

@media (max-width: 700px) {
  .cron-tool__intro,
  .cron-tool__section-heading {
    flex-direction: column;
    align-items: stretch;
  }

  .cron-tool__timezone {
    width: 100%;
    min-width: 0;
  }

  .cron-tool__fields,
  .cron-tool__field-editor {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .cron-tool__symbols {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 420px) {
  .cron-tool__expression-row {
    flex-direction: column;
  }

  .cron-tool__expression-row > :deep(.n-button) {
    width: 100%;
  }
}
</style>
