/*
 * Binder website configuration.
 * Set these to the PUBLIC GitHub repository where Binder app Releases are published.
 * The website repository itself can be different.
 */
window.BINDER_CONFIG = Object.freeze({
  githubOwner: "funtha",
  githubRepo: "BinderGTAV",
  // Exact filename produced by BUILD-WINDOWS.bat and attached to each stable Release.
  installerAssetName: "Binder-Windows-x64-Setup.exe",
  // Optional: custom URL to support or GitHub Discussions.
  supportUrl: ""
});
