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
      <a href="#main" className="bg-ink sr-only z-50 rounded-full px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Nav />
      <main id="main" className="grid gap-6 px-3 pb-6 sm:px-5">
        <Hero />
        <Features />
        <Servers />
        <Templates />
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

/** The kite's dashed flight line. */
const Flight = ({ className, d = "M0 115 C 120 105, 220 70, 340 0" }: { className?: string; d?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 400 120" className={`pointer-events-none absolute ${className}`}><path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" /></svg>
);

/** Soft clouds drifting behind a sky panel. */
const Clouds = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
    <span className="absolute top-[18%] left-[6%] h-16 w-56 rounded-full bg-white/35 blur-2xl" />
    <span className="absolute top-[8%] right-[18%] h-12 w-40 rounded-full bg-white/30 blur-2xl" />
    <span className="absolute top-[46%] left-[38%] h-20 w-80 max-sm:hidden rounded-full bg-white/20 blur-3xl" />
  </div>
);

function Logo({ light }: { light?: boolean }) {
  return (
    <a href="/" className={`flex items-center gap-2.5 text-[17px] font-semibold tracking-tight ${light ? "text-ink" : ""}`}>
      <span className="bg-brand flex size-8 items-center justify-center rounded-full"><Kite className="h-[18px]" /></span>Kitebind
    </a>
  );
}

/** Pill buttons, as in the sky panels: ink on light, white on dark. */
function Pill({ href, children, look = "ink" }: { href: string; children: React.ReactNode; look?: "ink" | "line" | "white" | "ghost" }) {
  const cls = {
    ink: "bg-ink text-white hover:bg-ink/90",
    line: "border border-ink/25 text-ink hover:bg-white/25",
    white: "bg-white text-ink hover:bg-white/90",
    ghost: "border border-white/20 text-foreground hover:bg-white/10",
  }[look];
  return <a href={href} className={`inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium transition-colors ${cls}`} {...linkProps(href)}>{children}</a>;
}

/** A rounded sky panel: the page's one surface. */
function Sky({ tone, id, className = "", children, label }: { tone: "deep" | "dawn" | "haze"; id?: string; className?: string; children: React.ReactNode; label?: string }) {
  return (
    <section id={id} aria-label={label} className={`text-ink relative mx-auto w-full max-w-7xl scroll-mt-20 overflow-hidden rounded-[28px] sky-${tone} ${className}`}>
      {children}
    </section>
  );
}

const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="border-ink/15 text-ink-soft inline-flex rounded-full border bg-white/40 px-3 py-1 text-xs font-medium backdrop-blur">{children}</p>;

/** A small highlighter for the snippets on this page, on dark code cards. */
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

/** A dark, rounded code card with pill tabs and a copy button. */
function CodeCard<T extends string>({ files, label }: { files: Record<T, string>; label: string }) {
  const names = Object.keys(files) as T[];
  const [tab, setTab] = useState<T>(names[0]);
  const [copied, setCopied] = useState(false);
  const text = files[tab];
  const copy = () => navigator.clipboard?.writeText(text.split("\n").filter((l) => !l.startsWith("#")).join("\n")).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
  return (
    <div className="bg-ink min-w-0 rounded-2xl p-2 text-left text-white shadow-[0_24px_60px_-28px_rgb(8_16_48/70%)]">
      <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-2">
        <div role="tablist" aria-label={label} className="flex flex-wrap gap-1">
          {names.map((n) => (
            <button key={n} type="button" role="tab" aria-selected={tab === n} onClick={() => setTab(n)}
              className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${tab === n ? "bg-white/12 text-white" : "text-white/55 hover:text-white"}`}>{n}</button>
          ))}
        </div>
        <button type="button" aria-label={`Copy ${tab}`} onClick={copy} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70 hover:bg-white/10 hover:text-white">
          {copied ? "Copied" : "Copy"}
        </button>
        <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
      </div>
      <div role="tabpanel" aria-label={tab} className="rounded-xl bg-white/[0.04] px-4 py-4"><Code text={text} /></div>
    </div>
  );
}

/* ------------------------------------------------------------------ sections */

function Nav() {
  const links: [string, string][] = [["#features", "Features"], ["#servers", "Servers"], ["#templates", "Templates"], ["#pricing", "Pricing"], [DOCS, "Docs"]];
  return (
    <header className="bg-background/80 sticky top-0 z-40 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />
        <ul className="text-muted-foreground hidden items-center gap-7 text-sm md:flex">
          {links.map(([h, t]) => <li key={t}><a className="hover:text-foreground transition-colors" href={h} {...linkProps(h)}>{t}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href={GITHUB} {...ext} className="text-muted-foreground hover:text-foreground hidden px-3 text-sm sm:block">GitHub</a>
          <a href="#install" className="text-ink inline-flex h-10 items-center rounded-full bg-white px-5 text-sm font-medium hover:bg-white/90">Install</a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <Sky tone="deep" label="Introduction" className="px-5 pt-20 pb-6 text-center sm:px-10 sm:pt-28">
      <Clouds />
      <Kite className="pointer-events-none absolute top-16 right-[9%] h-20 rotate-12 max-md:hidden lg:h-28" />
      <Flight className="top-40 right-[4%] w-80 text-white/55 max-md:hidden lg:top-52" />
      <Kite className="pointer-events-none absolute top-[38%] left-[6%] h-10 -rotate-12 opacity-80 max-lg:hidden" />
      <div className="relative mx-auto max-w-3xl">
        <Eyebrow>Self-hosted · Works with Dokploy templates</Eyebrow>
        <h1 className="mt-6 text-[2.75rem] leading-[1.02] font-semibold tracking-tight text-balance sm:text-7xl">Every container, on every server, in one place.</h1>
        <p className="text-ink-soft mx-auto mt-6 max-w-xl text-lg text-pretty">
          Kitebind puts a small agent on each of your servers. Deploy apps from 850+ templates, control any container, give
          apps a domain with HTTPS and keep bots out, from one console you host yourself.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Pill href="#install">Install Kitebind<ArrowRightIcon className="size-4" /></Pill>
          <Pill href={DOCS} look="line">Read the docs<ArrowUpRightIcon className="size-4" /></Pill>
        </div>
      </div>
      <div id="install" className="relative mx-auto mt-16 max-w-3xl scroll-mt-24">
        <CodeCard label="Install" files={INSTALL} />
        <p className="text-ink-soft mt-4 text-sm">Linux on x86_64 or arm64. Installs Docker if needed; run it again to upgrade. <a className="text-ink underline underline-offset-4" href={`${DOCS}/installation.md`} {...ext}>All options</a></p>
      </div>
      <Numbers />
    </Sky>
  );
}

function Numbers() {
  const items: [string, string][] = [["853", "templates"], ["1", "agent per server"], ["0", "ports to open"], ["€0", "for business use"]];
  return (
    <dl className="relative mx-auto mt-16 mb-4 grid max-w-4xl grid-cols-2 gap-2 sm:grid-cols-4">
      {items.map(([n, t]) => (
        <div key={t} className="flex flex-col-reverse rounded-2xl bg-white/20 px-4 py-5 backdrop-blur">
          <dt className="text-ink-soft mt-1 text-sm">{t}</dt>
          <dd className="text-3xl font-semibold tracking-tight tabular-nums">{n}</dd>
        </div>
      ))}
    </dl>
  );
}

function Features() {
  const items: [string, string, string][] = [
    ["Apps from templates", "Pick from 850+ templates, or paste your own compose file. Passwords, keys and a domain are generated for you.", "01"],
    ["Every container", "See all containers on each server, the ones you started by hand too. Start, stop, restart, remove, read logs.", "02"],
    ["Domains with HTTPS", "Give an app a domain and Kitebind routes it through Caddy with a certificate. Try a free sslip.io name first.", "03"],
    ["Firewall and bot check", "Block countries, networks and bad bots in front of your sites, and a quiet bot check instead of puzzles.", "04"],
  ];
  return (
    <Sky tone="haze" id="features" label="Features" className="px-5 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Features</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">A Docker manager that also guards the door.</h2>
          <p className="text-ink-soft mt-4 text-lg">Everything you would otherwise script by hand, across every server you own.</p>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2">
          {items.map(([title, text, n]) => (
            <li key={title} className="relative overflow-hidden rounded-3xl bg-white p-8 shadow-[0_1px_0_rgb(8_16_48/6%),0_20px_40px_-30px_rgb(36_80_216/45%)]">
              <span className="sky-deep mb-6 flex size-11 items-center justify-center rounded-full font-mono text-xs font-semibold text-white">{n}</span>
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="text-ink-soft mt-2 text-[15px] leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Sky>
  );
}

function Servers() {
  const rows: [string, string, string, boolean][] = [
    ["kb-plausible-plausible-1", "1.2%", "214 MB", true],
    ["kb-n8n-n8n-1", "2.8%", "331 MB", true],
    ["kb-uptime-kuma-1", "0.6%", "88 MB", true],
    ["postgres", "0.9%", "182 MB", true],
    ["backup-job", "–", "–", false],
  ];
  return (
    <Sky tone="dawn" id="servers" label="Servers" className="px-5 py-20 sm:px-10 sm:py-24">
      <Flight className="top-6 left-[2%] w-72 text-white/60 max-md:hidden" d="M0 10 C 120 20, 240 60, 400 110" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow>One agent per server</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Every container, not just yours.</h2>
          <p className="text-ink-soft mt-4 text-lg">Each agent reports its machine and all of its containers. It calls your console, and nothing ever connects to it.</p>
          <ul className="mt-8 grid gap-3 text-[15px]">
            {["CPU, memory and disk for every machine and container", "Start, stop, restart, remove and read logs from the console", "Add a server with one command and a one-time secret"].map((t) => (
              <li key={t} className="flex items-start gap-3"><span className="bg-ink mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full"><CheckIcon className="size-3 text-white" /></span>{t}</li>
            ))}
          </ul>
        </div>
        <figure className="rounded-3xl bg-white p-2 shadow-[0_30px_60px_-30px_rgb(8_16_48/45%)]">
          <div className="flex items-center justify-between gap-3 px-4 pt-3 pb-3">
            <div><p className="font-semibold">edge-1</p><p className="text-ink-soft text-xs">Ubuntu 24.04 · Docker 29.1 · 4 cores</p></div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1a7f4b]/10 px-2.5 py-1 text-xs font-medium text-[#1a7f4b]"><span className="size-1.5 rounded-full bg-[#1a7f4b]" />Online</span>
          </div>
          <table className="sky-haze w-full table-fixed rounded-2xl text-[13px]">
            <caption className="sr-only">Containers on an example server</caption>
            <thead className="text-ink-soft text-left text-xs"><tr><th className="w-[56%] px-4 pt-3 pb-2 font-normal">Container</th><th className="pb-2 font-normal">CPU</th><th className="pr-4 pb-2 font-normal">Memory</th></tr></thead>
            <tbody>
              {rows.map(([c, cpu, mem, up]) => (
                <tr key={c} className="border-ink/8 border-t">
                  <td className="px-4 py-2.5"><span className="flex items-center gap-2"><span className={`size-1.5 shrink-0 rounded-full ${up ? "bg-[#1a7f4b]" : "bg-ink/30"}`} /><span className="truncate font-mono text-[12px]">{c}</span></span></td>
                  <td className="text-ink-soft tabular-nums">{cpu}</td>
                  <td className="text-ink-soft pr-4 tabular-nums">{mem}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <figcaption className="sr-only">An example server in the console with its containers.</figcaption>
        </figure>
      </div>
    </Sky>
  );
}

function Templates() {
  const names = ["Plausible", "n8n", "Uptime Kuma", "Grafana", "Gitea", "Nextcloud", "Ghost", "Immich", "Vaultwarden", "Supabase", "Metabase", "Outline", "Mattermost", "Jellyfin", "Umami", "Directus", "Pocketbase", "Paperless-ngx"];
  return (
    <Sky tone="haze" id="templates" label="Templates" className="px-5 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow>Templates</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">850+ apps, one click each.</h2>
          <p className="text-ink-soft mt-4 text-lg">Kitebind reads Dokploy's template format, so its whole open catalog works as-is, and so do your own compose files.</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Some of the templates">
            {names.map((n) => <li key={n} className="border-ink/10 rounded-full border bg-white px-3.5 py-1.5 text-sm">{n}</li>)}
            <li className="text-ink-soft px-2 py-1.5 text-sm">and 835 more</li>
          </ul>
        </div>
        <CodeCard label="Template files" files={{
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
        }} />
      </div>
    </Sky>
  );
}

function Security() {
  const points: [string, string][] = [
    ["No inbound ports", "Agents call the console; nothing new listens on your servers."],
    ["Signed instructions", "Made for one server, never older than the last, signed by your console."],
    ["Apps on localhost", "Services publish on 127.0.0.1 only. Caddy is the way in."],
    ["Nothing silently deleted", "An app leaves a server only when you remove it."],
    ["One-time install secrets", "Adding a server never puts your password on it."],
    ["Public agent source", "Read exactly what runs on your machines."],
  ];
  return (
    <Sky tone="deep" id="security" label="Security" className="px-5 py-20 sm:px-10 sm:py-24">
      <Clouds />
      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Eyebrow>Security</Eyebrow>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Built for servers you care about.</h2>
        </div>
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {points.map(([t, d]) => (
            <li key={t} className="rounded-3xl bg-white/25 p-6 backdrop-blur">
              <p className="flex items-center gap-2.5 font-semibold"><span className="bg-ink flex size-5 items-center justify-center rounded-full"><CheckIcon className="size-3 text-white" /></span>{t}</p>
              <p className="text-ink-soft mt-2 text-[15px] leading-relaxed">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </Sky>
  );
}

function Pricing() {
  return (
    <Sky tone="haze" id="pricing" label="Pricing" className="px-5 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Pricing</Eyebrow>
        <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">Free, on your own servers.</h2>
        <div className="mt-12 rounded-3xl bg-white p-8 text-left shadow-[0_20px_40px_-30px_rgb(36_80_216/45%)] sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <p className="text-6xl font-semibold tracking-tight">€0<span className="text-ink-soft ml-3 text-base font-normal tracking-normal">forever, for everyone who runs it</span></p>
            <Pill href="#install">Install it<ArrowRightIcon className="size-4" /></Pill>
          </div>
          <ul className="mt-8 grid gap-3 text-[15px] sm:grid-cols-2">
            {["Personal and business use", "Unlimited servers and apps", "Unlimited team members", "Every feature included"].map((t) => (
              <li key={t} className="flex items-center gap-3"><span className="sky-deep flex size-5 items-center justify-center rounded-full"><CheckIcon className="size-3 text-white" /></span>{t}</li>
            ))}
          </ul>
          <p className="text-ink-soft border-ink/10 mt-8 border-t pt-6 text-sm">Source-available under the Kitebind License. Not for military use, and not to be sold as a hosted service.</p>
        </div>
      </div>
    </Sky>
  );
}

function Closing() {
  return (
    <Sky tone="deep" label="Get started" className="px-6 py-20 text-center">
      <Kite className="pointer-events-none absolute top-10 right-[8%] h-24 rotate-12 max-sm:hidden" />
      <Flight className="top-[48%] right-[6%] w-72 text-white/50 max-sm:hidden" />
      <h2 className="relative mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Your servers, finally in one place.</h2>
      <p className="text-ink-soft relative mx-auto mt-4 max-w-lg text-lg">Install the console in a few minutes, then add servers one command at a time.</p>
      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <Pill href="#install">Install Kitebind<ArrowRightIcon className="size-4" /></Pill>
        <Pill href={DOCS} look="line">Read the docs<ArrowUpRightIcon className="size-4" /></Pill>
      </div>
    </Sky>
  );
}

function Footer() {
  const cols: [string, [string, string][]][] = [
    ["Product", [["#features", "Features"], ["#servers", "Servers"], ["#templates", "Templates"], ["#install", "Install"]]],
    ["Docs", [[DOCS, "Documentation"], [`${DOCS}/installation.md`, "Installation"], [`${DOCS}/apps-and-templates.md`, "Apps and templates"], [`${DOCS}/agent.md`, "The kite agent"]]],
    ["Source", [[`${GITHUB}/server`, "Server and console"], [`${GITHUB}/agent`, "Agent"], [`${GITHUB}/installer`, "Installer"], [`${GITHUB}/deploy`, "Self-hosting files"]]],
  ];
  return (
    <footer className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="grid content-start gap-4"><Logo /><p className="text-muted-foreground max-w-xs text-sm">The self-hosted Docker manager with a firewall built in.</p></div>
        {cols.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <p className="mb-3 text-sm font-medium">{title}</p>
            <ul className="text-muted-foreground grid gap-2 text-sm">{links.map(([h, t]) => <li key={t}><a className="hover:text-foreground" href={h} {...linkProps(h)}>{t}</a></li>)}</ul>
          </nav>
        ))}
      </div>
      <p className="text-muted-foreground border-t py-6 text-xs">© 2026 Elias Lindholm · Kitebind License 1.0</p>
    </footer>
  );
}
