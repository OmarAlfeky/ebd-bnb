// Run from the workbook root with node ../preview.cjs.
// Serve only course page assets on this computer. No files are modified.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(process.argv[2] || ".");
const pages = ["09-html", "10-css", "11-dom-read", "12-dom-write", "13-forms", "checkpoint-b"];
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" };
const allowed = new Set();
const links = pages.map(folder => {
  const page = folder === "checkpoint-b" ? "page.html" : "exercise.html";
  const assets = [page, "exercise.js", "exercise.css", "styles.css", "app.js", "page.css", "page.js", "items.js"];
  for (const asset of assets) allowed.add("/" + folder + "/" + asset);
  return '<li><a href="/' + folder + '/' + page + '">' + folder + '</a></li>';
});
if (!fs.existsSync(path.join(root, "11-dom-read", "exercise.html"))) {
  console.error("Supply the workbook root as the argument to preview.cjs.");
  process.exit(1);
}
const server = http.createServer((req, res) => {
  const url = req.url.split("?")[0];
  if (url === "/") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end('<!doctype html><title>EBD</title><style>body{font:18px/2 system-ui;margin:6vw}a{color:#193d36}</style><h1>Workbook previews</h1><ul>' + links.join("") + "</ul>");
    return;
  }
  if (!allowed.has(url)) {
    res.writeHead(404).end();
    return;
  }
  fs.readFile(path.join(root, url), "utf8", (error, content) => {
    if (error) return res.writeHead(404).end("Cannot read page asset");
    if (url === "/11-dom-read/exercise.html") {
      content = content.replace('<script src="exercise.js"', '<script type="module" src="exercise.js"');
    }
    res.setHeader("Content-Type", types[path.extname(url)] + "; charset=utf-8");
    res.end(content);
  });
});
server.listen(0, "127.0.0.1", () => console.log("http://127.0.0.1:" + server.address().port));
