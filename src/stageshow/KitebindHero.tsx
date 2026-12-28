import { BoxesIcon as Boxes, GlobeIcon as Globe, LayoutTemplateIcon as LayoutTemplate, PanelLeftIcon as PanelLeft, SearchIcon as Search, ServerIcon as Server, ShieldCheckIcon as ShieldCheck, ListChecksIcon as ListChecks, BotIcon as Bot, UsersIcon as Users } from 'lucide-react'
import type { ReactNode } from 'react'
import { Badge, Bar, Button, Collapse, Count, Field, Popover, Spinner, Stage, States, Text, Window, type Act, type Layout, type Rect } from './kit'
import './kitebind-hero.css'

// Kitebind's console, Apps page. The cursor opens "Deploy app", types
// "plau", picks Plausible Analytics; a new row opens at the top of the list
// as Deploying, settles as Running with its domain, and the running count
// rolls a beat later. Plays once in view and keeps its payoff on screen.
//
// Real strings: the brand and server, the page, the button, what is typed,
// the template list (typing filters it), plausible and its domain, and two
// neighbour apps. Everything else is placeholder lines.

type Phase = 'none' | 'deploying' | 'running'
type S = { open: boolean; query: string; hover: boolean; phase: Phase; running: number }

const initial: S = { open: false, query: '', hover: false, phase: 'none', running: 6 }
const POSTER: S = { ...initial, phase: 'running', running: 7 }

const TEMPLATES = ['Plausible Analytics', 'n8n', 'Uptime Kuma', 'Immich', 'Paperless-ngx']

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('open')
  await a.move({ at: 'deploy', x: 0.84, y: 0.7 })
  await a.wait(250)
  await a.click()
  await a.set({ open: true })
  await a.wait(700)

  a.mark('type')
  await a.type('query', 'plau', { interval: 110 })
  await a.wait(600)

  a.mark('pick')
  await a.move({ at: 'pick', x: 0.4, y: 0.5 })
  await a.set({ hover: true })
  await a.wait(300)
  await a.click()
  await a.wait(120)
  await a.set({ open: false })
  await a.wait(250)
  await a.set({ phase: 'deploying' })
  a.move('rest')
  await a.wait(2600)

  a.mark('running')
  await a.set({ phase: 'running' })
  await a.wait(500)
  await a.set({ running: 7 })
  await a.wait(1500)
}

// Kitebind's own mark, drawn as an image: it is the logo, not an icon.
const KITE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 30"><path d="M11 0 22 11H0Z" fill="#ffc933"/><path d="M0 11H11V30Z" fill="#fff"/><path d="M22 11H11V30Z" fill="#fff" opacity=".7"/></svg>')}`

function Sidebar() {
  const nav = (icon: ReactNode, w: number, label?: string) => (
    <div className="kb-nav" data-active={label ? true : undefined}>
      {icon}
      {label ? <Text className="kb-nav__label">{label}</Text> : <Bar w={w} h={5} tone={3} />}
    </div>
  )
  const i = { size: 15, strokeWidth: 1.75, className: 'kb-icon' }
  return (
    <div className="kb-side">
      <div className="kb-brand">
        <span className="kb-brand__tile"><img src={KITE} width={11} height={15} alt="" /></span>
        <span className="kb-brand__words">
          <Text className="kb-brand__name">Kitebind</Text>
          <Text className="kb-brand__sub">Home lab</Text>
        </span>
      </div>
      <div className="kb-group">
        <div className="kb-section"><Bar w={40} h={5} tone={2} /></div>
        {nav(<Boxes {...i} />, 0, 'Apps')}
        {nav(<Server {...i} />, 46)}
        {nav(<LayoutTemplate {...i} />, 58)}
      </div>
      <div className="kb-group">
        <div className="kb-section"><Bar w={54} h={5} tone={2} /></div>
        {nav(<ShieldCheck {...i} />, 50)}
        {nav(<ListChecks {...i} />, 36)}
        {nav(<Bot {...i} />, 52)}
      </div>
      <div className="kb-group">
        <div className="kb-section"><Bar w={44} h={5} tone={2} /></div>
        {nav(<Globe {...i} />, 38)}
        {nav(<Users {...i} />, 42)}
      </div>
    </div>
  )
}

type AppRow = { name?: string; domain?: string; server: number; name_w?: number; domain_w?: number }
const ROWS: AppRow[] = [
  { name: 'n8n', domain: 'flows.example.com', server: 34 },
  { name: 'uptime-kuma', domain: 'status.example.com', server: 40 },
  { name_w: 74, domain_w: 112, server: 34 },
  { name_w: 58, domain_w: 96, server: 44 },
  { name_w: 82, domain_w: 120, server: 34 },
]

function Status({ phase }: { phase: Phase }) {
  return (
    <States
      align="start"
      value={phase === 'running' ? 'running' : 'deploying'}
      states={{
        deploying: <Badge tone="warning" icon={<Spinner size={12} />} className="kb-busy">Deploying</Badge>,
        running: <Badge tone="success" dot>Running</Badge>,
      }}
    />
  )
}

function Row({ r, compact }: { r: AppRow; compact: boolean }) {
  return (
    <div className="kb-row">
      <span className="kb-cell kb-cell--name">{r.name ? <Text className="kb-app">{r.name}</Text> : <Bar w={r.name_w ?? 60} h={6} tone={3} />}</span>
      {!compact && <span className="kb-cell kb-cell--server"><Bar w={r.server} h={5} tone={2} /></span>}
      {!compact && <span className="kb-cell kb-cell--domain">{r.domain ? <Text className="kb-domain">{r.domain}</Text> : <Bar w={r.domain_w ?? 100} h={5} tone={2} />}</span>}
      <span className="kb-cell kb-cell--status">{r.name ? <Badge tone="success" dot>Running</Badge> : <Bar w={62} h={18} r={9} tone={1} />}</span>
    </div>
  )
}

const POP_W = 296
const popAt = (b: Rect, compact: boolean) => {
  const width = compact ? 310 : POP_W
  return { left: b.x + b.width - width, top: b.y + b.height + 8, width }
}

function Scene({ s, layout, rect }: { s: S; layout: Layout; rect: (n: string) => Rect }) {
  const compact = layout === 'compact'
  const q = s.query.toLowerCase()
  const first = TEMPLATES.findIndex((t) => t.toLowerCase().includes(q))
  const bar = (
    <div className="kb-bar">
      <PanelLeft size={15} strokeWidth={1.75} className="kb-icon" />
      <span className="kb-bar__rule" />
      <Text className="kb-crumb">Home lab</Text>
      <span className="kb-crumb kb-crumb--sep">/</span>
      <Text className="kb-crumb kb-crumb--here">Apps</Text>
    </div>
  )
  const page = (
    <div className="kb-page">
      <div className="kb-head">
        <div className="kb-head__words">
          <Text className="kb-title">Apps</Text>
          <span className="kb-sub">
            <Count value={s.running} className="kb-sub__n" /> running on edge-1
          </span>
        </div>
        <Button variant="primary" size="large" className="kb-deploy" data-target="deploy" data-cursor="pointer">
          Deploy app
        </Button>
      </div>
      <div className="kb-table">
        <div className="kb-row kb-row--head">
          <span className="kb-cell kb-cell--name"><Bar w={34} h={5} tone={3} /></span>
          {!compact && <span className="kb-cell kb-cell--server"><Bar w={40} h={5} tone={3} /></span>}
          {!compact && <span className="kb-cell kb-cell--domain"><Bar w={46} h={5} tone={3} /></span>}
          <span className="kb-cell kb-cell--status"><Bar w={36} h={5} tone={3} /></span>
        </div>
        <Collapse open={s.phase !== 'none'}>
          <div className="kb-row kb-row--new" data-target="new">
            <span className="kb-cell kb-cell--name"><Text className="kb-app">plausible</Text></span>
            {!compact && <span className="kb-cell kb-cell--server"><Text className="kb-server">edge-1</Text></span>}
            {!compact && (
              <span className="kb-cell kb-cell--domain">
                <span className="kb-domain kb-domain--new" data-show={s.phase === 'running' || undefined}>stats.example.com</span>
              </span>
            )}
            <span className="kb-cell kb-cell--status"><Status phase={s.phase} /></span>
          </div>
        </Collapse>
        {ROWS.map((r, i) => <Row key={i} r={r} compact={compact} />)}
      </div>
      <span className="kb-rest" data-target="rest" />
    </div>
  )
  return (
    <>
      <div className="kb-mask">
        {compact ? (
          <Window className="kb-window" lead={bar} body={{ className: 'kb-body' }}>{page}</Window>
        ) : (
          <Window className="kb-window" lead={bar} sidebar={<Sidebar />} sidebarWidth={208} body={{ className: 'kb-body' }}>
            {page}
          </Window>
        )}
      </div>
      <Popover show={s.open} origin="top right" className="kb-pop" style={popAt(rect('deploy'), compact)}>
        <Field
          value={s.query}
          placeholder="Search 850 templates"
          focused={s.open}
          leading={<Search size={14} strokeWidth={1.75} />}
          className="kb-pop__field"
        />
        <div className="kb-pop__list">
          {(compact ? TEMPLATES.slice(0, 3) : TEMPLATES).map((t, i) => (
            <Collapse key={t} open={!q || t.toLowerCase().includes(q)}>
              <div className="kb-pop__item" data-target={i === 0 ? 'pick' : undefined} data-active={i === first || undefined}>
                <LayoutTemplate size={14} strokeWidth={1.75} className="kb-icon" />
                <Text className="kb-pop__label">{t}</Text>
              </div>
            </Collapse>
          ))}
        </div>
      </Popover>
    </>
  )
}

export function KitebindHero() {
  return (
    <Stage
      width={1040}
      height={540}
      compact={{ below: 720, width: 358, height: 340 }}
      accent="#2450d8"
      play="once"
      initial={initial}
      poster={POSTER}
      script={script}
      cursor={{ at: { wide: { x: 700, y: 420 }, compact: { x: 220, y: 300 } } }}
      className="kb-hero"
    >
      {(s, rect, layout) => <Scene s={s} layout={layout} rect={rect} />}
    </Stage>
  )
}
