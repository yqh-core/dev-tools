import { describe, expect, it } from 'vitest';
import { assertLiveDeploymentIdentity, inspectLiveDeploymentIdentity } from './deployment-identity.mjs';

describe('production deployment identity', () => {
  const currentSha = 'a'.repeat(40);

  it('accepts an exact current Main build marker, homepage H1 and final URL', () => {
    expect(assertLiveDeploymentIdentity({
      expectedSha: currentSha,
      liveSha: currentSha,
      expectedH1: 'Tools for real developer tasks.',
      actualH1: 'Tools for real developer tasks.',
      expectedUrl: 'https://www.digdevbox.com/',
      actualUrl: 'https://www.digdevbox.com/',
      httpOk: true,
    })).toBe(true);
  });

  it('accepts the exact newer deployable Main SHA after a superseded trigger is ancestry-proven', () => {
    const newerMainDeploySha = 'b'.repeat(40);
    const result = inspectLiveDeploymentIdentity({
      expectedSha: newerMainDeploySha,
      liveSha: newerMainDeploySha,
      expectedH1: 'Tools for real developer tasks.',
      actualH1: 'Tools for real developer tasks.',
      expectedUrl: 'https://www.digdevbox.com/',
      actualUrl: 'https://www.digdevbox.com/',
      httpOk: true,
    });

    expect(result).toEqual({ matches: true, failures: [] });
  });

  it('rejects an unrelated live SHA even if it looks like a valid newer SHA', () => {
    const result = inspectLiveDeploymentIdentity({
      expectedSha: currentSha,
      liveSha: 'f'.repeat(40),
      expectedH1: 'Tools for real developer tasks.',
      actualH1: 'Tools for real developer tasks.',
      expectedUrl: 'https://www.digdevbox.com/',
      actualUrl: 'https://www.digdevbox.com/',
      httpOk: true,
    });

    expect(result.matches).toBe(false);
    expect(result.failures.join('; ')).toContain('live build SHA=' + 'f'.repeat(40));
    expect(() => assertLiveDeploymentIdentity({
      expectedSha: currentSha,
      liveSha: 'f'.repeat(40),
      expectedH1: 'Tools for real developer tasks.',
      actualH1: 'Tools for real developer tasks.',
      expectedUrl: 'https://www.digdevbox.com/',
      actualUrl: 'https://www.digdevbox.com/',
      httpOk: true,
    })).toThrow(/Production deployment identity mismatch/);
  });

  it('rejects a deployment that is not ready or has not reached the expected homepage', () => {
    const result = inspectLiveDeploymentIdentity({
      expectedSha: currentSha,
      liveSha: '',
      expectedH1: 'Tools for real developer tasks.',
      actualH1: '',
      expectedUrl: 'https://www.digdevbox.com/',
      actualUrl: 'https://www.digdevbox.com/maintenance',
      httpOk: false,
    });

    expect(result.matches).toBe(false);
    expect(result.failures).toContain('homepage response was not successful');
    expect(result.failures.join('; ')).toContain('live build SHA=missing');
    expect(result.failures.join('; ')).toContain('homepage URL=');
  });
});
