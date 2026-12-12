import { appendFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT_ALLOWLIST = new Set(['AGENTS.md', 'DEVELOPER_HANDOFF.md', 'START_HERE.md']);
const ZERO_SHA = '0'.repeat(40);
const SHA_RE = /^[a-f0-9]{40}$/i;

const API_STUDIO_EXACT_PATHS = new Set([
  'package.json',
  'pnpm-lock.yaml',
  'vite.config.ts',
  'playwright.config.ts',
  'tsconfig.json',
  'tsconfig.app.json',
  'tsconfig.vitest.json',
  'src/layouts/api-studio.layout.vue',
  'src/styles/api-studio-tokens.css',
  'src/themes/api-studio.ts',
  'scripts/build-api-studio.mjs',
  'scripts/build-main-or-api-studio.mjs',
  'scripts/check-api-studio-build.mjs',
  'scripts/detect-api-studio-smoke.mjs',
  'scripts/detect-api-studio-smoke.test.mjs',
  'scripts/preview-api-studio.mjs',
  '.github/workflows/post-deploy-api-studio-smoke.yml',
]);

const MAIN_ONLY_EXACT_PATHS = new Set([
  'src/pages/Home.page.vue',
  'src/pages/home-task-discovery.e2e.spec.ts',
  'src/pages/homepage-visual-baseline.e2e.spec.ts',
  'src/pages/static-html-discovery.e2e.spec.ts',
]);

const API_STUDIO_PREFIXES = [
  'product-api-studio/',
  'src/api-studio-product/',
  'src/tools/api-debugger/',
  'src/components/',
  'src/composables/',
  'src/styles/',
  'src/themes/',
  'src/assets/',
  'scripts/api-studio-',
  'scripts/lib/api-studio-',
  'playwright.api-studio',
  'tests/api-studio/',
];

export function isDocsOnlyPath(value) {
  const path = String(value ?? '');
  if (!path || path.startsWith('/') || path.includes('..')) return false;
  if (ROOT_ALLOWLIST.has(path)) return true;
  if (path.startsWith('strategy/') && path.endsWith('.md')) return true;
  if (path.startsWith('ops/engineering-sessions/') && path.endsWith('.md')) return true;
  // Internal API Studio engineering docs are source-of-truth Markdown, not deployed app assets.
  // Keep this allowlist narrow: do not exempt all of docs/ or product-api-studio/.
  if (path.startsWith('docs/api-studio/') && path.endsWith('.md')) return true;
  // DigDevBox SEO research, operating context and release evidence are Markdown-only knowledge assets.
  // Non-Markdown files under docs/seo/ remain fail-closed and require the full validation lanes.
  if (path.startsWith('docs/seo/') && path.endsWith('.md')) return true;
  return false;
}

export function shouldRunApiStudioValidation(files) {
  if (!Array.isArray(files) || files.length === 0 || files.length >= 300) return true;

  return files.some(file => {
    if (typeof file !== 'string' && (file?.status === 'renamed' || file?.previous_filename)) return true;
    const path = typeof file === 'string' ? file : file?.filename;
    if (!path || path.startsWith('/') || path.includes('..')) return true;

    // These exact Main-only pages and browser specs cannot feed the independent API Studio build.
    // Do not allowlist src/pages/ broadly: ApiStudio.page.vue and unknown pages remain fail-closed.
    if (MAIN_ONLY_EXACT_PATHS.has(path)) return false;

    if (API_STUDIO_EXACT_PATHS.has(path) || API_STUDIO_PREFIXES.some(prefix => path.startsWith(prefix))) {
      return true;
    }

    // Main's individual tools and locale/guide registry do not feed the independent API Studio product.
    if (path.startsWith('src/tools/')) return false;
    if (path.startsWith('locales/')) return false;
    if (path.startsWith('src/seo/')) return false;
    if (path.endsWith('.md')) return false;

    // Main-only release scripts, docs and workflow wiring are validated in their own lanes.
    if (path.startsWith('scripts/') || path.startsWith('.github/workflows/')
        || path.startsWith('strategy/') || path.startsWith('ops/')
        || path.startsWith('docs/') || path.startsWith('public/')) {
      return false;
    }

    // Any other src path or unknown root path fails closed: it may be shared by both products.
    return true;
  });
}

export function classifyDocsOnlyFiles(files) {
  if (!Array.isArray(files) || files.length === 0 || files.length >= 300) {
    return { docsOnly: false, reason: 'Missing, empty or potentially truncated changed-file list; run full checks.' };
  }
  const safe = files.every(file => {
    if (typeof file === 'string') return isDocsOnlyPath(file);
    if (!file || file.status === 'renamed' || file.previous_filename) return false;
    return isDocsOnlyPath(file.filename);
  });
  return safe
    ? { docsOnly: true, reason: 'Every changed path is in the non-runtime Markdown allowlist.' }
    : { docsOnly: false, reason: 'Unknown, mixed, renamed or non-allowlisted paths; run full checks.' };
}

export function classifyDocsOnlyPushEvent({ ref, before, after, comparison }) {
  if (ref !== 'refs/heads/main' || !SHA_RE.test(before ?? '') || !SHA_RE.test(after ?? '')
      || before === ZERO_SHA || before === after) {
    return { docsOnly: false, reason: 'Push identity is incomplete or not a normal Main fast-forward; run full checks.' };
  }
  if (comparison?.status !== 'ahead' || comparison.base_commit?.sha !== before
      || comparison.commits?.at(-1)?.sha !== after || !Array.isArray(comparison.files)) {
    return { docsOnly: false, reason: 'GitHub could not prove the complete before/after Main diff; run full checks.' };
  }
  return classifyDocsOnlyFiles(comparison.files);
}

async function getPullRequestFiles(repository, pullNumber, token) {
  const files = [];
  for (let page = 1; page <= 3; page += 1) {
    const url = 'https://api.github.com/repos/' + repository + '/pulls/' + pullNumber + '/files?per_page=100&page=' + page;
    const response = await fetch(url, {
      headers: { authorization: 'Bearer ' + token, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28' },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error('GitHub PR changed-files API returned HTTP ' + response.status);
    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error('Unexpected PR changed-files response');
    files.push(...batch);
    if (batch.length < 100) return files;
  }
  return files;
}

async function fetchMainPushComparison(repository, before, after, token) {
  const url = 'https://api.github.com/repos/' + repository + '/compare/' + before + '...' + after + '?per_page=100';
  const response = await fetch(url, {
    headers: { authorization: 'Bearer ' + token, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28' },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error('GitHub Main before/after compare API returned HTTP ' + response.status);
  return response.json();
}

function outputDecision(docsOnly, reason, apiStudioValidation = true) {
  const output = process.env.GITHUB_OUTPUT;
  if (!output) throw new Error('GITHUB_OUTPUT is required');
  appendFileSync(output, 'docs_only=' + String(docsOnly) + '\n');
  appendFileSync(output, 'api_studio_validation=' + String(apiStudioValidation) + '\n');
  console.log(reason + ' API Studio validation: ' + (apiStudioValidation ? 'required' : 'not required for this change set') + '.');
}

async function main() {
  const eventName = process.env.GITHUB_EVENT_NAME;
  let event;
  try { event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')); }
  catch { outputDecision(false, 'Cannot read event payload: keep full pipeline.'); return; }
  const repository = process.env.GITHUB_REPOSITORY;
  const token = process.env.GITHUB_TOKEN;
  if (!repository || !token) { outputDecision(false, 'Missing repository or token: keep full pipeline.'); return; }
  try {
    let decision;
    let files = [];
    if (eventName === 'pull_request') {
      const pullNumber = event.pull_request?.number;
      if (!pullNumber) { outputDecision(false, 'Missing PR number: keep full pipeline.'); return; }
      files = await getPullRequestFiles(repository, pullNumber, token);
      decision = classifyDocsOnlyFiles(files);
    } else if (eventName === 'push') {
      const comparison = await fetchMainPushComparison(repository, event.before, event.after, token);
      decision = classifyDocsOnlyPushEvent({ ref: event.ref, before: event.before, after: event.after, comparison });
      files = Array.isArray(comparison.files) ? comparison.files : [];
    } else {
      outputDecision(false, 'Non-PR / non-push event: keep full pipeline.'); return;
    }
    console.log('Changed paths (' + files.length + '): ' + files.map(file => typeof file === 'string' ? file : file.filename).join(', '));
    outputDecision(decision.docsOnly, decision.reason, shouldRunApiStudioValidation(files));
  } catch (error) {
    outputDecision(false, 'Classifier could not prove docs-only (' + error.message + '): run full checks.');
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}