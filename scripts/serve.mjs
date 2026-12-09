import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderProjects } from './content.mjs';

const dev = process.argv.includes('--dev');
const root = resolve(fileURLToPath(new URL(dev ? '../site/' : '../dist/', import.meta.url)));
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json'};
const port = Number(process.env.PORT || 3000);
const server = createServer(async (req, res) => {
  if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405, {'Allow':'GET, HEAD'}); return res.end();}
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const path = resolve(root, '.' + pathname, pathname.endsWith('/') ? 'index.html' : '');
    if (!path.startsWith(root + sep) && path !== root) {res.writeHead(403); return res.end('Forbidden');}
    if (!(await stat(path)).isFile()) throw new Error('Not a file');
    let body = await readFile(path);
    if (dev && path.endsWith('index.html')) {
      const data = JSON.parse(await readFile(new URL('../data/projects.json', import.meta.url), 'utf8'));
      body = Buffer.from(body.toString().replace('<!-- PROJECTS -->', renderProjects(data.projects)).replaceAll('<!-- PROJECT_COUNT -->', String(data.projects.length)));
    }
    res.writeHead(200, {'Content-Type':types[extname(path)] || 'application/octet-stream','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Cache-Control':'no-cache'});
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'}); res.end('Nothing here yet. Head back to /');}
});
server.listen(port, '0.0.0.0', () => console.log(`Augusto’s corner is ready on http://0.0.0.0:${server.address().port}`));
