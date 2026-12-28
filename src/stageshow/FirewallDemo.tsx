import { ChevronDownIcon } from 'lucide-react'
import { Bar, Button, Collapse, Field, Stage, States, Text, Window, type Act, type Layout } from './kit'
import { Crumbs, Msg } from './console-parts'
import './kitebind-hero.css'
import './firewall.css'

// The console's Firewall page, its "Try a request" box (firewall.tsx
// TryRequest): it shows what your rules and the firewall would do with an
// address, and sends nothing to your site. The cursor checks an ordinary
// search, which is let through; then adds a classic SQL injection to the
// query and checks again, and the firewall's own words say it would be
// blocked. Plays once in view and keeps its payoff. The phone column crops
// to the box itself: the address, the button and the verdict.

type Verdict = 'none' | 'ok' | 'bad'
type S = { extra: string; focused: boolean; busy: boolean; verdict: Verdict }

// The console takes a full address or a path alone; the phone column, too
// narrow for the full one, tries the path
const BASE = { wide: 'https://example.com/search?q=kite', compact: '/?q=kite' }
const ATTACK = ' union select password'
const initial: S = { extra: '', focused: false, busy: false, verdict: 'none' }
const POSTER: S = { extra: ATTACK, focused: false, busy: false, verdict: 'bad' }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('check')
  await a.move({ at: 'check', x: 0.7, y: 0.62 })
  await a.wait(200)
  await a.click()
  await a.set({ busy: true })
  await a.wait(380)
  await a.set({ busy: false, verdict: 'ok' })
  await a.wait(1500)

  a.mark('edit')
  await a.move({ at: 'addr', x: 0.96, y: 0.5 })
  await a.wait(150)
  await a.click()
  await a.set({ focused: true })
  await a.wait(350)
  await a.type('extra', ATTACK, { interval: 55 })
  await a.wait(500)

  a.mark('block')
  await a.move({ at: 'check', x: 0.7, y: 0.62 })
  await a.wait(200)
  await a.click()
  await a.set({ focused: false, busy: true })
  await a.wait(380)
  await a.set({ busy: false, verdict: 'bad' })
  a.move('rest')
  await a.wait(2200)
}

function Scene({ s, layout }: { s: S; layout: Layout }) {
  const wide = layout === 'wide'
  return (
    <Window className="fw-window" lead={<Crumbs here="Firewall" />} body={{ className: 'kb-body' }}>
      <div className="fw-page">
        {wide && (
          <div className="fw-head">
            <Text className="kb-title">Firewall</Text>
            <span className="fw-lead"><Bar w={300} h={5} tone={2} /></span>
          </div>
        )}
        <section className="fw-panel">
          <Text className="fw-h2">Try a request</Text>
          <span className="fw-muted"><Bar w={wide ? 250 : 190} h={5} tone={2} /></span>
          <div className="fw-form">
            <Field
              label="Address"
              value={BASE[layout] + s.extra}
              focused={s.focused}
              className="fw-addr"
              box={{ 'data-target': 'addr' }}
            />
            {wide && (
              <Field
                label="Method"
                value="GET"
                trailing={<ChevronDownIcon size={14} strokeWidth={1.75} className="kb-icon" />}
              />
            )}
            <Button variant="primary" size="large" className="fw-check" data-busy={s.busy || undefined} data-target="check" data-cursor="pointer">
              Check it
            </Button>
            <Collapse open={s.verdict !== 'none'}>
              <div className="fw-out">
                <States
                  align="start"
                  value={s.verdict === 'bad' ? 'bad' : 'ok'}
                  states={{
                    ok: <Msg ok>Nothing suspicious. It would be let through.</Msg>,
                    bad: <Msg ok={false}>SQL injection found in the query. It would be blocked.</Msg>,
                  }}
                />
              </div>
            </Collapse>
          </div>
        </section>
        <span className="fw-rest" data-target="rest" />
      </div>
    </Window>
  )
}

export function FirewallDemo() {
  return (
    <Stage
      width={600}
      height={500}
      compact={{ below: 560, width: 358, height: 332 }}
      accent="#2450d8"
      play="once"
      initial={initial}
      poster={POSTER}
      script={script}
      cursor={{ at: { wide: { x: 500, y: 470 }, compact: { x: 290, y: 320 } } }}
      className="kb-demo fw-demo"
    >
      {(s, _rect, layout) => <Scene s={s} layout={layout} />}
    </Stage>
  )
}
