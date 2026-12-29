# Installation

Download the installer on a Linux server and run it as root:

```bash
curl -fsSLo kitebind-install https://github.com/Kitebind/installer/releases/latest/download/kitebind-install-$(uname -m)-linux
chmod +x kitebind-install
sudo ./kitebind-install
```

It asks what to install:

- **All-in-one**: the console and an agent on the same server, already connected. Start here if you have one server,
  or want the console's server managed too.
- **Console**: only the console, when your apps run on other servers.

The installer asks before it changes anything. It installs Docker if needed, starts the console with its database,
and creates the first admin account.

## Give the console a domain

Have a domain or subdomain ready, such as `kitebind.example.com`. On a first install the installer asks for it and
walks you through the rest:

1. It shows the DNS record to create: an `A` record with the server's public address, and `AAAA` if it has IPv6. On a
   home network it also tells you which ports to forward on your router (TCP 80 and 443).
2. It opens ports 80 and 443 in the server's firewall (ufw or firewalld), after asking. Open them in your cloud
   provider's firewall too, if it has one.
3. It waits until the domain points at the server.
4. Once the console runs, Caddy gets a certificate from Let's Encrypt and renews it by itself. The installer checks
   that `https://kitebind.example.com` works before it finishes.

To give the domain up front:

```bash
sudo ./kitebind-install aio --domain kitebind.example.com
```

On Cloudflare, set the record to "DNS only" (grey cloud) until the certificate is issued. The installer finds the
server's public address and checks the record with Cloudflare's public services; `--public-ip ADDRESS` gives the
address yourself.

Without a domain the console is on `http://<server-ip>:8080`. Use a domain for anything reachable from the internet:
without one, passwords travel unencrypted.

## Add a server

In the console, open **Agents → Install an agent** and copy the command. Run it on the new server:

```bash
sudo ./kitebind-install agent --url https://kitebind.example.com --secret kbe_…
```

The secret works once, for 60 minutes, and only for your workspace: the server never sees your password. The
installer downloads `kite`, checks it against the release's checksums, connects it to your console and starts its
services. The server appears under **Servers** within seconds.

Other ways to connect an agent: `--email you@example.com` (asks for your password), or `--agent-key kba_…` with
`--pubkey-file` for a key you created yourself under **Agents**.

## Without questions

```bash
export KITEBIND_PASSWORD='a long password'
sudo -E ./kitebind-install aio --yes --domain kitebind.example.com --email you@example.com --workspace "Example"
sudo ./kitebind-install agent --yes --url https://kitebind.example.com --secret kbe_…
```

`kitebind-install --help` lists every option. For servers without internet access, set `KITEBIND_RELEASES` to your own
copy of the release files.

Add `--drift` to an `aio` or `agent` install to also add Drift, Kitebind's faster container runtime, next to Docker's default
(asked when there is a terminal). See [Container runtime](/docs/apps-and-templates#container-runtime).

## Upgrade

Run the installer again. It keeps your settings and the agent's key, pulls the newest console image and restarts
the services.

## What gets installed where

| Path | What |
| --- | --- |
| `/opt/kitebind/` | The console: `docker-compose.yml`, `.env` (settings, database password), `Caddyfile` |
| `/usr/local/bin/kite` | The agent |
| `/usr/local/bin/drift` | The Drift container runtime, if you added it (listed under `runtimes` in `/etc/docker/daemon.json`) |
| `/root/.kitebind/` | The agent's settings and key |
| `/etc/kitebind/bundle-pubkey.pem` | Your console's public key, pinned by the agent |
| `/var/lib/kitebind/` | Apps deployed by the agent, and its proxy configuration |
| `kite-manager`, `kite-sync.timer`, `kite-serve` | The agent's systemd services |
