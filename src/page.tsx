import { useState } from "react";
import {
  ArrowRightIcon, BoxesIcon, CheckIcon, CopyIcon, GlobeLockIcon, LayoutTemplateIcon, LockKeyholeIcon, RadioTowerIcon,
  ServerIcon, ShieldCheckIcon, TerminalIcon,
} from "lucide-react";

const GITHUB = "https://github.com/Kitebind";
const DOCS = "https://github.com/Kitebind/landing/tree/main/docs";
const INSTALL = `curl -fsSLo kitebind-install https://github.com/Kitebind/installer/releases/latest/download/kitebind-install-$(uname -m)-linux
chmod +x kitebind-install && sudo ./kitebind-install`;

export function Page() {
  return (
    <>
      <a href="#main" className="bg-primary text-primary-foreground sr-only z-50 rounded-md px-3 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Numbers />
        <Features />
        <Steps />
        <Templates />
        <Security />
        <License />
        <Closing />
      </main>
      <Footer />
    </>
  );
}

/* ------------------------------------------------------------------ pieces */

const Kite = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 22 30" className={className}><path d="M11 0 22 11H0Z" fill="#ffc933" /><path d="M0 11H11V30Z" fill="#fff" /><path d="M22 11H11V30Z" fill="#fff" opacity=".7" /></svg>
);

function Logo() {
  return (
    <a href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
      <span className="bg-primary flex size-8 items-center justify-center rounded-lg shadow-sm"><Kite className="h-5" /></span>
      Kitebind
    </a>
  );
}

function Button({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "outline" }) {
  const base = "inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
  const look = variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm" : "border bg-card hover:bg-muted";
  const external = href.startsWith("http");
  return <a href={href} className={`${base} ${look}`} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>;
}

function Section({ id, eyebrow, title, lead, children }: { id?: string; eyebrow: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:py-28">
      <div className="mb-12 max-w-2xl">
        <p className="text-primary mb-3 font-mono text-xs font-medium tracking-wider uppercase">{eyebrow}</p>
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
        {lead && <p className="text-muted-foreground mt-4 text-lg text-pretty">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

function Copy({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" aria-label={label}
      className="text-muted-foreground hover:text-foreground hover:bg-muted absolute top-2.5 right-2.5 flex size-8 items-center justify-center rounded-md transition-colors"
      onClick={() => navigator.clipboard?.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1600); })}>
      {done ? <CheckIcon className="text-success size-4" /> : <CopyIcon className="size-4" />}
      <span className="sr-only" aria-live="polite">{done ? "Copied" : ""}</span>
    </button>
  );
}

function Terminal({ code, label }: { code: string; label: string }) {
  return (
    <div className="bg-card relative rounded-xl border shadow-sm">
      <div className="text-muted-foreground flex items-center gap-2 border-b px-4 py-2.5 font-mono text-xs"><TerminalIcon className="size-3.5" />{label}</div>
      <pre className="overflow-x-auto px-4 py-4 pr-14 font-mono text-[13px] leading-relaxed"><code>{code.split("\n").map((l, i) => <span key={i} className="block"><span className="text-muted-foreground select-none">$ </span>{l}</span>)}</code></pre>
      <Copy text={code} label={`Copy: ${label}`} />
    </div>
  );
}

/* ------------------------------------------------------------------ sections */

function Nav() {
  const links: [string, string][] = [["#features", "Features"], ["#how", "How it works"], ["#templates", "Templates"], ["#security", "Security"], [DOCS, "Docs"]];
  return (
    <header className="bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <Logo />
        <ul className="text-muted-foreground hidden items-center gap-7 text-sm md:flex">
          {links.map(([href, text]) => <li key={href}><a className="hover:text-foreground transition-colors" href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{text}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href={GITHUB} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground hidden text-sm sm:block">GitHub</a>
          <Button href="#install">Install</Button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(60%_55%_at_50%_0%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(70%_50%_at_50%_0%,#000,transparent)] bg-[size:56px_56px] opacity-60" />
      <div className="mx-auto max-w-6xl px-5 pt-20 pb-16 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="bg-card text-muted-foreground mx-auto mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs shadow-sm">
            <span className="bg-kite size-1.5 rounded-full" />Self-hosted · Works with Dokploy templates
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">Every container on every server, in one place.</h1>
          <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg text-pretty sm:text-xl">
            Kitebind puts a small agent on each of your servers. Deploy apps from 850+ templates, start and stop any container,
            give apps a domain with HTTPS, and keep bots away from your sites, all from one console you host yourself.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href="#install">Install on a server<ArrowRightIcon className="size-4" /></Button>
            <Button href={DOCS} variant="outline">Read the docs</Button>
          </div>
        </div>
        <Console />
      </div>
    </div>
  );
}

/** A drawing of the console: the Apps page. */
function Console() {
  const apps: [string, string, string, string, boolean][] = [
    ["Plausible", "plausible", "analytics.example.com", "edge-1", true],
    ["n8n", "n8n", "flows.example.com", "edge-1", true],
    ["Uptime Kuma", "uptime-kuma", "status.example.com", "edge-2", true],
    ["Postgres backups", "compose file", "", "edge-2", false],
  ];
  const nav: [typeof BoxesIcon, string, boolean][] = [[BoxesIcon, "Apps", true], [ServerIcon, "Servers", false], [LayoutTemplateIcon, "Templates", false], [ShieldCheckIcon, "Firewall", false], [RadioTowerIcon, "Agents", false]];
  return (
    <figure className="mx-auto mt-16 max-w-5xl">
      <div className="bg-card overflow-hidden rounded-2xl border shadow-[0_30px_80px_-30px_color-mix(in_oklab,var(--primary)_35%,transparent)]">
        <div className="flex items-center gap-1.5 border-b px-4 py-3" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="bg-muted text-muted-foreground mx-auto rounded-md px-3 py-0.5 font-mono text-[11px]">kitebind.example.com/app/apps</span>
        </div>
        <div className="grid text-left text-[13px] sm:grid-cols-[180px_1fr]">
          <aside className="bg-muted/50 hidden border-r p-3 sm:block">
            <p className="text-muted-foreground px-2 pt-1 pb-2 text-[11px]">Docker</p>
            {nav.map(([Icon, text, on]) => <p key={text} className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${on ? "bg-card font-medium shadow-sm" : "text-muted-foreground"}`}><Icon className="size-3.5" />{text}</p>)}
          </aside>
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div><p className="text-lg font-semibold">Apps</p><p className="text-muted-foreground text-xs">4 apps on 2 servers</p></div>
              <span className="bg-primary text-primary-foreground rounded-md px-3 py-1.5 text-xs font-medium">Deploy an app</span>
            </div>
            <table className="mt-5 w-full">
              <caption className="sr-only">Example apps</caption>
              <thead className="text-muted-foreground text-left text-xs"><tr><th className="py-2 font-normal">App</th><th className="font-normal">Status</th><th className="hidden font-normal md:table-cell">Domain</th><th className="hidden font-normal sm:table-cell">Server</th></tr></thead>
              <tbody>
                {apps.map(([name, src, domain, server, up]) => (
                  <tr key={name} className="border-t">
                    <td className="py-2.5"><b className="font-medium">{name}</b><span className="text-muted-foreground block text-[11px]">{src === "compose file" ? "Compose file" : `Template: ${src}`}</span></td>
                    <td><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ${up ? "bg-success/12 text-success" : "bg-muted text-muted-foreground"}`}><span className={`size-1.5 rounded-full ${up ? "bg-success" : "bg-muted-foreground"}`} />{up ? "Running" : "Stopped"}</span></td>
                    <td className="text-muted-foreground hidden md:table-cell">{domain && <span className="inline-flex items-center gap-1"><LockKeyholeIcon className="size-3" />{domain}</span>}</td>
                    <td className="text-muted-foreground hidden sm:table-cell">{server}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">The Kitebind console's Apps page, listing apps with their status, domain and server.</figcaption>
    </figure>
  );
}

function Numbers() {
  const items: [string, string][] = [["853", "templates, ready to deploy"], ["1", "agent per server"], ["0", "ports to open for it"], ["€0", "for personal and business use"]];
  return (
    <div className="border-y">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-[var(--border)] md:grid-cols-4">
        {items.map(([n, text]) => (
          <div key={text} className="bg-background flex flex-col-reverse justify-end px-5 py-8 md:px-6">
            <dt className="text-muted-foreground mt-1 text-sm">{text}</dt>
            <dd className="text-3xl font-semibold tracking-tight tabular-nums">{n}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Features() {
  const items: [typeof BoxesIcon, string, string][] = [
    [LayoutTemplateIcon, "Apps from templates", "Pick from 850+ templates in Dokploy's format, or paste your own compose file. Passwords, keys and a domain are generated for you."],
    [ServerIcon, "Every container, not just yours", "See all containers on each server, the ones you started by hand included, with CPU and memory. Start, stop, restart, remove, read logs."],
    [GlobeLockIcon, "Domains with HTTPS", "Give an app a domain and Kitebind routes it through Caddy with a certificate. Try it first on a free sslip.io name that works right away."],
    [BoxesIcon, "Kept running", "The agent keeps each app the way you left it, retries failed deploys and tells you why they failed, in plain words."],
    [ShieldCheckIcon, "Firewall and bot check", "Block countries, networks and bad bots in front of your sites, rate-limit them, and add a privacy-friendly check that people pass without puzzles."],
    [LockKeyholeIcon, "Yours, end to end", "Run the console on your own server. Agents fetch signed instructions and open no ports, so there is nothing new to attack."],
  ];
  return (
    <Section id="features" eyebrow="Features" title="A Docker manager that also guards the door." lead="Everything you would otherwise script by hand, across every server you own.">
      <ul className="grid gap-px overflow-hidden rounded-2xl border bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([Icon, title, text]) => (
          <li key={title} className="bg-card p-7">
            <span className="bg-primary/10 text-primary mb-5 flex size-10 items-center justify-center rounded-lg"><Icon className="size-5" /></span>
            <h3 className="font-semibold">{title}</h3>
            <p className="text-muted-foreground mt-2 text-[15px] leading-relaxed">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Steps() {
  const steps: [string, string, string][] = [
    ["Install the console", "On any Linux server. The installer sets up Docker, the console and your account. Choose all-in-one to manage this same server too.", INSTALL],
    ["Add your servers", "In the console, open Agents and copy the install command. It carries a one-time secret, so no password ever touches the server.", "sudo ./kitebind-install agent --url https://kitebind.example.com --secret kbe_…"],
    ["Deploy an app", "Pick a template, choose a server, check the generated settings and deploy. The agent pulls the images and starts it within seconds.", "Templates → Plausible → Deploy"],
  ];
  return (
    <Section id="how" eyebrow="How it works" title="Three steps from a bare server to running apps.">
      <ol className="grid gap-6 lg:grid-cols-3">
        {steps.map(([title, text, code], i) => (
          <li key={title} className="flex min-w-0 flex-col gap-4">
            <div className="flex items-center gap-3"><span className="bg-foreground text-background flex size-7 items-center justify-center rounded-full font-mono text-xs font-semibold">{i + 1}</span><h3 className="font-semibold">{title}</h3></div>
            <p className="text-muted-foreground text-[15px] leading-relaxed">{text}</p>
            <pre className="bg-muted mt-auto overflow-x-auto rounded-lg px-4 py-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap">{code}</pre>
          </li>
        ))}
      </ol>
      <div id="install" className="mt-14 scroll-mt-24">
        <Terminal label="Install Kitebind (Linux, as root)" code={INSTALL} />
        <p className="text-muted-foreground mt-3 text-sm">x86_64 and arm64. The installer asks before it changes anything, and running it again upgrades. <a className="text-foreground underline underline-offset-4" href={`${DOCS}/installation.md`} target="_blank" rel="noreferrer">All install options</a></p>
      </div>
    </Section>
  );
}

function Templates() {
  const names = ["Plausible", "n8n", "Uptime Kuma", "Grafana", "Gitea", "Nextcloud", "Ghost", "Immich", "Vaultwarden", "Supabase", "Metabase", "Appsmith", "Outline", "Mattermost", "Jellyfin", "Umami", "Directus", "Pocketbase", "Minio", "Activepieces", "Listmonk", "Paperless-ngx", "Home Assistant", "Odoo"];
  return (
    <Section id="templates" eyebrow="Templates" title="850+ apps, one click each." lead="Kitebind reads Dokploy's template format, so its whole open catalog works as-is, and so do your own compose files and Dokploy import strings.">
      <ul className="flex flex-wrap gap-2" aria-label="Some of the templates">
        {names.map((n) => <li key={n} className="bg-card rounded-full border px-3.5 py-1.5 text-sm">{n}</li>)}
        <li className="text-muted-foreground px-3.5 py-1.5 text-sm">and 829 more</li>
      </ul>
    </Section>
  );
}

function Security() {
  const points: [string, string][] = [
    ["No inbound ports", "Agents call the console; the console never connects to them. Nothing new listens on your servers."],
    ["Signed instructions", "What an agent runs is signed by your console, made for that one server, and never older than what it ran last."],
    ["Apps on localhost", "Services are published on 127.0.0.1 only. The outside world reaches them through Caddy, with HTTPS."],
    ["Nothing silently deleted", "An app leaves a server only when you remove it, never because something went missing."],
    ["Open agent", "The agent's source is public, so you can read exactly what runs on your machines."],
    ["One-time install secrets", "Adding a server uses a single-use secret that expires in an hour, not your password."],
  ];
  return (
    <Section id="security" eyebrow="Security" title="Built for servers you care about.">
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {points.map(([t, d]) => (
          <div key={t} className="border-l-2 border-primary/40 pl-4">
            <dt className="font-semibold">{t}</dt>
            <dd className="text-muted-foreground mt-1.5 text-[15px] leading-relaxed">{d}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function License() {
  return (
    <Section eyebrow="Pricing" title="Free. On your own servers.">
      <div className="bg-card grid gap-8 rounded-2xl border p-8 shadow-sm md:grid-cols-[1fr_auto] md:items-center sm:p-10">
        <div>
          <p className="text-4xl font-semibold tracking-tight">€0<span className="text-muted-foreground text-base font-normal"> for everyone who runs it themselves</span></p>
          <ul className="mt-6 grid gap-2.5 text-[15px] sm:grid-cols-2">
            {["Personal and business use, in production", "Unlimited servers, apps and team members", "Every feature, no paid tier", "Source available under the Kitebind License"].map((t) => (
              <li key={t} className="flex items-start gap-2"><CheckIcon className="text-success mt-0.5 size-4 shrink-0" />{t}</li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-6 text-sm">Not for military use, and not to be sold as a hosted service.</p>
        </div>
        <Button href="#install">Install it<ArrowRightIcon className="size-4" /></Button>
      </div>
    </Section>
  );
}

function Closing() {
  return (
    <div className="px-5 pb-24">
      <div className="bg-primary text-primary-foreground relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-8 py-16 text-center sm:py-20">
        <Kite className="pointer-events-none absolute -top-6 -right-6 h-48 rotate-12 opacity-15" />
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Your servers, finally in one place.</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg opacity-85">Install the console in a few minutes, then add servers one command at a time.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#install" className="text-primary inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-medium hover:bg-white/90">Install on a server<ArrowRightIcon className="size-4" /></a>
          <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-lg border border-white/30 px-4 text-sm font-medium hover:bg-white/10">View on GitHub</a>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  const cols: [string, [string, string][]][] = [
    ["Product", [["#features", "Features"], ["#templates", "Templates"], ["#security", "Security"], ["#install", "Install"]]],
    ["Docs", [[DOCS, "Documentation"], [`${DOCS}/installation.md`, "Installation"], [`${DOCS}/apps-and-templates.md`, "Apps and templates"], [`${DOCS}/agent.md`, "The kite agent"]]],
    ["Source", [[`${GITHUB}/server`, "Server and console"], [`${GITHUB}/agent`, "Agent"], [`${GITHUB}/installer`, "Installer"], [`${GITHUB}/deploy`, "Self-hosting files"]]],
  ];
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="grid content-start gap-4"><Logo /><p className="text-muted-foreground max-w-xs text-sm">The self-hosted Docker manager with a firewall built in.</p></div>
        {cols.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <p className="mb-3 text-sm font-medium">{title}</p>
            <ul className="text-muted-foreground grid gap-2 text-sm">{links.map(([h, t]) => <li key={t}><a className="hover:text-foreground" href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{t}</a></li>)}</ul>
          </nav>
        ))}
      </div>
      <p className="text-muted-foreground mx-auto max-w-6xl border-t px-5 py-6 text-xs">© {2026} Elias Lindholm · Kitebind License 1.0</p>
    </footer>
  );
}
