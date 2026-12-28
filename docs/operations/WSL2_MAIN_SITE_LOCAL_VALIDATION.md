# DigDevBox Main — WSL2 local validation runbook

**Purpose:** execute the existing Main CI / Verify quality gates locally in the owner's WSL2 Ubuntu environment when GitHub-hosted compute is unavailable. This is a local validation route, not a GitHub PR check and not Production acceptance.

## Scope and safety

- Repository: `yqh-core/dev-tools` (public), default branch `main`.
- This runbook only validates the DigDevBox Main site. It does not include API Studio's separate product build, other portfolio sites, deploy or Production mutation.
- Do not register a GitHub Actions runner as part of this local procedure. Do not alter `runs-on`, workflows, secrets, billing, tokens, Cloudflare or DNS.
- The WSL2 runner recorded in [DigImg Issue #114](https://github.com/yqh-core/digimg/issues/114) is labelled `digimg-wsl2` and is registered to the DigImg repository. It is **not automatically available** to `dev-tools`.
- Keep the clone under the WSL Linux filesystem (for example `~/src/dev-tools`), not under `/mnt/c`, for Linux filesystem semantics and I/O.
- Use a detached exact commit SHA. Never validate a moving branch tip and later attribute the result to another SHA.
- Do not paste PATs, runner registration tokens, browser profile data or secrets into terminal logs. This public repository can be cloned without authentication where network access permits.

## Toolchain pinned by the repository

- Node.js: `.nvmrc` = `22.16.0`.
- The runbook uses `nvm`; ensure nvm is installed and loaded in the current WSL shell before starting (`command -v nvm`). The procedure intentionally does not install shell managers or modify shell startup files automatically.
- pnpm: `package.json` `packageManager` = `pnpm@9.11.0`.
- Install dependencies with `pnpm install --frozen-lockfile`.
- Playwright browser must match the version selected by this repository's lockfile. Use `pnpm exec playwright install --with-deps chromium`; do not substitute a floating global Playwright version.
- Main production registry mode must be set with `VITE_VERCEL_ENV=production` before the production-style build.

## GitHub Actions billing and quota semantics

- This repository `yqh-core/dev-tools` is public. GitHub's current [Actions billing documentation](https://docs.github.com/en/billing/concepts/product-billing/github-actions) says standard GitHub-hosted runners in public repositories are free, as are self-hosted runners. Therefore, do not migrate the Main workflow to WSL solely to save included Actions compute.
- A local WSL run bypasses the GitHub Actions runner for that local execution and can be useful when hosted execution is unavailable or a local reproduction is needed. It does not create a GitHub status check and does not bypass GitHub REST / GraphQL API rate limits, secondary rate limits, repository restrictions, or artifact/cache storage limits.
- The private `yqh-core/digimg` self-hosted runner is repository-scoped. Its private-repository use avoids GitHub-hosted compute charges but still depends on the owner's machine, network, maintenance and artifact/storage constraints. Never reuse it for `dev-tools`.
- GitHub's [REST API rate-limit documentation](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api?apiVersion=2026-03-10) describes separate request limits. WSL changes where code executes; it does not grant extra GitHub API requests or remove GitHub website/service quotas.

## One-pass exact-SHA execution

Choose the full 40-character candidate SHA from the current PR head or Main commit record and replace `<EXACT_SHA>` below. Do not reuse a SHA from an older runbook revision or a moving branch name. For a PR, copy the exact head SHA from the PR's current GitHub page.

```bash
set -euo pipefail

TARGET_SHA='<EXACT_SHA>'
WORK_ROOT="$HOME/src"
EVIDENCE_ROOT="$HOME/digdevbox-evidence"
REPO_DIR="$WORK_ROOT/dev-tools"
RUN_DIR="$EVIDENCE_ROOT/$TARGET_SHA"

mkdir -p "$WORK_ROOT" "$EVIDENCE_ROOT" "$RUN_DIR"
cd "$WORK_ROOT"

if [ ! -d "$REPO_DIR/.git" ]; then
  git clone https://github.com/yqh-core/dev-tools.git "$REPO_DIR"
fi

cd "$REPO_DIR"
ORIGIN_URL="$(git remote get-url origin)"
case "$ORIGIN_URL" in
  https://github.com/yqh-core/dev-tools.git|git@github.com:yqh-core/dev-tools.git) ;;
  *)
    echo "Refusing to use unexpected origin: $ORIGIN_URL" >&2
    exit 1
    ;;
esac

if ! [[ "$TARGET_SHA" =~ ^[0-9a-f]{40}$ ]]; then
  echo "TARGET_SHA must be a full 40-character commit SHA." >&2
  exit 1
fi

# Never overwrite or clean owner data. Refuse to proceed if an existing clone is dirty.
# This protects tracked edits and untracked files before fetch/checkout.
if [ -n "$(git status --porcelain)" ]; then
  echo "Refusing to switch commits: $REPO_DIR is not clean." >&2
  git status --short >&2
  exit 1
fi

git fetch origin
git checkout --detach "$TARGET_SHA"
test "$(git rev-parse HEAD)" = "$TARGET_SHA"

# Exact SHA is insufficient if checkout left any untracked or modified files.
if [ -n "$(git status --porcelain)" ]; then
  echo "Refusing validation: worktree is not clean at $TARGET_SHA." >&2
  git status --short >&2
  exit 1
fi
git status --short | tee "$RUN_DIR/git-status-before.txt"

nvm install 22.16.0
nvm use 22.16.0
test "$(node --version)" = "v22.16.0"

npm install --global pnpm@9.11.0
test "$(pnpm --version)" = "9.11.0"

{
  echo "target_sha=$TARGET_SHA"
  echo "actual_sha=$(git rev-parse HEAD)"
  echo "node=$(node --version)"
  echo "npm=$(npm --version)"
  echo "pnpm=$(pnpm --version)"
  echo "kernel=$(uname -a)"
  echo "distro=$(grep PRETTY_NAME /etc/os-release | cut -d= -f2-)"
} | tee "$RUN_DIR/environment.txt"

export NODE_OPTIONS=--max-old-space-size=4096
export VITE_VERCEL_ENV=production

pnpm install --frozen-lockfile 2>&1 | tee "$RUN_DIR/install.log"
pnpm run lint 2>&1 | tee "$RUN_DIR/lint.log"
pnpm run lint:relay-limiter 2>&1 | tee "$RUN_DIR/lint-relay.log"
pnpm run check:relay-limiter-worker 2>&1 | tee "$RUN_DIR/relay-worker-dry-run.log"
pnpm run test 2>&1 | tee "$RUN_DIR/unit-tests.log"
pnpm run typecheck 2>&1 | tee "$RUN_DIR/typecheck.log"

# Match the Verify workflow's Main pre-build quality gates.
pnpm run audit:example 2>&1 | tee "$RUN_DIR/example-coverage-audit.log"
node scripts/seo-crawl-gate.mjs --self-test 2>&1 | tee "$RUN_DIR/seo-crawl-gate-self-test.log"

pnpm run build 2>&1 | tee "$RUN_DIR/build.log"

# Verify needs a CJK font for readable multilingual screenshots.
# Do not disable, move or rewrite the owner's OS package sources.
if ! command -v fc-match >/dev/null 2>&1 || ! fc-match :lang=zh | grep -qi 'Noto Sans CJK'; then
  echo "Noto CJK is missing; install fonts-noto-cjk with the existing Ubuntu package sources." >&2
  sudo apt-get update
  sudo apt-get install -y --no-install-recommends fonts-noto-cjk
  fc-cache -f
fi
fc-match :lang=zh

pnpm exec playwright install --with-deps chromium

# --with-deps installs Chromium's Linux system packages using the existing
# Ubuntu apt sources; it does not rewrite or disable those sources.

# Extract the exact curated spec arguments from this checkout's Verify workflow.
# This avoids a copied test list silently drifting from .github/workflows/verify.yml.
mapfile -t VERIFY_E2E_ARGS < <(
  awk '
    /^      - name: E2E — / { in_e2e=1; next }
    in_e2e && /^        run: >-/ { in_run=1; next }
    in_run && /^          / { sub(/^          /, ""); sub(/[[:space:]]+$/, ""); print; next }
    in_run { exit }
  ' .github/workflows/verify.yml | tail -n +2
)
test "${#VERIFY_E2E_ARGS[@]}" -gt 100
printf 'Verify E2E spec arguments: %s\n' "${#VERIFY_E2E_ARGS[@]}"
pnpm exec playwright test "${VERIFY_E2E_ARGS[@]}" 2>&1 | tee "$RUN_DIR/verify-playwright-chromium.log"

git status --short | tee "$RUN_DIR/git-status-after.txt"
git rev-parse HEAD | tee "$RUN_DIR/final-sha.txt"
```

The `verify-playwright-chromium.log` command extracts the exact Main Verify spec list from `.github/workflows/verify.yml` at the checked-out SHA. It runs the repository's curated Main-site browser cohort only. If it finds an environment-only failure, preserve the exact error and do not silently skip the affected test.

## Evidence required for a local acceptance claim

1. Exact target SHA and final `git status --short`.
2. WSL distro/version, Linux kernel, Node/npm/pnpm and Chromium versions.
3. Exit code and complete log for dependency install, lint, Relay dry-run, unit tests, typecheck, example-coverage audit, SEO crawl-gate self-test, build and Playwright.
4. `dist/` existence and the build output. Do not commit generated `dist/`, `.verify/`, test-results or browser caches.
5. For a code PR, compare all results against the exact PR head. If any commit changes, rerun on the new exact SHA.

A local pass establishes that the owner-reported WSL environment passed those commands on that source SHA. It does not create a GitHub check, prove the GitHub runner route, deploy to Cloudflare Pages, prove Production marker parity, complete the Production crawl, or establish Google indexing/rankings.

## Network and runner boundaries

DigImg's WSL records show that the environment and the DigImg-scoped `digimg-wsl2` runner have executed jobs, but also document intermittent GitHub TLS / `codeload.github.com` timeouts. If fetching this public repository fails, do not disable TLS verification, hardcode GitHub IPs, introduce an untrusted mirror or paste a PAT into shell history. Stop and preserve the exact transport error; use a verified Git bundle copied from Windows only if the owner chooses that route, then verify `git rev-parse HEAD` against the exact GitHub SHA.

A separate GitHub-native status check for `dev-tools` would require a separately registered, repository-scoped or explicitly authorized organization-level runner and a workflow routing change. This runbook deliberately does neither. Do not reuse or alter the quarantined DigImg Windows runner.
