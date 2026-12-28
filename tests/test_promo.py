"""Validation tests for LumoraNex 30-day promo schedule, CSV export, and daily digest."""

from __future__ import annotations

import csv
import datetime as dt
import json
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
SCHEDULE_PATH = ROOT_DIR / "promo" / "schedule-30-days.json"
CSV_PATH = ROOT_DIR / "promo" / "buffer-import.csv"
EXPORT_SCRIPT = ROOT_DIR / "scripts" / "export-csv.mjs"
DIGEST_SCRIPT = ROOT_DIR / "promo" / "daily-digest.py"


class PromoKitTests(unittest.TestCase):
    def test_schedule_has_30_sequential_dates_and_non_empty_copy(self) -> None:
        entries = json.loads(SCHEDULE_PATH.read_text(encoding="utf-8"))
        self.assertEqual(len(entries), 30)

        start = dt.date(2026, 12, 29)
        for idx, entry in enumerate(entries):
            expected_date = (start + dt.timedelta(days=idx)).isoformat()
            self.assertEqual(entry["day"], idx + 1)
            self.assertEqual(entry["date"], expected_date)
            self.assertIn(entry["mode"], ("auto", "manual"))
            self.assertTrue(entry["product"].strip())
            self.assertTrue(entry["headline"].strip())
            self.assertTrue(entry["copy"].strip(), f"Empty copy on day {entry['day']}")
            self.assertIsInstance(entry["channels"], list)
            self.assertGreater(len(entry["channels"]), 0)
            self.assertIn("utm_", entry["ctaUrl"])
            self.assertIs(entry["posted"], False)

        self.assertEqual(entries[-1]["date"], "2027-01-27")

    def test_export_csv_output_is_valid(self) -> None:
        subprocess.run(["node", str(EXPORT_SCRIPT)], check=True, cwd=str(ROOT_DIR))
        self.assertTrue(CSV_PATH.exists())

        entries = json.loads(SCHEDULE_PATH.read_text(encoding="utf-8"))
        expected_rows = sum(
            len(e["channels"]) for e in entries if e["mode"] == "auto"
        )

        with CSV_PATH.open("r", encoding="utf-8", newline="") as fh:
            rows = list(csv.DictReader(fh))

        self.assertEqual(
            list(rows[0].keys()),
            ["Date", "Channel", "Text", "Link", "MediaHint"],
        )
        self.assertEqual(len(rows), expected_rows)
        for row in rows:
            self.assertTrue(row["Date"].strip())
            self.assertTrue(row["Channel"].strip())
            self.assertTrue(row["Text"].strip())
            self.assertTrue(row["Link"].startswith("https://"))

    def test_daily_digest_mark_done_atomic(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tmp_schedule = Path(tmp) / "schedule.json"
            tmp_schedule.write_text(SCHEDULE_PATH.read_text(encoding="utf-8"), encoding="utf-8")

            res = subprocess.run(
                [
                    "py",
                    str(DIGEST_SCRIPT),
                    "--schedule",
                    str(tmp_schedule),
                    "--date",
                    "2026-12-29",
                    "--no-clipboard",
                    "--mark-done",
                ],
                check=True,
                capture_output=True,
                text=True,
                cwd=str(ROOT_DIR),
            )
            self.assertIn("Day 1 (2026-12-29)", res.stdout)
            updated = json.loads(tmp_schedule.read_text(encoding="utf-8"))
            self.assertIs(updated[0]["posted"], True)
            self.assertIs(updated[1]["posted"], False)


if __name__ == "__main__":
    unittest.main()
