# The kite agent

`kite` is a single program that runs on each server. The installer sets it up; these are the parts you may want to
know about.

## Services

| Service | What it does |
| --- | --- |
| `kite-manager` | Runs `kite manage`: deploys apps, routes domains, runs actions, reports containers |
| `kite-sync.timer` | Fetches and verifies the firewall rules every few minutes |
| `kite-serve` | Answers Caddy for sites protected by the firewall, on `127.0.0.1:9320` |

`systemctl status kite-manager` and `journalctl -u kite-manager` show what it is doing.

## Commands

| Command | |
| --- | --- |
| `kite manage [--once] [--proxy auto\|host\|container\|off] [--data-dir DIR]` | The Docker manager |
| `kite setup [--site HOST --upstream ADDR]` | Write, enable and start the services; protect a Caddy site |
| `kite disable` | Remove the services and the Caddy changes |
| `kite init` | Set the console address, pinned key and agent key |
| `kite sync`, `kite verify` | Fetch the signed rules; check them offline |
| `kite check` | Test a request against the rules without sending it anywhere |
| `kite status`, `kite version` | |

## How it talks to the console

The agent only makes outgoing HTTPS requests; nothing connects to it.

- Every 5 seconds it asks for its **plan**: the apps this server should run, and pending actions. It runs nothing that
  is not signed by your console's key, made for this server, and newer than the last plan it applied.
- Every 20 seconds, or when something changes, it **reports** the machine, its containers and the results of actions.

Over plain HTTP it only talks to this machine or a private address, never across the internet.

## Files

| Path | |
| --- | --- |
| `/var/lib/kitebind/apps/<app>/` | Each app's compose file, environment and mounted files |
| `/var/lib/kitebind/manager.json` | What the agent last applied |
| `/var/lib/kitebind/proxy/` | The `kite-proxy` Caddyfile and extra sites |
| `/root/.kitebind/` | Settings and the agent key |
| `/etc/kitebind/bundle-pubkey.pem` | The console's pinned public key |

## Container runtime

An app runs on Docker's default runtime (runc) unless it is set to [Drift](https://github.com/Kitebind/drift) in the
console. kite then sets `runtime: drift` on every service of the app, in the override file next to its compose file,
after checking that Docker on this server lists Drift (`docker info`). If it doesn't, the deploy stops with a message
and the app's running containers are left alone. kite never installs a runtime itself: `kitebind-install drift` adds
Drift to Docker (see [Container runtime](/docs/apps-and-templates#container-runtime)).
