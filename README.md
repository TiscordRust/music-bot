# Tiscord Music Bot

[English guide](https://tiscordrust.github.io/#/en/music) · [راهنمای فارسی](https://tiscordrust.github.io/#/fa/music) · [All projects](https://github.com/TiscordRust)

Standalone music player bot service for [Tiscord](https://github.com/TiscordRust/server).

Runs completely outside the Tiscord server process (even on a different VPS or behind NAT — zero inbound ports required on the bot host). It connects outbound to Tiscord over a Bot-authenticated WebSocket bridge (`/api/bots/music-bridge`), handles search, queues, playlists, FairQueue, artist radio, prefetching, caching, YouTube/SoundCloud/Spotify resolution, and streams audio back to Tiscord over HTTP with full `Range` / `206` support.

![Bot console connected to a local test community](https://raw.githubusercontent.com/TiscordRust/docs/main/screenshots/music-console.png)

## Features

- **Discord-style Bot Token auth** (`tbot_<id>.<secret>`) — link a player without joining chat or receiving guild keys.
- **Outbound WebSocket bridge** — works behind NAT/firewalls with automatic exponential-backoff reconnect.
- **Full Music Engine** — YouTube, YouTube Music, SoundCloud, Spotify (API + embed + oEmbed fallback), FairQueue, playlists, artist radio, prefetching (up to 6 tracks), and bounded LRU audio cache.
- **Multi-cookie YouTube failover pool** + **PO-Token probe** + **SoundCloud fallback**.
- **Optional `yt-dlp` + `bgutil` PO-Token sidecar** (`--profile youtube` in Docker Compose).
- **Outbound Proxy support** (`http://`, `https://`, `socks5://`).
- **Standalone Web Admin Console** (`:8095`) with bridge status, proxy & cookie pool manager, sidecar config, cache management, SoundCloud client ID refresh, resolve tester, and YouTube Debug Matrix.

## Install with Tiscord Deploy

On a fresh amd64 machine start [Deploy](https://github.com/TiscordRust/deploy) and select **5** for a standalone bot. Supply the HTTPS origin of your existing Core server. For a new all-in-one installation, select **1**, then **7** in the settings menu. The console starts before pairing so you can create your account after Core comes online.

1. Open [the client](https://tiscordrust.github.io/#/en/join), create a bot under **Bots & Apps → My Bot Accounts** and choose **Link music only** with Manage Server permission.
2. Run these commands on the bot host. Paste the one-time token into the hidden prompt, then check the console through the SSH tunnel described below.

~~~sh
sudo /opt/tiscord-deploy/manage music-link
sudo /opt/tiscord-deploy/manage music-credentials
sudo /opt/tiscord-deploy/manage check
~~~

Use `manage music-link` after token rotation. A managed backup includes the bot volume and credentials. Use `manage update music` to update the player. Keep the console private.

## Quick Start (Docker Compose)

1. In Tiscord, go to **Bot Apps → Bots & Apps → My Bot Accounts**, create a bot account, copy its **Bot Token** (`tbot_...`), and click **Link music only** as a server manager. Use **Disconnect player** to revoke the link. Existing installations must link once after the encryption upgrade. The service receives music searches, requester details, queue data and audio, never message or voice keys.
2. Configure `.env`:
   ```bash
   cp .env.example .env
   # Set TISCORD_URL, TISCORD_BOT_TOKEN, MUSIC_BOT_ADMIN_PASSWORD
   ```
3. Start the bot:
   ```bash
   docker compose up -d --build
   ```
   Or with the optional `yt-dlp` + `bgutil` PO-Token sidecar:
   ```bash
   docker compose --profile youtube up -d --build
   ```
   Before starting the YouTube profile, set `TISCORD_YTDLP_SIDECAR_URL=http://ytdlp-sidecar:8096` in `.env` (or in the Admin Console at `http://localhost:8095`).

## راهنمای سریع (فارسی)

در [نصاب تیسکورد](https://github.com/TiscordRust/deploy/blob/main/README.fa.md) برای میزبان مستقل گزینهٔ ۵ یا در تنظیمات EZ و Core گزینهٔ ۷ را بزن. پس از ساخت حساب ربات و انتخاب Link music only، با `sudo /opt/tiscord-deploy/manage music-link` توکن را وارد کن. [راهنمای اتصال خصوصی](https://tiscordrust.github.io/#/fa/music) را برای بررسی وضعیت ببین. مراحل زیر برای نصب دستی است.

ربات موزیک مستقل برای **Tiscord** که کاملاً خارج از سرور اصلی اجرا می‌شود و بدون نیاز به باز کردن هیچ پورت ورودی (حتی پشت NAT یا روی یک سرور خارج از کشور) با **Bot Token** به سرور متصل می‌شود.

1. در Tiscord به مسیر **Bot Apps → Bots & Apps → My Bot Accounts** بروید، یک ربات بسازید، توکن (`tbot_...`) را کپی کنید و با مجوز مدیریت سرور گزینهٔ **Link music only** را بزنید. برای قطع اتصال از **Disconnect player** استفاده کنید. سرور و ربات به جست‌وجو، مشخصات درخواست‌کننده، صف و صدای موسیقی دسترسی دارند. کلیدهای چت و تماس به ربات داده نمی‌شوند.
2. فایل `.env.example` را به `.env` کپی کرده و مقادیر `TISCORD_URL`، `TISCORD_BOT_TOKEN` و `MUSIC_BOT_ADMIN_PASSWORD` را پر کنید.
3. سرویس را بالا بیاورید:
   ```bash
   docker compose up -d --build
   ```
   برای فعال‌سازی استک اختیاری `yt-dlp` + `bgutil` (PO-Token Provider):
   ```bash
   docker compose --profile youtube up -d --build
   ```
4. برای تنظیم پروکسی، استخر کوکی یوتوب، تست دیباگ یوتوب و مدیریت کش وارد پنل مدیریت ربات در `http://localhost:8095` شوید.

Set `TISCORD_YTDLP_SIDECAR_URL=http://ytdlp-sidecar:8096` in .env before starting the YouTube profile. The admin port is published on loopback only. For remote administration use an SSH tunnel.

## Verify the connection

Open the console locally at http://127.0.0.1:8095 and check for **Connected** and the expected guild count. On a remote host use an SSH tunnel, replacing the example login below.

~~~sh
ssh -N -L 8095:127.0.0.1:8095 user@bot.example.org
~~~

Set TISCORD_URL to the Core HTTPS origin without /api. If the bridge keeps reconnecting, check the music link and WebSocket upgrades at /api/bots/music-bridge. After token rotation update .env and recreate the container. Store the database and provider credentials separately from the Core backup.

## Configuration and troubleshooting

| Setting | Purpose |
| --- | --- |
| `TISCORD_URL` | HTTPS origin of Core, without an API suffix. |
| `TISCORD_BOT_TOKEN` | Token for the account linked to the target community. Keep out of shell history. |
| `MUSIC_BOT_ADMIN_PASSWORD` | Private console password. Set a unique value before starting. |
| `MUSIC_BOT_CACHE_MAX_MB` | Audio cache budget, clamped to 64–51200 MB. |
| `MUSIC_BOT_ADMIN_PORT` | Loopback port published by Compose. Defaults to 8095. |

Run `curl -fsS http://127.0.0.1:8095/healthz` on the host. A healthy process can still show `bridge_connected: false`. Check the token and Core URL, then confirm the account is linked to the intended community. If only one source fails, use the console’s resolve tester. See [.env.example](.env.example) for provider options.

## Local Development

Export the variables in your shell first. Choose a writable local data directory and use a separate SQLite database for each Tiscord installation.

```bash
cargo run
```

## License

AGPL-3.0
