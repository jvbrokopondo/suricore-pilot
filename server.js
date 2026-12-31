// Startpunt voor hosting (SiteGround start dit bestand via `npm start`).
// Serveert de statische pilotbestanden uit deze map. Geen afhankelijkheden nodig.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};
const routes = { '/': 'index.html', '/deel': 'deel.html', '/qr': 'deel.html' };

const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = routes[path] ?? path.slice(1);
    file = normalize(file);
    const type = types[extname(file)];
    if (!type || file.startsWith('..') || file.split(/[\\/]/).some((p) => p.startsWith('.'))) {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Niet gevonden');
      return;
    }
    const body = await readFile(join(root, file));
    res.writeHead(200, {
      'content-type': type,
      'cache-control': file.endsWith('.html') ? 'no-cache' : 'public, max-age=86400',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'x-robots-tag': 'noindex',
    });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Niet gevonden');
  }
});

const port = Number(process.env.PORT) || 3000;
server.listen(port, () => console.log(`SuriCore pilot draait op poort ${port}`));
