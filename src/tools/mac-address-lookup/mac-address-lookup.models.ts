import { ref, shallowRef } from 'vue';

export type VendorDatabase = Record<string, string>;
export type VendorDatabaseStatus = 'loading' | 'ready' | 'error';

export function getVendorPrefix(address: string): string {
  return address.trim().replace(/[.:-]/g, '').toUpperCase().slice(0, 6);
}

export function useVendorDatabase(loadDatabase: () => Promise<VendorDatabase>) {
  const status = ref<VendorDatabaseStatus>('loading');
  const database = shallowRef<VendorDatabase | null>(null);
  let pendingLoad: Promise<void> | null = null;

  function load(): Promise<void> {
    if (status.value === 'ready') {
      return Promise.resolve();
    }
    if (pendingLoad) {
      return pendingLoad;
    }

    status.value = 'loading';
    pendingLoad = Promise.resolve()
      .then(loadDatabase)
      .then((loadedDatabase) => {
        database.value = loadedDatabase;
        status.value = 'ready';
      })
      .catch(() => {
        database.value = null;
        status.value = 'error';
      })
      .finally(() => {
        pendingLoad = null;
      });

    return pendingLoad;
  }

  return { status, database, load };
}
