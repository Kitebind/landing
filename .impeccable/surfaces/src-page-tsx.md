---
version: 1
slug: "src-page-tsx"
primary_target: "src/page.tsx"
related_targets: []
---

# Landing page (src/page.tsx)

- Scope: the whole landing page, redesigned (replacement world). Next: the console carries the same world.
- Mode: Persuade.
- Audience: home-lab self-hosters first (see PRODUCT.md).
- Job: understand Kitebind in one screen and run the install command.
- Proof on hand: three animated scenes built from the real console (Templates → Deploy panel → Apps; Servers with the installer's real output; Firewall "Try a request"), the real install commands, real template names from Kitebind/templates, the docs. No users, stars or logos.
- Constraints: H1 text exact (CI greps the HTML for it, so no tags inside it); footer doc links; React + Node SSR; strict CSP (self-hosted fonts, no inline script); no overflow at 390 and 1280; keep the closing sky panel the user liked; keep the console demo.

## Direction contract

THESIS: Kitebind keeps every container on a string. The page is a night sky over the product: a kite flies at the top right, and its string runs down to a yellow knot on the console window, so the product is literally what the kite is tied to. It refuses the category default: a flat dark hero with a centred headline over a static screenshot, then a grid of icon cards.

OWN-WORLD: A night sky (#07080c to #0a1230 to Kitebind blue #2450d8) with a few stars, fading back to near-black below the hero. The console is shown in its own dark theme, never as a pasted screenshot: real pages, real words where the story needs them, placeholder lines elsewhere. Kite yellow (#ffc933) is for the kite, the knot and Copy install only; Kitebind blue is the sky and the console's primary buttons. Product scenes below the hero sit on a blue plate cut from the same sky. Geist for text, Geist Mono for commands, addresses and domains.

STORY: A self-hoster sees the kite and its string, reads "Every container, on every server, in one place.", copies the install command from the pill, and watches the console deploy an app from Templates. Down the page: real template names and the template file, adding a server with one command (terminal and Servers page), the firewall checking a request and blocking an SQL injection, the install commands, the security points, free pricing, and the sky panel that sends them back to install.

FIRST VIEWPORT: Sticky nav (kite mark, five links, GitHub, a white Install button). The headline at about 66px in three lines on the left, the lead, the install pill with its yellow Copy install button and one line of facts. The kite top right; its string falls to the knot on the console window, which starts around 660px and fades into the sky at its foot.

FORM: The usual dark look, layout D "Kite and string" (picked by the user on the decision page); seed:88db857da79a9be0. Signature: the kite on its string, tied to the product. Motion grammar: the kite sways slowly; each console scene plays once when it comes into view and keeps its result on screen; reduced motion shows the result frame.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
