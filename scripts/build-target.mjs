/**
 * Builds static export for either:
 *   - iitk    -> https://home.iitk.ac.in/~chaitanyav23/  (output: out/)
 *   - ghpages -> https://chaitanyav23.github.io/          (output: out-ghpages/)
 *
 * Also writes target-specific robots.txt, sitemap.xml, and .nojekyll (ghpages).
 */
import { spawn } from 'node:child_process';
import { cp, mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const target = process.argv[2] || 'iitk';

if (!['iitk', 'ghpages'].includes(target)) {
  console.error('Usage: node scripts/build-target.mjs <iitk|ghpages>');
  process.exit(1);
}

const isIitk = target === 'iitk';
const basePath = isIitk ? '/~chaitanyav23' : '';
const siteUrl = isIitk
  ? 'https://home.iitk.ac.in/~chaitanyav23'
  : 'https://chaitanyav23.github.io';
const finalDir = join(root, isIitk ? 'out' : 'out-ghpages');
const nextOutDir = join(root, 'out');
const nextCacheDir = join(root, '.next');

// Remove previous build artifacts strictly inside project root
await rm(nextCacheDir, { recursive: true, force: true });
await rm(nextOutDir, { recursive: true, force: true });
if (!isIitk) {
  await rm(finalDir, { recursive: true, force: true });
}

console.log(`\n[build-target] Building target="${target}" basePath="${basePath || '/'}" siteUrl="${siteUrl}"`);

const nextBin = join(root, 'node_modules', 'next', 'dist', 'bin', 'next');
await new Promise((resolve, reject) => {
  const child = spawn(process.execPath, [nextBin, 'build'], {
    cwd: root,
    env: {
      ...process.env,
      NEXT_TELEMETRY_DISABLED: '1',
      DEPLOY_TARGET: target,
      NEXT_PUBLIC_BASE_PATH: basePath,
      NEXT_PUBLIC_SITE_URL: siteUrl,
    },
    stdio: 'inherit',
  });
  child.on('exit', (code) =>
    code === 0 ? resolve() : reject(new Error(`next build exited with code ${code}`)),
  );
});

// Move export for ghpages to out-ghpages/ so out/ stays reserved for primary IITK target
if (!isIitk) {
  await mkdir(finalDir, { recursive: true });
  await cp(nextOutDir, finalDir, { recursive: true });
  await rm(nextOutDir, { recursive: true, force: true });
  await writeFile(join(finalDir, '.nojekyll'), '');
}

// Generate target-specific robots.txt and sitemap.xml
const routes = [];
async function walk(dir, prefix = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '_next' || entry.name === 'diagrams' || entry.name === 'images') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(full, `${prefix}${entry.name}/`);
    } else if (entry.name === 'index.html') {
      routes.push(prefix);
    }
  }
}
await walk(finalDir);
routes.sort();

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${siteUrl}/${r}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

await writeFile(join(finalDir, 'sitemap.xml'), sitemap, 'utf8');
await writeFile(join(finalDir, 'robots.txt'), robots, 'utf8');

console.log(`[build-target] Exported ${routes.length} routes to ${finalDir}`);
