import { BotIcon, BoxesIcon, CircleAlertIcon, CircleCheckIcon, CloudIcon, GlobeIcon, LayoutDashboardIcon, LayoutTemplateIcon, ListChecksIcon, PanelLeftIcon, RadioTowerIcon, ServerIcon, ShieldCheckIcon, UserCogIcon, UsersIcon, type LucideIcon } from 'lucide-react'
import { Bar, States, Text } from './kit'

// Pieces of Kitebind's console shared by the demos on the page, drawn from
// the console itself (server/web/src/shell.tsx and ui.tsx): the sidebar with
// its real groups and icons, the breadcrumb bar, and the message box.

// Kitebind's own mark, drawn as an image: it is the logo, not an icon.
export const KITE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 30"><path d="M11 0 22 11H0Z" fill="#ffc933"/><path d="M0 11H11V30Z" fill="#fff"/><path d="M22 11H11V30Z" fill="#fff" opacity=".7"/></svg>')}`

export type Page = 'overview' | 'apps' | 'servers' | 'templates' | 'firewall' | 'rules' | 'bots' | 'sites' | 'agents' | 'domains' | 'team' | 'admin'

/** The console's NAV, group by group, as shell.tsx has it. */
const NAV: [number, [Page, string, LucideIcon, number][]][] = [
  [0, [['overview', 'Overview', LayoutDashboardIcon, 52]]],
  [36, [['apps', 'Apps', BoxesIcon, 30], ['servers', 'Servers', ServerIcon, 44], ['templates', 'Templates', LayoutTemplateIcon, 56]]],
  [52, [['firewall', 'Firewall', ShieldCheckIcon, 48], ['rules', 'Rules', ListChecksIcon, 32], ['bots', 'Bot check', BotIcon, 54]]],
  [40, [['sites', 'Sites', GlobeIcon, 30], ['agents', 'Agents', RadioTowerIcon, 40], ['domains', 'Domains', CloudIcon, 48]]],
]

/** The console's sidebar. Only the page the demo is on shows its word; the rest are placeholder lines. */
export function Sidebar({ active }: { active: Page }) {
  return (
    <div className="kb-side">
      <div className="kb-brand">
        <span className="kb-brand__tile"><img src={KITE} width={11} height={15} alt="" /></span>
        <span className="kb-brand__words">
          <Text className="kb-brand__name">Kitebind</Text>
          <Text className="kb-brand__sub">Home lab</Text>
        </span>
      </div>
      {NAV.map(([head, items], g) => (
        <div key={g} className="kb-group">
          {head > 0 && <div className="kb-section"><Bar w={head} h={5} tone={2} /></div>}
          {items.map(([page, label, Icon, w]) => (
            <div key={page} className="kb-nav" data-active={page === active || undefined}>
              <Icon size={15} strokeWidth={1.75} className="kb-icon" />
              {/* Label and line share one slot, so moving the active page crossfades them in place */}
              <span className="kb-nav__slot">
                <Text className="kb-nav__label">{label}</Text>
                <Bar w={w} h={5} tone={3} />
              </span>
            </div>
          ))}
        </div>
      ))}
      <div className="kb-group">
        <div className="kb-section"><Bar w={58} h={5} tone={2} /></div>
        {[UsersIcon, UserCogIcon].map((Icon, i) => (
          <div key={i} className="kb-nav"><Icon size={15} strokeWidth={1.75} className="kb-icon" /><Bar w={i ? 36 : 34} h={5} tone={3} /></div>
        ))}
      </div>
    </div>
  )
}

/** The breadcrumb bar above every console page. `pages` lists the pages a demo moves between, so the crumb crossfades from one to the next. */
export function Crumbs({ here, pages = [here] }: { here: string; pages?: string[] }) {
  return (
    <div className="kb-bar">
      <PanelLeftIcon size={15} strokeWidth={1.75} className="kb-icon" />
      <span className="kb-bar__rule" />
      <Text className="kb-crumb">Home lab</Text>
      <span className="kb-crumb kb-crumb--sep">/</span>
      <States align="start" value={here} className="kb-crumb kb-crumb--here" states={Object.fromEntries(pages.map((p) => [p, p]))} />
    </div>
  )
}

/** The console's message box (ui.tsx Msg): a check for good news, an alert in red for bad. */
export function Msg({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  const Icon = ok ? CircleCheckIcon : CircleAlertIcon
  return (
    <div className="kb-msg" data-ok={ok || undefined}>
      <Icon size={16} strokeWidth={1.9} className="kb-msg__icon" />
      <span className="kb-msg__text">{children}</span>
    </div>
  )
}
