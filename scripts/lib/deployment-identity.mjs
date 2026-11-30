const SHA_PATTERN = /^[a-f0-9]{40}$/i;

export function inspectLiveDeploymentIdentity({
  expectedSha,
  liveSha,
  expectedH1,
  actualH1,
  expectedUrl,
  actualUrl,
  httpOk = true,
}) {
  const failures = [];

  if (!SHA_PATTERN.test(String(expectedSha ?? ''))) {
    failures.push('expected build SHA is missing or invalid');
  }
  if (!httpOk) {
    failures.push('homepage response was not successful');
  }
  if (liveSha !== expectedSha) {
    failures.push('live build SHA=' + (liveSha || 'missing') + ', expected=' + (expectedSha || 'missing'));
  }
  if (actualH1 !== expectedH1) {
    failures.push('homepage H1=' + (actualH1 || 'missing') + ', expected=' + (expectedH1 || 'missing'));
  }
  if (expectedUrl && actualUrl !== expectedUrl) {
    failures.push('homepage URL=' + (actualUrl || 'missing') + ', expected=' + expectedUrl);
  }

  return { matches: failures.length === 0, failures };
}

export function assertLiveDeploymentIdentity(input) {
  const result = inspectLiveDeploymentIdentity(input);
  if (!result.matches) {
    throw new Error('Production deployment identity mismatch: ' + result.failures.join('; '));
  }
  return true;
}
