# GitHub code and Wix hosting

The single `main` branch of `Avocadots-CY/ibisStylesLarnaca` holds the website code. Wix hosts the existing site at https://ibis-styles-larnaca-avocadots-1309.wix-site-host.com/.

Site ID: `2df3a31b-63cf-4b73-a2b5-175281e909e2`. Client ID: `3be39ef7-db9c-45c8-98fd-d7312810f86b`.

## Selected workflow: Push live through Codex

No separate Wix API key is required. The Wix connector already authenticates as the connected Wix user. GitHub uses the computer's existing GitHub sign-in.

1. Edit `site/` on `main`. Save, check and push changes to GitHub as usual. This does not publish.
2. When ready, tell Codex **Push live**. This explicitly authorizes publication of the reviewed changes.
3. Codex checks the remote head and live Wix source, reconciles any newer work, runs checks/tests/build, commits and pushes all intended source changes to `main`, then verifies the remote commit matches the packaged source.
4. Codex packages only `dist/` contents into a ZIP with `index.html` at archive root. The full archive includes binaries and exactly matches the committed website source. The build manifest outside `dist/` records the commit and file checksums.
5. Codex passes the archive as an attachment to Wix's `UploadHeadlessWebsiteFiles`, targeting the existing site. When the complete file set is intended, use `replaceAll: true` after reconciling the current live inventory. For a partial update, preserve unrelated files and pass explicit deletions. Never send only fragments of a stylesheet or script.
6. Codex verifies the tool's publication result, compares the hosted files against the release package, checks affected pages, and reports the GitHub commit and Wix URL together. Do not send test Forms enquiries without an explicit request.

Use the upload-static-site recipe and current tool schema for the call. If OpenAI attachment transport fails, stop and repair transport rather than publishing reconstructed or incomplete files. Never create a replacement Wix site.

This is a manual, agent-operated publishing process using two existing authenticated connections. It is not a native Wix/GitHub repository link, automatic webhook, or background GitHub Actions deployment. Choosing Push live here means asking Codex in chat; there is no standalone GitHub Push live button in this selected route.

## Source of truth

GitHub holds the HTML, CSS, JavaScript and checked-in assets. Wix serves the released output and owns Forms submissions and other business data. Independent edits through another Wix tool do not automatically update GitHub: import them into `site/` before the next release.

Serialize releases. Stop if remote source or live Wix files move unexpectedly. Do not overwrite another editor's changes, publish uncommitted source, or claim success after a failed upload. Do not force-push. To roll back, revert on main, check and push the revert, then explicitly request Push live.

`docs/live-baseline.json` remains the immutable original export. Future website edits should intentionally differ from it; do not rewrite it to hide changes.

## Verification on 4 December 2026

- Both existing sign-ins work: the source has been pushed to GitHub and Wix authenticated file reads succeed.
- A ZIP built from the committed GitHub website was successfully transported to the Wix connector and unpacked without publication.
- All 78 package files (2,486,742 bytes) were compared byte for byte with the live Wix archive. All are identical; no missing or extra serving files were found.
- Local checks, 11 optional CI release-guard tests, static build, and GitHub validation pass.
- No live website files were changed during connection setup. The first future changed-file release still needs an explicit Push live request and verification.

## Optional standalone GitHub publishing

`docs/examples/github-actions-publish.yml` is an inactive example, outside `.github/workflows/`. It would require a separate `WIX_API_KEY` in GitHub's protected `production` environment because GitHub's runners do not inherit Codex's Wix sign-in. It is not needed for the selected route. Do not activate it unless the owner explicitly requests publication directly from GitHub.

The `production` environment was configured with required reviewer `AnnaAvocadots`, protected branches only, and no administrator bypass. Main blocks force pushes and deletion while allowing normal single-branch pushes. These settings are retained for the optional route; they do not imply the manual connector uses GitHub environment approvals.

The optional example uses `scripts/release.mjs`, `scripts/deployment-gate.mjs` and their tests. These reject nonmanual events, non-main branches, stale commits and missing approval protections. The pinned CLI and optional key-based route have not been tested end to end on this site.

## References

- https://www.wix.com/skills/wix-manage/references/sites/upload-static-site.md
- https://dev.wix.com/docs/go-headless/wix-managed-headless/other-frameworks/your-own-frontend/upload-a-static-site
- https://dev.wix.com/docs/wix-cli/cli/command-reference/global-commands/login
- https://dev.wix.com/docs/go-headless/authentication/admin/generate-an-api-key
