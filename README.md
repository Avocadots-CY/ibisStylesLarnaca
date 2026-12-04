# ibis Styles Larnaca Finikoudes Beach

The existing hotel's website, preserved from its published Wix frontend on 3 December 2026. This is plain HTML, CSS and JavaScript with hash routes, Wix-hosted media, a Leaflet map and live Wix Forms modules. No framework migration or redesign is included.

- `site/`: all 78 published files, byte-for-byte identical to the captured live site.
- `scripts/`, `tests/`: dependency-free checks, static packaging and production approval checks.
- `.github/workflows/`: main-branch validation.
- `docs/live-baseline.json`: original live file checksums.
- `docs/DISCOVERY.md`: existing setup and validation limitations.
- `docs/DEPLOYMENT.md`: required owner settings, secrets, release and rollback procedure.

## Local work

Use Node 24.22.3 (minimum 24.22.1). There are no npm dependencies.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm test
npm run build
npm run dev
```

Open http://127.0.0.1:4173. The build copies `site/` to `dist/` without transforming the website. `artifacts/release-manifest.json` records its files and commit. Neither command publishes.

All development uses the single `main` branch. Check changes, commit and push to `main`; GitHub validates each push. Pushing does not publish. See the separate production approval procedure in [DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Push live

Code is saved in this GitHub repository; the website is hosted on the existing Wix site. Tell Codex **Push live** when ready. Codex checks the code, commits and pushes it to `main`, verifies the saved commit, then publishes that exact build through the already authenticated Wix connector. Saving to GitHub alone does not publish.

This selected publishing route needs no separate API key. It uses the Wix sign-in already connected to Codex. There is no automatic GitHub webhook or background publisher; an explicit Push live request in Codex performs both steps.

Website code changes must be saved here before publishing. Changes made independently through Wix or another tool do not automatically update GitHub; reconcile them into `site/` before the next release. Wix Forms submissions and other Wix-managed business data remain in Wix.

The website's public client ID and form IDs are intentionally preserved. Credentials must never be committed.

A standalone GitHub Actions publisher is retained only as an inactive example in `docs/examples/`; it would need a separate Wix key if explicitly selected later. No site is created by this repository.
