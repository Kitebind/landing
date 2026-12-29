# Kitebind documentation

Kitebind is a self-hosted Docker manager with a firewall built in. You run a **console** on one server and put the
**kite agent** on every server you want to manage. From the console you deploy apps, control every container, give
apps domains with HTTPS, and protect your sites from bad traffic.

| Part | What it does | Source |
| --- | --- | --- |
| Console | The web interface and API, with its database. You host it yourself, in Docker. | [Kitebind/server](https://github.com/Kitebind/server) |
| kite agent | Runs on each server: deploys and supervises containers, routes domains, enforces the firewall. | [Kitebind/agent](https://github.com/Kitebind/agent) |
| Installer | Sets up the console, an agent, or both on one server. | [Kitebind/installer](https://github.com/Kitebind/installer) |
| Drift (optional) | A faster container runtime for Docker, in Rust, based on youki. Apps use Docker's default until you switch them. | [Kitebind/drift](https://github.com/Kitebind/drift) |

## Guides

1. [Installation](installation.md): the console and your first servers
2. [Apps and templates](apps-and-templates.md): deploy from 850+ templates or your own compose file
3. [Servers and containers](servers-and-containers.md): every container on every machine
4. [Domains and HTTPS](domains.md): how traffic reaches your apps
5. [Firewall and bot check](firewall-and-bot-check.md): keep bad traffic out
6. [Running the console](self-hosting.md): settings, accounts, email, backups, updates
7. [The kite agent](agent.md): commands, files and services
8. [Security model](security.md): what runs where, and what each part can do
9. [Contributing](contributing.md)

## Requirements

- Linux on x86_64 or arm64, with systemd, for the agent. Root access, because the agent drives Docker.
- Docker Engine with the Compose plugin. The installer installs it if it is missing.
- For HTTPS on your own domains: DNS pointed at the server, and ports 80 and 443 open.
