# SEO production crawler — final Main-SHA guard follow-up (2026-12-11)

Parent crawler-control PR: #512  
Parent exact head at fork: `6652c61f43479c1322ab18ad2263690971255db8`

## Defect closed by this follow-up

The first superseded-event detector correctly compared the completed Verify SHA with Main before waiting for Pages. A remaining race existed after that detector passed: Main could advance during the 15-minute wait for the exact Cloudflare deployment. The wait job could then succeed on the old SHA and unlock the live production crawl.

## Implementation

- Extract the wait logic into `scripts/wait-for-seo-production-deploy.mjs`.
- The wait job checks out current `main` before executing the helper, so no pre-merge branch checkout or missing-script dependency is introduced.
- Re-fetch current Main before waiting, before each poll and immediately after the exact `Cloudflare Pages: coderkit` check succeeds.
- For crawler-control-only `workflow_run` events that do not wait for a deployment, re-check Main again before producing a positive output.
- Write `target_is_current=true|false` to the wait job output.
- Both the production crawl and crawl quality gate require `needs.wait-for-deploy.outputs.target_is_current == 'true'`.
- Scheduled/manual Main-only crawl behavior does not make GitHub API calls and remains unchanged.
- The exact deployment check is still restricted to the Main `coderkit` Pages project; API Studio is not accepted as evidence of Main deployment.

## Regression coverage

Node's built-in test runner covers:
- an event already superseded before waiting;
- Main advancing during the wait loop;
- Main advancing immediately after deployment success;
- exact deployment success while Main remains on the target SHA;
- deployment failure and timeout (fail closed);
- crawler-control-only recheck; and
- schedule/manual scope preservation.

The current CI node-check lane runs this new suite. No new runner, action dependency, workflow job, production crawl or page runtime change is introduced.

## Release constraints

This is crawler orchestration only. It does not change URL output, titles, H1s, descriptions, page bodies, canonicals, robots, sitemap, locale handling, Analytics, DNS or Cloudflare configuration. No crawl, traffic, GSC, GA4, ranking or analytics data was requested or accessed. Production remains separately gated.
