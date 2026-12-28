# Servers and containers

**Servers** lists every machine with a kite agent. For each one:

- Online state (an agent reports every 20 seconds), host name, operating system, IP, Docker and Compose versions.
- CPU cores and load, memory and disk use.
- **Every container on the machine**, including ones you started by hand or with other tools, with its image, state,
  CPU and memory, and the app it belongs to.

## Control any container

From the menu on a container: **Logs**, **Restart**, **Stop**, **Start**, **Remove**. Actions reach the agent within a
few seconds and the result comes back to the console. An action the agent hasn't picked up after 10 minutes expires.

Removing a container that belongs to an app only lasts until the app's next deploy, which recreates it; delete the
app instead. Removing keeps the container's volumes.

## Add or remove a server

Add one with the command under **Agents → Install an agent** (see [Installation](installation.md)). To stop managing a
server, delete its key under **Agents**: the agent can no longer reach the console, and its containers keep running
as they are. Run `sudo kite disable` on the server to remove the agent's services.
