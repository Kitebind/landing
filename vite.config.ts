import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { document } from "./src/document";

// React pages, no HTML files: server.mjs renders src/app.tsx (the landing page and the docs) on every request in
// production, and the dev server sends the same document for "/" and the /docs pages.
function devDocument(): Plugin {
  return {
    name: "dev-document",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url || "").split("?")[0];
        if (path !== "/" && !/^\/docs(\/[\w-]*)?$/.test(path)) return next();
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
  build: { outDir: "dist/client", emptyOutDir: true, manifest: true, rollupOptions: { input: "src/client.tsx" } },
});
