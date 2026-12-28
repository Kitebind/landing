# Design

The landing page's visual system, for anyone changing `src/page.tsx`.

**Direction.** A bright sky over a night-blue page. Every section is a rounded panel (28 px corners) filled with a sky
gradient and set in navy ink; the dark page shows between them as gutters. The kite, with its dashed flight line, is the
recurring motif. This grew out of the closing call to action, which was the part of earlier designs that worked.

## Tokens (`src/index.css`)

| Role | Value | Use |
| --- | --- | --- |
| Page | `#0a1128` | behind the panels, nav and footer |
| Ink / soft ink | `#081030` / navy at 72% | all text on sky panels |
| `.sky-deep` | `#86aef0 → #5d86e0 → #2450d8` | hero, security, closing |
| `.sky-dawn` | `#cfe0fc → #9dbdf4` | servers |
| `.sky-haze` | `#f4f8ff → #dfeafd` | features, templates, pricing |
| Kite | `#ffc933` | the kite, strings in code |
| Code cards | ink background, Geist Mono | install and config snippets |

Type: Geist, tight tracking for headings (48 to 72 px), 15 to 18 px body. Geist Mono only inside code.

## Patterns

- **Pills everywhere:** buttons (ink filled, or a 25% ink outline), eyebrows above headings, template names, code tabs.
- **White cards** on haze panels, **frosted cards** (white at 20 to 25%, blurred) on deep panels.
- **Dark code cards** with pill tabs, line numbers and a Copy button; comment lines are not copied.
- **Clouds:** soft blurred white shapes behind deep panels. **Kites** at most two per panel, hidden on phones.
- Alternate panel tones so neighbouring sections never share one.

## Rules

- React only; no HTML files, no inline styles (the site's Content-Security-Policy forbids them).
- Check 1360 px and 390 px widths: nothing may scroll sideways.
- Keep every claim true to the product, and link details to `docs/`.
