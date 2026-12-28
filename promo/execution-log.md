# LumoraNex 30-Day Promo Execution Log

**Updated:** `2026-12-29` (Day 1 of 30 — `Asia/Dhaka +06:00`)  
**Hub:** `https://lumoranex.github.io/`

---

## 1. Local Assets & Missing Media Check

| Asset | Product | Path | Status |
|---|---|---|---|
| `demo-walkthrough.mp4` | DockTray Offline Shelf | `D:\DockTray Offline\store-assets\demo-walkthrough.mp4` | **Present** |
| `quickfill-offline-demo.mp4` | QuickFill Offline | `D:\QuickFillOffline\store-assets\quickfill-offline-demo.mp4` | **Absent on Home PC** (on Office PC) |
| SnapText video clip (Day 2) | SnapText Offline OCR | — | **Not present** (`ffmpeg` not installed on Home PC → fallback to image/carousel post) |
| MarkCast video clip (Day 17) | MarkCast Offline | — | **Not present** (`ffmpeg` not installed on Home PC → fallback to image/carousel post) |

## 2. Buffer CSV Batches (`promo/buffer-batches/`)

Generated via `node scripts/export-buffer-batches.mjs` with exact Buffer Free headers:  
`Text,Image URL,Tags,Posting Time` (zero-padded `YYYY-MM-DD HH:mm`, ≤10 rows per channel per file).

- **Batch 1 (Days 1–14):** Ready to upload into Buffer Free (check open queue slots first; leave rows with blank `Image URL` as Drafts for video attachment).
- **Batch 2 Refill Date:** **`2027-01-11`** (refill Days 15–30 after Batch 1 clears).
- Legacy archive kept untouched at `promo/buffer-import.csv`.

## 3. Manual / Review Items

- **Reddit (manual only):** Drafts saved in `promo/reddit-drafts.md` (Day 3 `SnapText`, Day 9 `QuickFill`).
- **Day 1 Launch Pin:** Prepare X & LinkedIn intro post with `https://lumoranex.github.io/og-image.png`, then pin after publishing.
- **Day 4 (`2027-01-01`) Meta Business Suite:** Bangla + English `IDSheet Offline` (`599.00৳`) post — verify Bangla rendering before clicking **Schedule**.
- **Optional Daily Toast:** `powershell -ExecutionPolicy Bypass -File D:\LumoraNexHub\promo\register-daily-task.ps1` (`09:30 AM`) — NOT registered yet.

## 4. Product Follow-Ups

- **MarkCast Offline (`9PN3NF6L5R0G`):** Currently `In certification` on Microsoft Store (auto-publish enabled). Check `https://apps.microsoft.com/detail/9PN3NF6L5R0G` again; once live, flip `status` to `"live"` in `site/src/data/products.json` and push.
- **QuickFill Offline (`0RDCK9R6TPXL`):** Sync `D:\QuickFillOffline` from Office PC (commit `8142905` with sharper 16px/32px ocean-navy icons) → bump `1.0.1` → upload to **Edge Add-ons** first (already live). Wait for **Chrome Web Store** `v1.0.0` (`lidllaneaejlciphblackdhagkmoegne`, Pending review) to clear before uploading `v1.0.1` to Chrome.
