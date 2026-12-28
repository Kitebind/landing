import { ArrowRightIcon } from "lucide-react";
import { DocsPage, findDoc } from "./docs/docs";
import { SITE } from "./document";
import { Page } from "./page";
import { Button, DOCS, Footer, Nav } from "./site";

/* Every page of the site, by path: the landing page at /, the docs under /docs, and a page for anything else.
   Used by the Node server (src/server.tsx) and by the browser to hydrate what the server sent. */
export type Route = { status: number; title: string; description: string; node: React.ReactNode };

export function route(pathname: string): Route {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/" || path === "/index.html") return { status: 200, ...SITE, node: <Page /> };
  const m = path.match(/^\/docs(?:\/([\w-]+))?$/);
  const doc = m ? findDoc(m[1] || "") : undefined;
  if (doc) return {
    status: 200,
    title: doc.slug ? `${doc.title} · Kitebind docs` : "Kitebind documentation",
    description: doc.description || SITE.description,
    node: <DocsPage doc={doc} />,
  };
  return { status: 404, title: "Page not found · Kitebind", description: SITE.description, node: <NotFound /> };
}

function NotFound() {
  return (
    <>
      <Nav />
      <main className="relative isolate">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#07080c_0%,#0a1230_55%,#07080c_100%)]" />
        <div aria-hidden="true" className="stars absolute inset-x-0 top-0 -z-10 h-full" />
        <div className="mx-auto grid max-w-6xl justify-items-start gap-5 px-4 py-32 md:px-8">
          <h1 className="text-4xl font-semibold tracking-[-0.03em]">This page flew away.</h1>
          <p className="text-muted-foreground max-w-md text-lg text-pretty">There is nothing at this address. The documentation or the start page may have what you were looking for.</p>
          <div className="flex flex-wrap gap-2"><Button href={DOCS}>Read the docs<ArrowRightIcon /></Button><Button href="/" variant="outline">Start page</Button></div>
        </div>
      </main>
      <Footer />
    </>
  );
}
