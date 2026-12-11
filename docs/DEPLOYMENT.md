# GitHub code and Wix hosting

## Crawlable pages and local checks — 8 December 2026

The root `site/index.html` supplies the shared page shell and homepage source. `site/site-app.js` holds the page definitions and renderer. `site/site-routes.js` maps the existing URLs and legacy hash links. Inner `index.html` documents are generated full pages, with their own content and metadata; they must not be changed back to redirect stubs.

`site/mobile-polish.css` and `site/mobile-polish.js` hold the mobile slogan-card sizing, hero spacing, tap-to-reveal room details, gallery labels and footer layout. `python scripts/verify-mobile.py` checks all 19 routes at 320, 390 and 820 pixels and verifies restoration of the desktop room links and gallery labels. The interface labels “Tap for details” and “Hide details” were added with the owner's mobile feedback on 9 December 2026; hotel editorial copy was preserved.

Mobile body paragraphs use 16px text. Heroes and booking cards grow with their content, including short landscape screens. `python scripts/audit-mobile-fit.py` checks visible text against clipping ancestors, card boundaries and viewport edges across all 19 routes at 320×568, 390×844, 640×360 and 820×1180, with FAQs and room details opened. It excludes intentionally hidden accessibility text and decorative elements. The map's hidden iframe must remain `display: none` so the privacy placeholder fits in its container. These rules apply only up to the 850px breakpoint.

Mobile mosaics, including the separate `round-two-mosaic` sweets variant, stack in normal flex flow with full-width copy. Pink mosaic panels are square; the other brand panels retain their shared dimensions. FAQ actions move below their accordions on mobile and restore to their original heading on desktop. `python scripts/verify-mobile-sections.py` checks the affected pages at 320, 390 and 820 pixels, saves temporary section screenshots, and validates sweets/handmade separation, comparison-cell boundaries, compact footer cells, the Contact/email menu row and left-aligned menu socials. Focus outlines are removed only from the programmatically focused main region and noninteractive sections; controls keep their focus indicators.

Comparison words wrap at spaces without automatic hyphenation or word splitting; comparison data uses compact 14px type on screens up to 360px. Footer cell titles share a row with their icons; footer menu title gaps are 12px and menu row gaps 48px. Contact aligns with the burger menu's second navigation column. Home room-card view metadata is hidden until details are expanded, and mobile room names use 30px type. The mobile browser checks cover these rules and full-word geometry.

After changing shared page content, scripts, or the root shell, start the local preview with `node scripts/serve.mjs`, then run `python scripts/refresh-pages.py`. This requires Python Playwright and its installed Chromium browser. It regenerates the inner documents and branded `404.html` from the local preview. Run `python scripts/verify-browser.py` for direct-page, responsive, gallery, and map-choice regression checks. Then run the normal check, tests, and build commands. Commit the regenerated documents together with their source changes.

Canonicals currently use the existing Wix host. Replace that origin in `scripts/refresh-pages.py` and `site/qc-fixes.js` and regenerate pages when the final domain is confirmed. `hotel-map.html` is a noindex utility document. The human-readable sitemap remains a separate static page.

The custom 404 document works with the local preview server. Wix's response for an arbitrary missing URL still needs verification after an approved publication; a static 404 file alone does not establish that the managed host will use it with a 404 status.

Privacy controls store the visitor's external-map choice for 180 days and gate the map iframe. They cover that optional map, not unknown future tracking integrations. Any future analytics or advertising must be explicitly connected to the preference system before loading. Existing legal policies remain unapproved drafts. Final domain, additional languages and any agreed studio credit still need the owner's instructions. Live form delivery remains unverified; browser regression checks do not submit enquiries.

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

Gallery main images open a shared native dialog using gallery-viewer.js and gallery-viewer.css. The viewer uses full-size image sources, a blurred backdrop, keyboard arrows, touch navigation, Escape/close controls and focus restoration. Run scripts/verify-gallery-viewer.py against the local preview to check all gallery pages at desktop and phone widths, along with uppercase CONTACT and both address links.

Mobile navigation records the history entry scroll position plus its section offset, and restores it on Back/Forward using navigation-state.js. The mobile menu uses normal vertical flow for contact details, socials and booking, with a scrollable viewport; headings stay at least as large as links and narrow phones use one navigation column. verify-mobile-navigation.py checks history return and menu collisions in portrait and landscape. verify-mobile-followup.py checks the compact named dining gallery, footer rhythm, square Location card and zoom button placement.

Reconciled independent Wix edits on 10 December: retained the 8325 balcony hero/preload URL and dining keyboard orientation support. The independently added footer/menu/card/gallery mobile rules are implemented by the consolidated mobile changes in this release; the compact named-thumbnail dining gallery replaces the temporary horizontal name strip on phones.

Mobile menu refinement: viewport-height grid starts navigation at the same top inset as the close button, reserves space below that control, and places socials and booking together in the bottom row. Compact phone typography and a four-column landscape layout fit the tested viewports without scrolling. verify-menu-viewport.py checks eight viewport sizes for fit and collisions. Room details animate min-height for expansion/collapse, with reduced-motion opt-out.

Mobile menu follow-up restores aligned top navigation groups below the close-control row, retaining the current type sizes and increasing link spacing (12px on taller phones; 5px in compact layouts). This supersedes the earlier staggered top-group layout. Eight viewport fit checks remain passing.

menu-spacing.js measures available mobile menu height after opening, font loading and viewport resizing, then distributes spare space consistently into link margins and contact-row gaps. It retains existing font sizes, aligned columns and bottom controls, leaving only a 2px rounding allowance below the contact cell. Viewport tests check fit, collisions and remaining space.

Short-screen mobile menus now retain 44px minimum touch targets. The content track uses min-content sizing so bottom actions follow the complete menu, enabling vertical scrolling only when its minimum comfortable height exceeds the viewport. Adaptive spacing adds gaps only when the menu fits. The viewport checks now validate conditional scrolling, tap sizes and reachable booking controls, including the reported short-screen dimensions.

Room naming update: all public copy, headings, gallery labels, navigation, image descriptions and SEO now use Superior Room. Existing room route and asset identifiers remain compatible. Category photos use an absolute cover image in their fixed photo frame, avoiding intrinsic CSS grid sizing and image-height collapse. verify-room-cards.py checks both card sets across nine widths and verifies the naming on every route. Imported the independent live mobile menu spacing additions before this release.

Accommodation category cards now use two equal flexible rows, so each photo frame is at least as tall as the details panel beneath it. The photo retains full cover positioning. The existing room-card audit checks this relationship on phones, tablets and desktop widths.
