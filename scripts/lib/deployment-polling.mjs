const defaultSleep = ms => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Runs a bounded asynchronous poll. The delay is applied after every
 * unsuccessful attempt except the final one. Inject sleep in tests so the
 * retry contract is verified without real waiting.
 */
export async function pollUntil({
  attempts,
  intervalMs,
  probe,
  sleep = defaultSleep,
}) {
  if (!Number.isInteger(attempts) || attempts < 1) {
    throw new TypeError('attempts must be a positive integer');
  }
  if (!Number.isFinite(intervalMs) || intervalMs < 0) {
    throw new TypeError('intervalMs must be a non-negative number');
  }
  if (typeof probe !== 'function' || typeof sleep !== 'function') {
    throw new TypeError('probe and sleep must be functions');
  }

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const result = await probe(attempt);
    if (result?.done) {
      return { done: true, attempts: attempt, result };
    }
    if (attempt < attempts) {
      await sleep(intervalMs);
    }
  }

  return { done: false, attempts };
}
