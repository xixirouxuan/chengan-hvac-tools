# PROGRESS.md — 呈安工程｜空調機電數位工具箱

## 最新架構狀態
- 純靜態 HTML5 + Tailwind CSS + Vanilla JS 專案（GitHub Pages `main` 分支部署），5 支已上線工具皆維持原計算公式與預設值不變。
- 已完成 GitHub Issue #1（空調工具箱完善第一批 7 項修正），並於桌面版（1280×800）與手機版（390×844）完成瀏覽器實測與 5 組試算驗收。

## 本次修改檔案清單
- `index.html`、`style.css`、`app.js`：改用 `<search>` 容器並精簡提示文字避免截斷、隱藏原生搜尋清除鈕解決雙重 ×、移除左側分類副標題 `truncate` 截斷。
- `tools/空調風量與風管風速計算器.html`：補齊設計風量列 `min-w-0` 解決 CFM 按鈕遮擋；於數位風管尺新增靜音風速 vs 等摩擦基準差異提示。
- `tools/nfb-electrical-load.html`：計算明細改用兩位小數與 `≈` 近似，並將接地線標示改為「接地線 (G)：」消除視覺混淆。
- `tools/pipe-insulation-sleeve.html`：淨餘偏大列（≥ 設定餘裕 + 25mm）自動加註「PVC 規格跳級」原因說明。
- `tools/chilled-water-pipe.html`：依實際超標項目區分「壓損過高」、「流速過高」與「流速與壓損過高」標示。
- `tools/台灣風管鐵皮與保溫計算機_離線版.html`：「清空清單」加入兩段式二次確認；修正耗損率 `%` 內嵌於輸入框右側與結果卡標題／徽章排版。
- `CHANGELOG.md`、`PROGRESS.md`：更新本次變更與驗證紀錄。

## 下一步待辦
- 待藸寶於 GitHub Issue #1 驗收並結案。
