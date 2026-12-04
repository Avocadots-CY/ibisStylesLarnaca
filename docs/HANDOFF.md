> Update — 4 December 2026: GitHub transfer completed using the computer's GitHub sign-in. Both `main` (documentation bootstrap) and `development` (complete website) are now uploaded. The earlier connector write-access failure recorded below is historical. The live Wix site was not changed; production settings and publication remain separate owner actions.

# Setup status — 3 December 2026

## Completed locally

- Exported every serving file from the existing Wix site and verified all 78 SHA-256 checksums, including its PNG asset.
- Preserved the current design, page content, scripts, media links, map, favicon and Wix Forms integration without changing site bytes.
- Prepared a local Git repository with a documentation-only `main` bootstrap and the full source/pipeline on `development`; configured `origin` as `https://github.com/Avocadots-CY/ibisStylesLarnaca.git`.
- Added dependency-free validation, deterministic static packaging, a local preview server, original live manifest, deployment approval checks and 11 passing gate tests.
- Prepared GitHub Actions for validation and manual production publication. Production requires protected main, an exact commit confirmation and a configured production reviewer; missing protections stop publication.
- Preserved Wix site/client IDs. Only the root config's output folder changes to `./dist`.
- Documented the verified Wix CLI login/release method and the separate approval-only connector fallback.

## Blocked externally

The repository is readable but GitHub rejected the first documentation-only write with HTTP 403, `Resource not accessible by integration`. This contradicts the metadata's reported push permission, so effective write access is unavailable. The browser fallback was not approved to use Chrome. No remote commits, branches, PRs, approval rules or environment secrets have been created. No production workflow was triggered. The live Wix site was not changed.

Repair the GitHub connection's access to this repository, including Contents write and Workflows write for workflow files. Repository administration access is separately needed to configure main protection and required deployment reviewers. Never paste an API key in chat.

## Checks actually run

- All 78 files match the original live export byte for byte.
- Syntax of all 31 website JavaScript blocks passes, including inline scripts.
- Local scripts/styles/iframe resources, relative JS imports, obvious secret patterns, size limit and fixed Wix target checks pass.
- Syntax of the repository's scripts and tests passes.
- All 11 production gate unit tests pass.
- Static build succeeds: 78 files, 2,486,742 bytes. Source and output files are identical; the commit manifest sits outside the public output.
- Newly added tooling and documentation pass Git's whitespace check. Existing website whitespace/line endings were preserved to retain exact live bytes rather than reformatted during import.

`npm` is unavailable in this execution environment. The package has no dependencies; its exact script bodies were executed directly with Node 24.22.3. The npm lockfile describes the dependency-free package. `npm ci`, the GitHub-hosted workflows and Wix CLI login/release have not been executed here. No lint or TypeScript configuration exists in the original site, and none is claimed. This task does not re-audit all existing visual behavior or submit test forms. Layouts and integrations are preserved by exact file identity; production-origin behavior must be smoke-tested after the first approved release.

## Resume after access is available

Use the already prepared local repository. Inspect the remote before pushing: it was empty when this work began, but may have changed. If newer work exists, reconcile it instead of overwriting it.

For a remote that is still empty:

```sh
git push -u origin main
git push -u origin development
```

The `main` push above contains only the bootstrap README. Do not merge the website/pipeline into main without owner approval. Create a PR from `development` to `main`, titled **Preserve existing Wix frontend and add approved deployment workflow**. Use `docs/INITIAL-PR.md` as its body. The GitHub connection or ordinary Git can do this after permissions are fixed.

Configure the owner controls in `docs/DEPLOYMENT.md`. Add `WIX_API_KEY` only under the protected `production` environment. Review the initial PR and GitHub validation result before merging. Do not run the manual production workflow until the owner explicitly approves publishing the selected main commit.

## Files changed

All existing website files are imported unchanged under `site/`. New repository files are the root package/lock/config/agent/readme files, `.github/` workflows and PR template, `scripts/`, `tests/` and `docs/`. Build output and release-manifest artifacts are ignored by Git. No private forms submissions, account data, keys, local skill files or transport files are included.
