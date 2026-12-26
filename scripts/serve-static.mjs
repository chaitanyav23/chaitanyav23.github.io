/**
 * Zero-dependency Node static server for local URL-prefix testing.
 *   node scripts/serve-static.mjs iitk     -> serves out/ at /~chaitanyav23/
 *   node scripts/serve-static.mjs ghpages  -> serves out-ghpages/ at /
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const target = process.argv[2] || 'iitk';
const port = Number(process.env.PORT || (target === 'iitk' ? 4173 : 4174));

const isIitk = target === 'iitk';
const baseDir = join(root, isIitk ? 'out' : 'out-ghpages');
const prefix = isIitk ? '/~chaitanyav23' : '';

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
};

const server = createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://127.0.0.1:${port}`);
    let pathname = decodeURIComponent(reqUrl.pathname);

    if (isIitk) {
      if (pathname === '/' || pathname === prefix) {
        res.writeHead(302, { Location: `${prefix}/` });
        res.end();
        return;
      }
      if (!pathname.startsWith(`${prefix}/`)) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Not under ${prefix}/`);
        return;
      }
      pathname = pathname.slice(prefix.length);
    }

    let safePath = normalize(pathname).replace(/^(\.\.[/\\])+/, '');
    let filePath = join(baseDir, safePath);

    let info;
    try {
      info = await stat(filePath);
    } catch {
      info = null;
    }

    if (info && info.isDirectory()) {
      filePath = join(filePath, 'index.html');
      info = await stat(filePath).catch(() => null);
    }

    if (!info || !info.isFile()) {
      const notFound = join(baseDir, '404.html');
      const body = await readFile(notFound).catch(() => Buffer.from('404 Not Found'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(body);
      return;
    }

    const data = await readFile(filePath);
    const ext = extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': mimeTypes[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    res.end(data);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(String(err));
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving ${target} (${baseDir}) at http://127.0.0.1:${port}${prefix}/`);
});
