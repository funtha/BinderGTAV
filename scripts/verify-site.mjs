import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(join(root, file), 'utf8');
const config = read('site-config.js');
const js = read('assets/site.js');
const html = read('index.html');
const css = read('assets/site.css');
const readme = read('README.md');
const setup = read('SETUP-RU.txt');

assert.match(config, /githubOwner:\s*"funtha"/);
assert.match(config, /githubRepo:\s*"BinderGTAV"/);
assert.match(config, /installerAssetName:\s*"Binder-Windows-x64-Setup\.exe"/);
assert.match(config, /updateAssetName:\s*"Binder-Windows-x64-Update\.exe"/);
assert.match(js, /releases\/latest/);
assert.match(js, /findReleaseAsset\(release\.assets, config\.installerAssetName\)/);
assert.match(js, /findReleaseAsset\(release\.assets, config\.updateAssetName\)/);
assert.match(js, /downloadMissing/);
assert.match(js, /updateMissing/);
assert.match(js, /faqA5:/);
assert.match(html, /id="setupAssetStatus"/);
assert.match(html, /id="updateAssetStatus"/);
assert.match(html, /rel="canonical" href="https:\/\/funtha\.github\.io\/BinderGTAV\/"/);
assert.match(html, /name="robots" content="index,follow/);
assert.match(html, /application\/ld\+json/);
assert.match(js, /applyLanguage\('en', false\)/);
assert.doesNotMatch(js, /Show the chooser immediately/);
assert.match(html, /data-i18n="faqA5"/);
assert.match(css, /\.asset-status\.available/);
assert.match(readme, /Binder-Windows-x64-Setup\.exe/);
assert.match(readme, /Binder-Windows-x64-Update\.exe/);
assert.match(setup, /Binder-Windows-x64-Setup\.exe/);
assert.match(setup, /Binder-Windows-x64-Update\.exe/);
assert.doesNotMatch(readme + setup, /downloads? the installer in the background/i);

for (const file of ['assets/binder-logo.png', 'assets/site.css', 'assets/site.js', '.nojekyll', 'robots.txt', 'sitemap.xml']) {
  assert.ok(existsSync(join(root, file)), `Missing website asset: ${file}`);
}

// Ensure the only locale dictionaries are English and Ukrainian.
assert.match(js, /const translations = \{\s*en:/);
assert.match(js, /\n    uk:/);
assert.doesNotMatch(js, /\n\s*ru:/);

const sitemap = read('sitemap.xml');
const robots = read('robots.txt');
assert.match(sitemap, /https:\/\/funtha\.github\.io\/BinderGTAV\//);
assert.match(robots, /Sitemap: https:\/\/funtha\.github\.io\/BinderGTAV\/sitemap\.xml/);
console.log('PASS: Binder website release wiring, Setup/Update separation, SEO metadata, sitemap, robots, language dictionaries, and local assets.');
