# LumoraNex 30-Day Promo Execution Log

**Updated:** `2026-12-29` (Day 1 of 30 — `Asia/Dhaka +06:00`)  
**Hub:** `https://lumoranex.github.io/`

---

## 1. Active Buffer Plan & Connected Channels

- **Plan:** Buffer **Free** (`3/3` channels connected, **0 queued / 10 open slots** each, TZ `Asia/Dhaka`)
  1. **X (`@mahfuzvirtual`):** `6b32b08bff36e1dda2177901` — 0 queued / 10 open
  2. **LinkedIn Personal (`MAHFUZUR RAHMAN Shanto`):** `6b32b134ff36e1dda217878f` — 0 queued / 10 open
  3. **Facebook Page (`Virtual Tech`):** `6b32b178ff36e1dda2178f6c` — 0 queued / 10 open
- **CSV Format Verified:** UTF-8 with BOM, headers `Text,Image URL,Tags,Posting Time`, zero-padded `YYYY-MM-DD HH:mm`. Buffer CSV `Image URL` accepts direct `.jpg`/`.jpeg`/`.png` `<5MB` only (**no `.webp`**, no `.mp4`).

---

## 2. Profile / Page Brand Alignment Status

| Platform | Status | Manual Action Before Final Save/Publish |
|---|---|---|
| **Instagram (`@mahfuzvirtual`)** | **Left Personal Untouched** | Tab 40 closed (`convert_to_professional_account` skipped). |
| **X (`@mahfuzvirtual`, Tab 38)** | **Text staged — paused before `Save`** | Attach `promo\brand-assets\banner-x-1500x500.png` → click **Save**. |
| **YouTube (`Virtual Tech` → `LumoraNex`, Tab 37)** | **Text staged — paused before `Publish`** (`@lumoranex` is available!) | Attach `avatar-lumoranex-512.png` + `banner-youtube-2048x1152.png` → click **Publish**. |
| **Facebook Page (`Virtual Tech`, Tab 36)** | **Selected in Meta Business Suite** | Open **View on Facebook** → update Bio, Website (`https://lumoranex.github.io/`), Email (`mahfuzvirtual@gmail.com`), and cover `cover-facebook-1640x624.png`. |
| **LinkedIn (Tabs 35 / 39)** | **Needs user input** | Finish Tab 35 onboarding or sign in on Tab 39; then apply headline + `banner-linkedin-1584x396.png`. |

---

## 3. Brand Kit & Vertical Video Teasers (`9:16` / `1080×1920`)

- **Brand Kit (`promo/brand-assets/`):** `avatar-lumoranex-512.png`, `banner-x-1500x500.png`, `banner-linkedin-1584x396.png`, `cover-facebook-1640x624.png`, `banner-youtube-2048x1152.png`.
- **FFmpeg:** Installed `Gyan.FFmpeg 9.1` via `winget`.
- **Videos Ready:**
  - `promo/videos/snaptext-offline-ocr-teaser.mp4` (`705 KB`, Day 2 — Wed Dec 30)
  - `promo/videos/markcast-offline-demo.mp4` (`822 KB`, Day 17 — Thu Jan 14)
  - `D:\DockTray Offline\store-assets\demo-walkthrough.mp4` (Day 15 — `DockTray Offline Shelf`)
- **Missing (Office PC only):** `D:\QuickFillOffline\store-assets\quickfill-offline-demo.mp4` (plus `D:\QuickFillOffline` `v1.0.1` icon update).

---

## 4. Buffer CSV Batches (`promo/buffer-batches/`)

All 8 compliant UTF-8 BOM CSV files generated via `node scripts/export-buffer-batches.mjs` (zero `.webp` URLs):
- `x-batch1-days01-14-part1.csv` (`10` rows: `2026-12-29 .. 2027-01-10`; 1 `og-image.png`, 9 blank/draft)
- `x-batch1-days01-14-part2.csv` (`1` row: `2027-01-11`; 1 `og-image.png`)
- `linkedin-batch1-days01-14.csv` (`9` rows: `2026-12-29 .. 2027-01-11`; 2 `og-image.png`, 7 blank/draft)
- `facebook-virtual-tech-batch1-days01-14.csv` (`2` rows: `2026-12-31 .. 2027-01-06`; 2 blank/draft)
- Batch 2 files generated for `2027-01-12 .. 2027-01-27` — **Refill Date: Monday, Jan 11, 2027**.

---

## 5. Automation, Reddit & Pending Store Flips

- **Daily Toast Registered:** `LumoraNexDailyPromo` — daily at **`09:30 AM`** local time (`py promo/daily-digest.py --notify`).
- **Reddit (manual only):** Drafts ready in `promo/reddit-drafts.md` (Day 3 `SnapText`, Day 9 `QuickFill`).
- **Pending Store-Link Flips to Monitor:**
  - `MarkCast Offline`: MS Store **`9PN3NF6L5R0G`** (`In certification`, auto-publish enabled)
  - `SnapText Offline OCR`: Edge Add-ons **`0RDCKDLTTP4C`** / `55c556fd-137e-45e5-9f5a-9188dac15467` (`In review`)
  - `QuickFill Offline`: Chrome Web Store **`lidllaneaejlciphblackdhagkmoegne`** (`Pending review`, `v1.0.0`, `28 Dec 2026`)
