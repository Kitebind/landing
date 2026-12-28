# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Home-lab self-hosters first: people running apps on their own machines or a cheap VPS, who want one place to
deploy, watch and protect them without writing compose files and reverse-proxy config by hand. Small teams and
people comparing Coolify, Dokploy or Portainer are secondary readers of the same page.

## Product Purpose

Kitebind is a self-hosted Docker manager with a firewall built in. A console (web UI) talks to one small agent per
server. Success for the landing page: a self-hoster understands it in one screen and runs the install command.

## Positioning

A Docker manager and an edge firewall in one: apps from templates, every container on every server, domains with
HTTPS, and country, network and bot blocking in front of the sites, all from the same console. Agents call out to
the console, so servers open no new inbound ports.

## Operating Context

Visitors arrive from GitHub, forums and self-hosting communities, usually on a laptop, sometimes a phone. They try
it on a spare server or VPS: one installer command sets up the console and an agent on the same machine ("all in
one"), or the console on one server and agents on others. Linux on x86_64 or arm64; the installer adds Docker if
needed and upgrades when run again.

## Capabilities and Constraints

- Apps from 850+ templates (Kitebind's own catalog, github.com/Kitebind/templates, a fork of Dokploy's templates),
  or your own compose file; passwords, keys and a domain are generated.
- Every container on each server, including ones started by hand: start, stop, restart, remove, logs; CPU, memory
  and disk per machine and container.
- Domains with HTTPS through Caddy; free sslip.io names to try first.
- Firewall: block countries, networks and bad bots; a quiet bot check instead of puzzles.
- Security model: no inbound ports on agents, signed per-server instructions, apps publish on 127.0.0.1 only,
  nothing deleted silently, one-time install secrets, public agent source.
- Team members and roles in the console.
- Terminology: console, agent, server, app, template, site, firewall, rule, bot check.

## Brand Commitments

- Name: Kitebind. The kite mark (yellow top, white or blue wings) and Kitebind blue `#2450d8` stay.
- The animated console demo in the hero (`src/stageshow/`) and the headline "Every container, on every server, in
  one place." stay.
- Free for personal and business use; source-available under the Kitebind License; not for military use and not
  to be sold as a hosted service.
- Look: "the usual" dark look, layout D "Kite and string" (picked by the user): a night sky, a kite whose string is
  tied to the console window, scenes built from the real console. See DESIGN.md.
- Stack is fixed: React + Tailwind 4, rendered by a small Node server (`server.mjs`), deployed on Render.
- Strict Content-Security-Policy: no inline scripts, no third-party requests (fonts and images are self-hosted).

## Evidence on Hand

- The real install commands (`src/page.tsx`, INSTALL) and docs in `docs/`.
- The animated console demo; the console itself (server/web in the monorepo) for real screens.
- No users, testimonials, star counts, benchmarks or company logos: do not invent any.

## Product Principles

1. Show the product working; every claim links to the docs that back it.
2. One command to start; the install command is the page's main action.
3. Your servers, your data: self-hosted with nothing phoning home and nothing deleted behind your back.
4. One place for everything a self-hoster otherwise scripts by hand.

## Accessibility & Inclusion

Light and dark follow the system; respect reduced motion; WCAG AA contrast; works at 390 px wide.
