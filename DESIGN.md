# Design

The landing page's visual system, for anyone changing `src/page.tsx`.

**Direction.** The page looks like the console. It uses the console's shadcn theme (neutral greys, Kitebind blue
`#2450d8`, Geist, 10 px radius), and light or dark follows the system. The sky gradient survives only in the closing call
to action. The hero shows the console itself, animated.

## Tokens (`src/index.css`)

Copied from `server/web/src/index.css`; keep the two in step. The page adds `--kite: #ffc933` for the kite.

## The hero demo (`src/stageshow/`)

An animated console: the cursor deploys Plausible Analytics from a template, and the new app goes from Deploying to
Running. It is built with the Stageshow kit (MIT, `src/stageshow/kit/LICENSE`).
- `kitebind-hero.css` maps the console tokens onto the kit's, in light and dark.
- The demo has a separate 358 px design for phones, below a 720 px host.
- It plays once when scrolled into view and keeps the result on screen; reduced motion shows that final frame.
- `REHEARSAL.md` records how it was filmed and checked.
- The kit's CSS lives in `@layer stageshow`. `src/client.tsx` imports `index.css` before the page so that Tailwind's
  reset ranks below the kit; keep that order.
- Its inline style attributes are allowed by `style-src-attr 'unsafe-inline'` in `server.mjs`. Scripts and `<style>`
  elements stay `'self'` only.

## Patterns

- shadcn-style buttons, badges and cards drawn in `page.tsx`; status badges use the console's tints.
- Code cards with tabs and a Copy button; comment lines are not copied.
- Section headings: a blue kicker, then a 30 to 36 px title with tight tracking.

## Rules

- React only; no HTML files. Page markup uses classes, not inline styles. Only the stageshow kit sets style attributes.
- Check 1280 px and 390 px widths: nothing may scroll sideways.
- Keep every claim true to the product, and link details to `docs/`.
