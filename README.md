# 呈安工程｜空調機電數位工具箱

現場管理・估算・自動化作業中心（純前端靜態架構，部署於 GitHub Pages）。

- **線上網址**：`https://xixirouxuan.github.io/chengan-hvac-tools/`

## 專案結構

```text
chengan-hvac-tools/
├── index.html                                  # 工具箱入口頁（Portal）
├── style.css                                   # 現代工業極簡風 + 雙主題設計系統
├── app.js                                      # TOOLS_DATA 工具清單與互動邏輯
├── tools/
│   └── 台灣風管鐵皮與保溫計算機_離線版.html       # 既有離線計算機（正式版，鐵皮損耗預設 20%）
└── .agents/skills/modern-web-guidance/         # Chrome Modern Web Guidance 開發規範
```

## 如何新增或修改工具卡片

直接打開 `app.js`，在頂部的 `TOOLS_DATA` 陣列中新增一筆物件或修改 `url` / `status` 即可，儲存推送後入口頁卡片會自動更新。
