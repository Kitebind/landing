import { useState } from "react";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from "lucide-react";

const GITHUB = "https://github.com/Kitebind";
const DOCS = "https://github.com/Kitebind/landing/tree/main/docs";
const ext = { target: "_blank", rel: "noreferrer" } as const;
const linkProps = (href: string) => (href.startsWith("http") ? ext : {});

const INSTALL = {
  "all-in-one": `curl -fsSLo kitebind-install https://github.com/Kitebind/installer/releases/latest/download/kitebind-install-$(uname -m)-linux
chmod +x kitebind-install
sudo ./kitebind-install aio --domain kitebind.example.com`,
  "add a server": `# copied from Console → Agents → Install an agent
sudo ./kitebind-install agent --url https://kitebind.example.com --secret kbe_…`,
};

export function Page() {
  return (
    <>
      <a href="#main" className="bg-primary text-primary-foreground sr-only z-50 px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Announcement />
      <Nav />
      <main id="main">
        <Hero />
        <Proof />
        <Jobs />
        <Security />
        <Pricing />
        <Closing />
      </main>
      <Footer />
    </>
  );
}

/* ------------------------------------------------------------------ building blocks */

const Kite = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 22 30" className={className}><path d="M11 0 22 11H0Z" fill="#ffc933" /><path d="M0 11H11V30Z" fill="#fff" /><path d="M22 11H11V30Z" fill="#fff" opacity=".7" /></svg>
);

function Logo() {
  return (
    <a href="/" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
      <span className="bg-brand flex size-8 items-center justify-center rounded-md"><Kite className="h-5" /></span>Kitebind
    </a>
  );
}

function Button({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "outline" | "link" }) {
  const look = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4",
    outline: "border-border-strong hover:bg-card-strong h-10 border px-4",
    link: "text-muted-foreground hover:text-foreground h-10 underline decoration-border-strong underline-offset-8 hover:decoration-primary",
  }[variant];
  return <a href={href} className={`inline-flex items-center gap-2 rounded-[4px] text-sm font-medium transition-colors ${look}`} {...linkProps(href)}>{children}</a>;
}

/** Monospace label above a section, e.g. "01 · Apps". */
const Label = ({ children }: { children: React.ReactNode }) => <p className="text-muted-foreground font-mono text-[13px]">{children}</p>;

/** A small highlighter for the shell, TOML, YAML and Caddyfile snippets on this page. */
function Code({ text }: { text: string }) {
  return (
    <ol className="font-mono text-[13px] leading-[1.75]">
      {text.split("\n").map((line, i) => (
        <li key={i} className="flex gap-4">
          <span aria-hidden="true" className="text-code-comment w-5 shrink-0 text-right select-none">{i + 1}</span>
          <span className="min-w-0 break-all whitespace-pre-wrap">{tokens(line)}</span>
        </li>
      ))}
    </ol>
  );
}

const COMMANDS = /^(sudo|curl|chmod|docker|kite|\.\/kitebind-install)$/;

function tokens(line: string): React.ReactNode {
  if (/^\s*(#|\/\/)/.test(line)) return <span className="text-code-comment">{line}</span>;
  const out: React.ReactNode[] = [];
  const re = /("[^"]*"|\$\{[^}]+\}|https?:\/\/[^\s"]+|\[\[?[\w.]+\]\]?|^\s*[\w.-]+(?=\s*(?:=\s|:))|^(?:sudo|curl|chmod|docker|kite)\b|(?<=sudo )\S+|\s--?[\w-]+|\b\d+(?:\.\d+)*\b)/g;
  let last = 0, k = 0;
  for (let m = re.exec(line); m; m = re.exec(line)) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const t = m[0];
    const cls = t.startsWith('"') || t.startsWith("http") ? "text-kite"
      : t.startsWith("${") ? "text-success"
      : t.startsWith("[") || COMMANDS.test(t.trim()) ? "text-primary"
      : t.trim().startsWith("-") ? "text-muted-foreground"
      : /^\d/.test(t) ? "text-kite" : "text-code-key";
    out.push(<span key={k++} className={cls}>{t}</span>);
    last = m.index + t.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out.length ? out : " ";
}

/** A bordered code panel with tabs and a copy button. */
function Panel<T extends string>({ files, label }: { files: Record<T, string>; label: string }) {
  const names = Object.keys(files) as T[];
  const [tab, setTab] = useState<T>(names[0]);
  const [copied, setCopied] = useState(false);
  const text = files[tab];
  const copy = () => navigator.clipboard?.writeText(text.split("\n").filter((l) => !l.startsWith("#")).join("\n")).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
  return (
    <div className="min-w-0">
      <div role="tablist" aria-label={label} className="flex">
        {names.map((n) => (
          <button key={n} type="button" role="tab" aria-selected={tab === n} onClick={() => setTab(n)}
            className={`-mb-px border px-4 py-2 font-mono text-[13px] transition-colors ${tab === n ? "border-border-strong border-b-card-strong bg-card-strong text-foreground" : "text-muted-foreground hover:text-foreground border-transparent"}`}>{n}</button>
        ))}
      </div>
      <div role="tabpanel" aria-label={tab} className="border-border-strong bg-card-strong relative border px-4 py-5 pr-16">
        <Code text={text} />
        <button type="button" aria-label={`Copy ${tab}`} onClick={copy}
          className="border-border-strong text-muted-foreground hover:text-foreground absolute top-3 right-3 rounded-[3px] border px-2 py-0.5 font-mono text-[11px]">
          {copied ? "copied" : "copy"}
        </button>
        <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
      </div>
    </div>
  );
}

const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>;

/* ------------------------------------------------------------------ sections */

function Announcement() {
  return (
    <Wrap className="flex flex-wrap items-center gap-x-2 gap-y-1 py-2.5 font-mono text-xs">
      <span className="bg-kite size-1.5 rounded-full" />
      <span className="text-muted-foreground">Kitebind now manages Docker: apps, domains and every container.</span>
      <a href={DOCS} {...ext} className="hover:text-primary decoration-border-strong underline underline-offset-4">Read the docs →</a>
    </Wrap>
  );
}

function Nav() {
  const links: [string, string][] = [["#apps", "Apps"], ["#servers", "Servers"], ["#security", "Security"], ["#pricing", "Pricing"], [DOCS, "Docs"]];
  return (
    <header className="bg-background/85 sticky top-0 z-40 border-b backdrop-blur">
      <Wrap>
        <nav aria-label="Main" className="flex h-16 items-center justify-between gap-6">
          <Logo />
          <ul className="text-muted-foreground hidden items-center gap-7 text-sm md:flex">
            {links.map(([h, t]) => <li key={t}><a className="hover:text-foreground transition-colors" href={h} {...linkProps(h)}>{t}</a></li>)}
          </ul>
          <div className="flex items-center gap-2">
            <a href={GITHUB} {...ext} className="border-border-strong hover:bg-card-strong hidden h-10 items-center gap-2 rounded-[4px] border px-3 text-sm sm:inline-flex">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
              GitHub
            </a>
            <Button href="#install">Install</Button>
          </div>
        </nav>
      </Wrap>
    </header>
  );
}

function Hero() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(55%_60%_at_70%_10%,rgb(36_80_216/28%),transparent)]" />
      <Wrap className="grid items-center gap-12 pt-16 pb-12 lg:grid-cols-[1fr_1.1fr] lg:pt-24">
        <div className="min-w-0">
          <h1 className="text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">Run every container from one console.</h1>
          <p className="text-muted-foreground mt-6 max-w-xl text-lg text-pretty">
            Self-hosted Docker management with a firewall built in. One small agent per server deploys your apps, routes
            their domains and reports every container, and it opens no ports.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#install">Install Kitebind</Button>
            <Button href={DOCS} variant="outline">Read the docs</Button>
            <Button href={GITHUB} variant="link">View the source</Button>
          </div>
        </div>
        <Diagram />
      </Wrap>
      <Wrap className="pb-20">
        <div id="install" className="scroll-mt-24">
          <Panel label="Install" files={INSTALL} />
          <p className="text-muted-foreground mt-3 font-mono text-xs">Linux · x86_64 and arm64 · installs Docker if needed · run again to upgrade · <a className="hover:text-foreground underline underline-offset-4" href={`${DOCS}/installation.md`} {...ext}>all options</a></p>
        </div>
      </Wrap>
    </div>
  );
}

/** How Kitebind fits together: one console, an agent per server, apps on each. */
function Diagram() {
  const servers: [string, string[]][] = [["edge-1", ["kb-plausible", "kb-n8n"]], ["edge-2", ["kb-uptime-kuma", "postgres"]], ["home-lab", ["kb-immich", "jellyfin"]]];
  return (
    <figure className="blueprint border-border-strong bg-card/60 relative border p-5 font-mono text-[12.5px] sm:p-7">
      <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1.35fr] sm:gap-5">
        <div className="border-primary/70 bg-background/70 border px-3 py-4 text-center">
          <p className="text-primary mb-2 text-[11px]">console</p>
          <p>your server</p>
          <p className="text-muted-foreground mt-1 text-[11px]">apps · servers<br />templates · firewall</p>
        </div>
        <div className="text-muted-foreground flex items-center justify-center gap-1 text-[10.5px] max-sm:[&>svg]:rotate-90 sm:flex-col" aria-hidden="true">
          <span>signed plan</span>
          <svg viewBox="0 0 60 12" className="text-primary w-12 sm:w-16"><path d="M0 6h54" stroke="currentColor" strokeWidth="1.2" /><path d="M54 2l6 4-6 4z" fill="currentColor" /></svg>
          <svg viewBox="0 0 60 12" className="text-muted-foreground w-12 sm:w-16"><path d="M6 6h54" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" /><path d="M6 2 0 6l6 4z" fill="currentColor" /></svg>
          <span>report</span>
        </div>
        <div className="grid gap-3">
          {servers.map(([name, apps]) => (
            <div key={name} className="bg-background/70 border px-3 py-2.5">
              <p className="flex items-center justify-between gap-2"><span>{name}</span><span className="text-success flex items-center gap-1.5 text-[10.5px]"><span className="bg-success size-1.5 rounded-full" />kite</span></p>
              <p className="text-muted-foreground mt-1 truncate text-[11px]">{apps.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="text-muted-foreground mt-5 border-t pt-4 text-[11px]">The console sends each agent a signed plan; agents report back. Nothing connects to them.</figcaption>
    </figure>
  );
}

function Proof() {
  const names = ["plausible", "n8n", "uptime-kuma", "grafana", "gitea", "nextcloud", "ghost", "immich", "vaultwarden", "supabase", "metabase", "outline", "mattermost", "jellyfin", "umami", "directus", "pocketbase", "paperless-ngx"];
  return (
    <Wrap className="pb-24">
      <p className="text-muted-foreground mb-8 flex items-center gap-4 font-mono text-[13px]"><span className="h-px flex-1 bg-[var(--border)]" />853 templates, ready to deploy<span className="h-px flex-1 bg-[var(--border)]" /></p>
      <ul className="grid grid-cols-2 border-t border-l sm:grid-cols-3 lg:grid-cols-6" aria-label="Some of the templates">
        {names.map((n) => <li key={n} className="hover:bg-card flex h-16 items-center justify-center border-r border-b font-mono text-sm transition-colors">{n}</li>)}
      </ul>
      <p className="text-muted-foreground mt-4 text-sm">Kitebind reads Dokploy's template format, so its whole open catalog works as-is, and so do your own compose files.</p>
    </Wrap>
  );
}

function Job({ id, n, kicker, title, text, points, panel, flip }: { id: string; n: string; kicker: string; title: string; text: string; points: [string, string][]; panel: React.ReactNode; flip?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t py-14">
      <Label>{n} · {kicker}</Label>
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-2">
        <div className={flip ? "lg:order-2" : ""}>
          <h3 id={`${id}-title`} className="text-3xl font-semibold tracking-tight">{title}</h3>
          <p className="text-muted-foreground mt-4 text-[17px] leading-relaxed">{text}</p>
          <ul className="mt-6">
            {points.map(([b, t]) => (
              <li key={b} className="flex gap-3 border-b py-3.5 text-[15px] last:border-0">
                <CheckIcon className="text-primary mt-1 size-4 shrink-0" />
                <span><b className="font-medium">{b}:</b> <span className="text-muted-foreground">{t}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <div className={flip ? "lg:order-1" : ""}>{panel}</div>
      </div>
    </section>
  );
}

function Containers() {
  const rows: [string, string, string, string, boolean][] = [
    ["kb-plausible-plausible-1", "plausible", "1.2%", "214 MB", true],
    ["kb-plausible-db-1", "plausible", "0.4%", "96 MB", true],
    ["kb-n8n-n8n-1", "n8n", "2.8%", "331 MB", true],
    ["postgres", "–", "0.9%", "182 MB", true],
    ["backup-job", "–", "–", "–", false],
  ];
  return (
    <div className="border-border-strong bg-card-strong border">
      <div className="text-muted-foreground flex items-center justify-between border-b px-4 py-3 font-mono text-[12px]">
        <span><span className="text-foreground">edge-1</span> · Ubuntu 24.04 · Docker 29.1</span>
        <span className="text-success flex items-center gap-1.5"><span className="bg-success size-1.5 rounded-full" />online</span>
      </div>
      <table className="w-full table-fixed font-mono text-[12.5px]">
        <caption className="sr-only">Containers on an example server</caption>
        <thead className="text-muted-foreground text-left text-[11px]"><tr><th className="w-[48%] px-4 py-2 font-normal">container</th><th className="hidden font-normal sm:table-cell">app</th><th className="font-normal">cpu</th><th className="pr-4 font-normal">mem</th></tr></thead>
        <tbody>
          {rows.map(([c, app, cpu, mem, up]) => (
            <tr key={c} className="border-t">
              <td className="px-4 py-2.5"><span className="flex items-center gap-2"><span className={`size-1.5 shrink-0 rounded-full ${up ? "bg-success" : "bg-muted-foreground"}`} /><span className="truncate">{c}</span></span></td>
              <td className="text-muted-foreground hidden sm:table-cell">{app}</td>
              <td className="text-muted-foreground tabular-nums">{cpu}</td>
              <td className="text-muted-foreground pr-4 tabular-nums">{mem}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Jobs() {
  return (
    <Wrap className="pb-12">
      <div className="mb-14">
        <p className="text-muted-foreground font-mono text-[13px] leading-relaxed">// one agent per server,<br />// no ports to open.</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Four jobs, one agent.</h2>
      </div>
      <Job id="apps" n="01" kicker="Apps" title="Deploy from 850+ templates"
        text="Pick a template, choose a server, check what was generated and deploy. Or bring your own compose file."
        points={[["Generated secrets", "passwords, keys and JWTs filled in for you, editable before you deploy"], ["Kept running", "failed deploys are retried, with the reason shown in plain words"], ["Easy updates", "pull newer images and recreate the app with one click"]]}
        panel={<Panel label="Template files" files={{
          "template.toml": `[variables]
main_domain = "\${domain}"
secret = "\${password:64}"

[[config.domains]]
serviceName = "plausible"
port = 8000
host = "\${main_domain}"

[config.env]
SECRET_KEY_BASE = "\${secret}"`,
          "docker-compose.yml": `services:
  plausible:
    image: ghcr.io/plausible/community-edition:v2
    restart: unless-stopped
    env_file: .env
  db:
    image: postgres:16-alpine
    volumes:
      - db:/var/lib/postgresql/data
volumes:
  db:`,
        }} />} />
      <Job id="servers" n="02" kicker="Servers" title="Every container, not just yours" flip
        text="Each agent reports its machine and all of its containers, including the ones you started by hand."
        points={[["Live usage", "CPU, memory and disk for the machine and every container"], ["Control anything", "start, stop, restart, remove and read logs from the console"], ["Many servers", "add one with a single command and a one-time secret"]]}
        panel={<Containers />} />
      <Job id="domains" n="03" kicker="Domains" title="Domains with HTTPS, done for you"
        text="Give an app a domain and the agent routes it through Caddy with a certificate. Services stay on localhost."
        points={[["Try it first", "a free sslip.io name works the moment you deploy"], ["Your Caddy or ours", "uses Caddy on the host, or runs its own"], ["Paths too", "send /api to one service and everything else to another"]]}
        panel={<Panel label="Generated proxy configuration" files={{
          "kitebind-apps.caddy": `# written by kite
analytics.example.com {
  reverse_proxy 127.0.0.1:20000
}
flows.example.com {
  handle_path /api/* {
    reverse_proxy 127.0.0.1:20002
  }
  reverse_proxy 127.0.0.1:20001
}`,
        }} />} />
      <Job id="firewall" n="04" kicker="Firewall" title="Keep bots away from your sites" flip
        text="Put the firewall in front of any site with one command. Rules from the console apply within seconds."
        points={[["Access rules", "allow, block or challenge by country, network, path or user agent"], ["Rate limits and signatures", "SQL injection, XSS and path traversal blocked"], ["Bot check", "a quiet proof of work instead of puzzles"]]}
        panel={<Panel label="Protect a site" files={{
          terminal: `sudo kite setup --site example.com --upstream 127.0.0.1:3000
# Caddy now asks kite about every request
# console → Rules: block, allow, challenge`,
        }} />} />
    </Wrap>
  );
}

function Security() {
  const points: [string, string][] = [
    ["No inbound ports", "agents call the console; nothing new listens on your servers"],
    ["Signed instructions", "made for one server, never older than the last, signed by your console"],
    ["Apps on localhost", "services publish on 127.0.0.1 only, Caddy is the way in"],
    ["Nothing silently deleted", "an app leaves a server only when you remove it"],
    ["One-time install secrets", "adding a server never puts your password on it"],
    ["Public agent source", "read exactly what runs on your machines"],
  ];
  return (
    <section id="security" className="scroll-mt-20 border-t">
      <Wrap className="py-24">
        <Label>05 · Security</Label>
        <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance">Built for servers you care about.</h2>
        <ul className="mt-12 grid border-t border-l sm:grid-cols-2 lg:grid-cols-3">
          {points.map(([t, d]) => (
            <li key={t} className="border-r border-b p-6">
              <p className="flex items-center gap-2 font-medium"><CheckIcon className="text-primary size-4" />{t}</p>
              <p className="text-muted-foreground mt-2 text-[15px] leading-relaxed">{d}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 border-t">
      <Wrap className="grid gap-10 py-24 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <Label>06 · Pricing</Label>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight">Free, on your own servers.</h2>
          <p className="text-muted-foreground mt-4 text-[17px]">No paid tier and no limits. Run it for yourself or your business.</p>
        </div>
        <div className="border-border-strong bg-card border p-8">
          <p className="text-5xl font-semibold tracking-tight">€0</p>
          <ul className="mt-6 grid gap-3 text-[15px] sm:grid-cols-2">
            {["Personal and business use", "Unlimited servers and apps", "Unlimited team members", "Every feature included"].map((t) => <li key={t} className="flex items-center gap-2"><CheckIcon className="text-success size-4" />{t}</li>)}
          </ul>
          <p className="text-muted-foreground mt-6 border-t pt-5 text-sm">Source-available under the Kitebind License. Not for military use, and not to be sold as a hosted service.</p>
        </div>
      </Wrap>
    </section>
  );
}

function Closing() {
  return (
    <Wrap className="pb-24">
      <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#86aef0_0%,#5d86e0_55%,#2450d8_100%)] px-6 py-20 text-center text-[#081030]">
        <Kite className="pointer-events-none absolute top-10 right-[8%] h-24 rotate-12 max-sm:hidden" />
        <svg aria-hidden="true" viewBox="0 0 400 120" className="pointer-events-none absolute top-[48%] right-[6%] w-72 text-white/50 max-sm:hidden"><path d="M0 115 C 120 105, 220 70, 340 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" /></svg>
        <h2 className="relative mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Your servers, finally in one place.</h2>
        <p className="relative mx-auto mt-4 max-w-lg text-lg text-[#0d1a45]/80">Install the console in a few minutes, then add servers one command at a time.</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <a href="#install" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#081030] px-6 text-sm font-medium text-white hover:bg-[#081030]/90">Install Kitebind<ArrowRightIcon className="size-4" /></a>
          <a href={DOCS} {...ext} className="inline-flex h-11 items-center gap-2 rounded-full border border-[#081030]/25 px-6 text-sm font-medium hover:bg-white/20">Read the docs<ArrowUpRightIcon className="size-4" /></a>
        </div>
      </div>
    </Wrap>
  );
}

function Footer() {
  const cols: [string, [string, string][]][] = [
    ["Product", [["#apps", "Apps"], ["#servers", "Servers"], ["#security", "Security"], ["#install", "Install"]]],
    ["Docs", [[DOCS, "Documentation"], [`${DOCS}/installation.md`, "Installation"], [`${DOCS}/apps-and-templates.md`, "Apps and templates"], [`${DOCS}/agent.md`, "The kite agent"]]],
    ["Source", [[`${GITHUB}/server`, "Server and console"], [`${GITHUB}/agent`, "Agent"], [`${GITHUB}/installer`, "Installer"], [`${GITHUB}/deploy`, "Self-hosting files"]]],
  ];
  return (
    <footer className="border-t">
      <Wrap className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="grid content-start gap-4"><Logo /><p className="text-muted-foreground max-w-xs text-sm">The self-hosted Docker manager with a firewall built in.</p></div>
        {cols.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <p className="mb-3 font-mono text-[13px]">{title}</p>
            <ul className="text-muted-foreground grid gap-2 text-sm">{links.map(([h, t]) => <li key={t}><a className="hover:text-foreground" href={h} {...linkProps(h)}>{t}</a></li>)}</ul>
          </nav>
        ))}
      </Wrap>
      <Wrap className="text-muted-foreground border-t py-6 font-mono text-xs">© 2026 Elias Lindholm · Kitebind License 1.0</Wrap>
    </footer>
  );
}
