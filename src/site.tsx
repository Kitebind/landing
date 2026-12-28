import { useState } from "react";

/* Parts shared by the landing page and the docs: links, the brand, buttons, the nav and the footer. */

export const GITHUB = "https://github.com/Kitebind";
export const DOCS = "/docs";
export const ext = { target: "_blank", rel: "noreferrer" } as const;
export const linkProps = (href: string) => (href.startsWith("http") ? ext : {});
export const cn = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export const Kite = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 22 30" className={className}><path d="M11 0 22 11H0Z" fill="#ffc933" /><path d="M0 11H11V30Z" fill="#fff" /><path d="M22 11H11V30Z" fill="#fff" opacity=".7" /></svg>
);

export const Brand = () => (
  <a href="/" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
    <Kite className="h-6" />Kitebind
  </a>
);

export const BUTTON = {
  default: "bg-white text-[#07080c] hover:bg-white/85",
  outline: "border border-white/15 text-foreground hover:bg-white/6",
  ghost: "text-muted-foreground hover:text-foreground hover:bg-white/6",
};

export function Button({ href, children, variant = "default", size = "default" }: { href: string; children: React.ReactNode; variant?: keyof typeof BUTTON; size?: "default" | "lg" }) {
  return (
    <a href={href} {...linkProps(href)} className={cn("inline-flex shrink-0 items-center justify-center gap-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors [&_svg]:size-4", size === "lg" ? "h-11 px-5" : "h-9 px-4", BUTTON[variant])}>
      {children}
    </a>
  );
}

export function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); });
  return [copied, copy] as const;
}

export function tokens(line: string): React.ReactNode {
  if (/^\s*(#|\/\/)/.test(line)) return <span className="text-muted-foreground">{line}</span>;
  const out: React.ReactNode[] = [];
  const re = /("[^"]*"|\$\{[^}]+\}|https?:\/\/[^\s"]+|\[\[?[\w.]+\]\]?|^\s*[\w.-]+(?=\s*(?:=\s|:))|^(?:sudo|curl|chmod)\b|(?<=sudo )\S+|\s--?[\w-]+)/g;
  let last = 0, k = 0;
  for (let m = re.exec(line); m; m = re.exec(line)) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const t = m[0];
    const cls = t.startsWith('"') || t.startsWith("http") ? "text-success"
      : t.startsWith("${") ? "text-warning"
      : t.startsWith("[") || /^(sudo|curl|chmod|\.\/kitebind-install)$/.test(t.trim()) ? "text-link"
      : t.trim().startsWith("-") ? "text-muted-foreground" : "";
    out.push(<span key={k++} className={cls}>{t}</span>);
    last = m.index + t.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out.length ? out : " ";
}

export function Nav({ current }: { current?: string }) {
  const links: [string, string][] = [["/#templates", "Templates"], ["/#servers", "Servers"], ["/#security", "Security"], ["/#pricing", "Pricing"], [DOCS, "Docs"]];
  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-[#07080c]/75 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
        <Brand />
        <ul className="text-muted-foreground hidden items-center gap-7 text-sm md:flex">
          {links.map(([h, t]) => <li key={t}><a className={cn("hover:text-foreground transition-colors", current === t && "text-foreground")} aria-current={current === t ? "page" : undefined} href={h} {...linkProps(h)}>{t}</a></li>)}
        </ul>
        <div className="flex items-center gap-1.5">
          <span className="max-sm:hidden"><Button href={GITHUB} variant="ghost">GitHub</Button></span>
          <Button href="/#install">Install</Button>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  const cols: [string, [string, string][]][] = [
    ["Product", [["/#templates", "Templates"], ["/#servers", "Servers"], ["/#security", "Security"], ["/#install", "Install"]]],
    ["Docs", [[DOCS, "Documentation"], [`${DOCS}/installation`, "Installation"], [`${DOCS}/apps-and-templates`, "Apps and templates"], [`${DOCS}/agent`, "The kite agent"]]],
    ["Source", [[`${GITHUB}/server`, "Server and console"], [`${GITHUB}/agent`, "Agent"], [`${GITHUB}/templates`, "Templates"], [`${GITHUB}/installer`, "Installer"]]],
  ];
  return (
    <footer className="border-t border-white/6">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)] md:px-8">
        <div className="grid content-start gap-4"><Brand /><p className="text-muted-foreground max-w-xs text-sm">The self-hosted Docker manager with a firewall built in.</p></div>
        {cols.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <p className="mb-3 text-sm font-medium">{title}</p>
            <ul className="text-muted-foreground grid gap-2 text-sm">{links.map(([h, t]) => <li key={t}><a className="hover:text-foreground transition-colors" href={h} {...linkProps(h)}>{t}</a></li>)}</ul>
          </nav>
        ))}
      </div>
      <p className="text-muted-foreground mx-auto max-w-6xl border-t border-white/6 px-4 py-6 text-xs md:px-8">© 2026 Elias Lindholm · Kitebind License 1.0</p>
    </footer>
  );
}
