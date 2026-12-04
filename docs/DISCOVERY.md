> Update — 4 December 2026: GitHub transfer completed using the computer's GitHub sign-in. Both `main` (documentation bootstrap) and `development` (complete website) are now uploaded. The earlier connector write-access failure recorded below is historical. The live Wix site was not changed; production settings and publication remain separate owner actions.

# Discovery — 3 December 2026

## Existing repository

`Avocadots-CY/ibisStylesLarnaca` was public and empty: no commits, branches, package, integrations, GitHub Actions or existing source to reconcile. Metadata reports push/admin permissions, but an actual documentation-only write was rejected with HTTP 403, `Resource not accessible by integration`. This connection's effective write access is therefore unavailable. No remote commit, branch or PR was created. Browser fallback was also unavailable. Administration settings are not exposed by the connector; reported repository permissions alone do not prove those settings were configured.

Because GitHub cannot open a pull request against an unborn branch, the local repository has one documentation-only bootstrap commit on `main`. Website source and pipeline changes are prepared on local `development` for owner review, not merged directly into production. Both branches still need to reach GitHub after write access is repaired.

## Existing Wix model

- Site: `2df3a31b-63cf-4b73-a2b5-175281e909e2`.
- Project/client: `3be39ef7-db9c-45c8-98fd-d7312810f86b` (exported Wix config and browser module agree).
- URL: https://ibis-styles-larnaca-avocadots-1309.wix-site-host.com/
- Published, Editorless, static uploaded frontend; no Astro package, server build or `.wix/build-metadata.json`.
- Export: 78 serving files, 2,486,742 bytes. SHA-256 verification matches every original live file including the PNG.
- The exported generated `wix.config.json` is represented at repository root with the same IDs and only the output folder changed to `./dist`.
- Actual pages live inside the large `site/index.html` SPA and its enhancement scripts; directory HTML files are redirects, not separate source components.
- Pages include home, about, accommodation, Standard and Premium rooms, location, breakfast, spa, F&B Discoveries, Local Products, events and three event types, contact, FAQs, gallery and three legal pages.
- Designs, content, SEO logic, responsive CSS, gallery transitions, hero adjustments, map and favicon are preserved without rewriting.
- Most media is already served from Wix Media/CDN; the existing runtime media map is retained. The local pattern PNG and SVG assets are included.
- Wix Forms modules, visitor client and form identifiers are preserved. Forms fetch runtime schema and submit to Wix. No CRM contacts or submissions were exported. Booking CTAs continue to Accor.
- Installed Wix apps include Forms, Promote SEO, Invoices V2 and Payments. No CMS-backed editorial content was discovered in the frontend; do not claim a CMS integration was added.

## Development and publication model

This task adds source control and validation only. The live site is not migrated or republished during setup. The first owner-approved GitHub CLI release would switch the publication mechanism from static uploads through the Wix connector to Wix CLI releases **on the same site**. It keeps static files and existing authentication; no Astro migration, site creation, OAuth-client creation, business-data change or domain change is required.

The CLI release path is prepared from current official documentation. It cannot be proved end-to-end before a real approved deployment with the owner's Wix credential. If it fails, do not create a replacement site or silently switch methods. The documented connector upload path remains an approval-only fallback.

## Validation boundaries

Checks cover JavaScript syntax (standalone and inline blocks), local script/style/iframe paths, relative module imports, obvious credential patterns, public-file restrictions, fixed Wix target and Wix upload size. The original source has no linter or TypeScript; no fabricated lint/type results are claimed. CSS has not been reformatted or reorganized.

The approval-gate tests exercise rejection of automatic triggers, development branches, stale commits, missing confirmation, unprotected main and missing reviewer protection. Static packaging must preserve the original bytes.

Browser and remote workflow results, when available, are recorded in the PR and handoff. A local static preview cannot prove production-origin Wix Forms or external map/CDN availability. Do not send test enquiries or newsletter signups without an explicit request.

Existing deep-link redirect wrappers, fallback templates and source-level placeholder helper functions are preserved for fidelity. Their presence does not imply they are all displayed. This transfer is not a new content audit or navigation redesign.
