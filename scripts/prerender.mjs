// Writes dist/index.html: the page rendered ahead of time, with the client bundle and its CSS.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "dist/.vite/manifest.json"), "utf8"));
const entry = manifest["src/client.tsx"];
const ssr = path.join(root, ".ssr", fs.readdirSync(path.join(root, ".ssr")).find((f) => /^server\.m?js$/.test(f)));
const { render } = await import(pathToFileURL(ssr).href);
const { document } = await import(pathToFileURL(ssr).href);

if (!document) throw new Error("document.js missing from the server build");
const css = (entry.css || []).map((c) => `<link rel="stylesheet" href="/${c}">`).join("\n");
const fonts = Object.values(manifest).flatMap((m) => m.assets || []).filter((a) => /geist.*latin-wght-normal.*\.woff2$/.test(a));
const preload = fonts.map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin>`).join("\n");
const html = document({ head: `${preload}\n${css}`, body: render(), scripts: `<script type="module" src="/${entry.file}"></script>` });
fs.writeFileSync(path.join(root, "dist/index.html"), html);
fs.rmSync(path.join(root, "dist/.vite"), { recursive: true, force: true });
fs.rmSync(path.join(root, ".ssr"), { recursive: true, force: true });
console.log(`dist/index.html: ${(html.length / 1024).toFixed(1)} kB`);
