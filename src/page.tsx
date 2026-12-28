import { KitebindHero } from "./stageshow/KitebindHero";
import { FirewallDemo } from "./stageshow/FirewallDemo";
import { AddServerDemo } from "./stageshow/AddServerDemo";
import { useState } from "react";
import {
  ArrowRightIcon, ArrowUpRightIcon, CheckIcon, CopyIcon, EyeIcon, KeyRoundIcon, ListChecksIcon,
  LockIcon, type LucideIcon, RadioTowerIcon, TrashIcon,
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
/** What a copy button puts on the clipboard: the commands, without comment lines. */
const runnable = (text: string) => text.split("\n").filter((l) => !l.startsWith("#")).join("\n");

export function Page() {
  return (
    <>
      <a href="#main" className="bg-primary text-primary-foreground sr-only z-50 rounded-md px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Templates />
        <Servers />
        <Edge />
        <Install />
        <Security />
        <Pricing />
        <Closing />
      </main>
      <Footer />
    </>
  );
}

/* ------------------------------------------------------------------ parts */

const Kite = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 22 30" className={className}><path d="M11 0 22 11H0Z" fill="#ffc933" /><path d="M0 11H11V30Z" fill="#fff" /><path d="M22 11H11V30Z" fill="#fff" opacity=".7" /></svg>
);

const Brand = () => (
  <a href="/" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
    <Kite className="h-6" />Kitebind
  </a>
);

const BUTTON = {
  default: "bg-white text-[#07080c] hover:bg-white/85",
  outline: "border border-white/15 text-foreground hover:bg-white/6",
  ghost: "text-muted-foreground hover:text-foreground hover:bg-white/6",
};
function Button({ href, children, variant = "default", size = "default" }: { href: string; children: React.ReactNode; variant?: keyof typeof BUTTON; size?: "default" | "lg" }) {
  return (
    <a href={href} {...linkProps(href)} className={cn("inline-flex shrink-0 items-center justify-center gap-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors [&_svg]:size-4", size === "lg" ? "h-11 px-5" : "h-9 px-4", BUTTON[variant])}>
      {children}
    </a>
  );
}

type Tone = "go" | "stop" | "look" | "";
const TINT: Record<Tone, string> = {
  go: "bg-success/12 text-success", stop: "bg-destructive/12 text-destructive", look: "bg-warning/14 text-warning", "": "bg-white/6 text-muted-foreground",
};
const State = ({ tone = "", children }: { tone?: Tone; children: React.ReactNode }) => (
  <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap", TINT[tone])}>
    <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />{children}
  </span>
);

const Card = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn("bg-card text-card-foreground rounded-2xl border border-white/10", className)}>{children}</div>
);

function Heading({ title, lead, id }: { title: string; lead?: string; id?: string }) {
  return (
    <header className="grid content-start gap-4">
      <h2 id={id} className="max-w-2xl text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-[2.6rem]">{title}</h2>
      {lead && <p className="text-muted-foreground max-w-xl text-pretty sm:text-lg">{lead}</p>}
    </header>
  );
}

const Wrap = ({ id, className, children, label }: { id?: string; className?: string; children: React.ReactNode; label?: string }) => (
  <section id={id} aria-labelledby={label} className={cn("mx-auto w-full max-w-6xl scroll-mt-20 px-4 md:px-8", className)}>{children}</section>
);

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = (text: string) => navigator.clipboard?.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); });
  return [copied, copy] as const;
}

/** Code with line numbers, as in the console's command boxes. */
function Code({ text }: { text: string }) {
  return (
    <ol className="font-mono text-[13px] leading-relaxed">
      {text.split("\n").map((line, i) => (
        <li key={i} className="flex gap-4">
          <span aria-hidden="true" className="w-4 shrink-0 text-right text-white/25 select-none">{i + 1}</span>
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
      : t.startsWith("[") || /^(sudo|curl|chmod|\.\/kitebind-install)$/.test(t.trim()) ? "text-link"
      : t.trim().startsWith("-") ? "text-muted-foreground" : "";
    out.push(<span key={k++} className={cls}>{t}</span>);
    last = m.index + t.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out.length ? out : " ";
}

/** A card with tabs and a copy button. */
function CodeCard<T extends string>({ files, label }: { files: Record<T, string>; label: string }) {
  const names = Object.keys(files) as T[];
  const [tab, setTab] = useState<T>(names[0]);
  const [copied, copy] = useCopy();
  const text = files[tab];
  return (
    <Card className="min-w-0 p-2">
      <div className="flex items-center justify-between gap-2 p-1 pb-2">
        <div role="tablist" aria-label={label} className="inline-flex min-w-0 rounded-lg bg-white/5 p-[3px]">
          {names.map((n) => (
            <button key={n} type="button" role="tab" aria-selected={tab === n} onClick={() => setTab(n)}
              className={cn("truncate rounded-md px-3 py-1 text-sm font-medium transition-colors", tab === n ? "bg-white/10 text-foreground" : "text-muted-foreground hover:text-foreground")}>{n}</button>
          ))}
        </div>
        <button type="button" aria-label={`Copy ${tab}`} onClick={() => copy(runnable(text))} className={cn("inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3 text-sm font-medium", BUTTON.outline)}>
          {copied ? <CheckIcon className="text-success size-4" /> : <CopyIcon className="size-4" />}{copied ? "Copied" : "Copy"}
        </button>
        <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
      </div>
      <div role="tabpanel" aria-label={tab} className="rounded-xl bg-[#08090d] p-4"><Code text={text} /></div>
    </Card>
  );
}

/** The install command on one line, copying all three. The page's main action. */
function InstallLine() {
  const [copied, copy] = useCopy();
  const first = INSTALL["All-in-one"].split("\n")[0];
  return (
    <div className="flex max-w-xl items-center gap-3 rounded-xl border border-white/12 bg-[#07080c]/85 p-1.5 pl-4 shadow-[0_18px_40px_-24px_#000]">
      <code className="min-w-0 flex-1 truncate font-mono text-[13.5px] text-[#d4d7de]"><span aria-hidden="true" className="text-link mr-2 select-none">$</span>{first}</code>
      <button type="button" onClick={() => copy(runnable(INSTALL["All-in-one"]))}
        className="bg-kite hover:bg-kite/90 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-sm font-semibold text-[#14161b] transition-colors">
        {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}{copied ? "Copied" : "Copy install"}
      </button>
      <span className="sr-only" aria-live="polite">{copied ? "Install commands copied" : ""}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ sections */

function Nav() {
  const links: [string, string][] = [["#templates", "Templates"], ["#servers", "Servers"], ["#security", "Security"], ["#pricing", "Pricing"], [DOCS, "Docs"]];
  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-[#07080c]/75 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
        <Brand />
        <ul className="text-muted-foreground hidden items-center gap-7 text-sm md:flex">
          {links.map(([h, t]) => <li key={t}><a className="hover:text-foreground transition-colors" href={h} {...linkProps(h)}>{t}</a></li>)}
        </ul>
        <div className="flex items-center gap-1.5">
          <span className="max-sm:hidden"><Button href={GITHUB} variant="ghost">GitHub</Button></span>
          <Button href="#install">Install</Button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* A night sky that turns Kitebind blue towards the horizon, where the console sits. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#07080c_0%,#0a1230_28%,#16308f_58%,#2450d8_76%,#1a3797_88%,#07080c_100%)]" />
      <div aria-hidden="true" className="stars absolute inset-x-0 top-0 -z-10 h-[46%]" />
      <div className="mx-auto max-w-6xl px-4 pt-16 md:px-8 md:pt-24">
        <div className="grid max-w-[40rem] grid-cols-[minmax(0,1fr)] justify-items-start gap-6">
          <h1 id="hero-title" className="text-[2.6rem] leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-[4.1rem]">Every container, on every server, in one place.</h1>
          <p className="max-w-xl text-lg text-pretty text-[#b8bdd0]">
            Kitebind is a self-hosted Docker manager with a firewall built in. Deploy 850+ apps across your servers and keep
            every one of them on a string.
          </p>
          <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-3">
            <InstallLine />
            <p className="text-[13px] text-[#8e95ad]">Linux on x86_64 or arm64 · installs Docker if needed · free for personal and business use</p>
          </div>
        </div>
        <figure className="relative mx-auto mt-16 -mr-4 -ml-4 max-w-[1040px] md:mx-auto">
          <figcaption className="sr-only">The Kitebind console deploying Immich from Templates: search, Deploy, the Deploy Immich panel with its generated domain, then Apps, where the new app goes from Deploying to Running.</figcaption>
          {/* The kite and its string are one drawing whose bottom-left corner is the knot on the window's top edge. */}
          <svg aria-hidden="true" viewBox="0 0 520 620" className="pointer-events-none absolute bottom-[calc(100%-28px)] left-1/2 hidden h-[620px] w-[520px] overflow-visible lg:block">
            <path d="M320 320 C 300.8 434, 147.2 518, 0 620" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.4" />
            <g transform="translate(320 320) scale(.611) translate(-988 -610)">
              <g className="kite-fly">
                <path d="M1078 190 924 316 1026 390Z" fill="#ffd866" /><path d="M1078 190 1246 428 1026 390Z" fill="#ffc933" />
                <path d="M924 316 1026 390 988 610Z" fill="#9db3ff" /><path d="M1246 428 1026 390 988 610Z" fill="#5b7ff2" />
              </g>
            </g>
          </svg>
          <KitebindHero />
          <span aria-hidden="true" className="bg-kite absolute top-[28px] left-1/2 z-10 hidden size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-[#ffc933]/25 lg:block" />
        </figure>
      </div>
    </section>
  );
}

function Templates() {
  const names = ["Plausible", "n8n", "Uptime Kuma", "Immich", "Vaultwarden", "Jellyfin", "Paperless-ngx", "Home Assistant", "Grafana", "Ghost", "Nextcloud AIO", "Supabase", "Metabase", "Outline", "Mattermost", "Umami", "Directus", "PocketBase", "BookStack", "Forgejo", "Excalidraw", "Actual Budget", "Audiobookshelf", "Authentik", "Baserow", "WordPress", "Penpot", "Wiki.js"];
  return (
    <Wrap id="templates" label="templates-title" className="grid items-start gap-12 py-24 md:py-32 lg:grid-cols-[1fr_1.1fr]">
      <div className="grid gap-8">
        <Heading id="templates-title" title="850+ apps, one click each." lead="Kitebind keeps its own template catalog in the Dokploy format. Passwords, keys and a domain are generated for you, and your own compose files work too." />
        <ul className="flex flex-wrap gap-1.5" aria-label="Some of the templates">
          {names.map((n) => <li key={n} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[13px] text-[#d4d7de]">{n}</li>)}
          <li className="text-muted-foreground px-1.5 py-1 text-[13px]">and 820 more</li>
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

function Servers() {
  return (
    <Wrap id="servers" label="servers-title" className="grid items-center gap-12 border-t border-white/6 py-24 md:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)]">
      <div className="grid gap-8">
        <Heading id="servers-title" title="Add a server with one command." lead="Copy the command from the console and run it on the new machine. Its agent calls your console, nothing ever connects to it, and every container on it shows up, the ones you started by hand too." />
        <ul className="grid gap-3 text-[15px]">
          {["CPU, memory and disk for every machine and container", "Start, stop, restart, remove and read logs", "A one-time secret, never your password, on the server"].map((t) => (
            <li key={t} className="flex items-start gap-3"><CheckIcon className="text-link mt-0.5 size-4 shrink-0" />{t}</li>
          ))}
        </ul>
      </div>
      <figure className="-mx-4 min-w-0 md:mx-0">
        <figcaption className="sr-only">A terminal on a new server, nas-01, runs the Kitebind agent install command; in the console behind it, nas-01 appears in Servers as Never reported, then turns Online with its CPU, memory, disk and six running containers.</figcaption>
        <AddServerDemo />
      </figure>
    </Wrap>
  );
}

function Edge() {
  return (
    <Wrap id="edge" label="edge-title" className="grid items-center gap-12 border-t border-white/6 py-24 md:py-32 lg:grid-cols-[minmax(0,600px)_minmax(0,1fr)]">
      <figure className="-mx-4 min-w-0 md:mx-0 lg:order-first">
        <figcaption className="sr-only">The console's Firewall page, Try a request: an ordinary search address is checked and would be let through; then union select password is added to its query, and the check says SQL injection was found in the query and it would be blocked.</figcaption>
        <FirewallDemo />
      </figure>
      <div className="grid gap-8">
        <Heading id="edge-title" title="A firewall in front of every app." lead="Give an app a domain and the agent serves it through Caddy with a certificate. Every request is checked for known attacks on the way in, and you can try any address first to see what would happen." />
        <ul className="grid gap-3 text-[15px]">
          {["Watch first, then block attacks with a 403", "Block countries and networks, and set rate limits", "A quiet bot check for your forms, no puzzles", "A free sslip.io name before you point a real domain"].map((t) => (
            <li key={t} className="flex items-start gap-3"><CheckIcon className="text-link mt-0.5 size-4 shrink-0" />{t}</li>
          ))}
        </ul>
      </div>
    </Wrap>
  );
}

function Install() {
  return (
    <Wrap id="install" label="install-title" className="grid items-center gap-12 border-t border-white/6 py-24 md:py-32 lg:grid-cols-[1fr_1.3fr]">
      <Heading id="install-title" title="Up and running in a few minutes." lead="One command installs the console and an agent on the same server. Add more servers later with a one-time secret from the console, or keep the console on its own machine." />
      <div className="grid min-w-0 gap-3">
        <CodeCard label="Install" files={INSTALL} />
        <p className="text-muted-foreground text-sm">Linux on x86_64 or arm64. Installs Docker if needed; run it again to upgrade. <a className="text-foreground underline decoration-white/30 underline-offset-4 hover:decoration-white" href={`${DOCS}/installation.md`} {...ext}>All options</a></p>
      </div>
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
    <Wrap id="security" label="security-title" className="grid gap-12 border-t border-white/6 py-24 md:py-32">
      <Heading id="security-title" title="Built for servers you care about." />
      <ul className="grid border-t border-white/8 sm:grid-cols-2 lg:grid-cols-3">
        {points.map(([Icon, t, d]) => (
          <li key={t} className="grid content-start gap-2 border-b border-white/8 py-7 sm:pr-8">
            <Icon aria-hidden="true" className="text-link mb-1 size-5" />
            <b className="font-medium">{t}</b>
            <span className="text-muted-foreground text-[15px]">{d}</span>
          </li>
        ))}
      </ul>
    </Wrap>
  );
}

function Pricing() {
  return (
    <Wrap id="pricing" label="pricing-title" className="grid items-center gap-12 border-t border-white/6 py-24 md:py-32 lg:grid-cols-[1fr_1.2fr]">
      <Heading id="pricing-title" title="Free, on your own servers." lead="No paid tier and no limits. Run it for yourself or your business." />
      <Card className="grid gap-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="text-5xl font-semibold tracking-tight">€0<span className="text-muted-foreground ml-2 text-sm font-normal tracking-normal">forever</span></p>
          <Button href="#install" size="lg">Install Kitebind<ArrowRightIcon /></Button>
        </div>
        <ul className="grid gap-3 text-[15px] sm:grid-cols-2">
          {["Personal and business use", "Unlimited servers and apps", "Unlimited team members", "Every feature included"].map((t) => <li key={t} className="flex items-center gap-2.5"><CheckIcon className="text-success size-4" />{t}</li>)}
        </ul>
        <p className="text-muted-foreground border-t border-white/8 pt-5 text-sm">Source-available under the Kitebind License. Not for military use, and not to be sold as a hosted service.</p>
      </Card>
    </Wrap>
  );
}

function Closing() {
  return (
    <Wrap className="pb-24">
      <div className="relative isolate overflow-hidden rounded-3xl bg-[linear-gradient(180deg,#86aef0_0%,#5d86e0_55%,#2450d8_100%)] px-6 py-20 text-center text-[#081030]">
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
    ["Product", [["#templates", "Templates"], ["#servers", "Servers"], ["#security", "Security"], ["#install", "Install"]]],
    ["Docs", [[DOCS, "Documentation"], [`${DOCS}/installation.md`, "Installation"], [`${DOCS}/apps-and-templates.md`, "Apps and templates"], [`${DOCS}/agent.md`, "The kite agent"]]],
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
