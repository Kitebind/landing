# Stageshow

The page's animated console scenes are built with the Stageshow kit by Benji
Taylor (MIT, see `kit/LICENSE`), copied from github.com/benjitaylor/skills.
The kit's bundled brand marks were removed, since the page does not use them.

- `KitebindHero.tsx`: deploying an app from Templates (the hero).
- `AddServerDemo.tsx`: adding a server with the agent install command.
- `FirewallDemo.tsx`: the firewall's Try a request box.
- `console-parts.tsx`: pieces shared by all three (sidebar, breadcrumb bar,
  message box), taken from the console's own code in `server/web`.

`kitebind-hero.css` maps the console's dark theme onto the kit's tokens.
Every scene shows only what the console really has: check `server/web` before
changing one. `REHEARSAL.md` records how the scenes were filmed and checked.
