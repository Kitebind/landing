import { ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, PencilIcon } from "lucide-react";
import { cn, DOCS, Footer, Nav } from "../site";
import { type Block, inline, Markdown, parse, plain } from "./markdown";

/* The documentation, served at /docs from the Markdown files in landing/docs. The guides and their order come
   from the "Guides" list in docs/README.md, so adding a guide there adds it to the sidebar. */

const SOURCE = import.meta.glob("../../docs/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const EDIT = "https://github.com/Kitebind/landing/blob/main/docs";

export type Doc = { slug: string; file: string; label: string; title: string; description: string; blocks: Block[] };

function load(file: string, slug: string, label: string): Doc {
  const blocks = parse(SOURCE[`../../docs/${file}`]);
  const h1 = blocks.find((b) => b.kind === "heading" && b.level === 1);
  const first = blocks.find((b) => b.kind === "paragraph");
  const description = first && first.kind === "paragraph" ? plain(first.text) : "";
  return {
    slug, file, label, blocks,
    title: h1 && h1.kind === "heading" ? plain(h1.text) : label,
    description: description.length > 160 ? description.slice(0, 157).replace(/\s+\S*$/, "") + "…" : description,
  };
}

const guides = [...SOURCE["../../docs/README.md"].matchAll(/^\d+\.\s+\[([^\]]+)\]\(([\w-]+)\.md\)/gm)]
  .filter(([, , slug]) => SOURCE[`../../docs/${slug}.md`]);
export const DOC_LIST: Doc[] = [load("README.md", "", "Overview"), ...guides.map(([, label, slug]) => load(`${slug}.md`, slug, label))];
export const findDoc = (slug: string) => DOC_LIST.find((d) => d.slug === slug);
const url = (d: Doc) => (d.slug ? `${DOCS}/${d.slug}` : DOCS);

function GuideList({ doc }: { doc: Doc }) {
  return (
    <ul className="grid gap-0.5 text-[14.5px]">
      {DOC_LIST.map((d) => (
        <li key={d.slug}>
          <a href={url(d)} aria-current={d === doc ? "page" : undefined}
            className={cn("block rounded-lg px-3 py-1.5 transition-colors", d === doc ? "text-foreground bg-white/[0.07] font-medium" : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]")}>
            {d.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function DocsPage({ doc }: { doc: Doc }) {
  const i = DOC_LIST.indexOf(doc), prev = DOC_LIST[i - 1], next = DOC_LIST[i + 1];
  const sections = doc.blocks.filter((b) => b.kind === "heading" && b.level === 2) as Extract<Block, { kind: "heading" }>[];
  return (
    <>
      <a href="#doc" className="bg-primary text-primary-foreground sr-only z-50 rounded-md px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Nav current="Docs" />
      <div className="relative isolate">
        {/* The landing page's night sky, as a short band behind the title. */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[26rem] bg-[linear-gradient(180deg,#07080c_0%,#0a1230_45%,#0d1a4d_70%,#07080c_100%)]" />
        <div aria-hidden="true" className="stars absolute inset-x-0 top-0 -z-10 h-64" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-24 md:px-8 lg:grid-cols-[13.5rem_minmax(0,1fr)] lg:pt-14 xl:grid-cols-[13.5rem_minmax(0,1fr)_12rem]">
          <nav aria-label="Documentation" className="lg:sticky lg:top-24 lg:self-start">
            <details className="group rounded-xl border border-white/10 bg-[#0b0d12]/80 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium">
                {doc.label}<ChevronDownIcon className="text-muted-foreground size-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className="border-t border-white/8 p-2"><GuideList doc={doc} /></div>
            </details>
            <div className="hidden lg:block">
              <p className="text-muted-foreground mb-3 px-3 text-xs font-medium tracking-wide uppercase">Documentation</p>
              <GuideList doc={doc} />
            </div>
          </nav>

          <main id="doc" className="min-w-0">
            <article className="max-w-[46rem] text-[15.5px] leading-7 text-[#c3c7d2]">
              <h1 className="text-foreground text-[2.4rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-[2.9rem]">{doc.title}</h1>
              <Markdown blocks={doc.blocks} />
            </article>
            <div className="mt-16 grid max-w-[46rem] gap-3 sm:grid-cols-2">
              {prev ? (
                <a href={url(prev)} className="group rounded-xl border border-white/10 p-4 transition-colors hover:border-white/20 hover:bg-white/[0.03]">
                  <span className="text-muted-foreground flex items-center gap-1.5 text-xs"><ArrowLeftIcon className="size-3.5" />Previous</span>
                  <span className="mt-1 block font-medium">{prev.label}</span>
                </a>
              ) : <span />}
              {next && (
                <a href={url(next)} className="group rounded-xl border border-white/10 p-4 text-right transition-colors hover:border-white/20 hover:bg-white/[0.03]">
                  <span className="text-muted-foreground flex items-center justify-end gap-1.5 text-xs">Next<ArrowRightIcon className="size-3.5" /></span>
                  <span className="mt-1 block font-medium">{next.label}</span>
                </a>
              )}
            </div>
            <a href={`${EDIT}/${doc.file}`} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground mt-8 inline-flex items-center gap-2 text-sm transition-colors">
              <PencilIcon className="size-3.5" />Edit this page on GitHub
            </a>
          </main>

          {sections.length > 1 && (
            <aside aria-label="On this page" className="hidden xl:sticky xl:top-24 xl:block xl:self-start">
              <p className="text-muted-foreground mb-3 text-xs font-medium tracking-wide uppercase">On this page</p>
              <ul className="grid gap-2 border-l border-white/10 text-[13.5px]">
                {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-muted-foreground hover:text-foreground -ml-px block border-l border-transparent pl-4 transition-colors hover:border-white/40">{inline(s.text, s.id)}</a></li>)}
              </ul>
            </aside>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
