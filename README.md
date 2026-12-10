# Binder — official website

Bilingual static GitHub Pages site for Binder. This archive is configured for GitHub Pages **Deploy from a branch → main → /(root)**.

## Files

Upload the contents of this folder directly to the repository root: `index.html`, `site-config.js`, `.nojekyll`, and `assets/`.

## GitHub Pages setup

1. Open repository Settings → Pages.
2. Source: Deploy from a branch.
3. Branch: `main`; folder: `/(root)`.
4. Save. GitHub Pages serves the static site continuously after deployment.

## Release source

`site-config.js` points to `funtha/BinderGTAV`. Publish the Windows installer as an asset of each public, non-draft, non-prerelease GitHub Release, using the exact filename `Binder-Windows-x64-Setup.exe`. The website refreshes release metadata automatically. Binder's in-app updater checks the same repository and verifies the GitHub asset SHA-256 digest before downloading. It never installs an update without a separate user action.

Use a unique SemVer release tag (`vX.Y.Z`) that matches the technical app version.
