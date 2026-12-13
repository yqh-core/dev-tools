import { describe, expect, it } from 'vitest';
import { getVendorPrefix, useVendorDatabase } from './mac-address-lookup.models';

describe('MAC address lookup models', () => {
  describe('getVendorPrefix', () => {
    it('normalizes colon, hyphen and dotted MAC formats to the six-character OUI prefix', () => {
      expect(getVendorPrefix('20:37:06:12:34:56')).toBe('203706');
      expect(getVendorPrefix('20-37-06-12-34-56')).toBe('203706');
      expect(getVendorPrefix('2037.0600.1122')).toBe('203706');
      expect(getVendorPrefix(' 20:37:06:12:34:56 ')).toBe('203706');
    });
  });

  describe('useVendorDatabase', () => {
    it('starts in loading state and becomes ready after the database resolves', async () => {
      const loadDatabase = async (): Promise<Record<string, string>> => ({
        203706: 'Cisco Systems, Inc',
      });
      const result = useVendorDatabase(loadDatabase);

      expect(result.status.value).toBe('loading');
      expect(result.database.value).toBeNull();

      await result.load();

      expect(result.status.value).toBe('ready');
      expect(result.database.value).toEqual({ 203706: 'Cisco Systems, Inc' });
    });

    it('exposes a recoverable error state and retries a failed import', async () => {
      let attempts = 0;
      const loadDatabase = async (): Promise<Record<string, string>> => {
        attempts += 1;
        if (attempts === 1) {
          throw new Error('chunk unavailable');
        }
        return { 203706: 'Cisco Systems, Inc' };
      };
      const result = useVendorDatabase(loadDatabase);

      await result.load();

      expect(result.status.value).toBe('error');
      expect(result.database.value).toBeNull();

      await result.load();

      expect(attempts).toBe(2);
      expect(result.status.value).toBe('ready');
      expect(result.database.value?.['203706']).toBe('Cisco Systems, Inc');
    });

    it('deduplicates concurrent imports and reuses the loaded database', async () => {
      let attempts = 0;
      let resolveDatabase: ((database: Record<string, string>) => void) | undefined;
      const loadDatabase = () => {
        attempts += 1;
        return new Promise<Record<string, string>>((resolve) => {
          resolveDatabase = resolve;
        });
      };
      const result = useVendorDatabase(loadDatabase);

      const firstLoad = result.load();
      const secondLoad = result.load();
      await Promise.resolve();

      expect(attempts).toBe(1);
      if (!resolveDatabase) {
        throw new Error('Database loader did not start');
      }
      resolveDatabase({ 203706: 'Cisco Systems, Inc' });

      await Promise.all([firstLoad, secondLoad]);
      await result.load();

      expect(attempts).toBe(1);
      expect(result.status.value).toBe('ready');
    });
  });
});
