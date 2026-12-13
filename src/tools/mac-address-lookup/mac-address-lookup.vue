<script setup lang="ts">
import { macAddressValidationRules } from '@/utils/macAddress';
import { useCopy } from '@/composable/copy';
import { getVendorPrefix, useVendorDatabase } from './mac-address-lookup.models';

const macAddress = ref('20:37:06:12:34:56');

// Keep the approximately 1 MB OUI dataset lazy-loaded so it does not delay the
// initial route or other tools. The loader owns loading/error/retry state.
const { database: vendorDatabase, status: databaseStatus, load: loadVendorDb } = useVendorDatabase(async () => {
  const mod = await import('oui-data');
  return mod.default as Record<string, string>;
});

const details = computed<string | undefined>(() => {
  if (databaseStatus.value !== 'ready') {
    return undefined;
  }
  return vendorDatabase.value?.[getVendorPrefix(macAddress.value)];
});

onMounted(() => {
  void loadVendorDb();
});

function retryVendorDb() {
  // Start a fresh document/module map after a failed code-split chunk request.
  window.location.reload();
}

const { copy } = useCopy({ source: () => details.value ?? '', text: 'Vendor info copied to the clipboard' });
</script>

<template>
  <div>
    <c-input-text
      v-model:value="macAddress"
      label="MAC address:"
      size="large"
      placeholder="Type a MAC address"
      clearable
      autocomplete="off"
      autocorrect="off"
      autocapitalize="off"
      spellcheck="false"
      :validation-rules="macAddressValidationRules"
      mb-5
    />

    <div mb-5px>
      Vendor info:
    </div>
    <c-card mb-5>
      <div v-if="databaseStatus === 'loading'" role="status" aria-live="polite" italic op-60>
        Loading vendor database…
      </div>

      <div v-else-if="databaseStatus === 'error'" role="alert">
        <div mb-3>
          Vendor data could not be loaded. Reload this page to retry.
        </div>
        <c-button type="primary" size="small" @click="retryVendorDb">
          Reload and retry
        </c-button>
      </div>

      <div v-else-if="details">
        <div v-for="(detail, index) of details.split('\n')" :key="index">
          {{ detail }}
        </div>
      </div>

      <div v-else italic op-60>
        Unknown vendor for this address
      </div>
    </c-card>

    <div flex justify-center>
      <c-button :disabled="databaseStatus !== 'ready' || !details" @click="copy()">
        Copy vendor info
      </c-button>
    </div>
  </div>
</template>
