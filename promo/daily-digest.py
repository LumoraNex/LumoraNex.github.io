#!/usr/bin/env python3
"""Daily promotion digest for LumoraNex (Python stdlib only)."""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DEFAULT_SCHEDULE_PATH = ROOT_DIR / "promo" / "schedule-30-days.json"


def load_schedule(path: Path) -> list[dict]:
    with path.open("r", encoding="utf-8") as fh:
        data = json.load(fh)
    if not isinstance(data, list):
        raise ValueError("schedule-30-days.json must contain a JSON array.")
    return data


def atomic_save_schedule(path: Path, data: list[dict]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp_name = tempfile.mkstemp(prefix=".schedule-", suffix=".tmp", dir=str(path.parent))
    try:
        with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as fh:
            json.dump(data, fh, indent=2, ensure_ascii=False)
            fh.write("\n")
            fh.flush()
            os.fsync(fh.fileno())
        os.replace(tmp_name, path)
    except Exception:
        if os.path.exists(tmp_name):
            os.unlink(tmp_name)
        raise


def copy_to_clipboard(text: str) -> bool:
    """Copy Unicode/UTF-8 text (including Bangla) cleanly to the Windows clipboard."""
    if os.name != "nt":
        return False
    tmp_path: str | None = None
    try:
        fd, tmp_path = tempfile.mkstemp(prefix=".lumoranex-clip-", suffix=".txt")
        with os.fdopen(fd, "w", encoding="utf-8", newline="") as fh:
            fh.write(text)
        ps_path = tmp_path.replace("'", "''")
        ps_cmd = (
            f"Get-Content -LiteralPath '{ps_path}' -Raw -Encoding UTF8 "
            "| Set-Clipboard"
        )
        subprocess.run(
            ["powershell", "-NoProfile", "-Command", ps_cmd],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        return True
    except Exception:
        pass
    finally:
        if tmp_path and os.path.exists(tmp_path):
            try:
                os.unlink(tmp_path)
            except OSError:
                pass
    try:
        subprocess.run(
            ["clip"],
            input=text.encode("utf-16-le"),
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        return True
    except Exception:
        return False


def send_windows_notification(title: str, message: str) -> None:
    """Display a lightweight Windows balloon/toast notification via PowerShell."""
    if os.name != "nt":
        return
    safe_title = title.replace("'", "''")
    safe_msg = message.replace("'", "''")
    ps_script = f"""
Add-Type -AssemblyName System.Windows.Forms
$n = New-Object System.Windows.Forms.NotifyIcon
$n.Icon = [System.Drawing.SystemIcons]::Information
$n.BalloonTipTitle = '{safe_title}'
$n.BalloonTipText = '{safe_msg}'
$n.Visible = $true
$n.ShowBalloonTip(7000)
Start-Sleep -Seconds 2
$n.Dispose()
"""
    try:
        subprocess.run(
            ["powershell", "-NoProfile", "-WindowStyle", "Hidden", "-Command", ps_script],
            check=False,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
    except Exception:
        pass


def format_markdown_card(entry: dict, copied: bool) -> str:
    channels = entry.get("channels") or []
    checklist = "\n".join(f"- [ ] {ch}" for ch in channels) or "- [ ] (No channel listed)"
    media_path = entry.get("mediaPath") or "None (text-only post)"
    media_exists = ""
    if entry.get("mediaPath"):
        exists = Path(entry["mediaPath"]).exists()
        media_exists = " (found locally)" if exists else " (missing locally — verify path)"
    status_label = "POSTED" if entry.get("posted") else "PENDING"
    clip_label = "Copied to clipboard" if copied else "Clipboard skipped / unavailable"

    return (
        f"# LumoraNex Daily Promo — Day {entry['day']} ({entry['date']})\n\n"
        f"- **Product:** {entry['product']}\n"
        f"- **Mode:** `{entry['mode']}`\n"
        f"- **Status:** `{status_label}`\n"
        f"- **Clipboard:** {clip_label}\n"
        f"- **Headline:** {entry['headline']}\n"
        f"- **CTA URL:** {entry['ctaUrl']}\n"
        f"- **Media:** `{media_path}`{media_exists}\n\n"
        f"## Ready-to-Paste Copy\n\n"
        f"> {entry['copy']}\n\n"
        f"## Channel Checklist\n\n"
        f"{checklist}\n"
    )


def find_entry(entries: list[dict], target_date: str) -> tuple[int, dict] | None:
    for idx, entry in enumerate(entries):
        if entry.get("date") == target_date:
            return idx, entry
    return None


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="LumoraNex 30-day promotion daily digest.")
    parser.add_argument(
        "--date",
        default=dt.date.today().isoformat(),
        help="Target date in YYYY-MM-DD format (defaults to today).",
    )
    parser.add_argument(
        "--schedule",
        type=Path,
        default=DEFAULT_SCHEDULE_PATH,
        help="Path to schedule-30-days.json.",
    )
    parser.add_argument(
        "--mark-done",
        action="store_true",
        help="Mark the target day's entry as posted: true atomically.",
    )
    parser.add_argument(
        "--no-clipboard",
        action="store_true",
        help="Do not copy the draft text to the Windows clipboard.",
    )
    parser.add_argument(
        "--notify",
        action="store_true",
        help="Show a Windows notification with today's promo summary.",
    )
    args = parser.parse_args(argv)

    entries = load_schedule(args.schedule)
    match = find_entry(entries, args.date)
    if match is None:
        first_date = entries[0]["date"] if entries else "N/A"
        last_date = entries[-1]["date"] if entries else "N/A"
        print(
            f"No promo entry scheduled for {args.date}. "
            f"Available range: {first_date} to {last_date}.",
            file=sys.stderr,
        )
        return 1

    idx, entry = match
    if args.mark_done:
        entries[idx]["posted"] = True
        atomic_save_schedule(args.schedule, entries)
        entry = entries[idx]

    clipboard_text = f"{entry['copy']}\n\n{entry['ctaUrl']}".strip()
    copied = False if args.no_clipboard else copy_to_clipboard(clipboard_text)

    if args.notify:
        send_windows_notification(
            f"LumoraNex Promo • Day {entry['day']}",
            f"{entry['product']}: {entry['headline']} (copy ready in clipboard)",
        )

    if hasattr(sys.stdout, "reconfigure"):
        try:
            sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass
    print(format_markdown_card(entry, copied=copied))
    if args.mark_done:
        print(f"Updated {args.schedule}: marked {args.date} as posted: true.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
