/**
 * Automated post-build verifier for both static exports:
 *   - out/          (primary IITK target, prefix /~chaitanyav23/)
 *   - out-ghpages/  (alternative GitHub Pages target, prefix /)
 *
 * Checks routes, internal links, asset existence, URL-prefix integrity,
 * bundle size, zero .preservation leak, zero AI attributions, and zero secrets.
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const EXPECTED_ROUTES = [
  'index.html',
  'projects/index.html',
  'projects/bazaarlens/index.html',
  'projects/finn/index.html',
  'projects/exl-speech-intelligence/index.html',
  'projects/convofuse/index.html',
  'projects/vitaleye/index.html',
  'projects/tbl-jhtdb/index.html',
  'projects/padfoot/index.html',
  'projects/bodycam-escalation-demo/index.html',
  'projects/campus-duo/index.html',
  'research/index.html',
  'experience/index.html',
  'about/index.html',
  'contact/index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
];

const FORBIDDEN_PATTERNS = [
  { name: 'AI attribution (Claude)', re: /\bClaude\b/i },
  { name: 'AI attribution (Anthropic)', re: /\bAnthropic\b/i },
  { name: 'AI attribution (OpenAI)', re: /\bOpenAI\b/i },
  { name: 'Co-Authored-By trailer', re: /Co-Authored-By/i },
  { name: 'Google API key pattern', re: /AIza[0-9A-Za-z_-]{20,}/ },
  { name: 'HF token pattern', re: /hf_[A-Za-z0-9]{20,}/ },
  { name: 'AWS key pattern', re: /AKIA[0-9A-Z]{16}/ },
  { name: 'Private key block', re: /BEGIN .*PRIVATE KEY/ },
];

async function walkFiles(dir) {
  const out = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walkFiles(full)));
    else out.push(full);
  }
  return out;
}

let failures = 0;
function fail(msg) {
  console.error(`FAIL: ${msg}`);
  failures++;
}

async function verifyTarget(label, dirName, prefix) {
  const dir = join(root, dirName);
  const exists = await stat(dir).then(() => true).catch(() => false);
  if (!exists) {
    fail(`${label}: export directory ${dirName}/ does not exist`);
    return;
  }

  console.log(`\n=== Verifying ${label} (${dirName}/, prefix="${prefix || '/'}") ===`);

  // 1. Expected routes
  for (const r of EXPECTED_ROUTES) {
    const ok = await stat(join(dir, r)).then((s) => s.isFile()).catch(() => false);
    if (!ok) fail(`${label}: missing ${r}`);
  }

  // 2. Ensure .preservation never leaked
  const files = await walkFiles(dir);
  let totalBytes = 0;
  for (const f of files) {
    const st = await stat(f);
    totalBytes += st.size;
    if (f.includes('.preservation')) fail(`${label}: .preservation leaked into ${f}`);
  }
  console.log(`Files: ${files.length} | Total size: ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);

  // 3. Check URL prefix integrity in HTML files & local asset resolution
  const htmlFiles = files.filter((f) => f.endsWith('.html'));
  let checkedAssets = 0;
  let checkedLinks = 0;

  for (const hf of htmlFiles) {
    const html = await readFile(hf, 'utf8');

    if (prefix === '' && html.includes('/~chaitanyav23/')) {
      fail(`${label}: found IITK prefix leak in ${hf}`);
    }

    // Check href/src local paths
    for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)"/g)) {
      const urlPath = m[1];
      if (urlPath.startsWith('//')) continue;

      if (prefix && !urlPath.startsWith(`${prefix}/`) && urlPath !== prefix) {
        fail(`${label}: unprefixed root-relative URL "${urlPath}" in ${hf}`);
        continue;
      }

      const rel = decodeURIComponent(prefix ? urlPath.slice(prefix.length) : urlPath);
      const diskPath = rel === '' || rel === '/' ? join(dir, 'index.html') : join(dir, rel.replace(/^\//, ''));

      let ok = await stat(diskPath).then((s) => s.isFile()).catch(() => false);
      if (!ok) {
        ok = await stat(join(diskPath, 'index.html')).then((s) => s.isFile()).catch(() => false);
      }
      if (!ok) {
        fail(`${label}: broken local reference "${urlPath}" in ${hf}`);
      }
      if (/\.(svg|png|jpg|jpeg|webp|css|js|woff2|ico)$/i.test(urlPath)) checkedAssets++;
      else checkedLinks++;
    }

    // Privacy / forbidden pattern scan
    for (const pat of FORBIDDEN_PATTERNS) {
      if (pat.re.test(html)) {
        fail(`${label}: ${pat.name} found in ${hf}`);
      }
    }
  }

  console.log(`Checked ${htmlFiles.length} HTML files | ${checkedAssets} asset refs | ${checkedLinks} route refs`);

  // Check robots.txt & sitemap.xml target URL
  const sitemap = await readFile(join(dir, 'sitemap.xml'), 'utf8');
  const expectedDomain = prefix ? 'https://home.iitk.ac.in/~chaitanyav23/' : 'https://chaitanyav23.github.io/';
  if (!sitemap.includes(expectedDomain)) {
    fail(`${label}: sitemap.xml missing expected domain ${expectedDomain}`);
  }
}

// Also scan src/ for forbidden patterns
console.log('=== Scanning src/ for forbidden strings & secrets ===');
const srcFiles = await walkFiles(join(root, 'src'));
for (const sf of srcFiles) {
  if (!/\.(ts|tsx|css|mjs|js|md)$/i.test(sf)) continue;
  const text = await readFile(sf, 'utf8');
  for (const pat of FORBIDDEN_PATTERNS) {
    if (pat.re.test(text)) {
      fail(`src/: ${pat.name} found in ${sf}`);
    }
  }
}
console.log(`Scanned ${srcFiles.length} source files.`);

await verifyTarget('IITK Primary', 'out', '/~chaitanyav23');
await verifyTarget('GitHub Pages Alt', 'out-ghpages', '');

if (failures > 0) {
  console.error(`\nVerification FAILED with ${failures} issue(s).`);
  process.exit(1);
}
console.log('\nVerification PASSED — 0 failures across src/, out/, and out-ghpages/.');
