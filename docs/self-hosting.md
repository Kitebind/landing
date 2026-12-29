# Running the console

The installer runs the console with Docker Compose in `/opt/kitebind`. Its settings are in `/opt/kitebind/.env`;
the full list is in [Kitebind/deploy](https://github.com/Kitebind/deploy), which also covers running it without Docker.

| Setting | Meaning |
| --- | --- |
| `PUBLIC_URL` | The address people and agents use to reach the console |
| `KITEBIND_DOMAIN` | The console's domain, when Caddy should get it a certificate |
| `SIGNUPS` | `invite` (default) or `open` |
| `SMTP_URL`, `EMAIL_FROM` | Send email: address confirmation, invites, password resets |
| `KITEBIND_TEMPLATES_URL` | Your own copy of the template catalog |

After changing `.env`: `cd /opt/kitebind && docker compose up -d`.

## Accounts and workspaces

Everything belongs to a **workspace**, with owners, admins and members. By default only people you invite can sign up.
Without email, invites and password resets are links you send yourself.

Locked out?

```bash
cd /opt/kitebind
docker compose exec core node src/cli.js reset-link you@example.com
docker compose exec core node src/cli.js make-admin you@example.com
```

## Back up

- The database: `docker compose exec postgres pg_dump -U kitebind kitebind > kitebind.sql`
- The `data` volume. It holds the key that signs everything sent to agents. Lose it and every agent must be connected
  again.

Apps keep their data in Docker volumes on their own servers; back those up as you would any Docker volume.

## Update

Run the installer again, or `docker compose pull && docker compose up -d` in `/opt/kitebind`. Database changes apply
by themselves when the console starts. Then update the agents: see [Upgrade](/docs/installation#upgrade), which also
covers moving from 0.1.0, where the faster runtime was youki, to Drift.
