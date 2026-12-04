# ibis Styles Larnaca Finikoudes Beach

The existing hotel's website, preserved from its published Wix frontend on 3 December 2026. This is plain HTML, CSS and JavaScript with hash routes, Wix-hosted media, a Leaflet map and live Wix Forms modules. No framework migration or redesign is included.

- `site/`: all 78 published files, byte-for-byte identical to the captured live site.
- `scripts/`, `tests/`: dependency-free checks, static packaging and production approval checks.
- `.github/workflows/`: main-branch validation and separately approved publication.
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

Code is saved in this GitHub repository; the website is hosted on the existing Wix site. Open **Actions → Push live to Wix → Run workflow**, select `main`, tick **Publish the latest saved main version to the live Wix website**, then approve the pending production deployment. Leave the checkbox unticked to check the publishing setup without changing the live site.

One-time setup: add the Wix publishing API key as `WIX_API_KEY` in the GitHub `production` environment secrets. The workflow cannot publish until this credential is present. The GitHub environment reviewer is `AnnaAvocadots`, the account connected during setup.

Website code changes must be saved here before publishing. Changes made independently through Wix or another tool do not automatically update GitHub; reconcile them into `site/` before the next release. Wix Forms submissions and other Wix-managed business data remain in Wix.

The website's public client ID and form IDs are intentionally preserved. Credentials must never be committed. Add the Wix publishing key only to the protected GitHub production environment.

Until the production reviewer, branch protections and secret are configured, production deployment fails closed. No site is created by this repository.
