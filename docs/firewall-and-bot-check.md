# Firewall and bot check

Kitebind can sit in front of any site served by Caddy on a server with an agent, and decide which requests get through.

## Turn it on for a site

```bash
sudo kite setup --site example.com --upstream 127.0.0.1:3000
```

This adds a `forward_auth` step to the site in your Caddyfile, so Caddy asks the agent (`kite serve`, on
`127.0.0.1:9320`) about each request before passing it to your app. The change is validated and rolled back if Caddy
rejects it. Request bodies never reach the agent.

## What it checks, in order

1. **Access rules** (console → **Rules**): allow, block or challenge by country, network, IP, path, user agent and more.
   An `allow` rule skips everything after it.
2. **Rate limits**: requests per address over a time window.
3. **Firewall** (console → **Firewall**): signatures for SQL injection, cross-site scripting, path traversal and other
   attacks in the path, query, user agent and referrer. Choose Relaxed, Balanced or Strict.

Blocked browsers get a short page explaining it; APIs get plain text. Changes in the console reach agents within
seconds. If the agent is down, Caddy answers 502 instead of letting traffic through, so it runs as a service.

## Bot check

Rules with the action **challenge** show a short "Checking your browser" page. The browser solves a small proof of
work by itself (no puzzles, no tracking), then gets a 30-minute pass. You can also put the widget on your own forms
(console → **Bot check**) and check its tokens on your server with
[`@kitebind/verify`](https://github.com/Kitebind/verify).

It makes automated abuse expensive. It does not prove that a visitor is a person.

## Behind Cloudflare

The visitor's address is taken from `CF-Connecting-IP` only when the request comes from Cloudflare's published
ranges; otherwise from the address your own proxy wrote. Nobody else can choose the address they are judged by.
