# LumoraNex Hub

Lightweight, zero-cost marketing hub and 30-day promotion automation kit for the 8-product **LumoraNex** offline utility ecosystem.

## Structure

- `site/` — Static landing hub (Vite + React 19 + TypeScript + Tailwind CSS v4, relative base `./`, zero tracking/cookies, Light Mode default with Ocean Blue `#0284C7` accent and Dark Mode toggle).
- `promo/` — 30-day promotion queue (`2026-12-29` to `2027-01-27`), Buffer CSV export, Python stdlib daily digest, and optional Windows Task Scheduler script.
- `scripts/export-csv.mjs` — Converts `mode: "auto"` schedule entries into `promo/buffer-import.csv`.
- `tests/` — Python verification suite for the promo schedule and CSV export.
- `.github/workflows/deploy-pages.yml` — Automated GitHub Pages deployment for `site/dist/`.

## Quick Start

### Site
```powershell
cd D:\LumoraNexHub\site
npm install
npm run dev
npm run test
npm run build
```

### Promo Kit
```powershell
node D:\LumoraNexHub\scripts\export-csv.mjs
py D:\LumoraNexHub\promo\daily-digest.py
py D:\LumoraNexHub\promo\daily-digest.py --date 2026-12-29 --mark-done
powershell -ExecutionPolicy Bypass -File D:\LumoraNexHub\promo\register-daily-task.ps1
```

## Updating Product Store URLs

Edit a single file: `site/src/data/products.json`. Update `storeUrl` and `status` (`"live"`, `"in-review"`, or `"launching-soon"`), commit, and push to trigger GitHub Pages deployment.

## Zero-Tracking Notice

The landing hub ships zero analytics scripts, zero cookies, and zero external tracking beacons.
