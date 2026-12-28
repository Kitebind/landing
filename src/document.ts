/** The HTML document around the rendered page. Used by server.mjs and the dev server. */
export const SITE = {
  title: "Kitebind: the Docker manager for your own servers",
  description:
    "Deploy apps from 850+ templates, see every container on every server, route domains with HTTPS, and keep bots out. Self-hosted, with one agent per server.",
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function document({ head, body, scripts, title = SITE.title, description = SITE.description }: { head: string; body: string; scripts: string; title?: string; description?: string }) {
  title = esc(title); description = esc(description);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#07080c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${head}
</head>
<body>
<div id="root">${body}</div>
${scripts}
</body>
</html>
`;
}
