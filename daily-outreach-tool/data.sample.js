// Synthetic demo data — no real customers or business data.
// Copy to data.js to try the app: cp data.sample.js data.js
const OUTREACH_DATA = {
  "customers": [
    {
      "name": "Sample Foods Co.",
      "h1This": 8000000,
      "h1Last": 6500000,
      "yoyDiff": 1500000,
      "tier": "A 核心",
      "risk": false,
      "interval": 30
    },
    {
      "name": "Demo Trading Ltd.",
      "h1This": 1200000,
      "h1Last": 1100000,
      "yoyDiff": 100000,
      "tier": "B 穩定",
      "risk": false,
      "interval": 90
    },
    {
      "name": "Example Imports",
      "h1This": 300000,
      "h1Last": 950000,
      "yoyDiff": -650000,
      "tier": "B 穩定",
      "risk": true,
      "interval": 90
    },
    {
      "name": "Test Snacks Inc.",
      "h1This": 400000,
      "h1Last": 350000,
      "yoyDiff": 50000,
      "tier": "C 低頻",
      "risk": false,
      "interval": 180
    },
    {
      "name": "Placeholder Distro",
      "h1This": 0,
      "h1Last": 800000,
      "yoyDiff": -800000,
      "tier": "L 流失",
      "risk": false,
      "interval": 30
    }
  ],
  "prompts": {
    "美洲": {
      "01-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-31": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：01-31\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-01": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-01\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-02": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-02\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-03": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-03\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-04": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-04\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-05": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-05\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-06": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-06\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-07": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-07\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-08": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-08\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-09": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-09\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-10": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-10\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-11": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-11\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-12": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-12\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-13": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-13\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-14": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-14\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-15": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-15\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-16": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-16\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-17": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-17\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-18": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-18\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-19": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-19\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-20": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-20\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-21": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-21\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-22": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-22\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-23": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-23\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-24": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-24\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-25": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-25\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-26": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-26\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-27": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-27\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-28": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-28\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-29": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：02-29\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-01": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-01\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-02": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-02\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-03": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-03\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-04": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-04\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-05": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-05\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-06": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-06\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-07": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-07\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-08": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-08\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-09": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-09\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-10": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-10\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-11": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-11\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-12": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-12\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-13": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-13\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-14": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-14\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-15": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-15\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-16": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-16\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-17": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-17\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-18": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-18\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-19": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-19\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-20": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-20\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-21": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-21\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-22": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-22\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-23": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-23\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-24": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-24\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-25": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-25\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-26": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-26\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-27": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-27\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-28": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-28\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-29": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-29\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-30": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-30\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-31": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：03-31\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：04-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-01": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-01\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-02": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-02\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-03": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-03\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-04": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-04\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-05": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-05\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-06": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-06\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-07": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-07\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-08": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-08\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-09": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-09\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-10": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-10\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-11": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-11\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-12": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-12\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-13": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-13\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-14": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-14\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-15": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-15\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-16": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-16\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-17": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-17\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-18": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-18\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-19": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-19\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-20": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-20\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-21": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-21\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-22": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-22\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-23": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-23\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-24": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-24\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-25": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-25\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-26": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-26\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-27": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-27\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-28": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-28\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-29": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-29\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-30": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-30\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-31": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：05-31\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-01": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-01\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-02": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-02\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-03": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-03\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-04": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-04\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-05": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-05\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-06": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-06\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-07": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-07\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-08": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-08\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-09": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-09\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-10": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-10\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-11": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-11\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-12": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-12\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-13": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-13\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-14": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-14\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-15": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-15\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-16": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-16\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-17": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-17\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-18": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-18\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-19": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-19\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-20": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-20\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-21": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-21\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-22": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-22\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-23": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-23\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-24": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-24\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-25": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-25\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-26": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-26\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-27": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-27\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-28": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-28\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-29": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-29\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-30": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：06-30\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-31": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：07-31\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-01": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-01\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-02": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-02\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-03": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-03\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-04": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-04\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-05": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-05\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-06": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-06\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-07": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-07\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-08": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-08\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-09": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-09\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-10": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-10\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-11": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-11\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-12": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-12\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-13": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-13\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-14": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-14\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-15": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-15\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-16": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-16\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-17": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-17\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-18": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-18\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-19": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-19\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-20": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-20\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-21": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-21\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-22": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-22\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-23": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-23\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-24": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-24\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-25": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-25\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-26": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-26\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-27": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-27\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-28": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-28\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-29": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-29\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-30": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-30\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-31": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：08-31\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-01": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-01\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-02": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-02\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-03": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-03\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-04": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-04\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-05": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-05\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-06": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-06\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-07": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-07\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-08": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-08\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-09": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-09\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-10": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-10\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-11": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-11\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-12": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-12\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-13": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-13\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-14": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-14\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-15": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-15\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-16": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-16\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-17": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-17\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-18": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-18\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-19": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-19\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-20": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-20\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-21": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-21\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-22": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-22\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-23": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-23\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-24": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-24\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-25": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-25\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-26": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-26\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-27": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-27\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-28": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-28\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-29": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-29\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-30": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：09-30\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-01": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-01\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-02": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-02\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-03": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-03\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-04": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-04\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-05": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-05\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-06": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-06\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-07": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-07\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-08": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-08\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-09": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-09\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-10": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-10\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-11": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-11\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-12": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-12\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-13": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-13\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-14": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-14\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-15": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-15\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-16": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-16\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-17": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-17\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-18": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-18\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-19": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-19\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-20": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-20\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-21": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-21\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-22": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-22\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-23": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-23\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-24": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-24\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-25": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-25\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-26": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-26\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-27": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-27\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-28": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-28\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-29": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-29\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-30": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-30\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-31": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：10-31\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-01": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-01\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-02": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-02\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-03": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-03\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-04": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-04\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-05": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-05\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-06": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-06\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-07": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-07\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-08": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-08\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-09": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-09\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-10": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-10\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-11": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-11\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-12": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-12\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-13": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-13\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-14": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-14\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-15": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-15\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-16": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-16\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-17": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-17\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-18": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-18\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-19": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-19\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-20": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-20\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-21": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-21\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-22": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-22\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-23": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-23\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-24": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-24\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-25": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-25\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-26": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-26\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-27": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-27\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-28": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-28\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-29": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-29\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-30": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：11-30\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-01": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-01\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-02": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-02\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-03": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-03\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-04": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-04\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-05": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-05\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-06": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-06\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-07": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-07\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-08": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-08\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-09": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-09\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-10": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-10\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-11": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-11\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-12": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-12\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-13": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-13\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-14": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-14\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-15": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-15\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-16": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-16\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-17": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-17\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-18": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-18\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-19": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-19\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-20": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-20\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-21": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-21\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-22": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-22\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-23": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-23\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-24": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-24\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-25": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-25\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-26": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-26\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-27": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-27\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-28": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-28\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-29": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-29\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-30": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-30\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-31": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：美洲\n日期：12-31\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      }
    },
    "歐洲": {
      "01-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-31": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：01-31\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-01": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-01\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-02": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-02\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-03": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-03\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-04": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-04\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-05": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-05\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-06": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-06\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-07": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-07\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-08": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-08\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-09": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-09\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-10": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-10\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-11": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-11\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-12": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-12\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-13": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-13\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-14": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-14\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-15": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-15\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-16": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-16\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-17": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-17\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-18": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-18\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-19": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-19\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-20": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-20\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-21": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-21\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-22": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-22\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-23": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-23\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-24": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-24\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-25": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-25\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-26": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-26\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-27": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-27\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-28": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-28\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-29": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：02-29\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-01": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-01\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-02": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-02\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-03": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-03\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-04": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-04\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-05": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-05\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-06": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-06\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-07": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-07\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-08": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-08\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-09": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-09\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-10": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-10\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-11": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-11\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-12": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-12\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-13": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-13\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-14": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-14\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-15": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-15\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-16": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-16\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-17": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-17\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-18": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-18\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-19": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-19\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-20": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-20\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-21": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-21\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-22": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-22\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-23": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-23\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-24": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-24\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-25": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-25\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-26": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-26\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-27": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-27\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-28": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-28\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-29": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-29\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-30": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-30\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-31": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：03-31\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：04-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-01": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-01\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-02": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-02\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-03": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-03\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-04": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-04\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-05": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-05\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-06": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-06\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-07": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-07\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-08": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-08\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-09": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-09\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-10": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-10\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-11": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-11\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-12": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-12\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-13": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-13\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-14": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-14\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-15": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-15\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-16": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-16\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-17": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-17\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-18": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-18\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-19": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-19\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-20": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-20\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-21": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-21\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-22": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-22\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-23": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-23\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-24": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-24\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-25": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-25\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-26": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-26\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-27": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-27\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-28": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-28\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-29": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-29\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-30": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-30\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-31": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：05-31\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-01": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-01\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-02": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-02\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-03": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-03\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-04": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-04\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-05": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-05\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-06": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-06\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-07": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-07\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-08": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-08\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-09": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-09\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-10": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-10\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-11": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-11\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-12": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-12\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-13": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-13\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-14": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-14\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-15": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-15\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-16": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-16\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-17": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-17\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-18": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-18\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-19": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-19\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-20": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-20\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-21": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-21\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-22": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-22\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-23": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-23\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-24": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-24\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-25": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-25\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-26": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-26\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-27": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-27\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-28": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-28\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-29": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-29\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-30": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：06-30\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-31": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：07-31\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-01": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-01\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-02": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-02\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-03": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-03\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-04": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-04\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-05": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-05\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-06": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-06\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-07": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-07\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-08": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-08\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-09": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-09\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-10": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-10\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-11": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-11\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-12": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-12\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-13": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-13\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-14": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-14\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-15": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-15\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-16": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-16\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-17": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-17\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-18": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-18\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-19": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-19\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-20": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-20\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-21": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-21\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-22": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-22\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-23": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-23\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-24": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-24\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-25": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-25\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-26": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-26\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-27": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-27\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-28": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-28\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-29": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-29\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-30": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-30\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-31": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：08-31\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-01": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-01\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-02": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-02\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-03": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-03\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-04": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-04\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-05": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-05\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-06": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-06\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-07": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-07\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-08": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-08\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-09": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-09\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-10": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-10\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-11": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-11\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-12": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-12\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-13": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-13\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-14": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-14\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-15": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-15\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-16": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-16\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-17": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-17\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-18": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-18\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-19": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-19\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-20": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-20\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-21": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-21\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-22": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-22\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-23": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-23\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-24": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-24\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-25": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-25\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-26": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-26\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-27": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-27\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-28": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-28\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-29": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-29\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-30": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：09-30\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-01": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-01\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-02": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-02\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-03": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-03\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-04": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-04\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-05": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-05\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-06": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-06\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-07": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-07\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-08": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-08\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-09": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-09\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-10": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-10\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-11": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-11\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-12": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-12\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-13": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-13\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-14": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-14\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-15": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-15\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-16": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-16\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-17": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-17\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-18": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-18\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-19": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-19\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-20": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-20\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-21": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-21\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-22": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-22\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-23": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-23\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-24": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-24\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-25": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-25\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-26": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-26\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-27": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-27\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-28": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-28\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-29": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-29\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-30": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-30\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-31": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：10-31\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-01": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-01\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-02": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-02\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-03": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-03\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-04": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-04\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-05": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-05\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-06": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-06\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-07": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-07\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-08": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-08\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-09": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-09\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-10": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-10\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-11": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-11\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-12": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-12\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-13": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-13\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-14": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-14\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-15": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-15\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-16": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-16\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-17": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-17\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-18": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-18\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-19": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-19\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-20": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-20\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-21": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-21\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-22": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-22\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-23": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-23\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-24": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-24\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-25": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-25\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-26": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-26\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-27": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-27\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-28": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-28\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-29": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-29\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-30": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：11-30\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-01": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-01\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-02": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-02\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-03": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-03\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-04": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-04\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-05": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-05\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-06": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-06\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-07": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-07\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-08": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-08\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-09": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-09\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-10": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-10\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-11": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-11\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-12": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-12\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-13": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-13\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-14": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-14\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-15": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-15\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-16": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-16\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-17": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-17\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-18": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-18\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-19": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-19\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-20": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-20\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-21": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-21\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-22": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-22\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-23": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-23\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-24": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-24\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-25": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-25\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-26": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-26\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-27": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-27\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-28": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-28\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-29": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-29\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-30": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-30\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-31": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：歐洲\n日期：12-31\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      }
    },
    "亞洲": {
      "01-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-31": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：01-31\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-01": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-01\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-02": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-02\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-03": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-03\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-04": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-04\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-05": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-05\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-06": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-06\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-07": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-07\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-08": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-08\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-09": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-09\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-10": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-10\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-11": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-11\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-12": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-12\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-13": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-13\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-14": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-14\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-15": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-15\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-16": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-16\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-17": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-17\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-18": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-18\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-19": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-19\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-20": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-20\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-21": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-21\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-22": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-22\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-23": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-23\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-24": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-24\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-25": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-25\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-26": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-26\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-27": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-27\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-28": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-28\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-29": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：02-29\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-01": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-01\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-02": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-02\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-03": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-03\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-04": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-04\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-05": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-05\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-06": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-06\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-07": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-07\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-08": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-08\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-09": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-09\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-10": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-10\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-11": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-11\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-12": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-12\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-13": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-13\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-14": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-14\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-15": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-15\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-16": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-16\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-17": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-17\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-18": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-18\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-19": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-19\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-20": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-20\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-21": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-21\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-22": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-22\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-23": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-23\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-24": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-24\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-25": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-25\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-26": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-26\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-27": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-27\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-28": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-28\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-29": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-29\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-30": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-30\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-31": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：03-31\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：04-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-01": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-01\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-02": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-02\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-03": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-03\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-04": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-04\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-05": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-05\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-06": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-06\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-07": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-07\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-08": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-08\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-09": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-09\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-10": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-10\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-11": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-11\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-12": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-12\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-13": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-13\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-14": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-14\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-15": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-15\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-16": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-16\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-17": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-17\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-18": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-18\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-19": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-19\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-20": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-20\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-21": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-21\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-22": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-22\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-23": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-23\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-24": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-24\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-25": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-25\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-26": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-26\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-27": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-27\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-28": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-28\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-29": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-29\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-30": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-30\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-31": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：05-31\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-01": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-01\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-02": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-02\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-03": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-03\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-04": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-04\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-05": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-05\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-06": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-06\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-07": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-07\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-08": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-08\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-09": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-09\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-10": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-10\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-11": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-11\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-12": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-12\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-13": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-13\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-14": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-14\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-15": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-15\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-16": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-16\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-17": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-17\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-18": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-18\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-19": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-19\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-20": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-20\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-21": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-21\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-22": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-22\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-23": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-23\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-24": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-24\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-25": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-25\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-26": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-26\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-27": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-27\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-28": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-28\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-29": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-29\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-30": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：06-30\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-31": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：07-31\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-01": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-01\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-02": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-02\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-03": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-03\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-04": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-04\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-05": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-05\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-06": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-06\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-07": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-07\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-08": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-08\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-09": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-09\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-10": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-10\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-11": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-11\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-12": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-12\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-13": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-13\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-14": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-14\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-15": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-15\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-16": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-16\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-17": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-17\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-18": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-18\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-19": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-19\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-20": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-20\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-21": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-21\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-22": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-22\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-23": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-23\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-24": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-24\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-25": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-25\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-26": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-26\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-27": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-27\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-28": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-28\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-29": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-29\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-30": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-30\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-31": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：08-31\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-01": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-01\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-02": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-02\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-03": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-03\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-04": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-04\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-05": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-05\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-06": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-06\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-07": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-07\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-08": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-08\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-09": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-09\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-10": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-10\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-11": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-11\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-12": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-12\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-13": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-13\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-14": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-14\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-15": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-15\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-16": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-16\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-17": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-17\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-18": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-18\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-19": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-19\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-20": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-20\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-21": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-21\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-22": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-22\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-23": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-23\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-24": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-24\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-25": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-25\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-26": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-26\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-27": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-27\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-28": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-28\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-29": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-29\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-30": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：09-30\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-01": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-01\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-02": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-02\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-03": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-03\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-04": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-04\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-05": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-05\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-06": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-06\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-07": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-07\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-08": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-08\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-09": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-09\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-10": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-10\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-11": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-11\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-12": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-12\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-13": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-13\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-14": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-14\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-15": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-15\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-16": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-16\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-17": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-17\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-18": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-18\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-19": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-19\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-20": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-20\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-21": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-21\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-22": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-22\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-23": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-23\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-24": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-24\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-25": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-25\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-26": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-26\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-27": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-27\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-28": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-28\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-29": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-29\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-30": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-30\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-31": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：10-31\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-01": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-01\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-02": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-02\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-03": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-03\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-04": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-04\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-05": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-05\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-06": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-06\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-07": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-07\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-08": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-08\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-09": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-09\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-10": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-10\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-11": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-11\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-12": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-12\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-13": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-13\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-14": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-14\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-15": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-15\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-16": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-16\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-17": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-17\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-18": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-18\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-19": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-19\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-20": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-20\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-21": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-21\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-22": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-22\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-23": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-23\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-24": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-24\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-25": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-25\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-26": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-26\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-27": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-27\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-28": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-28\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-29": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-29\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-30": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：11-30\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-01": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-01\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-02": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-02\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-03": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-03\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-04": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-04\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-05": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-05\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-06": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-06\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-07": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-07\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-08": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-08\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-09": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-09\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-10": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-10\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-11": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-11\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-12": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-12\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-13": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-13\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-14": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-14\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-15": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-15\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-16": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-16\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-17": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-17\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-18": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-18\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-19": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-19\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-20": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-20\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-21": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-21\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-22": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-22\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-23": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-23\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-24": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-24\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-25": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-25\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-26": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-26\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-27": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-27\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-28": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-28\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-29": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-29\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-30": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-30\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-31": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：亞洲\n日期：12-31\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      }
    },
    "紐澳": {
      "01-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "01-31": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：01-31\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-01": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-01\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-02": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-02\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-03": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-03\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-04": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-04\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-05": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-05\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-06": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-06\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-07": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-07\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-08": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-08\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-09": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-09\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-10": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-10\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-11": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-11\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-12": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-12\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-13": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-13\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-14": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-14\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-15": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-15\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-16": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-16\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-17": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-17\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-18": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-18\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-19": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-19\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-20": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-20\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-21": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-21\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-22": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-22\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-23": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-23\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-24": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-24\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-25": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-25\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-26": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-26\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-27": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-27\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-28": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-28\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "02-29": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：02-29\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-01": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-01\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-02": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-02\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-03": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-03\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-04": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-04\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-05": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-05\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-06": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-06\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-07": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-07\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-08": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-08\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-09": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-09\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-10": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-10\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-11": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-11\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-12": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-12\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-13": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-13\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-14": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-14\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-15": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-15\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-16": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-16\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-17": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-17\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-18": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-18\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-19": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-19\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-20": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-20\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-21": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-21\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-22": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-22\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-23": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-23\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-24": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-24\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-25": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-25\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-26": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-26\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-27": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-27\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-28": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-28\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-29": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-29\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-30": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-30\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "03-31": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：03-31\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "04-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：04-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-01": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-01\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-02": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-02\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-03": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-03\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-04": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-04\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-05": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-05\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-06": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-06\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-07": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-07\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-08": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-08\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-09": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-09\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-10": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-10\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-11": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-11\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-12": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-12\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-13": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-13\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-14": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-14\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-15": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-15\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-16": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-16\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-17": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-17\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-18": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-18\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-19": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-19\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-20": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-20\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-21": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-21\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-22": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-22\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-23": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-23\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-24": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-24\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-25": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-25\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-26": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-26\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-27": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-27\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-28": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-28\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-29": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-29\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-30": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-30\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "05-31": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：05-31\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-01": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-01\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-02": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-02\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-03": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-03\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-04": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-04\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-05": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-05\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-06": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-06\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-07": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-07\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-08": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-08\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-09": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-09\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-10": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-10\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-11": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-11\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-12": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-12\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-13": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-13\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-14": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-14\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-15": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-15\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-16": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-16\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-17": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-17\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-18": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-18\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-19": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-19\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-20": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-20\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-21": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-21\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-22": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-22\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-23": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-23\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-24": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-24\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-25": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-25\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-26": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-26\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-27": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-27\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-28": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-28\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-29": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-29\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "06-30": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：06-30\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-01": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-01\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-02": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-02\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-03": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-03\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-04": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-04\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-05": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-05\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-06": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-06\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-07": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-07\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-08": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-08\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-09": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-09\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-10": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-10\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-11": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-11\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-12": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-12\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-13": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-13\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-14": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-14\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-15": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-15\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-16": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-16\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-17": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-17\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-18": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-18\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-19": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-19\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-20": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-20\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-21": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-21\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-22": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-22\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-23": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-23\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-24": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-24\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-25": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-25\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-26": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-26\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-27": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-27\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-28": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-28\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-29": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-29\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-30": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-30\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "07-31": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：07-31\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-01": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-01\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-02": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-02\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-03": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-03\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-04": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-04\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-05": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-05\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-06": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-06\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-07": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-07\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-08": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-08\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-09": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-09\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-10": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-10\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-11": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-11\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-12": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-12\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-13": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-13\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-14": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-14\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-15": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-15\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-16": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-16\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-17": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-17\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-18": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-18\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-19": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-19\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-20": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-20\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-21": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-21\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-22": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-22\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-23": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-23\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-24": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-24\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-25": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-25\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-26": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-26\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-27": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-27\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-28": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-28\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-29": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-29\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-30": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-30\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "08-31": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：08-31\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-01": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-01\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-02": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-02\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-03": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-03\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-04": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-04\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-05": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-05\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-06": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-06\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-07": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-07\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-08": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-08\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-09": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-09\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-10": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-10\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-11": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-11\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-12": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-12\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-13": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-13\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-14": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-14\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-15": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-15\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-16": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-16\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-17": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-17\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-18": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-18\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-19": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-19\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-20": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-20\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-21": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-21\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-22": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-22\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-23": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-23\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-24": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-24\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-25": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-25\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-26": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-26\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-27": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-27\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-28": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-28\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-29": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-29\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "09-30": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：09-30\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-01": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-01\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-02": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-02\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-03": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-03\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-04": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-04\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-05": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-05\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-06": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-06\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-07": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-07\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-08": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-08\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-09": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-09\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-10": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-10\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-11": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-11\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-12": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-12\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-13": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-13\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-14": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-14\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-15": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-15\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-16": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-16\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-17": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-17\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-18": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-18\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-19": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-19\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-20": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-20\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-21": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-21\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-22": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-22\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-23": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-23\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-24": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-24\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-25": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-25\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-26": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-26\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-27": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-27\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-28": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-28\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-29": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-29\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-30": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-30\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "10-31": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：10-31\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-01": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-01\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-02": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-02\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-03": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-03\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-04": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-04\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-05": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-05\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-06": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-06\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-07": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-07\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-08": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-08\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-09": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-09\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-10": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-10\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-11": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-11\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-12": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-12\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-13": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-13\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-14": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-14\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-15": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-15\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-16": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-16\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-17": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-17\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-18": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-18\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-19": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-19\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-20": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-20\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-21": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-21\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-22": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-22\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-23": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-23\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-24": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-24\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-25": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-25\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-26": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-26\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-27": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-27\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-28": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-28\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-29": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-29\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "11-30": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：11-30\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-01": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-01\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-02": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-02\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-03": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-03\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-04": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-04\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-05": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-05\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-06": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-06\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-07": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-07\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-08": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-08\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-09": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-09\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-10": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-10\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-11": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-11\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-12": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-12\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-13": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-13\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-14": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-14\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-15": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-15\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-16": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-16\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-17": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-17\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-18": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-18\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-19": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-19\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-20": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-20\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-21": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-21\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-22": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-22\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-23": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-23\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-24": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-24\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-25": {
        "type": "確認型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-25\n信件類型：確認型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-26": {
        "type": "樣品型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-26\n信件類型：樣品型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-27": {
        "type": "行情型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-27\n信件類型：行情型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-28": {
        "type": "重啟型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-28\n信件類型：重啟型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-29": {
        "type": "簡短型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-29\n信件類型：簡短型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-30": {
        "type": "情報型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-30\n信件類型：情報型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      },
      "12-31": {
        "type": "提案型",
        "prompt": "[示範用 Prompt · 非真實內容]\n區域：紐澳\n日期：12-31\n信件類型：提案型\n\n這裡在正式資料中會是完整的英文商業信 Prompt，包含角色設定、開頭句、結尾句與規則。請執行 scripts/build_data.py 匯入真實 xlsx 以取得完整內容。"
      }
    }
  }
};
