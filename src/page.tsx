import { useState } from "react";
import {
  ArrowRightIcon, ArrowUpRightIcon, BotIcon, BoxesIcon, CheckIcon, CloudIcon, CopyIcon, EyeIcon, GlobeIcon, KeyRoundIcon,
  LayoutDashboardIcon, LayoutTemplateIcon, ListChecksIcon, LockIcon, type LucideIcon, PanelLeftIcon, RadioTowerIcon,
  ServerIcon, ShieldCheckIcon, TrashIcon, UsersIcon,
} from "lucide-react";

const GITHUB = "https://github.com/Kitebind";
const DOCS = "https://github.com/Kitebind/landing/tree/main/docs";
const ext = { target: "_blank", rel: "noreferrer" } as const;
const linkProps = (href: string) => (href.startsWith("http") ? ext : {});
const cn = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

const INSTALL = {
  "All-in-one": `curl -fsSLo kitebind-install https://github.com/Kitebind/installer/releases/latest/download/kitebind-install-$(uname -m)-linux
chmod +x kitebind-install
sudo ./kitebind-install aio --domain kitebind.example.com`,
  "Add a server": `# copied from Console → Agents → Install an agent
sudo ./kitebind-install agent --url https://kitebind.example.com --secret kbe_…`,
};

export function Page() {
  return (
    <>
      <a href="#main" className="bg-primary text-primary-foreground sr-only z-50 rounded-md px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Install />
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

/* ------------------------------------------------------------------ the console's components, in plain Tailwind */

const Kite = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 22 30" className={className}><path d="M11 0 22 11H0Z" fill="#ffc933" /><path d="M0 11H11V30Z" fill="#fff" /><path d="M22 11H11V30Z" fill="#fff" opacity=".7" /></svg>
);

/** The big kite from the console's sign-in page. */
const BigKite = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="900 180 360 440" className={className}>
    <path d="M1078 190 924 316 1026 390Z" fill="#ffd866" /><path d="M1078 190 1246 428 1026 390Z" fill="#ffc933" />
    <path d="M924 316 1026 390 988 610Z" fill="#5b7ff2" /><path d="M1246 428 1026 390 988 610Z" fill="#2f56d3" />
  </svg>
);

const Brand = () => (
  <a href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
    <span className="bg-primary flex size-8 items-center justify-center rounded-lg"><Kite className="h-5" /></span>Kitebind
  </a>
);

const BUTTON = {
  default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
  outline: "border bg-background shadow-xs hover:bg-accent dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
  ghost: "hover:bg-accent text-muted-foreground hover:text-foreground",
};
function Button({ href, children, variant = "default", size = "default" }: { href: string; children: React.ReactNode; variant?: keyof typeof BUTTON; size?: "default" | "lg" }) {
  return (
    <a href={href} {...linkProps(href)} className={cn("inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all [&_svg]:size-4", size === "lg" ? "h-10 px-6" : "h-9 px-4", BUTTON[variant])}>
      {children}
    </a>
  );
}

const Badge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={cn("inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap", className)}>{children}</span>
);

type Tone = "go" | "stop" | "look" | "";
const TINT: Record<Tone, [string, string]> = {
  go: ["bg-success/10 text-success", "bg-success"], stop: ["bg-destructive/10 text-destructive", "bg-destructive"],
  look: ["bg-warning/12 text-warning", "bg-warning"], "": ["bg-muted text-muted-foreground", "bg-muted-foreground"],
};
const State = ({ tone = "", children }: { tone?: Tone; children: React.ReactNode }) => (
  <Badge className={cn("border-transparent", TINT[tone][0])}><span aria-hidden="true" className={cn("size-1.5 rounded-full", TINT[tone][1])} />{children}</Badge>
);

const Card = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn("bg-card text-card-foreground rounded-xl border shadow-sm", className)}>{children}</div>
);

/** A section's heading, set like the console's page headers. */
function Heading({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <header className="grid content-start gap-3">
      <p className="text-primary text-sm font-medium">{kicker}</p>
      <h2 className="max-w-2xl text-3xl leading-tight font-semibold tracking-[-0.02em] text-balance sm:text-4xl">{title}</h2>
      {lead && <p className="text-muted-foreground max-w-2xl text-pretty sm:text-lg">{lead}</p>}
    </header>
  );
}

const Wrap = ({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) => (
  <section id={id} className={cn("mx-auto w-full max-w-6xl scroll-mt-20 px-4 md:px-8", className)}>{children}</section>
);

/** Code with line numbers, as in the console's command boxes. */
function Code({ text }: { text: string }) {
  return (
    <ol className="font-mono text-[13px] leading-relaxed">
      {text.split("\n").map((line, i) => (
        <li key={i} className="flex gap-4">
          <span aria-hidden="true" className="text-muted-foreground/60 w-4 shrink-0 text-right select-none">{i + 1}</span>
          <span className="min-w-0 break-all whitespace-pre-wrap">{tokens(line)}</span>
        </li>
      ))}
    </ol>
  );
}

function tokens(line: string): React.ReactNode {
  if (/^\s*(#|\/\/)/.test(line)) return <span className="text-muted-foreground">{line}</span>;
  const out: React.ReactNode[] = [];
  const re = /("[^"]*"|\$\{[^}]+\}|https?:\/\/[^\s"]+|\[\[?[\w.]+\]\]?|^\s*[\w.-]+(?=\s*(?:=\s|:))|^(?:sudo|curl|chmod)\b|(?<=sudo )\S+|\s--?[\w-]+)/g;
  let last = 0, k = 0;
  for (let m = re.exec(line); m; m = re.exec(line)) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const t = m[0];
    const cls = t.startsWith('"') || t.startsWith("http") ? "text-success"
      : t.startsWith("${") ? "text-warning"
      : t.startsWith("[") || /^(sudo|curl|chmod|\.\/kitebind-install)$/.test(t.trim()) ? "text-primary"
      : t.trim().startsWith("-") ? "text-muted-foreground" : "";
    out.push(<span key={k++} className={cls}>{t}</span>);
    last = m.index + t.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out.length ? out : " ";
}

/** A card with shadcn-style tabs and a copy button. */
function CodeCard<T extends string>({ files, label }: { files: Record<T, string>; label: string }) {
  const names = Object.keys(files) as T[];
  const [tab, setTab] = useState<T>(names[0]);
  const [copied, setCopied] = useState(false);
  const text = files[tab];
  const copy = () => navigator.clipboard?.writeText(text.split("\n").filter((l) => !l.startsWith("#")).join("\n")).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); });
  return (
    <Card className="min-w-0 p-3">
      <div className="flex items-center justify-between gap-2 pb-3">
        <div role="tablist" aria-label={label} className="bg-muted text-muted-foreground inline-flex min-w-0 rounded-lg p-[3px]">
          {names.map((n) => (
            <button key={n} type="button" role="tab" aria-selected={tab === n} onClick={() => setTab(n)}
              className={cn("truncate rounded-md px-3 py-1 text-sm font-medium transition-colors", tab === n ? "bg-background text-foreground dark:bg-input/30 shadow-sm" : "hover:text-foreground")}>{n}</button>
          ))}
        </div>
        <button type="button" aria-label={`Copy ${tab}`} onClick={copy} className={cn("inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-3 text-sm font-medium", BUTTON.outline)}>
          {copied ? <CheckIcon className="text-success size-4" /> : <CopyIcon className="size-4" />}{copied ? "Copied" : "Copy"}
        </button>
        <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
      </div>
      <div role="tabpanel" aria-label={tab} className="bg-muted/60 rounded-lg p-4"><Code text={text} /></div>
    </Card>
  );
}

/* ------------------------------------------------------------------ sections */

function Nav() {
  const links: [string, string][] = [["#features", "Features"], ["#servers", "Servers"], ["#templates", "Templates"], ["#pricing", "Pricing"], [DOCS, "Docs"]];
  return (
    <header className="bg-background/90 sticky top-0 z-40 border-b backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
        <Brand />
        <ul className="text-muted-foreground hidden items-center gap-6 text-sm md:flex">
          {links.map(([h, t]) => <li key={t}><a className="hover:text-foreground transition-colors" href={h} {...linkProps(h)}>{t}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <span className="max-sm:hidden"><Button href={GITHUB} variant="ghost">GitHub</Button></span>
          <Button href="#install">Install</Button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <div className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent_60%)]" />
      <BigKite className="pointer-events-none absolute top-12 right-[4%] -z-10 hidden h-64 origin-bottom animate-[kite-sway_7s_ease-in-out_infinite] lg:block xl:right-[10%]" />
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-24 md:px-8 md:pt-24">
        <div className="grid max-w-2xl justify-items-start gap-6">
          <Badge className="bg-background/70 text-muted-foreground rounded-full px-3 py-1 backdrop-blur"><span className="bg-success size-1.5 rounded-full" />Self-hosted · free for personal and business use</Badge>
          <h1 className="text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.03em] text-balance sm:text-6xl">Every container, on every server, in one place.</h1>
          <p className="text-muted-foreground text-lg text-pretty">
            Kitebind is a Docker manager with a firewall built in. One small agent per server deploys apps from 850+
            templates, controls every container, gives apps a domain with HTTPS and keeps bots out.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="#install" size="lg">Install Kitebind<ArrowRightIcon /></Button>
            <Button href={DOCS} variant="outline" size="lg">Read the docs<ArrowUpRightIcon /></Button>
          </div>
        </div>
        <ConsolePreview />
      </div>
    </div>
  );
}

/** The console's Overview page, drawn with the console's own layout and components. */
function ConsolePreview() {
  const nav: [string, [string, LucideIcon][]][] = [
    ["", [["Overview", LayoutDashboardIcon]]],
    ["Docker", [["Apps", BoxesIcon], ["Servers", ServerIcon], ["Templates", LayoutTemplateIcon]]],
    ["Protection", [["Firewall", ShieldCheckIcon], ["Rules", ListChecksIcon], ["Bot check", BotIcon]]],
    ["Traffic", [["Sites", GlobeIcon], ["Agents", RadioTowerIcon], ["Domains", CloudIcon]]],
    ["Workspace", [["Team", UsersIcon]]],
  ];
  const facts: [string, string, string, number[]][] = [
    ["Apps", "6", "6 running", [2, 3, 3, 4, 5, 5, 6]], ["Servers", "3", "of 3 connected", []],
    ["Sites", "4", "Behind the firewall", []], ["Bot checks", "2", "Active", []],
  ];
  const apps: [string, string, Tone, string][] = [
    ["plausible", "edge-1 · analytics.example.com", "go", "Running"],
    ["n8n", "edge-1 · flows.example.com", "go", "Running"],
    ["uptime-kuma", "edge-2 · status.example.com", "go", "Running"],
    ["immich", "home-lab · photos.example.com", "look", "Deploying"],
  ];
  const changes: [string, string][] = [["Deployed immich to home-lab", "you, just now"], ["Added a rule: block a country", "Alex, 12 minutes ago"], ["Connected server edge-2", "you, yesterday"]];
  return (
    <figure className="bg-sidebar mt-14 overflow-hidden rounded-2xl border p-2 shadow-[0_30px_80px_-40px_color-mix(in_oklab,var(--primary)_55%,transparent)]">
      <figcaption className="sr-only">The Kitebind console: an overview of apps, servers and protection.</figcaption>
      <div className="flex">
        <div aria-hidden="true" className="hidden w-52 shrink-0 flex-col gap-3 p-2 text-sm md:flex">
          <div className="flex items-center gap-2 p-1.5">
            <span className="bg-primary flex size-8 shrink-0 items-center justify-center rounded-lg"><Kite className="h-5" /></span>
            <span className="grid leading-tight"><span className="font-semibold">Kitebind</span><span className="text-muted-foreground text-xs">Home lab</span></span>
          </div>
          {nav.map(([group, links]) => (
            <div key={group} className="grid gap-0.5">
              {group && <p className="text-muted-foreground px-2 py-1 text-xs font-medium">{group}</p>}
              {links.map(([label, Icon]) => (
                <span key={label} className={cn("flex h-8 items-center gap-2 rounded-md px-2 [&_svg]:size-4", label === "Overview" ? "bg-background ring-border/60 font-medium shadow-xs ring-1" : "text-sidebar-foreground/80")}><Icon />{label}</span>
              ))}
            </div>
          ))}
        </div>
        <div className="bg-background min-w-0 flex-1 overflow-hidden rounded-xl shadow-sm ring-1 ring-black/5 dark:ring-white/5">
          <div aria-hidden="true" className="flex h-12 items-center gap-2 border-b px-4 text-sm">
            <PanelLeftIcon className="text-muted-foreground size-4" />
            <span className="bg-border mx-1 h-4 w-px" />
            <span className="text-muted-foreground">Home lab</span><span className="text-muted-foreground">/</span><span>Overview</span>
          </div>
          <div className="grid gap-7 p-4 text-left md:p-7">
            <div className="grid gap-1.5">
              <p className="text-2xl leading-tight font-semibold tracking-[-0.02em]">Your apps are running</p>
              <p className="text-muted-foreground text-sm">6 apps running on 3 servers. Last check-in 20 seconds ago.</p>
            </div>
            <dl className="bg-border grid grid-cols-2 gap-px overflow-hidden rounded-xl border lg:grid-cols-4">
              {facts.map(([k, v, x, trend]) => (
                <div key={k} className="bg-card grid content-start gap-1 p-4">
                  <dt className="text-muted-foreground text-[13px]">{k}</dt>
                  <dd className="flex items-end justify-between gap-3">
                    <span className="grid"><span className="text-2xl leading-tight font-semibold tracking-tight tabular-nums">{v}</span><span className="text-muted-foreground text-xs">{x}</span></span>
                    {trend.length > 0 && <Spark values={trend} />}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_18rem]">
              <div className="grid gap-4">
                <p className="text-[15px] font-semibold tracking-tight">Your apps</p>
                <ul className="grid gap-3 text-sm">
                  {apps.map(([name, where, tone, label]) => (
                    <li key={name} className="flex items-center justify-between gap-3">
                      <span className="grid min-w-0"><span className="truncate font-medium">{name}</span><span className="text-muted-foreground truncate text-[13px]">{where}</span></span>
                      <State tone={tone}>{label}</State>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-muted/60 grid gap-4 rounded-xl p-5 max-xl:hidden">
                <p className="text-[15px] font-semibold tracking-tight">Recent changes</p>
                <ul className="grid gap-3 text-sm">{changes.map(([t, who]) => <li key={t}>{t}<span className="text-muted-foreground block text-[13px]">{who}</span></li>)}</ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

function Spark({ values }: { values: number[] }) {
  const top = Math.max(...values, 1), step = 72 / Math.max(1, values.length - 1);
  const pts = values.map((v, i) => `${(i * step).toFixed(1)},${(26 - (v / top) * 24).toFixed(1)}`).join(" ");
  return <svg aria-hidden="true" viewBox="0 0 72 28" className="mb-1 h-7 w-[72px] shrink-0 overflow-visible max-sm:hidden"><polyline points={`0,28 ${pts} 72,28`} className="fill-chart-1/12" /><polyline points={pts} fill="none" className="stroke-chart-1" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" /></svg>;
}

function Install() {
  return (
    <Wrap id="install" className="grid items-center gap-10 py-20 lg:grid-cols-[1fr_1.3fr]">
      <Heading kicker="Install" title="Up and running in a few minutes." lead="One command installs the console and an agent on the same server. Add more servers later with a one-time secret from the console." />
      <div className="grid min-w-0 gap-3">
        <CodeCard label="Install" files={INSTALL} />
        <p className="text-muted-foreground text-sm">Linux on x86_64 or arm64. Installs Docker if needed; run it again to upgrade. <a className="text-foreground underline underline-offset-4" href={`${DOCS}/installation.md`} {...ext}>All options</a></p>
      </div>
    </Wrap>
  );
}

function Features() {
  const items: [LucideIcon, string, string][] = [
    [BoxesIcon, "Apps from templates", "Pick from 850+ templates or paste your own compose file. Passwords, keys and a domain are generated for you."],
    [ServerIcon, "Every container", "See every container on each server, the ones you started by hand too. Start, stop, restart, remove and read logs."],
    [GlobeIcon, "Domains with HTTPS", "Give an app a domain and the agent routes it through Caddy with a certificate. Try a free sslip.io name first."],
    [ShieldCheckIcon, "Firewall and bot check", "Block countries, networks and bad bots in front of your sites, with a quiet bot check instead of puzzles."],
  ];
  return (
    <Wrap id="features" className="grid gap-10 border-t py-20">
      <Heading kicker="Features" title="A Docker manager that also guards the door." lead="Everything you would otherwise script by hand, across every server you own." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([Icon, title, text]) => (
          <li key={title}><Card className="grid h-full content-start gap-3 p-6">
            <span className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-lg"><Icon className="size-5" /></span>
            <h3 className="font-semibold tracking-tight">{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
          </Card></li>
        ))}
      </ul>
    </Wrap>
  );
}

function Servers() {
  const rows: [string, string, string, Tone, string][] = [
    ["kb-plausible-plausible-1", "1.2%", "214 MB", "go", "Running"],
    ["kb-n8n-n8n-1", "2.8%", "331 MB", "go", "Running"],
    ["kb-uptime-kuma-1", "0.6%", "88 MB", "go", "Running"],
    ["postgres", "0.9%", "182 MB", "go", "Running"],
    ["backup-job", "–", "–", "", "Exited"],
  ];
  return (
    <Wrap id="servers" className="grid items-center gap-10 border-t py-20 lg:grid-cols-2">
      <div className="grid gap-6">
        <Heading kicker="Servers" title="Every container, not just yours." lead="Each agent reports its machine and all of its containers. It calls your console; nothing ever connects to it." />
        <ul className="grid gap-3 text-sm">
          {["CPU, memory and disk for every machine and container", "Start, stop, restart, remove and read logs", "Add a server with one command and a one-time secret"].map((t) => (
            <li key={t} className="flex items-start gap-2.5"><CheckIcon className="text-primary mt-0.5 size-4 shrink-0" />{t}</li>
          ))}
        </ul>
      </div>
      <Card className="min-w-0 overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b p-4">
          <div className="grid gap-0.5"><p className="font-semibold">edge-1</p><p className="text-muted-foreground text-xs">Ubuntu 24.04 · Docker 29.1 · 4 cores</p></div>
          <State tone="go">Online</State>
        </div>
        <table className="w-full table-fixed text-sm">
          <caption className="sr-only">Containers on an example server</caption>
          <thead className="text-muted-foreground text-left"><tr className="border-b"><th className="w-[50%] px-4 py-2.5 font-medium">Container</th><th className="font-medium">CPU</th><th className="font-medium max-sm:hidden">Memory</th><th className="pr-4 text-right font-medium">State</th></tr></thead>
          <tbody>
            {rows.map(([c, cpu, mem, tone, label]) => (
              <tr key={c} className="hover:bg-muted/50 border-b last:border-0">
                <td className="truncate px-4 py-3 font-mono text-[13px]">{c}</td>
                <td className="text-muted-foreground tabular-nums">{cpu}</td>
                <td className="text-muted-foreground tabular-nums max-sm:hidden">{mem}</td>
                <td className="pr-4 text-right"><State tone={tone}>{label}</State></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </Wrap>
  );
}

function Templates() {
  const names = ["Plausible", "n8n", "Uptime Kuma", "Grafana", "Gitea", "Nextcloud", "Ghost", "Immich", "Vaultwarden", "Supabase", "Metabase", "Outline", "Mattermost", "Jellyfin", "Umami", "Directus", "Pocketbase", "Paperless-ngx"];
  return (
    <Wrap id="templates" className="grid items-center gap-10 border-t py-20 lg:grid-cols-[1fr_1.1fr]">
      <div className="grid gap-6">
        <Heading kicker="Templates" title="850+ apps, one click each." lead="Kitebind keeps its own template catalog in the Dokploy format: a docker-compose.yml plus a template.toml is all a template needs, and your own compose files work too." />
        <ul className="flex flex-wrap gap-2" aria-label="Some of the templates">
          {names.map((n) => <li key={n}><Badge className="bg-card px-2.5 py-1 text-[13px] font-normal">{n}</Badge></li>)}
          <li className="text-muted-foreground px-1 py-1 text-[13px]">and 835 more</li>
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
    </Wrap>
  );
}

function Security() {
  const points: [LucideIcon, string, string][] = [
    [RadioTowerIcon, "No inbound ports", "Agents call the console; nothing new listens on your servers."],
    [ListChecksIcon, "Signed instructions", "Made for one server, never older than the last, signed by your console."],
    [LockIcon, "Apps on localhost", "Services publish on 127.0.0.1 only. Caddy is the way in."],
    [TrashIcon, "Nothing silently deleted", "An app leaves a server only when you remove it."],
    [KeyRoundIcon, "One-time install secrets", "Adding a server never puts your password on it."],
    [EyeIcon, "Public agent source", "Read exactly what runs on your machines."],
  ];
  return (
    <Wrap id="security" className="grid gap-10 border-t py-20">
      <Heading kicker="Security" title="Built for servers you care about." />
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {points.map(([Icon, t, d], i) => (
          <li key={t} className="grid gap-1 rounded-lg border p-4 text-sm">
            <span className="mb-1 flex items-center justify-between"><Icon className="text-primary size-5" /><span className="text-muted-foreground text-xs tabular-nums">{i + 1}</span></span>
            <b className="font-medium">{t}</b>
            <span className="text-muted-foreground">{d}</span>
          </li>
        ))}
      </ol>
    </Wrap>
  );
}

function Pricing() {
  return (
    <Wrap id="pricing" className="grid items-center gap-10 border-t py-20 lg:grid-cols-[1fr_1.2fr]">
      <Heading kicker="Pricing" title="Free, on your own servers." lead="No paid tier and no limits. Run it for yourself or your business." />
      <Card className="grid gap-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="text-5xl font-semibold tracking-tight">€0<span className="text-muted-foreground ml-2 text-sm font-normal tracking-normal">forever</span></p>
          <Button href="#install">Install Kitebind<ArrowRightIcon /></Button>
        </div>
        <ul className="grid gap-3 text-sm sm:grid-cols-2">
          {["Personal and business use", "Unlimited servers and apps", "Unlimited team members", "Every feature included"].map((t) => <li key={t} className="flex items-center gap-2.5"><CheckIcon className="text-success size-4" />{t}</li>)}
        </ul>
        <p className="text-muted-foreground border-t pt-5 text-sm">Source-available under the Kitebind License. Not for military use, and not to be sold as a hosted service.</p>
      </Card>
    </Wrap>
  );
}

function Closing() {
  return (
    <Wrap className="pb-20">
      <div className="relative isolate overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#86aef0_0%,#5d86e0_55%,#2450d8_100%)] px-6 py-20 text-center text-[#081030]">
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
    ["Product", [["#features", "Features"], ["#servers", "Servers"], ["#templates", "Templates"], ["#install", "Install"]]],
    ["Docs", [[DOCS, "Documentation"], [`${DOCS}/installation.md`, "Installation"], [`${DOCS}/apps-and-templates.md`, "Apps and templates"], [`${DOCS}/agent.md`, "The kite agent"]]],
    ["Source", [[`${GITHUB}/server`, "Server and console"], [`${GITHUB}/agent`, "Agent"], [`${GITHUB}/templates`, "Templates"], [`${GITHUB}/installer`, "Installer"]]],
  ];
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)] md:px-8">
        <div className="grid content-start gap-4"><Brand /><p className="text-muted-foreground max-w-xs text-sm">The self-hosted Docker manager with a firewall built in.</p></div>
        {cols.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <p className="mb-3 text-sm font-medium">{title}</p>
            <ul className="text-muted-foreground grid gap-2 text-sm">{links.map(([h, t]) => <li key={t}><a className="hover:text-foreground" href={h} {...linkProps(h)}>{t}</a></li>)}</ul>
          </nav>
        ))}
      </div>
      <p className="text-muted-foreground mx-auto max-w-6xl border-t px-4 py-6 text-xs md:px-8">© 2026 Elias Lindholm · Kitebind License 1.0</p>
    </footer>
  );
}
