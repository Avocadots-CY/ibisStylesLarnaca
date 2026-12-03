# ibis Styles Larnaca

The existing website is in `site/`. Preserve its design, copy, responsive behavior, galleries, SEO, map and Wix Forms integration. Do not replace it with a new scaffold.

Use the existing Wix site `2df3a31b-63cf-4b73-a2b5-175281e909e2` and client `3be39ef7-db9c-45c8-98fd-d7312810f86b`. Do not create a site, OAuth client or frontend. IDs and form IDs in browser source are public identifiers, not credentials.

Work on `development` or a `codex/*` branch. Run `npm run check`, `npm test` and `npm run build`. Review diffs, then commit and open a PR to `main`. Never force-push or overwrite unrelated work.

Do not merge into `main`, run `wix release`, upload/patch Wix files, or trigger the production workflow without the owner's explicit approval. A request to change the website authorizes preparing and reviewing the change, not publication. This supersedes the earlier chat's direct-publication convention.

No credentials in source or logs. `WIX_API_KEY` belongs only in GitHub's protected `production` environment. Do not ask for it in chat.

`docs/live-baseline.json` is the immutable original export. Do not update it to hide changes. `npm run check:baseline` is for the initial transfer only; normal future changes intentionally differ.

Use current official Wix documentation for Wix commands. This is a static upload, not an Astro build. Do not run project creation or init commands. The first approved CLI release changes the publication mechanism on the existing site; read `docs/DEPLOYMENT.md` first. Afterwards keep one publication path and reconcile any out-of-band Wix edits before a release.
