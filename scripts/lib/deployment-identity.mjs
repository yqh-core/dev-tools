import { isDeployableSiteFile } from './site-file-classifier.mjs';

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

/**
 * Accept a later live Cloudflare build marker only when both Git ancestry
 * comparisons are complete, every intervening change is non-deployable for
 * the Main site, the exact Pages check for the live SHA succeeded, and the
 * live homepage still matches its marker, title and final URL.
 *
 * GitHub compare responses are bounded by the API. Incomplete/truncated
 * evidence fails closed; no "newer-looking SHA" fallback is permitted.
 */
export function inspectProvenDescendantDeploymentIdentity({
  targetSha,
  liveSha,
  currentMainSha,
  targetToLiveComparison,
  liveToMainComparison,
  cloudflareCheck,
  expectedH1,
  actualH1,
  expectedUrl,
  actualUrl,
  httpOk = true,
  requireTargetAncestor = true,
}) {
  const failures = [];
  const isSha = value => SHA_PATTERN.test(String(value ?? ''));

  if (!isSha(targetSha)) failures.push('target deployment SHA is missing or invalid');
  if (!isSha(liveSha)) failures.push('live deployment SHA is missing or invalid');
  if (!isSha(currentMainSha)) failures.push('current Main SHA is missing or invalid');

  function inspectComparison(comparison, label) {
    if (!comparison || typeof comparison !== 'object') {
      failures.push(label + ' ancestry comparison is missing');
      return;
    }
    if (comparison.status === 'identical') {
      return;
    }
    if (comparison.status !== 'ahead') {
      failures.push(label + ' ancestry is not proven (status=' + (comparison.status || 'unknown') + ')');
      return;
    }

    const totalCommits = comparison.total_commits;
    if (!Number.isInteger(totalCommits) || totalCommits < 1 || totalCommits >= 250
        || !Array.isArray(comparison.commits) || comparison.commits.length !== totalCommits) {
      failures.push(label + ' ancestry commit list is incomplete or truncated');
      return;
    }
    if (!Array.isArray(comparison.files) || comparison.files.length >= 300) {
      failures.push(label + ' changed-file list is missing or may be truncated');
      return;
    }

    const deployable = comparison.files
      .flatMap(file => [file?.filename, file?.previous_filename])
      .filter(Boolean)
      .filter(isDeployableSiteFile);
    if (deployable.length) {
      failures.push(label + ' ancestry contains deployable Main files: ' + [...new Set(deployable)].slice(0, 8).join(', '));
    }
  }

  if (requireTargetAncestor && isSha(targetSha) && isSha(liveSha)) {
    if (targetSha === liveSha) {
      if (targetToLiveComparison && targetToLiveComparison.status !== 'identical') {
        failures.push('target-to-live comparison conflicts with identical SHA values');
      }
    }
    else {
      inspectComparison(targetToLiveComparison, 'target-to-live');
    }
  }

  if (isSha(liveSha) && isSha(currentMainSha)) {
    if (liveSha === currentMainSha) {
      if (liveToMainComparison && liveToMainComparison.status !== 'identical') {
        failures.push('live-to-Main comparison conflicts with identical SHA values');
      }
    }
    else {
      inspectComparison(liveToMainComparison, 'live-to-Main');
    }
  }

  const checkMatches = cloudflareCheck
    && cloudflareCheck.head_sha === liveSha
    && cloudflareCheck.name === 'Cloudflare Pages: coderkit'
    && cloudflareCheck.status === 'completed'
    && cloudflareCheck.conclusion === 'success';
  if (!checkMatches) {
    failures.push('exact Cloudflare Pages: coderkit check for the live SHA is not successful');
  }

  const liveIdentity = inspectLiveDeploymentIdentity({
    expectedSha: liveSha,
    liveSha,
    expectedH1,
    actualH1,
    expectedUrl,
    actualUrl,
    httpOk,
  });
  failures.push(...liveIdentity.failures);

  return { matches: failures.length === 0, failures };
}

export function assertLiveDeploymentIdentity(input) {
  const result = inspectLiveDeploymentIdentity(input);
  if (!result.matches) {
    throw new Error('Production deployment identity mismatch: ' + result.failures.join('; '));
  }
  return true;
}
