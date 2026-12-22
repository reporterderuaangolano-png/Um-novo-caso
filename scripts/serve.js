const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..', 'src');
const port = Number(process.env.PORT || 3000);
const types = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
http.createServer((req, res) => {
  const pathname = decodeURIComponent((req.url || '/').split('?')[0]);
  const project = path.resolve(__dirname, '..');
  const file = pathname === '/' ? path.join(root, 'index.html') : pathname.startsWith('/assets/') ? path.join(project, 'public', pathname.replace(/^\/assets\//, 'assets/')) : path.join(project, pathname.replace(/^\/+/, ''));
  if (!file.startsWith(path.resolve(__dirname, '..'))) { res.writeHead(403).end('Forbidden'); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, '0.0.0.0', () => console.log(`DETECTIVE disponível em http://localhost:${port}`));
