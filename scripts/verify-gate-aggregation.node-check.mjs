import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateVerifyGate } from './verify-gate-aggregation.mjs';

test('docs-only PR safely accepts skipped product lanes', () => {
  assert.deepEqual(evaluateVerifyGate({
    classifierResult: 'success',
    docsOnly: 'true',
    reuseMainChecks: 'false',
    mainValidationResult: 'skipped',
    apiStudioValidationResult: 'skipped',
  }), { ok: true, skipped: true, reason: 'docs-only or exact-tree Main check reuse' });
});

test('exact-tree Main check reuse skips Main but still requires the API Studio lane when relevant', () => {
  const result = evaluateVerifyGate({
    classifierResult: 'success',
    docsOnly: 'false',
    reuseMainChecks: 'true',
    mainValidationResult: 'skipped',
    apiStudioValidationResult: 'success',
    apiStudioValidationRequired: 'true',
  });
  assert.equal(result.ok, true);
  assert.equal(result.skipped, false);
  assert.match(result.reason, /Main checks reused/);
});

test('exact-tree Main check reuse permits the API Studio lane to skip for Main-only changes', () => {
  const result = evaluateVerifyGate({
    classifierResult: 'success',
    docsOnly: 'false',
    reuseMainChecks: 'true',
    mainValidationResult: 'skipped',
    apiStudioValidationResult: 'skipped',
    apiStudioValidationRequired: 'false',
  });
  assert.equal(result.ok, true);
  assert.equal(result.skipped, false);
});

test('workflow_dispatch with no classifier requires both validation lanes', () => {
  const result = evaluateVerifyGate({
    classifierResult: 'skipped',
    docsOnly: '',
    reuseMainChecks: '',
    mainValidationResult: 'success',
    apiStudioValidationResult: 'success',
  });
  assert.equal(result.ok, true);
  assert.equal(result.skipped, false);
});

test('classifier failure falls open only when both full validation lanes pass', () => {
  assert.equal(evaluateVerifyGate({
    classifierResult: 'failure',
    docsOnly: '',
    reuseMainChecks: '',
    mainValidationResult: 'success',
    apiStudioValidationResult: 'success',
  }).ok, true);
});

test('failed Main lane fails the required build aggregate', () => {
  const result = evaluateVerifyGate({
    classifierResult: 'success',
    docsOnly: 'false',
    reuseMainChecks: 'false',
    mainValidationResult: 'failure',
    apiStudioValidationResult: 'success',
  });
  assert.equal(result.ok, false);
  assert.match(result.reason, /Main validation: failure/);
});

test('Main-only changes may skip the independent API Studio validation lane', () => {
  const result = evaluateVerifyGate({
    classifierResult: 'success',
    docsOnly: 'false',
    reuseMainChecks: 'false',
    mainValidationResult: 'success',
    apiStudioValidationResult: 'skipped',
    apiStudioValidationRequired: 'false',
  });
  assert.equal(result.ok, true);
  assert.match(result.reason, /API Studio validation is not required/);
});

test('unknown API Studio requirement fails closed and still requires the lane', () => {
  const result = evaluateVerifyGate({
    classifierResult: 'success',
    docsOnly: 'false',
    reuseMainChecks: 'false',
    mainValidationResult: 'success',
    apiStudioValidationResult: 'skipped',
    apiStudioValidationRequired: '',
  });
  assert.equal(result.ok, false);
  assert.match(result.reason, /API Studio validation: skipped/);
});

test('failed API Studio lane fails the required build aggregate', () => {
  const result = evaluateVerifyGate({
    classifierResult: 'success',
    docsOnly: 'false',
    reuseMainChecks: 'false',
    mainValidationResult: 'success',
    apiStudioValidationResult: 'failure',
  });
  assert.equal(result.ok, false);
  assert.match(result.reason, /API Studio validation: failure/);
});

test('an unexpectedly skipped lane fails outside docs-only or exact-tree reuse', () => {
  const result = evaluateVerifyGate({
    classifierResult: 'success',
    docsOnly: 'false',
    reuseMainChecks: 'false',
    mainValidationResult: 'success',
    apiStudioValidationResult: 'skipped',
  });
  assert.equal(result.ok, false);
  assert.match(result.reason, /API Studio validation: skipped/);
});
