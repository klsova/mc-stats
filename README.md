# MC Stats — Minecraft Server Statistics Dashboard

A Next.js web app that reads your PaperMC server's player statistics files and displays them in a beautiful dashboard with leaderboards, player profiles, and live server status.

![Stack](https://img.shields.io/badge/Next.js_15-black?logo=next.js) ![Stack](https://img.shields.io/badge/TypeScript-blue?logo=typescript&logoColor=white) ![Stack](https://img.shields.io/badge/Tailwind_v4-38bdf8?logo=tailwindcss&logoColor=white)

## Features

- **Live server status** — online/offline, player count, version, TPS (via RCON)
- **Player leaderboards** — playtime, mob kills, deaths, blocks mined, distance walked, PvP kills
- **Player profiles** — detailed stat breakdowns, top mobs killed, top blocks mined, top crafted items
- **Search** — filter players by name
- **Auto-refresh** — server status updates every 15s, stats every 60s
- **Player avatars** — via mc-heads.net

## Architecture

```
mc-stats/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── server-status/  → Queries MC server via SLP protocol
│   │   │   ├── player-stats/   → Reads world/stats/*.json files
│   │   │   └── leaderboard/    → Aggregates & ranks player data
│   │   ├── players/[uuid]/     → Individual player detail page
│   │   └── page.tsx            → Main dashboard
│   ├── components/             → React components
│   ├── lib/
│   │   ├── mc-stats.ts         → Core stat file reader & parser
│   │   └── server-status.ts    → Server ping & RCON utilities
│   └── types/                  → TypeScript interfaces
└── .env.local.example          → Environment variables template
```

## Prerequisites

- Node.js 20+
- A PaperMC server running on the same machine (or accessible filesystem)

## Setup

### 1. Clone and install

```bash
cd mc-stats
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
# REQUIRED: Path to your PaperMC server root directory
# This is where the world/ folder with stats/ lives
MC_SERVER_PATH=/home/minecraft/server

# Server connection (for status queries)
MC_SERVER_HOST=localhost
MC_SERVER_PORT=25565

# OPTIONAL: RCON for TPS monitoring
# Enable in server.properties: enable-rcon=true
RCON_HOST=localhost
RCON_PORT=25575
RCON_PASSWORD=your_rcon_password

# Public display
NEXT_PUBLIC_SERVER_NAME=My Server
NEXT_PUBLIC_SERVER_IP=play.example.com
```

### 3. Enable RCON (optional, for TPS display)

In your PaperMC `server.properties`:

```properties
enable-rcon=true
rcon.port=25575
rcon.password=your_secure_password
```

### 4. Run

```bash
# Development
npm run dev

# Production
npm run build
npm start
```

The site will be available at `http://localhost:3000`.

## How it works

The app reads Minecraft's built-in statistics system. Every player has a JSON file at `world/stats/<uuid>.json` that Minecraft automatically updates. These contain:

- `minecraft:custom` — playtime, deaths, jumps, distance walked, etc.
- `minecraft:mined` — every block type and how many were mined
- `minecraft:killed` — every mob type and kill count
- `minecraft:crafted` — every item crafted
- And more categories (broken, used, picked_up, dropped, killed_by)

No plugins are needed — this is all vanilla Minecraft data that PaperMC writes automatically.

## Deployment

Since this app needs filesystem access to your MC server's stats files, it should run on the **same machine** as your Minecraft server. You can:

1. **Run alongside MC server** — both on the same Ubuntu machine
2. **Mount stats directory** — NFS/SMB mount if on a different machine
3. **Use a reverse proxy** — nginx to expose it on a subdomain

Example nginx config:

```nginx
server {
    listen 80;
    server_name stats.yourserver.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Extending

Some ideas for adding more features:

- **Advancement tracking** — read `world/advancements/<uuid>.json`
- **World map** — integrate with Dynmap or BlueMap
- **Historical data** — periodically snapshot stats to a database for graphs
- **Discord integration** — webhook notifications for milestones
- **Comparison mode** — compare two players side by side
