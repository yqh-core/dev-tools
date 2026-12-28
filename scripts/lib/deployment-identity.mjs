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


/**
 * Confirm that Main advanced after a release classification only through
 * commits that cannot change the deployed Main site. GitHub compare evidence
 * must be complete; unknown paths and truncated responses fail closed.
 */
export function inspectNonDeployableMainAdvance({
  classifiedMainSha,
  observedMainSha,
  comparison,
}) {
  const failures = [];
  const isSha = value => SHA_PATTERN.test(String(value ?? ''));
  const classified = String(classifiedMainSha ?? '').toLowerCase();
  const observed = String(observedMainSha ?? '').toLowerCase();

  if (!isSha(classified)) failures.push('classified Main SHA is missing or invalid');
  if (!isSha(observed)) failures.push('observed Main SHA is missing or invalid');
  if (failures.length) return { matches: false, failures, advanced: false };

  if (classified === observed) {
    return { matches: true, failures: [], advanced: false };
  }

  if (!comparison || typeof comparison !== 'object') {
    failures.push('Main advance comparison is missing');
    return { matches: false, failures, advanced: true };
  }

  if (comparison.status !== 'ahead') {
    failures.push('Main advance ancestry is not proven (status=' + (comparison.status || 'unknown') + ')');
  }
  if (String(comparison.base_commit?.sha ?? '').toLowerCase() !== classified) {
    failures.push('Main advance comparison base does not match the classified Main SHA');
  }
  if (String(comparison.merge_base_commit?.sha ?? '').toLowerCase() !== classified) {
    failures.push('classified Main SHA is not proven as the merge base of observed Main');
  }

  const totalCommits = comparison.total_commits;
  if (!Number.isInteger(totalCommits) || totalCommits < 1 || totalCommits >= 250
      || !Array.isArray(comparison.commits) || comparison.commits.length !== totalCommits) {
    failures.push('Main advance commit list is incomplete or truncated');
  }
  else if (!comparison.commits.some(commit => String(commit?.sha ?? '').toLowerCase() === observed)) {
    failures.push('Main advance commit list does not contain the observed Main SHA');
  }

  if (!Array.isArray(comparison.files) || comparison.files.length >= 300) {
    failures.push('Main advance changed-file list is missing or may be truncated');
  }
  else {
    const changedPaths = [];
    for (const file of comparison.files) {
      if (!file || typeof file.filename !== 'string' || file.filename.length === 0) {
        failures.push('Main advance changed-file list contains an unknown path');
        continue;
      }
      changedPaths.push(file.filename);
      if (file.status === 'renamed') {
        if (typeof file.previous_filename !== 'string' || file.previous_filename.length === 0) {
          failures.push('Main advance rename is missing its previous path');
        }
        else {
          changedPaths.push(file.previous_filename);
        }
      }
      else if (file.previous_filename) {
        changedPaths.push(file.previous_filename);
      }
    }

    const deployable = changedPaths.filter(isDeployableSiteFile);
    if (deployable.length) {
      failures.push('Main advanced with deployable site files: '
        + [...new Set(deployable)].slice(0, 8).join(', '));
    }
  }

  return { matches: failures.length === 0, failures, advanced: true };
}

export function assertLiveDeploymentIdentity(input) {
  const result = inspectLiveDeploymentIdentity(input);
  if (!result.matches) {
    throw new Error('Production deployment identity mismatch: ' + result.failures.join('; '));
  }
  return true;
}

/**
 * Read the immutable, deployment-specific Cloudflare Pages preview origin
 * from the successful check for the exact live SHA. This is diagnostic only:
 * it never substitutes for the production custom-domain identity gate.
 */
export function readCloudflareDeploymentPreviewUrl(check, expectedSha) {
  if (!check || check.name !== 'Cloudflare Pages: coderkit'
      || check.head_sha !== expectedSha
      || check.status !== 'completed'
      || check.conclusion !== 'success') {
    return '';
  }

  const summary = String(check.output?.summary ?? '');
  const links = [...summary.matchAll(/href\s*=\s*(['"])(https:\/\/[^'"]+)\1/gi)]
    .map(match => match[2]);

  for (const candidate of links) {
    try {
      const url = new URL(candidate);
      if (url.protocol !== 'https:' || url.username || url.password
          || !/^[a-f0-9-]+\.coderkit\.pages\.dev$/i.test(url.hostname)
          || (url.pathname !== '/' && url.pathname !== '')
          || url.search || url.hash) {
        continue;
      }
      return url.origin;
    }
    catch {
      // Ignore malformed or non-Cloudflare links in the check summary.
    }
  }
  return '';
}
