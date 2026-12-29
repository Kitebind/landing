# Security model

## What each part can do

- **The console** decides what runs on your servers. Anyone with owner or admin rights in a workspace can deploy
  containers to its servers, which on a Docker host amounts to root access. Give those roles carefully, use strong
  passwords, and put the console behind HTTPS.
- **The agent** runs as root because it drives Docker. It does only what a signed plan or an action in one says.
- **Drift**, if you add it, starts containers for Docker the way runc does, also as root. An app runs on it only when
  you choose it for that app.
- **Members** of a workspace can see apps and servers but not change them, and do not see environments, compose files
  or mounted files.

## Protections

- **No inbound connections.** Agents poll the console. There is no agent port to find or attack.
- **Signed, bound, fresh.** Plans and rules are signed with an Ed25519 key that only your console holds; the agent pins
  its public key at install time. A plan names the agent it is for and is never older than the last one applied, so
  plans cannot be replayed or moved to another server.
- **Checked input.** App and container names, hostnames and file paths are checked by the console and again by the
  agent. Files cannot be written outside an app's folder.
- **Apps on localhost.** Routed services listen on 127.0.0.1 only; Caddy is the only way in.
- **Nothing removed by accident.** An app leaves a server only when you delete it.
- **Checked downloads.** The installer checks the kite binary against its release's checksums, and Drift against
  checksums built into the installer, before installing either.
- **One-time install secrets.** Adding a server uses a single-use secret that expires after an hour. Agent keys are
  stored as hashes and shown once.
- **The agent's source is public**, and holds no secrets.

## Reporting a vulnerability

Please report security problems privately through GitHub's **Report a vulnerability** on the affected repository,
not in a public issue.
