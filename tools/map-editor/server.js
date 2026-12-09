// Tiny local server for the world map editor.
// Serves the editor page and reads/writes data/world/world_map.json.
// Run: node tools/map-editor/server.js   then open http://localhost:5178
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5178;
const ROOT = path.resolve(__dirname, '..', '..');
const DATA_FILE = path.join(ROOT, 'data', 'world', 'world_map.json');
const PAGE = path.join(__dirname, 'index.html');

http.createServer((req, res) => {
  if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    return fs.createReadStream(PAGE).pipe(res);
  }
  if (req.method === 'GET' && req.url === '/data') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    return fs.createReadStream(DATA_FILE).pipe(res);
  }
  if (req.method === 'POST' && req.url === '/save') {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 5e6) req.destroy(); });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        fs.writeFileSync(DATA_FILE, JSON.stringify(parsed, null, 2) + '\n');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('{"ok":true}');
        console.log('Saved', new Date().toLocaleTimeString());
      } catch (e) {
        res.writeHead(400); res.end(String(e));
      }
    });
    return;
  }
  res.writeHead(404); res.end('Not found');
}).listen(PORT, '127.0.0.1', () => console.log(`Map editor on http://localhost:${PORT}`));
