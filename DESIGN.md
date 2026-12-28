---
name: Kitebind landing page
description: A night sky over the product. A kite at the top, its string tied to the console.
colors:
  background: "#07080c"
  night: "#0a1230"
  primary: "#2450d8"
  kite: "#ffc933"
  foreground: "#f2f3f5"
  muted-foreground: "#a1a5b0"
  card: "#0d0f15"
  link: "#9db3ff"
  success: "#4cc38a"
  warning: "#e5b454"
  destructive: "#e5534b"
typography:
  display:
    fontFamily: "Geist Variable, Geist, system-ui, sans-serif"
    fontSize: "4.1rem"
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: "-0.035em"
  heading:
    fontFamily: "Geist Variable, Geist, system-ui, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Geist Variable, Geist, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "Geist Mono Variable, Geist Mono, ui-monospace, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "16px"
  plate: "20px"
spacing:
  section: "128px"
  section-phone: "96px"
  gutter: "32px"
components:
  button-primary:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.background}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-copy-install:
    backgroundColor: "{colors.kite}"
    textColor: "#14161b"
    rounded: "{rounded.sm}"
    padding: "0 14px"
  install-pill:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "6px 6px 6px 16px"
  scene-plate:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.plate}"
---

# Design

The landing page's visual system, for anyone changing `src/page.tsx` or the scenes in `src/stageshow/`.

## Overview

**North star: the kite and its string.** Kitebind keeps every container on a string, so the page is a night sky over
the product. A kite flies at the top right of the hero, and its string runs down to a yellow knot on the top edge of the
console window: the product is what the kite is tied to.

The sky runs from near-black (`#07080c`) through night blue (`#0a1230`) to Kitebind blue (`#2450d8`) behind the hero, and
fades back to near-black below it. A few stars are drawn with CSS gradients. Everything below the hero sits on the plain
dark ground; the product scenes sit on blue plates cut from the same sky, and the closing call to action is a sky panel.

The console is never a pasted screenshot. Each scene is built with the Stageshow kit from the real console code
(`server/web`): its pages, its words where the story needs them, placeholder lines everywhere else.

Key characteristics:
- One dark theme. No light mode; `color-scheme: dark`.
- Kite yellow is rationed: the kite, the knot, and the Copy install button.
- Kitebind blue is the sky, the scene plates, and the console's own primary buttons.
- Every scene is a real console flow, simplified, never invented.

## Colors

- **background** `#07080c`: the page ground and the top and bottom of every sky gradient.
- **night** `#0a1230`: the upper sky.
- **primary** `#2450d8`: Kitebind blue. The lower sky, the scene plates, the console's buttons.
- **kite** `#ffc933`: the kite, the knot on the console, Copy install. Nothing else.
- **foreground** `#f2f3f5` and **muted-foreground** `#a1a5b0`: text. Body copy in the hero uses `#b8bdd0` on the blue.
- **link** `#9db3ff`: inline links and the check marks in lists.
- **success**, **warning**, **destructive**: the console's status tints (Running, Deploying, blocked), used inside scenes.

**The Rationed Yellow Rule.** Yellow appears in three places: the kite, the knot, and Copy install. A fourth use dilutes
the one thing the eye should follow from the kite to the action.

## Typography

Geist for everything, Geist Mono for commands, addresses and domains. Both are self-hosted (`@fontsource-variable`)
because the CSP allows no third-party requests.

- **display**: the H1 only, 66 px on desktop and 42 px on phones, weight 600, tracking -0.035em.
- **heading**: section titles, 2.6rem at most, weight 600, tracking -0.03em, `text-balance`.
- **body**: 18 px leads, 15 px lists, `text-pretty`.
- **mono**: the install pill, code cards, and addresses inside scenes.

No tracking tighter than -0.04em. No gradient text. No kickers above headings.

## Layout

- Content width `max-w-6xl` with 16 px phone and 32 px desktop gutters.
- Sections are 96 px apart on phones and 128 px on desktop, divided by a 6% white rule.
- Feature sections are two columns on desktop: copy beside a 600 px scene, alternating sides (Servers: scene right;
  Edge: scene left). On phones the scene follows the copy.
- The hero is one column of copy, then the console window centred below it at up to 1040 px, its foot fading into the
  sky. The kite and string are one SVG anchored at the knot, shown from `lg` up.

## Elevation & Depth

- Depth comes from the sky, not from shadows on cards. Cards are flat `#0d0f15` with a 10% white border.
- Scene windows carry one soft shadow (`0 40px 90px -30px rgba(3,8,32,0.85)` with a 12% white hairline).
- The terminal in the add-server scene sits in front of the console with its own shadow.

## Shapes

- Buttons and inputs 8 to 10 px, cards 12 to 16 px, scene plates 20 px, the install pill 12 px.
- Pills (template chips, status badges) are fully rounded.

## Components

- **Install pill**: a dark pill holding the first line of the install command (truncated) and the yellow Copy install
  button. Copy writes the whole command, without comment lines.
- **Code card**: tabs (All-in-one, Add a server; template.toml, docker-compose.yml), line numbers, a small token
  highlighter, and a Copy button.
- **Scenes** (`src/stageshow/`), each playing once in view and keeping its result; reduced motion shows the result:
  - `KitebindHero`: Templates, search "imm", Deploy on Immich, the "Deploy Immich" side panel (Server, Name,
    the generated sslip.io domain), Deploy, then Apps where the new app goes from Deploying to Running. The panel leaves
    out Environment and the compose file. On phones: the new app arriving on Apps.
  - `AddServerDemo`: the agent install command typed into a new server's terminal with the installer's real output;
    behind it, the Servers page, where nas-01 arrives as Never reported and turns Online with its machine figures.
    On phones: the console alone.
  - `FirewallDemo`: the Firewall page's Try a request box. An ordinary search is let through; `union select password`
    added to the query is found as SQL injection and would be blocked. On phones: a path instead of a full address.
  - Shared parts in `console-parts.tsx`: the sidebar (the console's real groups and icons), the breadcrumb bar, the
    message box.
- **Docs** (`src/docs/`): the Markdown files in `docs/` at `/docs`, rendered to React by `markdown.tsx` (no HTML
  strings, so the CSP holds). A short band of the night sky behind the title, the guides on the left, "On this page" on
  the right from 1280 px, code in the same boxes as the landing page with a Copy button, previous and next at the foot.
- **Sky panel**: the closing call to action, the user's favourite part of the old page. Keep it.

**The Real Console Rule.** A scene shows only screens, words, buttons and states that exist in `server/web`. Simplify
by leaving things out and turning words into placeholder lines; never add a button, a state or a flow the console
does not have. Check the console's code before changing a scene.

## Do's and Don'ts

- Do keep the H1 text exact and tag-free: CI greps the served HTML for it.
- Do keep the footer doc links (installation, apps and templates, agent).
- Do film every scene change with Stageshow's `film.mjs --gate` at 1280 and 390 until it prints "rehearsal passed".
- Do keep `src/client.tsx` importing `index.css` before the page, so Tailwind's reset ranks below the kit's layer.
- Don't add a light theme, a second accent colour, or yellow outside the kite, the knot and Copy install.
- Don't use eyebrow kickers, gradient text, glass panels, or grids of icon cards as page structure.
- Don't paste screenshots of the console; build the screen.
- Don't load fonts, images or scripts from another origin; the CSP blocks them.
