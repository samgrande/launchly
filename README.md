# Launchly

Launchly is a self-hosted dashboard for your services: glass-style cards, a
drag-and-resize edit mode with a layout that persists on the server, a notes
widget, service search, theme palettes and an animated ASCII background.

Launchly is a fork of [Homepage](https://github.com/gethomepage/homepage)
by the gethomepage contributors. All of Homepage's service widgets, Docker
and Kubernetes integrations, bookmarks and YAML configuration work as they do
upstream; Launchly adds its own layer on top. Upstream fixes are merged in
regularly (see [Upstream sync](#upstream-sync)).

![Launchly dashboard](docs/screenshots/dashboard.png)

![Launchly edit mode](docs/screenshots/edit-mode.png)

## What Launchly adds

- **Edit mode** — drag and resize service cards on a 12-column grid
  (GridStack), hide cards, show only available services, adjust card
  transparency and blur, and set a separate card order for mobile. The
  layout is saved on the server (`/api/dashboard-layout`), so it is the same
  on every device.
- **Notes widget** — word count, paste-from-clipboard, autosave to the
  server (`/api/notes`) with a localStorage fallback.
- **Custom theme** — glass cards, a greeting next to the clock, and a theme
  picker with named colour palettes (slate, red, amber, green, teal, blue,
  violet, pink).
- **Service search** — keyboard shortcut, filtering service cards as you type.
- **Animated ASCII animal background.**
- **Per-service touches** (icons, empty states, sparklines, status colours)
  for Jellyfin, qBittorrent, FileBrowser, Syncthing, Uptime Kuma, Pi-hole,
  AdGuard Home, Plex, Emby, Sonarr, Radarr, Prowlarr, Bazarr, Lidarr,
  Portainer, Docker, Nextcloud, Immich, Home Assistant, Deluge, Transmission,
  SABnzbd, NZBGet, Grafana, Beszel, Prometheus, Vaultwarden, Paperless-ngx,
  Audiobookshelf, Calibre-Web, Kavita, Tailscale, WireGuard, Nginx Proxy
  Manager, Traefik, Caddy, Cloudflared, Gitea, GitLab, Jenkins, Drone,
  TrueNAS, Unraid and Proxmox. Matched by service name in `services.yaml`
  (case/space-insensitive); sparklines and empty states read the widget's
  rendered values and degrade to icon-only when no widget data is present.

## Quick start

You need Docker with the Compose plugin.

```yaml
# compose.yaml
services:
  launchly:
    image: ghcr.io/samgrande/launchly:latest
    container_name: launchly
    restart: unless-stopped
    ports:
      - "3000:3000"
    volumes:
      - ./config:/app/config
    environment:
      - PUID=1000
      - PGID=1000
      - TZ=Etc/UTC # set your timezone
      # Restrict to the hostnames/IPs you actually use:
      - HOMEPAGE_ALLOWED_HOSTS=localhost:3000
```

```bash
docker compose up -d
```

Open http://localhost:3000, then edit `config/services.yaml` to point at
your own services and restart the container to pick up config changes.
Homepage's documentation covers the full config format:
https://gethomepage.dev/

Notes and layout state are stored in `config/notes.json` and
`config/dashboard-layout.json`, created at runtime when you first save.

## Security note

The notes and layout endpoints (`/api/notes`, `/api/dashboard-layout`) go
through the same allowed-host check as the rest of the app, and respect
Homepage's optional authentication when it is enabled. With authentication
disabled, anyone who can reach the dashboard can read and write your notes
and layout. Run Launchly on a trusted network, behind a VPN, or behind a
reverse proxy with authentication. Do not expose it directly to the
internet as-is.

Optionally, set a shared secret for those two endpoints:

```yaml
environment:
  - LAUNCHLY_API_TOKEN=choose-a-long-random-token
```

When `LAUNCHLY_API_TOKEN` is set (and Homepage authentication is off),
requests must present it as `Authorization: Bearer <token>` or an
`x-launchly-token` header, otherwise they get `401`. In the browser, store
the token once per device from the developer console:

```js
localStorage.setItem("launchly-api-token", "choose-a-long-random-token");
```

The notes widget and edit mode then send it automatically. This is a
shared secret, not per-user auth: anyone with the token (or access to a
browser that has it stored) can read and write notes and layout.

## Upstream sync

The `dev` branch mirrors upstream Homepage untouched. Launchly's changes
live on the `launchly` branch, kept in new files (`src/launchly/`,
`public/launchly/`, two API routes) with minimal touches to upstream files,
so merges stay clean. A scheduled GitHub Action
(`.github/workflows/upstream-sync.yml`) merges the latest upstream release
tag into `launchly` daily; on conflict it opens an issue instead of
breaking the branch. Docker images are built and pushed to
`ghcr.io/samgrande/launchly` by `.github/workflows/docker.yml`.

## Development

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build
pnpm lint
pnpm test
```

## Credits

- [Homepage](https://github.com/gethomepage/homepage) by the gethomepage
  contributors — the dashboard Launchly is forked from, GPL-3.0.
- ASCII animal background adapted from
  [ASCII Animals](https://github.com/Pawan-webdeveloper/Ascii-Animals-extension)
  by Pawan-webdeveloper, MIT (see `public/launchly/ascii/LICENSE`).
- [GridStack](https://gridstackjs.com/) for the edit-mode grid, MIT (see
  `public/launchly/editmode/LICENSE`).
- Fonts: Bagel Fat One and Inter, self-hosted in `public/launchly/fonts/`
  (SIL Open Font License 1.1; see the LICENSE files in that folder).

## License

GPL-3.0 (see `LICENSE`), inherited from Homepage. Third-party parts keep
their own licenses, noted above.
