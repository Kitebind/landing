/** The HTML document around the rendered page. Used by server.mjs and the dev server. */
export const SITE = {
  title: "Kitebind: the Docker manager for your own servers",
  description:
    "Deploy apps from 850+ templates, see every container on every server, route domains with HTTPS, and keep bots out. Self-hosted, with one agent per server.",
};

export function document({ head, body, scripts }: { head: string; body: string; scripts: string }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${SITE.title}</title>
<meta name="description" content="${SITE.description}">
<meta property="og:title" content="${SITE.title}">
<meta property="og:description" content="${SITE.description}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#141518" media="(prefers-color-scheme: dark)">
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
