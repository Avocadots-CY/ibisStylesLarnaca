# GitHub code and Wix hosting

All website development uses the single `main` branch of `Avocadots-CY/ibisStylesLarnaca`. Wix hosts the existing website at https://ibis-styles-larnaca-avocadots-1309.wix-site-host.com/.

Site ID: `2df3a31b-63cf-4b73-a2b5-175281e909e2`. Client ID: `3be39ef7-db9c-45c8-98fd-d7312810f86b`.

## One-time credential setup

The production environment and main-branch protection were configured on 4 December 2026. Main accepts normal development pushes, blocks force pushes and deletion, and does not require another branch. The production environment allows protected branches only, requires approval by the connected account `AnnaAvocadots`, and disables administrator bypass. Self-review is allowed so the same owner can request and approve a release.

The remaining credential is a Wix API key:

1. Open https://manage.wix.com/account/api-keys and create or select a key scoped to ibis Styles Larnaca with the permissions needed to publish this project. Use the narrowest site access and permissions Wix offers for this operation.
2. Open https://github.com/Avocadots-CY/ibisStylesLarnaca/settings/environments and select `production`.
3. Add an environment secret named `WIX_API_KEY` containing that key. Do not put the key in chat, repository files, frontend code or logs.

The Wix connector's sign-in does not supply a reusable credential to GitHub Actions. Secret names and protection settings can be checked without reading secret values. The workflow checks for the key before installing or releasing anything.

## Save changes

Edit `site/`, run the project checks, review the diff, then commit and push to `main`. Every push runs `Validate website`, including syntax/resource checks, production-gate tests and static packaging. The build preserves the website bytes and stores a review artifact. Saving to GitHub does not publish.

## Push live

1. Open https://github.com/Avocadots-CY/ibisStylesLarnaca/actions/workflows/deploy-production.yml.
2. Click **Run workflow** and select `main`.
3. Tick **Publish the latest saved main version to the live Wix website**, then click **Run workflow**. Leave it unticked for a settings-only check that cannot publish.
4. Open the run, review the commit and approve the pending `production` deployment using `AnnaAvocadots`.
5. The workflow checks and builds that exact saved commit, checks the Wix credential and approval settings, then releases `dist/` to the existing Wix site using the pinned Wix CLI.
6. Wait for success, then verify the affected live pages and Forms. Do not submit test enquiries without an explicit request. A failed workflow is not a successful publication.

The workflow chooses the dispatch commit automatically; no copying of commit IDs is needed. It rejects a release if main moves while approval is pending. Re-run Push live to publish the newer version. Only a manual dispatch from main can publish; push and pull-request events cannot trigger production.

An instruction to edit or save the website does not authorize publication. An explicit Push live request authorizes requesting the workflow; the configured GitHub production approval remains the final release step.

## Source of truth and synchronization

GitHub is the source of truth for HTML, CSS, JavaScript and checked-in assets. Wix serves the released output and continues to own Forms submissions and other business data. This is GitHub-to-Wix publication, not two-way synchronization with a visual Wix editor.

Do not independently patch the live frontend and then overwrite it from an older checkout. If another tool changes the live code, first import and review those changes in `site/`. Before the first CLI release, compare the live file inventory with the original export or latest approved source. The immutable `docs/live-baseline.json` remains the original 3 December export.

## Credential and build boundaries

- `WIX_API_KEY`: protected GitHub `production` environment secret, available only after approval.
- `GH_TOKEN`: GitHub's automatic workflow token, used to read production protections.
- `RELEASE_SHA`: immutable workflow commit, matched against the current main commit and build manifest.
- `RELEASE_CONFIRMATION`: the exact workflow commit confirmation used by the deployment guard; only the explicit publish checkbox enables the publishing job.

The pinned CLI is `@wix/cli@1.1.258`; Node is 24.22.3. Static build output is declared by `site.outputDirectory` in `wix.config.json`. No Astro conversion, replacement site, OAuth client, or GitHub Pages hosting is involved.

## Rollback and verification limits

Revert the affected change on main, check it, commit and push, then use Push live to publish the new revert commit. Do not force-push or dispatch an arbitrary old commit.

Until `WIX_API_KEY` is added and the first approved release succeeds, the publishing path is configured but not proven end to end. A settings-only run verifies GitHub's protections; it does not authenticate to Wix or release a website. If the Wix CLI rejects this existing site, inspect the error and fix the supported release path rather than creating another site or silently changing deployment methods.

## Official references checked on 4 December 2026

- https://dev.wix.com/docs/go-headless/wix-managed-headless/other-frameworks/build-and-deploy-with-the-cli
- https://dev.wix.com/docs/wix-cli/cli/command-reference/global-commands/login
- https://dev.wix.com/docs/wix-cli/cli-for-headless/command-reference/project-commands/release
- https://dev.wix.com/docs/go-headless/authentication/admin/generate-an-api-key
- https://docs.github.com/en/rest/deployments/environments
- https://docs.github.com/en/rest/branches/branch-protection
