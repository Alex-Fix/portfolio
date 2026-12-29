// Serves dist/site with the headers from _headers, so tests run under the real policy.
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = resolve('dist/site');
const port = Number(process.env.PORT ?? 4350);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};
// Rules as Cloudflare reads them: a path line (with at most one `*`), then its indented headers.
const rules = [];
for (const line of readFileSync(join(root, '_headers'), 'utf8').split('\n')) {
  if (!line.trim() || line.startsWith('#')) continue;
  if (!line.startsWith(' ')) {
    const [start, end] = line.trim().split('*');
    rules.push({ start, end, headers: {} });
    continue;
  }
  const colon = line.indexOf(':');
  rules.at(-1).headers[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
}

function headersFor(path) {
  const matching = rules.filter(({ start, end }) =>
    end === undefined ? path === start : path.startsWith(start) && path.endsWith(end),
  );
  return Object.assign({}, ...matching.map((rule) => rule.headers));
}

createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  const file = join(root, path.endsWith('/') ? `${path}index.html` : path);
  if (!file.startsWith(root + sep)) {
    response.writeHead(403).end();
    return;
  }
  try {
    const body = await readFile(file);
    const type = types[extname(file)] ?? 'application/octet-stream';
    // Compressed like the real host does it, so that speed is measured fairly.
    const gzip =
      /^(text|application\/xml|image\/svg)/.test(type) &&
      /\bgzip\b/.test(request.headers['accept-encoding'] ?? '');
    response.writeHead(200, {
      ...headersFor(path),
      'Content-Type': type,
      ...(gzip && { 'Content-Encoding': 'gzip' }),
    });
    response.end(gzip ? gzipSync(body) : body);
  } catch {
    response.writeHead(404, { ...headersFor(path), 'Content-Type': types['.html'] });
    response.end(await readFile(join(root, '404.html')));
  }
}).listen(port, '127.0.0.1');
