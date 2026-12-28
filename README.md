# Kitebind landing page and docs

> This repository is published automatically from Kitebind's main repository. Changes pushed here directly are not kept;
> issues and pull requests are welcome and are applied upstream.

- **[`docs/`](docs/README.md)**: the documentation for Kitebind, the self-hosted Docker manager with a firewall built in.
- **The landing page**: one React page (`src/page.tsx`), rendered to static HTML when it is built. There are no HTML files
  in the source: `src/document.ts` is the document around the page, and `scripts/prerender.mjs` writes `dist/index.html`.

## Work on it

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check, build, render to dist/
npm run preview    # serve dist/
```

React 19, Tailwind CSS 4 and the Geist font, with the console's colours. Dark mode follows the system setting.

## Deploy on Render

`render.yaml` is a [Render blueprint](https://render.com/docs/blueprint-spec) for a static site: in Render, choose
**New → Blueprint** and pick this repository. It builds with `npm ci && npm run build`, publishes `dist/`, and sets
security headers and long caching for `/assets/`. Add your domain under the site's **Settings → Custom Domains**.

## License

[Kitebind License 1.0](LICENSE): free for personal and business use. Not for military use, and not to be sold as a
hosted service. Source-available, not open source.
