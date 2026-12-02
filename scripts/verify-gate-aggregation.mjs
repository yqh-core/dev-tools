import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

export function evaluateVerifyGate({
  classifierResult,
  docsOnly,
  reuseMainChecks,
  mainValidationResult,
  apiStudioValidationResult,
  apiStudioValidationRequired,
}) {
  const safeNoOp = classifierResult === 'success'
    && (docsOnly === 'true' || reuseMainChecks === 'true');

  if (safeNoOp) {
    return { ok: true, skipped: true, reason: 'docs-only or exact-tree Main check reuse' };
  }

  const failedLanes = [];
  if (mainValidationResult !== 'success') {
    failedLanes.push(`Main validation: ${mainValidationResult || 'missing'}`);
  }
  const apiStudioRequired = apiStudioValidationRequired !== 'false';
  if (apiStudioRequired && apiStudioValidationResult !== 'success') {
    failedLanes.push(`API Studio validation: ${apiStudioValidationResult || 'missing'}`);
  }

  if (failedLanes.length) {
    return { ok: false, skipped: false, reason: failedLanes.join('; ') };
  }

  return {
    ok: true,
    skipped: false,
    reason: apiStudioRequired
      ? 'Main and API Studio validation succeeded'
      : 'Main validation succeeded; API Studio validation is not required for this change set',
  };
}

function main() {
  const result = evaluateVerifyGate({
    classifierResult: process.env.CLASSIFIER_RESULT,
    docsOnly: process.env.DOCS_ONLY,
    reuseMainChecks: process.env.REUSE_MAIN_CHECKS,
    mainValidationResult: process.env.MAIN_VALIDATION_RESULT,
    apiStudioValidationResult: process.env.API_STUDIO_VALIDATION_RESULT,
    apiStudioValidationRequired: process.env.API_STUDIO_VALIDATION_REQUIRED,
  });

  if (result.ok) {
    console.log(`Required build gate passed: ${result.reason}`);
    return;
  }

  console.error(`Required build gate failed: ${result.reason}`);
  process.exitCode = 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
