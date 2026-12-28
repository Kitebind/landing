// The landing page's Node.js server. It renders the React pages (the landing page and the docs) on every request (dist/server, built from
// src/server.tsx) and serves the client bundle (dist/client) that hydrates it. No dependencies beyond Node.
// Start: npm run build && npm start. PORT sets the port (Render sets it), default 3000.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const client = path.join(root, "dist/client");
const { render, document } = await import(pathToFileURL(path.join(root, "dist/server/server.js")).href);

// The page's head: the client bundle's CSS, and the two Geist fonts it uses first, preloaded.
const manifest = JSON.parse(fs.readFileSync(path.join(client, ".vite/manifest.json"), "utf8"));
const entry = manifest["src/client.tsx"];
const fonts = Object.values(manifest).flatMap((m) => m.assets || []).filter((a) => /geist.*latin-wght-normal.*\.woff2$/.test(a));
const head = [
  ...fonts.map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin>`),
  ...(entry.css || []).map((c) => `<link rel="stylesheet" href="/${c}">`),
].join("\n");
const scripts = `<script type="module" src="/${entry.file}"></script>`;

const HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Content-Security-Policy":
    "default-src 'self'; img-src 'self' data:; style-src 'self'; style-src-attr 'unsafe-inline'; script-src 'self'; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'",
};
const TYPES = {
  ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml",
  ".woff2": "font/woff2", ".woff": "font/woff", ".png": "image/png", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8",
};

// Every file of the client build, read once, with a gzip copy of the text ones. The manifest stays private.
const files = new Map();
(function load(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== ".vite") load(p); continue; }
    const type = TYPES[path.extname(e.name)];
    if (!type) continue;
    const body = fs.readFileSync(p);
    const url = "/" + path.relative(client, p).split(path.sep).join("/");
    files.set(url, { body, type, gz: /text|svg/.test(type) ? zlib.gzipSync(body) : null, immutable: url.startsWith("/assets/") });
  }
})(client);

function send(req, res, status, type, body, extra = {}) {
  const gzip = extra.gz !== undefined ? extra.gz : /text|svg/.test(type) && body.length > 1024 ? zlib.gzipSync(body) : null;
  const useGz = gzip && /\bgzip\b/.test(req.headers["accept-encoding"] || "");
  const out = useGz ? gzip : body;
  res.writeHead(status, {
    ...HEADERS, "Content-Type": type, "Content-Length": out.length, "Cache-Control": extra.cache || "no-cache",
    ...(gzip ? { Vary: "Accept-Encoding" } : {}), ...(useGz ? { "Content-Encoding": "gzip" } : {}),
  });
  res.end(req.method === "HEAD" ? undefined : out);
}

/** The page for a path: the landing page, a docs page, or the "not found" page with status 404. */
function page(url) {
  const { html, status, title, description } = render(url);
  return { status, body: Buffer.from(document({ head, body: html, scripts, title, description })) };
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") return send(req, res, 405, "text/plain; charset=utf-8", Buffer.from("Method not allowed"), { cache: "no-store" });
  const url = (req.url || "/").split("?")[0];
  if (url === "/healthz") return send(req, res, 200, "text/plain; charset=utf-8", Buffer.from("ok"), { cache: "no-store" });
  const f = files.get(url);
  if (f) return send(req, res, 200, f.type, f.body, { gz: f.gz, cache: f.immutable ? "public, max-age=31536000, immutable" : "public, max-age=3600" });
  if (url.startsWith("/assets/")) return send(req, res, 404, "text/plain; charset=utf-8", Buffer.from("Not found"), { cache: "no-store" });
  const p = page(url);
  send(req, res, p.status, "text/html; charset=utf-8", p.body, p.status === 200 ? {} : { cache: "no-store" });
});

const port = Number(process.env.PORT) || 3000;
server.listen(port, () => console.log(`Kitebind landing page on http://localhost:${port}`));
for (const sig of ["SIGTERM", "SIGINT"]) process.on(sig, () => server.close(() => process.exit(0)));
