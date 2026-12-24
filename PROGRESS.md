# PROGRESS.md — 呈安工程｜空調機電數位工具箱

## 最新架構狀態
- 純靜態 HTML5 + Tailwind CSS + Vanilla JS 專案（GitHub Pages `main` 分支部署），現已上線 6 支工具，既有 5 支工具之計算公式與預設值完全未更動。
- 已完成 GitHub Issue #2「風車效能校核＋外牆百葉面積」工具實作，並於桌面（1280×800）與手機（390×844）完成 3 組試算案例手算對照、警示檢核與無水平溢位截圖驗收。

## 本次修改檔案清單
- `tools/fan-louver-check.html`：新增風車效能校核＋外牆百葉面積獨立工具（CMS/CMM/CFM/CMH 換算、SP/ESP/TP、Huebscher 當量徑、Darcy-Weisbach+Colebrook、鐵皮/RC、彎頭導流片與配件壓損、百葉淨毛面積與壓損回加、空氣溫海拔密度修正、AMCA 201 系統效應與風車類型說明）。
- `app.js`：於 `TOOLS_DATA` 註冊 `fan-louver-check` 工具卡片（已上線）。
- `docs/screenshots/issue-2/`：保存桌機（1280×800）與手機（390×844）驗收截圖。
- `CHANGELOG.md`、`PROGRESS.md`：更新本次變更與驗證紀錄。

## 下一步待辦
- 已於 GitHub Issue #2 留言回報並標記 `verify`（不自行關閉），待藸寶驗收。
