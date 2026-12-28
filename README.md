# Kitebind landing page and docs

> This repository is published automatically from Kitebind's main repository. Changes pushed here directly are not kept;
> issues and pull requests are welcome and are applied upstream.

- **[`docs/`](docs/README.md)**: the documentation for Kitebind, the self-hosted Docker manager with a firewall built in.
  The site shows it at `/docs`, one page per file; the "Guides" list in `docs/README.md` sets the order of the sidebar.
- **The site**: React pages served by a small Node.js server (`server.mjs`) that renders them on each request and sends
  the client bundle that hydrates them. `src/app.tsx` maps paths to pages: the landing page (`src/page.tsx`) at `/` and
  the docs (`src/docs/`) under `/docs`. There are no HTML files in the source: `src/document.ts` is the document around
  each page.

## Work on it

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check, build the client (dist/client) and the server renderer (dist/server)
npm start          # the Node.js server, http://localhost:3000 (PORT to change it)
```

React 19, Tailwind CSS 4 and the Geist font, with the console's colours. Dark mode follows the system setting.

## Deploy on Render

`render.yaml` is a [Render blueprint](https://render.com/docs/blueprint-spec) for a Node.js web service: in Render,
choose **New → Blueprint** and pick this repository. It builds with `npm ci --include=dev && npm run build`, starts with `npm start`
and checks `/healthz`. The server sets the security headers (including a strict Content-Security-Policy), gzips text
and caches `/assets/` for a year. Add your domain under the site's **Settings → Custom Domains**.

## License

[Kitebind License 1.0](LICENSE): free for personal and business use. Not for military use, and not to be sold as a
hosted service. Source-available, not open source.
