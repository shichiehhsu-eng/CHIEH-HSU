#!/usr/bin/env python3
"""Generate data.sample.js — synthetic demo data with the same shape as the
real data.js (which is gitignored because it holds real customer names and
revenue figures). Lets anyone try the app without real business data.
"""
import json
from datetime import date, timedelta
from pathlib import Path

REGIONS = ["美洲", "歐洲", "亞洲", "紐澳"]
MAIL_TYPES = ["情報型", "提案型", "確認型", "樣品型", "行情型", "重啟型", "簡短型"]

SAMPLE_CUSTOMERS = [
    {"name": "Sample Foods Co.", "h1This": 8000000, "h1Last": 6500000, "yoyDiff": 1500000, "tier": "A 核心", "risk": False, "interval": 30},
    {"name": "Demo Trading Ltd.", "h1This": 1200000, "h1Last": 1100000, "yoyDiff": 100000, "tier": "B 穩定", "risk": False, "interval": 90},
    {"name": "Example Imports", "h1This": 300000, "h1Last": 950000, "yoyDiff": -650000, "tier": "B 穩定", "risk": True, "interval": 90},
    {"name": "Test Snacks Inc.", "h1This": 400000, "h1Last": 350000, "yoyDiff": 50000, "tier": "C 低頻", "risk": False, "interval": 180},
    {"name": "Placeholder Distro", "h1This": 0, "h1Last": 800000, "yoyDiff": -800000, "tier": "L 流失", "risk": False, "interval": 30},
]


def all_dates():
    d = date(2024, 1, 1)  # 2024 is a leap year so this covers Feb 29 too
    out = []
    while d.year == 2024:
        out.append(d.strftime("%m-%d"))
        d += timedelta(days=1)
    return out


def build_prompts():
    prompts = {}
    dates = all_dates()
    for region in REGIONS:
        by_date = {}
        for i, md in enumerate(dates):
            mail_type = MAIL_TYPES[i % len(MAIL_TYPES)]
            by_date[md] = {
                "type": mail_type,
                "prompt": (
                    "[示範用 Prompt · 非真實內容]\n"
                    "區域：" + region + "\n"
                    "日期：" + md + "\n"
                    "信件類型：" + mail_type + "\n\n"
                    "這裡在正式資料中會是完整的英文商業信 Prompt，"
                    "包含角色設定、開頭句、結尾句與規則。"
                    "請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
                ),
            }
        prompts[region] = by_date
    return prompts


def main():
    out = {"customers": SAMPLE_CUSTOMERS, "prompts": build_prompts()}
    out_path = Path(__file__).resolve().parent.parent / "data.sample.js"
    with out_path.open("w", encoding="utf-8") as f:
        f.write("// Synthetic demo data — no real customers or business data.\n")
        f.write("// Copy to data.js to try the app: cp data.sample.js data.js\n")
        f.write("const OUTREACH_DATA = ")
        json.dump(out, f, ensure_ascii=False, indent=2)
        f.write(";\n")
    print("Wrote", out_path)


if __name__ == "__main__":
    main()
