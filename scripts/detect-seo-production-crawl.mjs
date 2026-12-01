import { appendFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isCrawlControlFile, isDeployableSiteFile } from './lib/site-file-classifier.mjs';

export { isDeployableSiteFile } from './lib/site-file-classifier.mjs';

const CRAWL_SITES = [
  { label: 'Main site', slug: 'main', url: 'https://www.digdevbox.com/', max_pages: 260 },
  { label: 'DigImg', slug: 'digimg', url: 'https://img.digdevbox.com/', max_pages: 160 },
  { label: 'IP Locator', slug: 'ip-locator', url: 'https://ip.digdevbox.com/', max_pages: 160 },
  { label: 'StreamPlay', slug: 'streamplay', url: 'https://play.digdevbox.com/', max_pages: 160 },
  { label: 'TTS Reader', slug: 'tts-reader', url: 'https://ttsreader.digdevbox.com/', max_pages: 160 },
  { label: 'ImageForge', slug: 'imageforge', url: 'https://draw.digdevbox.com/', max_pages: 160 },
  { label: 'Forge Notes', slug: 'forge-notes', url: 'https://notes.digdevbox.com/', max_pages: 160 },
  { label: 'Fangdai (technical health only)', slug: 'fangdai', url: 'https://fangdai.digdevbox.com/', max_pages: 100 },
  { label: 'Geek Typing (technical health only)', slug: 'geek-typing', url: 'https://geek-typing.digdevbox.com/', max_pages: 100 },
];

const matrixFor = scope => ({
  include: scope === 'all'
    ? CRAWL_SITES
    : scope === 'main'
      ? CRAWL_SITES.filter(site => site.slug === 'main')
      : [],
});

export function classifyProductionCrawl({ eventName, source, changedFiles = [] }) {
  if (eventName !== 'workflow_run') {
    return {
      shouldRun: true,
      waitForDeploy: false,
      siteScope: 'all',
      siteMatrix: matrixFor('all'),
      reason: 'Scheduled/manual crawl: inspect the full current Production portfolio.',
      deployableFiles: [],
      crawlControlChanged: false,
    };
  }

  if (!source || source.conclusion !== 'success' || source.head_branch !== 'main') {
    return {
      shouldRun: false,
      waitForDeploy: false,
      siteScope: 'none',
      siteMatrix: matrixFor('none'),
      reason: 'The exact Verify run did not complete successfully on main; skip the production crawl.',
      deployableFiles: [],
      crawlControlChanged: false,
    };
  }

  const files = changedFiles.map(file => String(file));
  const deployableFiles = files.filter(isDeployableSiteFile);
  const crawlControlChanged = files.some(isCrawlControlFile);
  const shouldRun = deployableFiles.length > 0 || crawlControlChanged;
  const siteScope = !shouldRun ? 'none' : crawlControlChanged ? 'all' : 'main';

  return {
    shouldRun,
    waitForDeploy: deployableFiles.length > 0,
    siteScope,
    siteMatrix: matrixFor(siteScope),
    reason: !shouldRun
      ? 'Only project-control documentation, test-only or classification scripts changed; skip the live crawl.'
      : crawlControlChanged
        ? 'Crawler orchestration or quality-gate code changed; validate the full Production portfolio.'
        : 'Main deployable code changed; crawl only the affected Main site, leaving independent sites to the scheduled/manual portfolio audit.',
    deployableFiles,
    crawlControlChanged,
  };
}

async function main() {
  const eventName = process.env.GITHUB_EVENT_NAME;
  const eventPath = process.env.GITHUB_EVENT_PATH;
  const outputPath = process.env.GITHUB_OUTPUT;
  if (!eventName || !eventPath || !outputPath) {
    throw new Error('GITHUB_EVENT_NAME, GITHUB_EVENT_PATH and GITHUB_OUTPUT are required.');
  }

  const event = JSON.parse(readFileSync(eventPath, 'utf8'));
  const source = event.workflow_run ?? null;
  let changedFiles = [];

  if (eventName === 'workflow_run'
      && source?.conclusion === 'success'
      && source?.head_branch === 'main') {
    if (!source.head_sha) {
      throw new Error('The completed Verify event did not contain a head SHA.');
    }
    const repository = process.env.GITHUB_REPOSITORY;
    const token = process.env.GITHUB_TOKEN;
    if (!repository || !token) {
      throw new Error('GITHUB_REPOSITORY and GITHUB_TOKEN are required for exact-commit classification.');
    }

    const response = await fetch(
      'https://api.github.com/repos/' + repository + '/commits/' + source.head_sha,
      {
        headers: {
          authorization: 'Bearer ' + token,
          accept: 'application/vnd.github+json',
          'x-github-api-version': '2022-11-28',
        },
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!response.ok) {
      throw new Error('GitHub commit API returned HTTP ' + response.status + ' for ' + source.head_sha + '.');
    }
    const commit = await response.json();
    changedFiles = (commit.files ?? []).map(file => file.filename);
    if (changedFiles.length >= 300) {
      throw new Error('The commit file list reached the GitHub API 300-file limit; refusing to classify an incomplete file set.');
    }
    console.log('Inspecting exact Verify commit ' + source.head_sha + '.');
    console.log('Changed files: ' + changedFiles.join(', '));
  }

  const decision = classifyProductionCrawl({ eventName, source, changedFiles });
  console.log(decision.reason);
  console.log('Deployable production files: ' + decision.deployableFiles.join(', '));
  console.log('Crawler control-plane changed: ' + decision.crawlControlChanged);
  console.log('Crawl scope: ' + decision.siteScope + ' (' + decision.siteMatrix.include.length + ' site(s)).');
  appendFileSync(
    outputPath,
    'should_run=' + String(decision.shouldRun) + '\n'
      + 'wait_for_deploy=' + String(decision.waitForDeploy) + '\n'
      + 'site_scope=' + decision.siteScope + '\n'
      + 'site_matrix=' + JSON.stringify(decision.siteMatrix) + '\n',
  );
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
