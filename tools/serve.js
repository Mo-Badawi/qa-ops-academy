/* Tiny static server for local use: node tools/serve.js [port] */
const http = require("http"), fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), port = +process.argv[2] || 8080;
const TYPE = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json", ".json": "application/json" };
http.createServer((q, r) => {
  const f = path.normalize(path.join(root, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")));
  if (!f.startsWith(root + path.sep)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "Content-Type": TYPE[path.extname(f)] || "text/plain; charset=utf-8", "Cache-Control": "no-store" }); r.end(e ? "Not found" : d); });
}).listen(port, () => console.log("QA OPS Academy: http://localhost:" + port));
