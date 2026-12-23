import { appendFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { inspectNonDeployableMainAdvance } from './lib/deployment-identity.mjs';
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

export function isTargetCurrentMain(targetSha, currentMainSha) {
  return Boolean(targetSha && currentMainSha && targetSha === currentMainSha);
}

export function classifyProductionCrawl({
  eventName,
  source,
  currentMainSha = '',
  changedFiles = [],
  requestedScope = 'main',
  mainAdvanceComparison = undefined,
}) {
  if (eventName === 'workflow_run'
      && source?.conclusion === 'success'
      && source?.head_branch === 'main'
      && currentMainSha
      && source?.head_sha !== currentMainSha) {
    const advance = inspectNonDeployableMainAdvance({
      classifiedMainSha: source.head_sha,
      observedMainSha: currentMainSha,
      comparison: mainAdvanceComparison,
    });
    if (!advance.matches) {
      return {
        shouldRun: false,
        waitForDeploy: false,
        siteScope: 'none',
        siteMatrix: matrixFor('none'),
        reason: 'The completed Verify SHA was superseded by deployable or unproven Main changes; skip this release: '
          + advance.failures.join('; '),
        deployableFiles: [],
        crawlControlChanged: false,
      };
    }
  }
  if (eventName !== 'workflow_run') {
    if (eventName === 'workflow_dispatch' && !['main', 'all'].includes(requestedScope)) {
      throw new Error('Unsupported manual crawl scope: ' + requestedScope);
    }
    // The weekly schedule is the portfolio-wide evidence run. Manual dispatch
    // remains Main-only by default and requires an explicit "all" selection.
    const siteScope = eventName === 'schedule'
      ? 'all'
      : eventName === 'workflow_dispatch' && requestedScope === 'all'
        ? 'all'
        : 'main';
    const reason = eventName === 'schedule'
      ? 'Scheduled weekly full-portfolio crawl: inspect all nine Production sites read-only.'
      : siteScope === 'all'
        ? 'Manual full-portfolio crawl explicitly selected; inspect the current Production portfolio read-only.'
        : 'Manual/default crawl: inspect the DigDevBox Main site only.';
    return {
      shouldRun: true,
      waitForDeploy: false,
      siteScope,
      siteMatrix: matrixFor(siteScope),
      reason,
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
  // A shared crawl-gate implementation changes the checks applied to every
  // selected site. A workflow orchestration edit, however, stays Main-only so
  // DigDevBox maintenance cannot silently fan out across independent products.
  const portfolioGateChanged = files.includes('scripts/seo-crawl-gate.mjs');
  const shouldRun = deployableFiles.length > 0 || crawlControlChanged;
  const siteScope = !shouldRun ? 'none' : portfolioGateChanged ? 'all' : 'main';

  return {
    shouldRun,
    waitForDeploy: deployableFiles.length > 0,
    siteScope,
    siteMatrix: matrixFor(siteScope),
    reason: !shouldRun
      ? 'Only project-control documentation, test-only or classification scripts changed; skip the live crawl.'
      : portfolioGateChanged
        ? 'Shared crawler quality-gate code changed; validate the full Production portfolio against the updated gate.'
        : crawlControlChanged
          ? 'Main crawler workflow orchestration changed; validate Main only. Full portfolio scope requires an explicit manual selection.'
          : 'Main deployable code changed; crawl only the affected DigDevBox Main site.',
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
  let currentMainSha = '';
  let mainAdvanceComparison;
  let mainAdvanceSafe = false;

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

    const mainResponse = await fetch(
      'https://api.github.com/repos/' + repository + '/commits/main',
      {
        headers: {
          authorization: 'Bearer ' + token,
          accept: 'application/vnd.github+json',
          'x-github-api-version': '2022-11-28',
        },
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!mainResponse.ok) {
      throw new Error('GitHub current Main API returned HTTP ' + mainResponse.status + '.');
    }
    const mainCommit = await mainResponse.json();
    currentMainSha = mainCommit.sha ?? '';
    if (!currentMainSha) {
      throw new Error('GitHub did not return the current Main commit SHA.');
    }
    console.log('Current Main SHA: ' + currentMainSha);

    if (source.head_sha !== currentMainSha) {
      const compareResponse = await fetch(
        'https://api.github.com/repos/' + repository + '/compare/' + source.head_sha + '...' + currentMainSha,
        {
          headers: {
            authorization: 'Bearer ' + token,
            accept: 'application/vnd.github+json',
            'x-github-api-version': '2022-11-28',
          },
          signal: AbortSignal.timeout(15000),
        },
      );
      if (!compareResponse.ok) {
        throw new Error('GitHub Main ancestry API returned HTTP ' + compareResponse.status + '.');
      }
      mainAdvanceComparison = await compareResponse.json();
      const advance = inspectNonDeployableMainAdvance({
        classifiedMainSha: source.head_sha,
        observedMainSha: currentMainSha,
        comparison: mainAdvanceComparison,
      });
      if (!advance.matches) {
        console.log('Skipping superseded Verify SHA ' + source.head_sha
          + '; later Main changes are deployable or cannot be proven non-deployable: '
          + advance.failures.join('; '));
      }
      else {
        mainAdvanceSafe = true;
        console.log('Verify SHA ' + source.head_sha + ' remains the latest deployable Main revision; '
          + 'current Main advanced only through ancestry-proven non-deployable changes (' + currentMainSha + ').');
      }
    }

    if (source.head_sha === currentMainSha || mainAdvanceSafe) {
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
      console.log('Inspecting deployable and crawl-control changes from Verify commit ' + source.head_sha + '.');
      console.log('Changed files: ' + changedFiles.join(', '));
    }
  }

  const requestedScope = eventName === 'workflow_dispatch'
    ? (event.inputs?.site_scope ?? 'main')
    : 'main';
  const decision = classifyProductionCrawl({
    eventName,
    source,
    currentMainSha,
    changedFiles,
    requestedScope,
    mainAdvanceComparison,
  });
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
