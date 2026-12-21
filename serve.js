/* Zero-dependency static server for the Volta prototype.
   Run: node serve.js   then open http://localhost:8080 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const port = process.env.PORT || 8080;
const types = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.svg':'image/svg+xml',
  '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp',
  '.woff2':'font/woff2', '.json':'application/json'
};

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let file = path.join(root, url === '/' ? 'index.html' : url);
  if (!file.startsWith(root)) { res.writeHead(403).end('Forbidden'); return; }
  fs.stat(file, (err, st) => {
    if (err || st.isDirectory()) {
      file = path.join(root, '404.html');
      fs.readFile(file, (e, data) => {
        if (e) { res.writeHead(404).end('Not found'); return; }
        res.writeHead(404, {'Content-Type':'text/html; charset=utf-8'}).end(data);
      });
      return;
    }
    res.writeHead(200, {'Content-Type':types[path.extname(file)] || 'application/octet-stream'});
    fs.createReadStream(file).pipe(res);
  });
}).listen(port, () => console.log('Volta prototype: http://localhost:' + port));
