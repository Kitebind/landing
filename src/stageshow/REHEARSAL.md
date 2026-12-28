# Rehearsal: Kitebind console scenes

All three scenes were rebuilt from the console's code (`server/web/src`):
page names, button labels, states, field labels and the installer's output
are the console's own. Simplifications are listed per scene.

## Hero: deploy an app (`KitebindHero.tsx`)

Gold: `linear` for the sidebar window, `fade-crop` for the window fading out
at its foot, `form-error` for a field and a button that change in place.

Beats: Templates, click the search, type "plau" (the other cards fade where
they stand, Plausible never moves), Deploy on Plausible, the "Deploy
Plausible" side panel slides in (Server, Name, the generated sslip.io
domain), Deploy turns to Deploying, the console goes to Apps (sidebar and
breadcrumb crossfade), the new app goes from Deploying to Running. About
14 s. Poster: Apps with the app Running.

Simplified: the panel leaves out Environment and "Show the compose file",
which sit between Domains and Deploy in the console, and the domain row shows
only host and path. After a deploy the console also opens the app's own
panel on Apps; the scene ends on the list instead. Phone (358 x 356): the
end only, the app arriving on Apps as the list refreshes, no cursor.

## Add a server (`AddServerDemo.tsx`)

Gold: `hero-demo` for the terminal satellite in front of the window,
`dark-hero` for a status that changes on its own pill.

Beats: the agent install command typed into nas-01's terminal, the
installer's step lines, nas-01 opening on Servers as "Waiting for its first
report" / Never reported, then Online with its OS line, CPU, memory, disk
and containers counting to 6 running. About 12 s. Poster: that payoff.

Simplified: four of the installer's step lines. Phone (358 x 340): the
console alone, cropped to the new card; the state drops under the name as
the console's card header wraps.

## Firewall: try a request (`FirewallDemo.tsx`)

Gold: `form-error` for a field edited in place and the result on the form.

Beats: Check it on an ordinary search, "Nothing suspicious. It would be let
through.", click the end of the address, type " union select password",
Check it, "SQL injection found in the query. It would be blocked." About
9 s. Poster: the blocked result.

Simplified: the page shows its title and the Try a request box; the mode,
groups and strictness sections are left out. Phone (358 x 332): no Method
field, and a path instead of a full address (the console accepts both).

## Gate

`film.mjs --gate` ends "rehearsal passed" for each scene at 1280 and 390,
inside the real page. Lines left standing: "jump" on characters being typed
(the text grows one character at a time, as typing does).

Not checked: light mode (the page is dark only), browsers other than
Chromium.
