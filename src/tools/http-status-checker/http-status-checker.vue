<script setup lang="ts">
/**
 * HTTP Status Checker uses the DigDevBox Cloudflare edge, not the visitor's browser.
 * It shows received response hops and edge timing without downloading response bodies.
 * Upstream 4xx/5xx statuses are valid responses; lookup/transport failures are separate.
 */
import { useI18n } from 'vue-i18n';
import { useCopy } from '@/composable/copy';
import { useToolFetch } from '@/composable/toolFetch';

interface WebStatusHop {
  url: string
  status: number | null
  method: 'HEAD' | 'GET'
  elapsedMs: number
  redirectTo?: string
}

interface WebStatus {
  url: string
  status: number | null
  headers: Record<string, string>
  hops?: WebStatusHop[]
  totalElapsedMs?: number
  traceState?: 'complete' | 'loop' | 'limit' | 'blocked' | 'error'
}

const { t } = useI18n();
const url = useStorage('http-status-checker:url', '');

const { data, error, isLoading, execute, clear } = useToolFetch<WebStatus>({
  resolveUrl: (input) => {
    const value = input.trim();
    if (!value) {
      return { error: t('tools.http-status-checker.enterUrl') };
    }
    const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    return { url: `/api/webstatus?url=${encodeURIComponent(withScheme)}` };
  },
  interpret: (payload) => {
    const status = typeof payload.status === 'number' ? payload.status : null;
    const headers = (payload.headers as Record<string, string>) ?? {};
    const responseUrl = typeof payload.url === 'string' ? payload.url : '';
    const result: WebStatus = {
      url: responseUrl,
      status,
      headers,
      hops: Array.isArray(payload.hops) ? payload.hops as WebStatusHop[] : [],
      totalElapsedMs: typeof payload.totalElapsedMs === 'number' ? payload.totalElapsedMs : undefined,
      traceState: typeof payload.traceState === 'string' ? payload.traceState as WebStatus['traceState'] : 'complete',
    };
    return status === null
      ? { error: (payload.error as string) ?? t('tools.http-status-checker.noStatus'), data: result }
      : { data: result };
  },
  errorPrefix: t('tools.http-status-checker.checkFailed'),
});

const status = computed(() => data.value?.status ?? null);
const finalUrl = computed(() => data.value?.url ?? '');
const hops = computed(() => data.value?.hops ?? []);
const traceState = computed(() => data.value?.traceState ?? 'complete');
const totalElapsedMs = computed(() => data.value?.totalElapsedMs ?? null);
const isIncompleteTrace = computed(() => traceState.value === 'loop' || traceState.value === 'limit');
const traceNotice = computed(() => {
  if (traceState.value === 'loop') {
    return t('tools.http-status-checker.redirectLoop');
  }
  if (traceState.value === 'limit') {
    return t('tools.http-status-checker.redirectLimit');
  }
  return '';
});
const responseUrlLabel = computed(() => isIncompleteTrace.value
  ? t('tools.http-status-checker.lastCheckedUrl')
  : t('tools.http-status-checker.finalUrl'));
const { copy: copyFinalUrl, isJustCopied: isFinalUrlCopied } = useCopy({
  source: finalUrl,
  text: t('tools.http-status-checker.copiedUrl'),
});
const headers = computed(() => data.value?.headers ?? {});
const hasResponse = computed(() => status.value !== null);

const statusTone = computed(() => {
  if (status.value === null) {
    return 'text-current';
  }
  if (status.value < 300) {
    return 'text-green';
  }
  if (status.value < 400) {
    return 'text-orange';
  }
  return 'text-red';
});

const headerEntries = computed(() => Object.entries(headers.value));
const headersText = computed(() => JSON.stringify(headers.value, null, 2));
</script>

<template>
  <div flex flex-col gap-3 data-test-id="http-status-checker">
    <c-input-text
      v-model:value="url"
      :label="`${t('tools.http-status-checker.urlLabel')}: `"
      :placeholder="t('tools.http-status-checker.urlPlaceholder')"
      label-position="left"
      label-width="80px"
      label-align="right"
      raw-text
      clearable
      data-test-id="status-url"
      @keydown.enter="execute(url)"
    />

    <p text-13px op-65>
      {{ t('tools.http-status-checker.httpsDefaultHint') }}
    </p>

    <div flex flex-wrap items-center gap-2>
      <c-button
        type="primary"
        data-test-id="check-url"
        :disabled="isLoading || !url.trim()"
        @click="execute(url)"
      >
        {{ isLoading ? t('tools.http-status-checker.checking') : t('tools.http-status-checker.checkAction') }}
      </c-button>
      <c-button v-if="data || error" size="small" @click="clear">
        {{ t('tools.http-status-checker.clear') }}
      </c-button>
    </div>

    <div flex flex-col gap-1 text-13px op-65>
      <p>{{ t('tools.http-status-checker.requestContext') }}</p>
      <p>{{ t('tools.http-status-checker.requestLimits') }}</p>
    </div>

    <c-alert v-if="error" data-test-id="lookup-error">
      {{ error }}
    </c-alert>

    <c-card v-if="hasResponse" data-test-id="lookup-success">
      <div mb-2 text-sm font-semibold text-green>
        {{ t('tools.http-status-checker.lookupReceived') }}
      </div>
      <div flex flex-wrap items-baseline gap-3>
        <span text-13px op-70>{{ t('tools.http-status-checker.upstreamStatus') }}</span>
        <span text-32px font-bold :class="statusTone" data-test-id="upstream-status">{{ status }}</span>
        <span text-13px op-60>{{ t('tools.http-status-checker.statusIsNotLookupError') }}</span>
      </div>
      <div v-if="finalUrl" mt-3 border-t border-base pt-3>
        <div mb-1 text-13px op-70>{{ responseUrlLabel }}</div>
        <div flex flex-wrap items-start gap-2>
          <span class="min-w-0 flex-1 break-all" data-test-id="final-url">{{ finalUrl }}</span>
          <c-button
            size="small"
            type="tertiary"
            data-test-id="copy-final-url"
            @click="copyFinalUrl()"
          >
            {{ isFinalUrlCopied ? t('tools.http-status-checker.copiedUrl') : t('tools.http-status-checker.copyUrl') }}
          </c-button>
        </div>
      </div>
    </c-card>

    <section
      v-if="hops.length"
      class="rounded-lg border border-base p-3"
      data-test-id="redirect-trace"
      :data-trace-state="traceState"
      aria-labelledby="http-status-redirect-trace-title"
    >
      <div flex flex-wrap items-center justify-between gap-2>
        <h2 id="http-status-redirect-trace-title" m-0 text-base font-semibold>
          {{ t('tools.http-status-checker.redirectTrace') }}
        </h2>
        <div v-if="totalElapsedMs !== null" text-sm font-semibold tabular-nums data-test-id="edge-check-time">
          {{ t('tools.http-status-checker.edgeCheckTime') }} · {{ totalElapsedMs }} ms
        </div>
      </div>
      <p mt-2 text-13px op-65>{{ t('tools.http-status-checker.traceExplanation') }}</p>
      <ol m-0 mt-3 flex flex-col gap-2 p-0 class="list-none">
        <li
          v-for="(hop, index) in hops"
          :key="`${index}-${hop.url}`"
          class="min-w-0 rounded-md border border-base p-3"
          data-test-id="redirect-hop"
          :data-hop-method="hop.method"
          :data-hop-index="index + 1"
        >
          <div flex flex-wrap items-center justify-between gap-2>
            <strong text-sm>{{ t('tools.http-status-checker.redirectHop', { number: index + 1 }) }}</strong>
            <span text-sm font-semibold tabular-nums>{{ hop.status === null ? t('tools.http-status-checker.noStatus') : `HTTP ${hop.status}` }}</span>
          </div>
          <div mt-2 break-all text-13px>{{ hop.url }}</div>
          <div mt-1 flex flex-wrap gap-x-3 gap-y-1 text-12px op-70>
            <span>{{ t('tools.http-status-checker.requestMethod') }}: {{ hop.method }}</span>
            <span>{{ hop.elapsedMs }} ms</span>
          </div>
          <div v-if="hop.redirectTo" mt-2 border-t border-base pt-2>
            <div mb-1 text-12px op-65>{{ t('tools.http-status-checker.redirectTarget') }}</div>
            <div break-all text-13px>{{ hop.redirectTo }}</div>
          </div>
        </li>
      </ol>
      <c-alert v-if="traceNotice" mt-3 data-test-id="redirect-trace-notice">
        {{ traceNotice }}
      </c-alert>
    </section>

    <div v-if="headerEntries.length" data-test-id="response-headers">
      <div mb-1 flex items-center justify-between>
        <span text-13px op-70>{{ t('tools.http-status-checker.responseHeaders', { count: headerEntries.length }) }}</span>
        <SpanCopyable v-if="headersText" :value="headersText" />
      </div>
      <c-card v-for="[key, value] of headerEntries" :key="key" mb-2>
        <div text-13px op-70>{{ key }}</div>
        <div break-all>{{ value }}</div>
      </c-card>
    </div>
  </div>
</template>
