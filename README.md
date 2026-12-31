<p align="center">
  <img src="docs/icon.webp" alt="Launchly icon" width="120">
</p>

<h1 align="center">Launchly</h1>

<p align="center">
  A self-hosted dashboard for your services, with an edit mode, notes,
  themes and an animated ASCII background.
</p>

Launchly is a fork of [Homepage](https://github.com/gethomepage/homepage).
Everything Homepage does — service widgets, Docker and Kubernetes
integrations, bookmarks, YAML config — works here too. Launchly adds its
own layer on top, and merges upstream Homepage releases regularly.

![Launchly dashboard](docs/screenshots/dashboard.png)

## What you get

- **Edit mode** — drag and resize cards on a 12-column grid, hide cards,
  show only available services, adjust card transparency and blur, and set
  a separate card order for mobile. The layout is saved on the server, so
  it looks the same on every device.
- **Notes widget** — word count, paste from clipboard, autosaves to the
  server (with a local fallback if the server is unreachable).
- **Themes** — glass-style cards and named colour palettes (slate, red,
  amber, green, teal, blue, violet, pink), plus a greeting and clock in
  the header.
- **Service search** — press `/` and type to filter your cards.
- **Animated ASCII background** — little animals wandering behind your
  dashboard. Subtle, promise.
- **Per-service touches** — matching icons, empty states, sparklines and
  status colours for 44 services: Jellyfin, qBittorrent, FileBrowser,
  Syncthing, Uptime Kuma, Pi-hole, AdGuard Home, Plex, Emby, Sonarr,
  Radarr, Prowlarr, Bazarr, Lidarr, Portainer, Docker, Nextcloud, Immich,
  Home Assistant, Deluge, Transmission, SABnzbd, NZBGet, Grafana, Beszel,
  Prometheus, Vaultwarden, Paperless-ngx, Audiobookshelf, Calibre-Web,
  Kavita, Tailscale, WireGuard, Nginx Proxy Manager, Traefik, Caddy,
  Cloudflared, Gitea, GitLab, Jenkins, Drone, TrueNAS, Unraid and Proxmox.
  These match by service name in `services.yaml` (case and spaces don't
  matter) and read the widget's own numbers, so if a service has no widget
  data you just get the icon.

![Launchly edit mode](docs/screenshots/edit-mode.png)

![Launchly notes](docs/screenshots/notes.png)

## Quick start

You need Docker with the Compose plugin. Save this as `compose.yaml`:

```yaml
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
      # Hostnames/IPs you will open the dashboard from:
      - HOMEPAGE_ALLOWED_HOSTS=localhost:3000
```

Then:

```bash
docker compose up -d
```

Open http://localhost:3000. On first run Launchly creates starter files in
`./config`. Edit `config/services.yaml` to point at your own services,
`config/widgets.yaml` for the header widgets (clock, resources, search)
and `config/settings.yaml` for title, theme and layout — then restart the
container to pick up changes.

The full config format is Homepage's, documented at
https://gethomepage.dev/ — anything that works there works here.

Notes and your edit-mode layout are stored in `config/notes.json` and
`config/dashboard-layout.json`, created when you first save.

## Updating

```bash
docker compose pull
docker compose up -d
```

Upstream Homepage releases are merged into Launchly regularly by a
scheduled GitHub Action, so pulling `latest` also gets you upstream fixes.

## Security

The notes and layout endpoints (`/api/notes`, `/api/dashboard-layout`)
respect Homepage's optional authentication when it is enabled. With
authentication off, anyone who can reach the dashboard can read and write
your notes and layout — so run Launchly on a trusted network, behind a
VPN, or behind a reverse proxy with authentication. Don't expose it
directly to the internet as-is.

If you want a shared secret for those two endpoints, set
`LAUNCHLY_API_TOKEN` in the compose environment. Requests then need it as
an `Authorization: Bearer <token>` or `x-launchly-token` header, and in
the browser you store it once per device from the developer console:

```js
localStorage.setItem("launchly-api-token", "your-token-here");
```

The notes widget and edit mode send it automatically after that. It's a
shared secret, not per-user auth: anyone with the token can read and write
notes and layout.

## Development

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build
pnpm lint
pnpm test
```

Launchly's changes live in new files (`src/launchly/`, `public/launchly/`,
two API routes) with minimal touches to upstream files, and the `dev`
branch mirrors upstream Homepage untouched — that's what keeps the daily
upstream sync merging cleanly. On conflict the sync Action opens an issue
instead of breaking the branch.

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
