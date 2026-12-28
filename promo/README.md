# LumoraNex 30-Day Promotion Kit

- `schedule-30-days.json` — 30 sequential daily posts from **2026-12-29 (Day 1)** through **2027-01-27 (Day 30)**.
- `buffer-import.csv` — Generated from `mode: "auto"` entries via `node ..\scripts\export-csv.mjs`.
- `daily-digest.py` — Zero-dependency Python script that prints today's card, copies the ready-to-paste draft to the Windows clipboard, and optionally marks it posted atomically.
- `register-daily-task.ps1` — Optional Windows Task Scheduler helper (`LumoraNexDailyPromo`, default `09:30` local time). Use `-Unregister` to remove.

## Common Commands

```powershell
# Export Buffer-ready CSV for auto posts
node D:\LumoraNexHub\scripts\export-csv.mjs

# Preview a specific day and copy its text to clipboard
py D:\LumoraNexHub\promo\daily-digest.py --date 2026-12-29

# Mark a day as posted (atomic write)
py D:\LumoraNexHub\promo\daily-digest.py --date 2026-12-29 --mark-done

# Register / unregister optional daily notification task
powershell -ExecutionPolicy Bypass -File D:\LumoraNexHub\promo\register-daily-task.ps1 -Time "09:30"
powershell -ExecutionPolicy Bypass -File D:\LumoraNexHub\promo\register-daily-task.ps1 -Unregister
```
