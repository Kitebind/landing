import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { document } from "./src/document";

// One React page, no HTML files: the build renders src/page.tsx to dist/index.html (scripts/prerender.mjs),
// and the dev server sends the same document for "/".
function devDocument(): Plugin {
  return {
    name: "dev-document",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if ((req.url || "").split("?")[0] !== "/") return next();
        const html = document({ body: "", head: "", scripts: `<script type="module" src="/src/client.tsx"></script>` });
        res.setHeader("content-type", "text/html; charset=utf-8");
        res.end(await server.transformIndexHtml(req.url!, html));
      });
    },
  };
}

export default defineConfig({
  appType: "mpa",
  plugins: [react(), tailwindcss(), devDocument()],
  build: { outDir: "dist", emptyOutDir: true, manifest: true, rollupOptions: { input: "src/client.tsx" } },
});
