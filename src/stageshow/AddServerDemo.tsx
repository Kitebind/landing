import { ServerIcon } from 'lucide-react'
import { Badge, Bar, Caret, Collapse, Count, Meter, Prompt, Stage, States, Text, Window, type Act, type Layout } from './kit'
import { Crumbs } from './console-parts'
import './kitebind-hero.css'
import './add-server.css'

// Adding a server, as the console and the installer really do it. The
// command from Agents → Install an agent is typed into the new server's
// terminal; the installer's own step lines follow (installer/src). On the
// console's Servers page above, nas-01 arrives as Never reported, waiting for
// its first report; when the agent's services start it turns Online and its
// machine card fills in (servers.tsx ServerCard). No cursor: the terminal is
// the cause. Plays once in view and keeps its payoff. The phone column is a
// redesign, not a squeeze: the console alone, cropped to the new card.

type Phase = 'none' | 'waiting' | 'online'
type S = { cmd: string; typing: boolean; out: number; phase: Phase; running: number }

const CMD = 'sudo ./kitebind-install agent --url https://kitebind.example.com --secret kbe_…'
const initial: S = { cmd: '', typing: false, out: 0, phase: 'none', running: 0 }
const POSTER: S = { cmd: CMD, typing: false, out: 4, phase: 'online', running: 6 }

async function script(a: Act<S>) {
  // The phone column shows the console alone: the server arrives on its own
  if (a.layout === 'compact') await a.wait(1400)
  else {
    await a.wait(700)
    a.mark('type')
    await a.set({ typing: true })
    await a.type('cmd', CMD, { interval: 26 })
    await a.set({ typing: false })
    await a.wait(450)
  }

  a.mark('enroll')
  await a.set({ out: 1 })
  await a.wait(600)
  await a.set({ out: 2 })
  await a.wait(200)
  await a.set({ phase: 'waiting' })
  await a.wait(1300)
  await a.set({ out: 3 })
  await a.wait(700)
  await a.set({ out: 4 })
  await a.wait(300)

  a.mark('online')
  await a.set({ phase: 'online' })
  await a.wait(500)
  await a.set({ running: 6 })
  await a.wait(1800)
}

/** The installer's own output: a step line, then its note. */
const OUT: [string, 'step' | 'note'][] = [
  ['==> Enrolling this server with https://kitebind.example.com', 'step'],
  ['    install secret accepted: workspace "Home lab"', 'note'],
  ['==> Agent services', 'step'],
  ['    enabled and running, also after a reboot', 'note'],
]

function Terminal({ s }: { s: S }) {
  return (
    <Window chrome="terminal" lights="grey" title="root@nas-01" className="as-term">
      <Prompt path="~">
        {/* The whole command holds its lines from the start, so nothing moves while it is typed */}
        <span className="as-cmd">
          <span className="as-cmd__ghost" aria-hidden>{CMD}</span>
          <span className="as-cmd__typed">{s.cmd}{s.out === 0 && <Caret still={s.typing} />}</span>
        </span>
      </Prompt>
      {OUT.map(([line, kind], i) => (
        <div key={i} className={kind === 'step' ? 'as-step' : 'ok'} data-show={s.out > i || undefined}>{line}</div>
      ))}
    </Window>
  )
}

/** A server's card on the Servers page: its header, then the machine as four figures. */
function Card({ name, sub, state, children }: { name: string; sub: React.ReactNode; state: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="as-card">
      <div className="as-card__head">
        <span className="as-tile"><ServerIcon size={17} strokeWidth={1.75} /></span>
        <span className="as-card__words">
          <Text className="as-card__name">{name}</Text>
          <span className="as-card__sub">{sub}</span>
        </span>
        {state}
      </div>
      {children}
    </div>
  )
}

function Figures({ cpu, mem, disk, running }: { cpu: React.ReactNode; mem: number; disk: number; running: React.ReactNode }) {
  return (
    <div className="as-figs">
      <span className="as-fig"><Text className="as-fig__k">CPU</Text><span className="as-fig__v">{cpu}</span></span>
      <span className="as-fig"><Text className="as-fig__k">Memory</Text><Meter value={mem} className="as-meter" /></span>
      <span className="as-fig"><Text className="as-fig__k">Disk</Text><Meter value={disk} className="as-meter" /></span>
      <span className="as-fig"><Text className="as-fig__k">Containers</Text><span className="as-fig__v">{running}</span></span>
    </div>
  )
}

function Console({ s, layout }: { s: S; layout: Layout }) {
  const wide = layout === 'wide'
  const on = s.phase === 'online'
  return (
    <Window className="as-console" lead={<Crumbs here="Servers" />} body={{ className: 'kb-body' }}>
      <div className="as-page">
        <Text className="kb-title as-title">Servers</Text>
        <Collapse open={s.phase !== 'none'}>
          <div className="as-new">
            <Card
              name="nas-01"
              sub={<States align="start" value={on ? 'm' : 'w'} states={{ w: 'Waiting for its first report', m: wide ? 'Debian 13 · 192.168.1.20 · Docker 29.1' : 'Debian 13 · 192.168.1.20' }} />}
              state={
                <States align="end" value={on ? 'on' : 'wait'} states={{
                  wait: <Badge dot>Never reported</Badge>,
                  on: <Badge tone="success" dot>Online</Badge>,
                }} />
              }
            >
              <Figures
                cpu={<States align="start" value={on ? 'c' : 'b'} states={{ b: <Bar w={44} h={5} tone={2} />, c: '4 cores' }} />}
                mem={on ? 0.31 : 0}
                disk={on ? 0.18 : 0}
                running={<><Count value={s.running} /> running</>}
              />
            </Card>
          </div>
        </Collapse>
        <Card name="edge-1" sub={<Bar w={wide ? 190 : 120} h={5} tone={2} />} state={<Badge tone="success" dot>Online</Badge>}>
          <Figures cpu={<Bar w={52} h={5} tone={2} />} mem={0.58} disk={0.44} running={<Bar w={58} h={5} tone={2} />} />
        </Card>
      </div>
    </Window>
  )
}

export function AddServerDemo() {
  return (
    <Stage
      width={600}
      height={552}
      compact={{ below: 560, width: 358, height: 340 }}
      accent="#2450d8"
      play="once"
      initial={initial}
      poster={POSTER}
      script={script}
      className="kb-demo as-demo"
    >
      {(s, _rect, layout) => (
        <>
          <Console s={s} layout={layout} />
          {layout === 'wide' && <Terminal s={s} />}
        </>
      )}
    </Stage>
  )
}
