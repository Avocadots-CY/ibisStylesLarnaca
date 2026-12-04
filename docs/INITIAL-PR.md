## Preserve the existing website and introduce reviewed releases

The repository was empty while the current frontend existed only on Wix hosting. This imports all 78 published files unchanged under `site/`, preserving the existing design, page content, gallery behavior, responsive styles, SEO logic, map, favicon, Wix-hosted media and Wix Forms integration.

Adds dependency-free source checks, static packaging, a checksum baseline, a local preview server and GitHub Actions validation. The separate production workflow only runs when manually requested from main for an explicitly confirmed commit, verifies branch/environment protections, and requires the configured production reviewer before using `WIX_API_KEY` to release to the existing Wix site. No new site or client is created. Merging this PR does not publish.

## Validation

All 78 original file checksums match. Website JavaScript syntax (31 blocks), local resource/import checks, obvious credential patterns, fixed Wix target, build size and static packaging pass. All 11 approval-gate tests pass. Checks ran directly with Node 24.22.3 because npm is unavailable in this environment; the project has no package dependencies. GitHub Actions and Wix CLI publication still require an actual run after permissions, protections and the environment secret are configured. No claim is made that production Forms were submitted or that a deployment was tested.

## Before publication

Configure main's required PR/check/approval rules, the production environment's owner reviewer and protected-branch restriction, and its `WIX_API_KEY` secret. Follow `docs/DEPLOYMENT.md`; do not trigger publication without separate owner approval. The first approved CLI release switches the publication mechanism on the same existing Wix site. Verify live pages and Forms afterwards and retain one publication path.
