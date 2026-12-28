import { ChevronDownIcon, EllipsisIcon, SearchIcon } from 'lucide-react'
import { Crumbs, Sidebar } from './console-parts'
import { Badge, Bar, Button, Collapse, Field, Stage, States, Text, Window, type Act, type Layout } from './kit'
import './kitebind-hero.css'

// Deploying an app, as Kitebind's console does it (server/web/src/pages/
// templates.tsx and apps.tsx). On Templates the cursor searches "plau", and
// the catalog narrows to Plausible; Deploy opens the real side panel,
// "Deploy Plausible", with the server picked, the name filled in and a
// generated sslip.io domain. Deploy there turns to Deploying, the console
// goes to Apps, and the new app's status turns from Deploying to Running.
// Plays once in view and keeps its payoff on screen.
//
// Simplified on purpose: the panel shows the fields a deploy is decided by
// (Server, Name, the domain's host and path) and leaves out Environment and
// the compose file, which sit between them and Deploy in the console. The
// phone column shows only the end: the new app arriving on Apps.

type Phase = 'none' | 'deploying' | 'running'
type S = { page: 'templates' | 'apps'; focus: boolean; query: string; sheet: boolean; busy: boolean; phase: Phase }

const initial: S = { page: 'templates', focus: false, query: '', sheet: false, busy: false, phase: 'none' }
const POSTER: S = { page: 'apps', focus: false, query: 'plau', sheet: false, busy: false, phase: 'running' }

const HOST = 'plausible-3f9a1c-203-0-113-7.sslip.io'

async function script(a: Act<S>) {
  // The phone column: the app arrives on Apps on its own, as the list refreshes
  if (a.layout === 'compact') {
    await a.wait(1200)
    await a.set({ phase: 'deploying' })
    await a.wait(2600)
    await a.set({ phase: 'running' })
    await a.wait(1800)
    return
  }
  await a.wait(800)
  a.mark('search')
  await a.move({ at: 'search', x: 0.32, y: 0.55 })
  await a.wait(150)
  await a.click()
  await a.set({ focus: true })
  await a.wait(250)
  await a.type('query', 'plau', { interval: 130 })
  await a.wait(700)

  a.mark('deploy')
  await a.move({ at: 'card-deploy', x: 0.74, y: 0.66 })
  await a.wait(150)
  await a.click()
  await a.set({ focus: false, sheet: true })
  await a.wait(1500)

  a.mark('confirm')
  await a.move({ at: 'sheet-deploy', x: 0.76, y: 0.66 })
  await a.wait(150)
  await a.click()
  await a.set({ busy: true })
  await a.wait(900)

  a.mark('apps')
  await a.set({ sheet: false, page: 'apps', phase: 'deploying' })
  a.move('rest')
  await a.wait(500)
  await a.set({ busy: false })
  await a.wait(2300)

  a.mark('running')
  await a.set({ phase: 'running' })
  await a.wait(1800)
}

// ---- Templates ----

type Tpl = { name: string; meta?: string }
const TEMPLATES: Tpl[] = [
  { name: 'Plausible', meta: 'v3.2.1 · analytics' },
  { name: 'n8n' },
  { name: 'Uptime Kuma' },
  { name: 'Immich' },
  { name: 'Paperless-ngx' },
  { name: 'Vaultwarden' },
]

function Card({ t, gone, first }: { t: Tpl; gone: boolean; first: boolean }) {
  return (
    <div className="kb-card" data-gone={gone || undefined}>
      <div className="kb-card__head">
        <span className="kb-logo" />
        <span className="kb-card__words">
          <Text className="kb-card__name">{t.name}</Text>
          {t.meta ? <Text className="kb-card__meta">{t.meta}</Text> : <Bar w={84} h={5} tone={2} />}
        </span>
      </div>
      <span className="kb-card__desc"><Bar w="100%" h={5} tone={2} /><Bar w="92%" h={5} tone={2} /><Bar w="64%" h={5} tone={2} /></span>
      <div className="kb-card__foot">
        <Bar w={46} h={5} tone={2} />
        <Button variant="primary" size="small" className="kb-card__deploy" data-target={first ? 'card-deploy' : undefined} data-cursor={first ? 'pointer' : undefined}>Deploy</Button>
      </div>
    </div>
  )
}

function Templates({ s }: { s: S }) {
  const q = s.query.toLowerCase()
  return (
    <div className="kb-pg" data-show={s.page === 'templates' || undefined}>
      <div className="kb-head kb-head--tight">
        <div className="kb-head__words"><Text className="kb-title">Templates</Text></div>
      </div>
      <div className="kb-tools">
        <div className="kb-tabs">
          <span className="kb-tab" data-active><Text>Catalog</Text></span>
          <span className="kb-tab"><Bar w={70} h={5} tone={3} /></span>
          <span className="kb-tab"><Bar w={76} h={5} tone={3} /></span>
        </div>
        <Field
          value={s.query}
          placeholder="Search 852 templates"
          focused={s.focus}
          leading={<SearchIcon size={14} strokeWidth={1.75} className="kb-icon" />}
          className="kb-search"
          box={{ 'data-target': 'search' }}
        />
        <div className="kb-chips">
          <span className="kb-chip" data-active><Text>All</Text></span>
          {[44, 58, 36, 64, 50].map((w, i) => <span key={i} className="kb-chip"><Bar w={w} h={5} tone={3} /></span>)}
        </div>
      </div>
      <div className="kb-grid">
        {TEMPLATES.map((t, i) => <Card key={t.name} t={t} first={i === 0} gone={!!q && !t.name.toLowerCase().includes(q)} />)}
      </div>
    </div>
  )
}

/** The console's side panel (ui.tsx Side, a shadcn Sheet) as Deploy opens it. */
function Sheet({ s }: { s: S }) {
  return (
    <>
      <div className="kb-scrim" data-show={s.sheet || undefined} />
      <aside className="kb-sheet" data-show={s.sheet || undefined}>
        <div className="kb-sheet__head">
          <Text className="kb-sheet__title">Deploy Plausible</Text>
          <Bar w={300} h={5} tone={2} />
        </div>
        <div className="kb-sheet__body">
          <Field label="Server" value="edge-1 · 203.0.113.7 · online · 6 apps" trailing={<ChevronDownIcon size={14} strokeWidth={1.75} className="kb-icon" />} />
          <Field label="Name" value="plausible" />
          <div className="kb-domains">
            <Text className="ss-field__label">Domains</Text>
            <div className="kb-domain-set">
              <Field value={HOST} />
              <Field value="/" />
            </div>
          </div>
          <Button variant="primary" size="large" className="kb-sheet__deploy" data-busy={s.busy || undefined} data-target="sheet-deploy" data-cursor="pointer">
            {s.busy ? 'Deploying' : 'Deploy'}
          </Button>
        </div>
      </aside>
    </>
  )
}

// ---- Apps ----

type AppRow = { name?: string; tpl?: string; domain?: string; name_w?: number; domain_w?: number }
const ROWS: AppRow[] = [
  { name: 'n8n', tpl: 'n8n', domain: 'flows.example.com' },
  { name: 'uptime-kuma', tpl: 'uptime-kuma', domain: 'status.example.com' },
  { name_w: 74, domain_w: 120 },
  { name_w: 58, domain_w: 104 },
  { name_w: 82, domain_w: 128 },
]

function Status({ phase }: { phase: Phase }) {
  return (
    <States
      align="start"
      value={phase === 'running' ? 'running' : 'deploying'}
      states={{
        deploying: <Badge tone="warning" dot>Deploying</Badge>,
        running: <Badge tone="success" dot>Running</Badge>,
      }}
    />
  )
}

function AppName({ name, tpl }: { name: string; tpl: string }) {
  return (
    <span className="kb-appname">
      <Text className="kb-app">{name}</Text>
      <Text className="kb-tpl">{`Template: ${tpl}`}</Text>
    </span>
  )
}

function Row({ r, wide }: { r: AppRow; wide: boolean }) {
  return (
    <div className="kb-row">
      <span className="kb-cell">{r.name ? <AppName name={r.name} tpl={r.tpl!} /> : <Bar w={r.name_w ?? 60} h={6} tone={3} />}</span>
      <span className="kb-cell">{r.name ? <Badge tone="success" dot>Running</Badge> : <Bar w={62} h={18} r={9} tone={1} />}</span>
      {wide && <span className="kb-cell">{r.name ? <Text className="kb-server">edge-1</Text> : <Bar w={38} h={5} tone={2} />}</span>}
      {wide && <span className="kb-cell">{r.domain ? <Text className="kb-domain">{r.domain}</Text> : <Bar w={r.domain_w ?? 100} h={5} tone={2} />}</span>}
      {wide && <span className="kb-cell"><Bar w={44} h={5} tone={2} /></span>}
      {wide && <span className="kb-cell kb-cell--end"><EllipsisIcon size={15} strokeWidth={1.75} className="kb-icon" /></span>}
    </div>
  )
}

function Apps({ s, wide }: { s: S; wide: boolean }) {
  return (
    <div className="kb-pg" data-show={s.page === 'apps' || !wide || undefined}>
      <div className="kb-head">
        <div className="kb-head__words">
          <Text className="kb-title">Apps</Text>
          {wide && <Bar w={280} h={5} tone={2} />}
        </div>
        {wide && <Button variant="primary" size="large" className="kb-action">Deploy an app</Button>}
      </div>
      <div className="kb-count"><Text>7 apps</Text></div>
      <div className="kb-table">
        <div className="kb-row kb-row--head">
          {[30, 40, ...(wide ? [40, 52, 50] : [])].map((w, i) => <span key={i} className="kb-cell"><Bar w={w} h={5} tone={3} /></span>)}
          {wide && <span />}
        </div>
        <Collapse open={wide || s.phase !== 'none'}>
          <div className="kb-row kb-row--new">
            <span className="kb-cell"><AppName name="plausible" tpl="plausible" /></span>
            <span className="kb-cell"><Status phase={s.phase} /></span>
            {wide && <span className="kb-cell"><Text className="kb-server">edge-1</Text></span>}
            {wide && <span className="kb-cell"><Text className="kb-domain">{HOST}</Text></span>}
            {wide && <span className="kb-cell"><Bar w={44} h={5} tone={2} /></span>}
            {wide && <span className="kb-cell kb-cell--end"><EllipsisIcon size={15} strokeWidth={1.75} className="kb-icon" /></span>}
          </div>
        </Collapse>
        {ROWS.map((r, i) => <Row key={i} r={r} wide={wide} />)}
      </div>
      <span className="kb-rest" data-target="rest" />
    </div>
  )
}

function Scene({ s, layout }: { s: S; layout: Layout }) {
  const wide = layout === 'wide'
  const here = wide && s.page === 'templates' ? 'Templates' : 'Apps'
  const page = (
    <div className="kb-page">
      {wide && <Templates s={s} />}
      <Apps s={s} wide={wide} />
      {wide && <Sheet s={s} />}
    </div>
  )
  return (
    <div className="kb-mask">
      {wide ? (
        <Window className="kb-window" lead={<Crumbs here={here} pages={['Templates', 'Apps']} />} sidebar={<Sidebar active={s.page} />} sidebarWidth={208} body={{ className: 'kb-body' }}>
          {page}
        </Window>
      ) : (
        <Window className="kb-window" lead={<Crumbs here={here} />} body={{ className: 'kb-body' }}>{page}</Window>
      )}
    </div>
  )
}

export function KitebindHero() {
  return (
    <Stage
      width={1040}
      height={600}
      compact={{ below: 720, width: 358, height: 356 }}
      accent="#2450d8"
      play="once"
      initial={initial}
      poster={POSTER}
      script={script}
      cursor={{ at: { wide: { x: 760, y: 470 }, compact: { x: 220, y: 300 } } }}
      className="kb-hero"
    >
      {(s, _rect, layout) => <Scene s={s} layout={layout} />}
    </Stage>
  )
}
