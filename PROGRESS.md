# PROGRESS.md — 呈安工程｜空調機電數位工具箱

## 最新架構狀態
- 純靜態 HTML5 + Tailwind CSS + Vanilla JS 專案（GitHub Pages `main` 分支部署）。
- `tools/台灣風管鐵皮與保溫計算機_離線版.html` 已支援 **矩形風管（W×H）** 與 **螺旋風管（圓形 ØD）** 雙型式估算，含獨立自動番號判定、常用螺旋口徑快選、圓形斷面 SVG 示意、BOM 彙總與 CSV/JSON/Excel 匯入匯出。

## 本次修改檔案清單
- `tools/台灣風管鐵皮與保溫計算機_離線版.html`：新增螺旋風管型式切換（`<fieldset>` + 語意化 radio）、管徑輸入與常用口徑快選、SMACNA 螺旋番號判定、$\pi D L$ 與 $\pi(D+2t)L$ 保溫外擴公式、圓形斷面 SVG、明細標籤與 CSV/JSON/Excel 雙向相容。
- `app.js`：更新 `taiwan-duct-calculator` 卡片說明、標籤與搜尋關鍵字（納入螺旋風管／圓管）。

## 下一步待辦
- 依現場需求評估是否於叫料摘要中增加「螺旋風管各口徑總長度（m）」分類彙總。
