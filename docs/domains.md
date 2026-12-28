# Domains and HTTPS

Give an app a domain under its **Domains** tab, or when you deploy it. Each domain names a service of the compose
file and the port it listens on inside its container; an optional path (`/api`) sends only that path, and **Strip the
path** removes it before passing the request on.

## How traffic reaches an app

1. kite publishes the service on `127.0.0.1:<port>` of the server, never on a public address. The port, from
   20000–29999, is chosen by the console.
2. Caddy receives requests for the domain on ports 80 and 443 and proxies them to that port.
3. For real domains Caddy gets a certificate from Let's Encrypt automatically. Names under `sslip.io` are served over
   plain HTTP, since they are for trying things out.

## Your own domain

Point the domain's DNS (an `A` record, and `AAAA` for IPv6) at the server, and open ports 80 and 443. Then add it to
the app. If the certificate does not arrive, the DNS usually hasn't reached the server yet.

## sslip.io names

Templates that use `${domain}` get a name like `plausible-3f2a9c-203-0-113-10.sslip.io`. sslip.io answers every such
name with the IP inside it, so it works at once, without DNS settings. Swap it for your own domain when you go live.

## Which Caddy

- **Caddy installed on the server:** kite writes its sites to `/etc/caddy/kitebind-apps.caddy`, imports it into your
  Caddyfile once there is a domain, checks the configuration and reloads Caddy. A configuration Caddy rejects is
  rolled back.
- **No Caddy:** kite runs Caddy itself, as the `kite-proxy` container on the host network.

Choose explicitly with `kite manage --proxy host|container|off` (or `KITE_PROXY`). With `off`, kite still publishes
services on localhost and you route to them yourself. Extra sites can go in `/var/lib/kitebind/proxy/sites/*.caddy`.

Each hostname and path belongs to one app in a workspace.
