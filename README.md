# Binder — official website

Bilingual static GitHub Pages site for Binder. Publish this archive directly to the repository root (`main` → `/(root)`).

## Files

Upload the contents of this folder directly to the website repository root: `index.html`, `site-config.js`, `.nojekyll`, and `assets/`.

## GitHub Pages

Open repository **Settings → Pages** and select **Deploy from a branch → main → /(root)**.

## Release assets and update flow

The site reads the latest public, non-draft, non-prerelease GitHub Release from `funtha/BinderGTAV`. Each stable release must use a unique SemVer tag such as `v3.0.6`, matching the technical app version, and include BOTH exact assets:

- `Binder-Windows-x64-Setup.exe` — linked by the website for first installation and deliberate manual repair/reinstall.
- `Binder-Windows-x64-Update.exe` — consumed by the installed Binder app for in-app updates. The website does not launch or link this package.

The website checks that both files are present and shows their availability separately. If Setup is missing, the download button stays unavailable. If Update is missing, the Setup download remains available but the page warns that in-app updates are not ready for that release.

Inside Binder, the app checks the same GitHub Releases repository, downloads the exact Update asset, verifies its SHA-256 digest and embedded version, and waits for the user to choose **Apply update**. Routine in-app updates must not run `Setup.exe`. The updater package is applied by the app's helper process; user data is kept separately from the application executable.

After publishing a new release, the website refreshes its release information automatically (up to the five-minute cache interval). No website redeploy is required for every app version.

## Local preview

Open `index.html` in a browser. GitHub release information requires an internet connection and a public repository.
