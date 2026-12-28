# Design

The landing page's visual system, for anyone changing `src/page.tsx`.

**Direction.** Dark, technical and calm: a blueprint for your servers. Developer-infrastructure pages that work well
show what the product is (a diagram), how to install it (a command with a copy button) and proof, in that order, before
any marketing. This page follows that order.

## Tokens (`src/index.css`)

| Role | Value | Use |
| --- | --- | --- |
| Background | `#0a1128` | page |
| Card / strong card | `#0e1834` / `#122044` | panels, code blocks |
| Border / strong border | brand blue at 14% / 28% | hairlines, panels and outlined buttons |
| Text / muted text | `#eef2ff` / `#98a4c7` | |
| Primary | `#7d9bff` on `#081030` | buttons, links, code keywords, check marks |
| Brand | `#2450d8` | logo tile, closing panel |
| Kite | `#ffc933` | strings and numbers in code, small highlights; never body text |
| Success | `#4cc38a` | online and running states, template helpers |

Type: Geist for headings and body, Geist Mono for labels, navigation details, code and the diagram. Headings are
tight (`tracking-tight`), 36 to 60 px; body text is 15 to 18 px.

## Patterns

- **Labels** above sections are monospace and numbered: `01 · Apps`. Section intros may open with `//` comment lines.
- **Corners** are almost square (4 px) for buttons and code tabs, so the page reads like a terminal. The closing panel
  is the one rounded, colourful surface: a sky gradient with the kite.
- **Grids of bordered cells** (templates, security points): borders on the cell edges, no gaps, no shadows.
- **Feature rows** alternate text and a panel (code with tabs, or a drawing of the console) and are separated by a
  hairline.
- **Code panels** have tabs, line numbers and a `copy` button; comment lines are not copied.
- **No shadows or glows** except the faint blue light behind the hero. The blueprint grid (`.blueprint`) sits behind
  the diagram only.

## Rules

- React only; no HTML files, no inline styles (the site's Content-Security-Policy forbids them).
- Check 1360 px and 390 px widths: nothing may scroll sideways.
- Keep every claim true to the product, and link details to `docs/`.
