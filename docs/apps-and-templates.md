# Apps and templates

An **app** is a Docker Compose project that kite runs on one of your servers. You create apps from a template, from
your own compose file, or from a Dokploy import string, and change them in the console at any time.

## Deploy from a template

1. Open **Templates** and search the catalog (850+ apps: databases, analytics, automation, media, developer tools…).
2. Choose **Deploy**, then the server it should run on.
3. Check what the template generated: passwords, keys, a domain, and the files it mounts. Change anything you like.
4. Choose **Deploy**. The app opens under **Apps**, and its status changes to **Running** once the agent has pulled the
   images and started it, usually within a minute.

Templates come from Kitebind's own catalog, [Kitebind/templates](https://github.com/Kitebind/templates). It started as a
fork of Dokploy's open catalog, keeps its format and picks up new templates from it every day. To use your own copy,
set `KITEBIND_TEMPLATES_URL` on the console to a URL that serves `meta.json` and `blueprints/<id>/`.

## Your own compose file

Under **Templates → Compose file**, paste a `docker-compose.yml`. Leave `ports:` out for services you want to reach
through a domain: kite publishes them itself, on localhost only (see [Domains and HTTPS](domains.md)).

Optionally add a `template.toml` to generate secrets and domains, in Dokploy's format:

```toml
[variables]
main_domain = "${domain}"
db_password = "${password:32}"

[[config.domains]]
serviceName = "web"
port = 3000
host = "${main_domain}"

[config.env]
DATABASE_PASSWORD = "${db_password}"

[[config.mounts]]
filePath = "/config/app.conf"
content = "password=${db_password}"
```

| Helper | Gives |
| --- | --- |
| `${domain}` | A name under sslip.io for the server's IP, which works at once |
| `${password}`, `${password:32}` | Random letters and digits (16 by default) |
| `${base64:32}` | Random bytes, base64-encoded |
| `${hash}`, `${hash:16}` | Random hex characters (8 by default) |
| `${uuid}`, `${randomPort}`, `${email}`, `${username}` | What the name says |
| `${timestamp}`, `${timestampms}`, `${timestamps}` | The current time (or `:2030-01-01` for another date) |
| `${jwt:secret_var:payload_var}` | A JWT signed with another variable, e.g. Supabase's keys |

Variables can use other variables. Anything else in `${…}` is left for Docker Compose to fill from `.env`.

Mounted files live in the app's `files/` folder; refer to them from the compose file as `../files/<path>`.

## Import string

Dokploy's catalog and its pull request previews give each template as a **Base64 configuration**. Paste it under
**Templates → Import string**.

## Change an app

Open an app under **Apps**. Its tabs show the status of each service, its domains, environment, compose file, files
and container runtime. **Save and redeploy** applies changes. Other actions:

- **Logs**: the latest output of every service.
- **Restart**, **Stop**, **Start**.
- **Pull and redeploy**: fetch newer images and recreate the containers.
- **Delete**: stops and removes the containers. **Delete with data** also removes the app's volumes, and can't be undone.

Only owners and admins of a workspace change apps. Members see them, but not their environment, compose file or files,
which often hold passwords.

## Container runtime

Apps run on Docker's default runtime, runc, which works with every image and compose setting. A server can also have
[Drift](https://github.com/Kitebind/drift), Kitebind's container runtime in Rust, based on youki, which starts
containers faster and uses a little less memory. On a test server, a container started and stopped through Docker
took about 210 ms on Drift against 230 ms on runc; most of that time is Docker's own work, so expect starts to be
somewhat faster, not several times.

1. Add Drift to the server: the installer asks during an all-in-one or agent install, or run it later on the server:

   ```bash
   sudo ./kitebind-install drift
   ```

   It installs Drift (checked against a checksum built into the installer), adds it to Docker's runtimes in
   `/etc/docker/daemon.json` without changing the default or anything else in the file, reloads Docker (running
   containers keep running) and starts a test container on it. If the test fails, it takes Drift out again.
2. In the console, open the app → **Runtime** → **Drift** → **Save and redeploy**. The app's containers are recreated on
   Drift; volumes and data stay. When deploying from a template, the choice shows up once the server has Drift.

Some setups may not work on Drift yet. If an app doesn't start, switch it back to **Docker's default** the same way.
A server that doesn't have Drift can't run apps set to it: the console says so, and the server leaves the app's
containers as they were and reports why. Apps set to youki in Kitebind 0.1.0 now run on Drift: add it with the command
above.

## On the server

Each app is a Compose project named `kb-<app>` in `/var/lib/kitebind/apps/<app>/`:

```
code/docker-compose.yml          the compose file
code/.env                        the environment
code/docker-compose.kitebind.json  added by kite: publishes routed services on 127.0.0.1, and sets the runtime
files/                           mounted files
```

You can inspect it with the usual tools (`docker compose -p kb-<app> ps`). Change apps through the console: kite
rewrites these files on the next change.
