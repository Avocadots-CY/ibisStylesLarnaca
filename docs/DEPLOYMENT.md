# Approved production publication

## Owner setup before the first release

1. In GitHub repository **Settings → Rules / Branches**, protect `main`: require a pull request, at least one approval, dismiss stale approvals, require the `Validate static website` check, require the branch to be up to date, block force pushes and deletion, and apply protections to administrators where available. Do not add a bypass actor for routine agent changes. The owner approves merges separately.
2. In **Settings → Environments**, create `production`. Add the owner as a required deployment reviewer; select **Protected branches only** and disallow administrator bypass where available. If the owner both dispatches and approves deployments, leave prevention of self-review off; otherwise a second authorized person must initiate the run.
3. Add **one environment secret** named `WIX_API_KEY` under `production`. Generate a Wix API key through the owner's Wix account with access to publishing this existing project; follow Wix's current API-key permissions screen and apply the narrowest sufficient permissions. The documentation confirms API-key CLI login, but a successful release with this site's permissions has not yet been tested. Do not add a broad account key to the repository, workflow YAML, chat or source. No GitHub PAT is needed by these workflows.
4. Review the initial PR and validation results. Approve and merge only when ready. The initial workflow needs to exist on `main` for GitHub's manual Run workflow control.

The connector used for code and PRs does not expose administration writes. If the above settings were not completed separately in GitHub, they remain owner actions; a workflow `environment:` declaration does not configure required reviewers by itself. The deployment script checks the actual environment through GitHub's read API and stops if reviewer protection or protected main is missing.

## Normal updates

1. Agent edits `site/` on `development` or a `codex/*` branch, checks the diff and opens a PR to `main`.
2. `Validate website` checks syntax/resources, runs approval-gate tests, creates a static build and stores an artifact tied to the commit. It never uses Wix credentials or publishes. Fork PRs use the ordinary `pull_request` trigger, not `pull_request_target`.
3. Owner reviews and approves the PR before merge. A merge runs validation but does not publish.
4. Owner opens **Actions → Publish approved website to Wix → Run workflow**, selects `main`, enters the full current main commit SHA, and types `PUBLISH ` followed by that exact SHA. Do not have the agent start this without explicit permission.
5. Preflight verifies the dispatch is from `main`, the commit is current, main is protected, and the `production` environment has a required reviewer and protected-branch restriction. The publishing job then waits for the configured environment reviewer.
6. Owner reviews the pending deployment and approves it. Only then is `WIX_API_KEY` available. Checks/build run again on that immutable workflow commit. Approval protections and current main are rechecked immediately before the CLI is invoked.
7. The workflow logs in with the protected API key and runs the documented `wix release --comment ...`, using pinned `@wix/cli@1.1.258` from the installed Wix headless kit's version pins. Node is pinned to 24.22.3; GitHub actions are pinned to verified release commit SHAs. The CLI uploads only `dist/`, then publishes to the existing site.
8. Check the workflow result and summary, then verify the affected live pages and Wix Forms. A failed command is not reported as a successful publication. Record commit SHA, site URL and smoke-check result in the PR.

GitHub environment protection is the actual human approval gate. Typed confirmation and a manual dispatch are additional checks, not a substitute. An authorized administrator can still change repository controls; no repository workflow can prevent its administrator from rewriting those controls.

## Credentials and environment variables

| Name | Location | Purpose |
| --- | --- | --- |
| `WIX_API_KEY` | `production` environment secret | CLI login and release after approval |
| `GH_TOKEN` | Passed from automatic `github.token` in the workflow | Read branch and environment protections; no manually stored token |
| `RELEASE_SHA`, `RELEASE_CONFIRMATION` | Manual workflow inputs mapped to environment variables | Exact commit and explicit intent |
| `GITHUB_SHA`, `GITHUB_REF`, `GITHUB_EVENT_NAME`, `GITHUB_REPOSITORY` | Provided automatically by GitHub | Verify execution context |

There are no frontend environment secrets or npm dependencies. Wix public client/form IDs remain in source. No secrets are placed in `dist/` or the review artifact. The published frontend still relies on runtime Google Fonts, Leaflet/CDN/tiles, Wix Media, Wix Forms and Accor links already present in the site.

## Preview and rollback

`npm run dev` provides a local preview; validation artifacts provide the exact static output and manifest. There is no newly created staging Wix site and no claim that a private deployment preview was provisioned.

Do not roll back by force-pushing main or dispatching an arbitrary old SHA. Revert the affected change in a new branch, run checks, open a PR, obtain approval, merge it and deploy that new main commit through the same gate. Preserve the deployment manifest and original baseline for comparison.

If the CLI route is incompatible with the existing site, stop and inspect the error. After separate owner approval, the supported alternative is to publish the reviewed `dist/` files through Wix's connected upload tool to the same site. Before a full replacement, compare the live inventory against the approved baseline/last release and reconcile any out-of-band edits. After switching to CLI releases, do not patch old static snapshots over newer releases.

## Official references consulted on 3 December 2026

- https://wix.com/headless/skill.md
- https://www.wix.com/skills/wix-manage/references/sites/upload-static-site.md
- https://dev.wix.com/docs/go-headless/wix-managed-headless/other-frameworks/the-wix-config-json-file
- https://dev.wix.com/docs/go-headless/wix-managed-headless/other-frameworks/your-own-frontend/deploy-your-own-frontend-with-the-cli
- https://dev.wix.com/docs/wix-cli/cli/command-reference/global-commands/login
- https://dev.wix.com/docs/wix-cli/cli-for-headless/command-reference/project-commands/release
- https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments
- https://docs.github.com/en/rest/deployments/environments

Do not run `npm create @wix/new init`: this repository is already linked to the existing site. Do not create another site as a workaround.
