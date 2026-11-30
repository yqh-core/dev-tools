import { describe, expect, it, vi } from 'vitest';
import { pollUntil } from './deployment-polling.mjs';

describe('pollUntil deployment backoff', () => {
  it('waits exactly 10 seconds between unsuccessful deployment checks', async () => {
    const sleep = vi.fn(async () => {});
    const probe = vi.fn()
      .mockResolvedValueOnce({ done: false })
      .mockResolvedValueOnce({ done: false })
      .mockResolvedValueOnce({ done: true, sha: 'a'.repeat(40) });

    const result = await pollUntil({
      attempts: 90,
      intervalMs: 10_000,
      probe,
      sleep,
    });

    expect(result).toEqual({
      done: true,
      attempts: 3,
      result: { done: true, sha: 'a'.repeat(40) },
    });
    expect(probe).toHaveBeenCalledTimes(3);
    expect(sleep).toHaveBeenCalledTimes(2);
    expect(sleep).toHaveBeenNthCalledWith(1, 10_000);
    expect(sleep).toHaveBeenNthCalledWith(2, 10_000);
  });

  it('does not wait after success or after the final unsuccessful attempt', async () => {
    const sleep = vi.fn(async () => {});
    const success = await pollUntil({
      attempts: 5,
      intervalMs: 10_000,
      probe: async () => ({ done: true }),
      sleep,
    });
    expect(success.done).toBe(true);
    expect(sleep).not.toHaveBeenCalled();

    const failed = await pollUntil({
      attempts: 2,
      intervalMs: 10_000,
      probe: async () => ({ done: false }),
      sleep,
    });
    expect(failed).toEqual({ done: false, attempts: 2 });
    expect(sleep).toHaveBeenCalledTimes(1);
  });

  it('propagates terminal deployment errors without retrying', async () => {
    const sleep = vi.fn(async () => {});
    await expect(pollUntil({
      attempts: 90,
      intervalMs: 10_000,
      probe: async () => { throw new Error('Pages deployment failed'); },
      sleep,
    })).rejects.toThrow('Pages deployment failed');
    expect(sleep).not.toHaveBeenCalled();
  });
});
