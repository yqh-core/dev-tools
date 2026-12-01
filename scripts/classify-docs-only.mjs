import { appendFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT_ALLOWLIST = new Set(['AGENTS.md', 'DEVELOPER_HANDOFF.md', 'START_HERE.md']);

export function isDocsOnlyPath(value) {
  const path = String(value ?? '');
  if (!path || path.startsWith('/') || path.includes('..')) return false;
  if (ROOT_ALLOWLIST.has(path)) return true;
  if (path.startsWith('strategy/') && path.endsWith('.md')) return true;
  if (path.startsWith('ops/engineering-sessions/') && path.endsWith('.md')) return true;
  return false;
}

export function classifyDocsOnlyFiles(files) {
  if (!Array.isArray(files) || files.length === 0) {
    return { docsOnly: false, reason: 'Missing or empty changed-file list; run the full checks.' };
  }
  const safe = files.every(file => {
    if (typeof file === 'string') return isDocsOnlyPath(file);
    if (!file || file.status === 'renamed' || file.previous_filename) return false;
    return isDocsOnlyPath(file.filename);
  });
  return safe
    ? { docsOnly: true, reason: 'Every changed path is in the non-runtime Markdown allowlist.' }
    : { docsOnly: false, reason: 'Unknown, mixed, renamed or non-allowlisted paths; run the full checks.' };
}

async function getChangedFiles(repository, pullNumber, token) {
  const files = [];
  for (let page = 1; page <= 3; page += 1) {
    const url = 'https://api.github.com/repos/' + repository + '/pulls/' + pullNumber + '/files?per_page=100&page=' + page;
    const response = await fetch(url, {
      headers: {
        authorization: 'Bearer ' + token,
        accept: 'application/vnd.github+json',
        'x-github-api-version': '2022-11-28',
      },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error('GitHub changed-files API returned HTTP ' + response.status);
    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error('Unexpected changed-files response');
    files.push(...batch);
    if (batch.length < 100) return files;
  }
  return files;
}

function outputDecision(docsOnly, reason) {
  const output = process.env.GITHUB_OUTPUT;
  if (!output) throw new Error('GITHUB_OUTPUT is required');
  appendFileSync(output, 'docs_only=' + String(docsOnly) + '\n');
  console.log(reason);
}

async function main() {
  if (process.env.GITHUB_EVENT_NAME !== 'pull_request') {
    outputDecision(false, 'Non-PR event: keep the full pipeline.');
    return;
  }
  let event;
  try {
    event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  } catch {
    outputDecision(false, 'Cannot read event payload: keep the full pipeline.');
    return;
  }
  const repository = process.env.GITHUB_REPOSITORY;
  const token = process.env.GITHUB_TOKEN;
  const pullNumber = event.pull_request && event.pull_request.number;
  if (!repository || !token || !pullNumber) {
    outputDecision(false, 'Missing repository, token or PR number: keep the full pipeline.');
    return;
  }
  try {
    const files = await getChangedFiles(repository, pullNumber, token);
    if (files.length >= 300) {
      outputDecision(false, 'PR reaches the 300-file API cap: full pipeline.');
      return;
    }
    const decision = classifyDocsOnlyFiles(files);
    console.log('Changed paths (' + files.length + '): ' + files.map(file => file.filename).join(', '));
    outputDecision(decision.docsOnly, decision.reason);
  } catch (error) {
    outputDecision(false, 'Classifier could not prove docs-only (' + error.message + '): full pipeline.');
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}