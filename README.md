# Binder — official website

Bilingual static GitHub Pages site for Binder. Publish this archive directly to the repository root (`main` → `/(root)`).

## Search engines (Google Search Console)

The site includes a canonical URL, index/follow robots metadata, Open Graph/Twitter metadata, `SoftwareApplication` structured data, `robots.txt`, and a one-page `sitemap.xml`. The first-visit language chooser no longer blocks the page: English content is visible by default, the language picker remains available in the header, and the IP-based country lookup only highlights a suggested language. It does not redirect visitors or automatically switch languages.

After publishing the files to GitHub Pages:

1. Open Google Search Console and select the verified URL-prefix property `https://funtha.github.io/BinderGTAV/`.
2. Open **Sitemaps** and submit `sitemap.xml`. The full sitemap URL is `https://funtha.github.io/BinderGTAV/sitemap.xml`.
3. Use **URL inspection** for `https://funtha.github.io/BinderGTAV/` and select **Request indexing**.
4. Check the Pages/Indexing report later for crawl or indexing issues. Submission is a request, not a guarantee or instant inclusion in Google results.

Do not add `www` or an `http` version for this GitHub Pages project URL. A domain property for `github.io` is not necessary if the verified URL-prefix property already covers this exact site.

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
