import React from "react";
import { CodeBlock } from "./code";

/* A small Markdown renderer for the docs in ../../docs, covering what they use: headings, paragraphs, lists (with
   wrapped lines), fenced code, tables, bold, italics, inline code and links. Rendered to React elements, so the
   page needs no HTML strings and works under the strict CSP. */

export type Block =
  | { kind: "heading"; level: number; text: string; id: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "code"; lang: string; text: string }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "rule" };

export const slugify = (text: string) =>
  plain(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Text with the Markdown marks taken out, for ids, titles and descriptions. */
export const plain = (text: string) =>
  text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[`*]/g, "").replace(/\s+/g, " ").trim();

const ITEM = /^([-*]|\d+\.)\s+(.*)$/;
const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function parse(source: string): Block[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  const startsBlock = (l: string) => /^(#{1,6}\s|```|\||---\s*$)/.test(l) || ITEM.test(l);
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const fence = line.match(/^```(\w*)/);
    if (fence) {
      const body: string[] = [];
      for (i++; i < lines.length && !lines[i].startsWith("```"); i++) body.push(lines[i]);
      i++;
      blocks.push({ kind: "code", lang: fence[1], text: body.join("\n") });
      continue;
    }
    const h = line.match(/^(#{1,6})\s+(.*)$/);
    if (h) { blocks.push({ kind: "heading", level: h[1].length, text: h[2], id: slugify(h[2]) }); i++; continue; }
    if (/^---\s*$/.test(line)) { blocks.push({ kind: "rule" }); i++; continue; }
    if (line.startsWith("|") && /^\|?\s*:?-{3,}/.test(lines[i + 1] || "")) {
      const head = cells(line), rows: string[][] = [];
      for (i += 2; i < lines.length && lines[i].startsWith("|"); i++) rows.push(cells(lines[i]));
      blocks.push({ kind: "table", head, rows });
      continue;
    }
    const first = line.match(ITEM);
    if (first) {
      const ordered = /\d/.test(first[1]), items: string[] = [];
      while (i < lines.length) {
        const m = lines[i].match(ITEM);
        if (m) { items.push(m[2]); i++; continue; }
        if (/^\s{2,}\S/.test(lines[i]) && items.length) { items[items.length - 1] += " " + lines[i].trim(); i++; continue; }
        break;
      }
      blocks.push({ kind: "list", ordered, items });
      continue;
    }
    const text: string[] = [];
    while (i < lines.length && lines[i].trim() && !(text.length && startsBlock(lines[i]))) text.push(lines[i++].trim());
    blocks.push({ kind: "paragraph", text: text.join(" ") });
  }
  return blocks;
}

/** Where a link in the docs goes on this site: other docs become /docs pages, the rest stay as they are. */
export function href(target: string) {
  if (/^(https?:|mailto:|#)/.test(target)) return target;
  const m = target.match(/^(?:\.\/)?([\w-]+)\.md(#.*)?$/);
  if (m) return (m[1] === "README" ? "/docs" : `/docs/${m[1]}`) + (m[2] || "");
  return `https://github.com/Kitebind/landing/blob/main/docs/${target.replace(/^\.\//, "")}`;
}

const INLINE = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\[[^\]]+\]\([^)\s]+\))|(\*[^*\s][^*]*\*)/g;

export function inline(text: string, key = ""): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let last = 0, n = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0], k = `${key}${n++}`;
    if (m[1]) out.push(<code key={k} className="rounded-md bg-white/8 px-1.5 py-0.5 font-mono text-[0.86em] text-[#e4e7ee]">{t.slice(1, -1)}</code>);
    else if (m[2]) out.push(<strong key={k} className="text-foreground font-semibold">{inline(t.slice(2, -2), k)}</strong>);
    else if (m[3]) {
      const [, label, to] = t.match(/^\[([^\]]+)\]\(([^)]+)\)$/)!;
      const url = href(to), external = url.startsWith("http");
      out.push(
        <a key={k} href={url} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className="text-link decoration-link/35 hover:decoration-link underline underline-offset-4 transition-colors">
          {inline(label, k)}
        </a>,
      );
    } else out.push(<em key={k}>{inline(t.slice(1, -1), k)}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "heading": {
            if (b.level === 1) return null; // the page title, drawn by the layout
            const Tag = (b.level === 2 ? "h2" : "h3") as "h2" | "h3";
            return (
              <Tag key={i} id={b.id} className={b.level === 2
                ? "group mt-14 scroll-mt-24 border-t border-white/8 pt-10 text-[1.6rem] leading-tight font-semibold tracking-[-0.02em] first:mt-0 first:border-0 first:pt-0"
                : "mt-10 scroll-mt-24 text-lg font-semibold tracking-tight"}>
                <a href={`#${b.id}`} className="hover:text-link transition-colors">{inline(b.text, `h${i}`)}</a>
              </Tag>
            );
          }
          case "paragraph":
            return <p key={i} className="mt-5 text-pretty">{inline(b.text, `p${i}`)}</p>;
          case "list": {
            const Tag = b.ordered ? "ol" : "ul";
            return (
              <Tag key={i} className={`mt-5 grid gap-2.5 pl-6 ${b.ordered ? "marker:text-muted-foreground list-decimal marker:font-mono marker:text-sm" : "list-disc marker:text-white/30"}`}>
                {b.items.map((item, j) => <li key={j} className="pl-1.5 text-pretty">{inline(item, `l${i}-${j}`)}</li>)}
              </Tag>
            );
          }
          case "code":
            return <CodeBlock key={i} lang={b.lang} text={b.text} />;
          case "table":
            return (
              <div key={i} className="mt-6 overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full min-w-[32rem] border-collapse text-left text-[14.5px]">
                  <thead className="bg-white/[0.035]">
                    <tr>{b.head.map((c, j) => <th key={j} scope="col" className="text-foreground border-b border-white/10 px-4 py-3 font-medium">{inline(c, `t${i}h${j}`)}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((row, r) => (
                      <tr key={r} className="border-b border-white/6 last:border-0">
                        {row.map((c, j) => <td key={j} className="px-4 py-3 align-top">{inline(c, `t${i}r${r}c${j}`)}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "rule":
            return <hr key={i} className="my-10 border-white/8" />;
        }
      })}
    </>
  );
}
