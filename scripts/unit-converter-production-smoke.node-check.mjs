import assert from 'node:assert/strict';
import test from 'node:test';
import {
  FORBIDDEN_COPY,
  REQUIRED_COPY,
  inspectUnitConverterProductionPage,
  normalizeUnitConverterHtml,
} from './lib/unit-converter-production-smoke.mjs';

const goodText = [
  'Convert values across fourteen measurement categories',
  'Convert 14 categories of measurement',
  '1 kB = 1,000 B',
  '1 MB = 1,000,000 B',
  '1 KiB = 1,024 B',
  '1 MiB = 1,048,576 B',
  'Mass and force are different physical quantities',
].join(' ');

function validHtml(text = goodText) {
  return '<!doctype html><html><head><link rel="canonical" href="https://www.digdevbox.com/unit-converter/"></head><body><main><h1>Unit converter</h1><p>' + text + '</p></main></body></html>';
}

test('accepts the current 14-category Production copy and separate SI/IEC definitions', () => {
  const result = inspectUnitConverterProductionPage({
    status: 200,
    finalUrl: 'https://www.digdevbox.com/unit-converter/',
    body: validHtml(),
  });
  assert.equal(result.ok, true);
  assert.equal(result.requiredChecks, 7);
  assert.deepEqual(result.failures, []);
});

test('rejects the old 11-category and binary-KB Production copy', () => {
  const old = 'Convert across 11 categories. Data storage uses powers of 1024 (KB = 1024 bytes).';
  const result = inspectUnitConverterProductionPage({
    status: 200,
    finalUrl: 'https://www.digdevbox.com/unit-converter/',
    body: validHtml(old),
  });
  assert.equal(result.ok, false);
  assert.ok(result.failures.some(item => item.includes('obsolete or contradictory copy')));
  assert.ok(result.failures.some(item => item.includes('required copy missing')));
});

test('rejects HTTP errors even when the body contains the right copy', () => {
  const result = inspectUnitConverterProductionPage({
    status: 503,
    finalUrl: 'https://www.digdevbox.com/unit-converter/',
    body: validHtml(),
  });
  assert.ok(result.failures.some(item => item.startsWith('HTTP status must be 200')));
});

test('rejects a redirect away from the canonical Production route', () => {
  const result = inspectUnitConverterProductionPage({
    status: 200,
    finalUrl: 'https://example.net/unit-converter/',
    body: validHtml(),
  });
  assert.ok(result.failures.some(item => item.startsWith('final URL must be')));
});

test('rejects missing or incorrect self-canonical metadata', () => {
  const body = validHtml().replace('https://www.digdevbox.com/unit-converter/', 'https://www.digdevbox.com/');
  const result = inspectUnitConverterProductionPage({
    status: 200,
    finalUrl: 'https://www.digdevbox.com/unit-converter/',
    body,
  });
  assert.ok(result.failures.some(item => item.startsWith('canonical must be')));
});

test('normalizes HTML entities and whitespace before semantic comparison', () => {
  const text = normalizeUnitConverterHtml('<p>1 kB = 1,000&nbsp;B<br>Mass and force</p>');
  assert.equal(text, '1 kB = 1,000 B Mass and force');
});

test('guard phrases are explicit and not empty', () => {
  assert.ok(REQUIRED_COPY.every(value => value.length > 5));
  assert.ok(FORBIDDEN_COPY.includes('11 categories'));
  assert.ok(FORBIDDEN_COPY.includes('KB = 1024 bytes'));
});
