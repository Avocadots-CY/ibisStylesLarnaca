import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

const root = resolve('site');
const types = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml', '.png':'image/png' };
createServer(async (req,res) => {
  try {
    let filename = resolve(root, '.' + decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if (filename !== root && !filename.startsWith(root+sep)) throw new Error('Invalid path');
    if ((await stat(filename)).isDirectory()) filename = resolve(filename, 'index.html');
    res.setHeader('Content-Type', types[extname(filename)] || 'application/octet-stream');
    res.end(await readFile(filename));
  } catch {
    res.writeHead(404, {'Content-Type':'text/html'});
    try { res.end(await readFile(resolve(root, '404.html'))); }
    catch { res.end('Not found'); }
  }
}).listen(4173,'127.0.0.1',() => console.log('Local preview: http://127.0.0.1:4173'));
