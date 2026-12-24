/**
 * ============================================================================
 * 呈安工程｜空調機電數位工具箱 — 核心資料與互動邏輯
 * ============================================================================
 * 【未來維護指南】
 * 想要「新增工具卡片」或「修改連結路徑」，只需要編輯下方的 TOOLS_DATA 陣列即可！
 *
 * 每筆工具物件欄位說明：
 * - id          : 唯一識別碼（英文小寫與連字號，例如 "chilled-water-pipe"）
 * - title       : 卡片主標題
 * - category    : 所屬分類 ID（必須對應下方 CATEGORIES 裡的 id）：
 *                 "calc"     = 估算與料單計算
 *                 "site"     = 現場管理與點檢
 *                 "cad"      = AutoCAD 與標準規範
 * - status      : "online"（已上線，可直接使用） 或 "upcoming"（即將上線，點擊顯示提示）
 * - actionType  : 點擊後的行為模式：
 *                 "link"     = 開啟本機子網頁或外部網址（配合 url 欄位）
 *                 "drawer"   = 開啟入口頁內建側邊計算抽屜（配合 targetId 欄位）
 *                 "upcoming" = 顯示「即將上線」規劃提示彈窗
 * - url         : 當 actionType 為 "link" 時的目標路徑（例如 "./tools/檔案名稱.html" 或 "https://..."）
 * - openInNewTab: true 表示開新分頁，false 表示原分頁開啟（站內離線計算機建議開新分頁或直接開啟）
 * - icon        : Lucide Icons 圖示名稱（參考 https://lucide.dev/icons）
 * - description : 工具用途簡短說明
 * - tags        : 卡片底部標籤陣列（也支援搜尋框即時過濾）
 * - keywords    : 額外搜尋關鍵字（中文別名、英文縮寫）
 * ============================================================================
 */

const CATEGORIES = [
  {
    id: "all",
    name: "全部工具",
    shortName: "全部",
    subtitle: "總覽所有模組與快捷入口",
    icon: "layout-grid"
  },
  {
    id: "calc",
    name: "估算與料單計算",
    shortName: "估算料單",
    subtitle: "風管、管路、耗損",
    icon: "calculator"
  },
  {
    id: "site",
    name: "現場管理與點檢",
    shortName: "現場管理",
    subtitle: "TAB測試、電力負載、安全查核",
    icon: "hard-hat"
  },
  {
    id: "cad",
    name: "AutoCAD 與標準規範",
    shortName: "CAD 規範",
    subtitle: "LISP 指令速查、圖塊規範、採購法表單",
    icon: "drafting-compass"
  }
];

const TOOLS_DATA = [
  // --------------------------------------------------------------------------
  // 1. 【已上線 - 整合現有 APP】連結至 tools/ 內的正式版離線計算機（鐵皮損耗預設 20%）
  // --------------------------------------------------------------------------
  {
    id: "taiwan-duct-calculator",
    title: "台灣風管鐵皮與保溫計算機",
    shortTitle: "風管鐵皮計算機",
    category: "calc",
    status: "online",
    actionType: "link",
    url: "./tools/台灣風管鐵皮與保溫計算機_離線版.html",
    openInNewTab: false,
    icon: "layers",
    description: "支援矩形與螺旋風管（圓形 ØD），台製 3'×7' 鐵皮張數、20% 耗損與保溫材快速估算",
    tags: ["矩形／螺旋風管", "3'×7' 鐵皮", "20% 耗損", "保溫才數"],
    keywords: "風管 鐵皮 白鐵 鍍鋅 保溫 才數 番號 料單 估算 螺旋風管 螺旋管 圓管 duct spiral"
  },

  // --------------------------------------------------------------------------
  // 2. 【已上線 - 獨立子頁工具】空調風量與風管風速計算器（矩形／圓形＋累計＋Excel）
  // --------------------------------------------------------------------------
  {
    id: "airflow-velocity-calc",
    title: "空調風量與風管風速計算器",
    shortTitle: "風量風速計算器",
    category: "calc",
    status: "online",
    actionType: "link",
    url: "./tools/空調風量與風管風速計算器.html",
    openInNewTab: false,
    icon: "gauge",
    description: "支援矩形（W×H）與圓形（ØD）風速檢核、數位風管尺（等摩擦法反查整排尺寸）、Pa/m・mmAq/m・in.wg/100ft 多單位壓損、ASHRAE/Trane 粗糙度切換與 Excel 匯入匯出。",
    tags: ["數位風管尺", "等摩擦法反查", "壓損多單位", "Excel 匯入匯出"],
    keywords: "風量 風速 計算器 速算器 風管尺 等摩擦法 CMH CFM m/s 主風管 支風管 矩形 圓形 圓管 螺旋管 噪音 相當圓管 Excel CSV 壓損 mmAq Pa in.wg Trane ASHRAE"
  },

  // --------------------------------------------------------------------------
  // 3. 【已上線 - 獨立子頁工具】冰水管徑與摩擦損失估算表（Hazen-Williams + 速查表）
  // --------------------------------------------------------------------------
  {
    id: "chilled-water-pipe-calc",
    title: "冰水管徑與摩擦損失估算表",
    shortTitle: "冰水管徑估算表",
    category: "calc",
    status: "online",
    actionType: "link",
    url: "./tools/chilled-water-pipe.html",
    openInNewTab: false,
    icon: "droplets",
    description: "採用 Hazen-Williams 公式，支援黑鐵管 / 鍍鋅鋼管 / 不銹鋼管之管徑推薦、FCU（400～1400 CFM）台數累計幹管估算、管段總水頭損失與空調配管水量速查表。",
    tags: ["冷凍噸 RT", "FCU 幹管估算", "黑鐵 / 鍍鋅 / 不銹鋼", "水量速查表"],
    keywords: "冰水 冷卻水 水管 管徑 摩擦損失 冷凍噸 RT GPM LPM 壓損 黑鐵管 鍍鋅鋼管 GIP SGP Sch40 不銹鋼管 SUS304 Su管 壓接管 速查表 水頭損失 Hazen-Williams FCU 送風機 幹管 400 600 800 1200 1400 CFM"
  },

  // --------------------------------------------------------------------------
  // 4. 【已上線 - 獨立子頁工具】冰水管＋保溫外徑與預留套管／洗孔對應表
  // --------------------------------------------------------------------------
  {
    id: "pipe-insulation-sleeve",
    title: "冰水管＋保溫外徑與套管／洗孔對應表",
    shortTitle: "保溫套管對應表",
    category: "calc",
    status: "online",
    actionType: "link",
    url: "./tools/pipe-insulation-sleeve.html",
    openInNewTab: false,
    icon: "circle-dot",
    description: "依 CNS 標準計算 GIP、SUS304 (Sch.10S/40S) 與南亞 PVC 排水管之含保溫完成外徑，每列可獨立微調保溫厚度，自動對應 PVC 套管內徑與台灣現場 RC 洗孔鑽石管吋數／公分尺寸。",
    tags: ["保溫完成外徑", "PVC 套管內徑", "RC 洗孔吋↔cm", "CNS 標準"],
    keywords: "冰水管 保溫 厚度 外徑 完成外徑 預留 套管 PVC套管 洗孔 洗洞 鑽孔 鑽石管 吋 公分 3吋 3.5吋 鍍鋅鋼管 GIP 不銹鋼 SUS304 Sch10S Sch40S 排水管 南亞 CNS"
  },

  // --------------------------------------------------------------------------
  // 5. 【已上線 - 獨立子頁工具】現場用電負載與無熔絲開關（NFB）選型速查
  // --------------------------------------------------------------------------
  {
    id: "nfb-electrical-load",
    title: "現場用電負載與無熔絲開關（NFB）選型速查",
    shortTitle: "NFB 用電選型",
    category: "site",
    status: "online",
    actionType: "link",
    url: "./tools/nfb-electrical-load.html",
    openInNewTab: false,
    icon: "zap",
    description: "依台灣用戶用電設備裝置規則，輸入馬力／kW／冷凍噸或電流，快速選型 110V～440V 無熔絲開關（AF/AT）、XLPE/PVC 導線線徑、接地線、壓降檢核與空調配電盤總開關估算。",
    tags: ["NFB 選型", "線徑與壓降", "配電盤總開關", "馬達速查表"],
    keywords: "用電 負載 無熔絲開關 NFB AF AT 電流 電壓 110V 220V 380V 440V 配電 線徑 XLPE PVC 接地線 壓降 啟動 DOL Y-Δ 變頻 VFD 配電盤 ACP TAB"
  },

  // --------------------------------------------------------------------------
  // 6. 【已上線 - 獨立子頁工具】風車效能校核＋外牆百葉面積計算器
  // --------------------------------------------------------------------------
  {
    id: "fan-louver-check",
    title: "風車效能校核＋外牆百葉面積",
    shortTitle: "風車校核與百葉",
    category: "calc",
    status: "online",
    actionType: "link",
    url: "./tools/fan-louver-check.html",
    openInNewTab: false,
    icon: "fan",
    description: "依 ASHRAE Darcy-Weisbach + Colebrook 與 Huebscher 當量徑計算鐵皮／RC 風管直管與彎頭配件壓損，執行風車靜壓單點餘裕校核與外牆吸／排口百葉淨毛面積估算。",
    tags: ["風車靜壓校核", "外牆百葉面積", "Darcy-Weisbach", "AMCA 201"],
    keywords: "風車 風機 效能 校核 靜壓 全壓 機外靜壓 SP ESP TP mmAq Pa 百葉 外牆 吸入口 排出口 進風 排風 開口率 淨面積 毛面積 彎頭 導流片 RC管道 鐵皮 ASHRAE AMCA Colebrook Huebscher CMS CMM CFM CMH"
  },
  {
    id: "autocad-hvac-lisp",
    title: "AutoCAD 空調動態圖塊與 AutoLISP 指令庫",
    shortTitle: "AutoCAD 指令庫",
    category: "cad",
    status: "upcoming",
    actionType: "upcoming",
    icon: "terminal",
    description: "收錄常用空調風管繪圖 LISP 指令速查、標準圖層命名規範、動態圖塊索引與公共工程採購法常用表單。",
    tags: ["AutoLISP", "動態圖塊", "採購法表單"],
    keywords: "AutoCAD CAD LISP 指令 圖塊 規範 圖層 採購法 表單"
  },
  {
    id: "site-daily-log-punchlist",
    title: "工地施工日誌與驗收缺失紀錄表",
    shortTitle: "施工日誌與缺失",
    category: "site",
    status: "upcoming",
    actionType: "upcoming",
    icon: "clipboard-check",
    description: "手機現場快速填寫出工紀錄、TAB 風量平衡查核點與驗收缺失拍照追蹤清單，支援匯出文字回報。",
    tags: ["施工日誌", "驗收缺失", "TAB 點檢"],
    keywords: "工地 施工日誌 驗收 缺失 點檢 TAB 測試 安全查核"
  }
];

/* ============================================================================
 * 應用程式初始化與狀態管理
 * ============================================================================ */
(() => {
  const THEME_STORAGE_KEY = "color-scheme";
  const MEMO_STORAGE_KEY = "chengan_site_memo_v1";
  const MEMO_TIME_KEY = "chengan_site_memo_time_v1";

  let activeCategory = "all";
  let searchQuery = "";

  // DOM 參照
  const desktopNav = document.getElementById("desktop-category-nav");
  const mobileNav = document.getElementById("mobile-category-bar");
  const toolsGrid = document.getElementById("tools-grid");
  const emptyState = document.getElementById("empty-state");
  const searchInput = document.getElementById("search-input");
  const btnClearSearch = document.getElementById("btn-clear-search");
  const btnResetFilters = document.getElementById("btn-reset-filters");
  const activeCategoryTitle = document.getElementById("active-category-title");
  const activeCategoryDesc = document.getElementById("active-category-desc");
  const visibleCountEl = document.getElementById("visible-count");
  const sidebarTotalBadge = document.getElementById("sidebar-total-badge");
  const statOnlineEl = document.getElementById("stat-online");
  const statUpcomingEl = document.getElementById("stat-upcoming");

  const memoDrawer = document.getElementById("memo-drawer");
  const comingSoonDialog = document.getElementById("coming-soon-dialog");
  const comingSoonTitle = document.getElementById("coming-soon-title");
  const comingSoonDesc = document.getElementById("coming-soon-desc");

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  /* --------------------------------------------------------------------------
   * 1. 深色（辦公室護眼） / 淺色高對比（工地強光）主題切換
   *    遵循 Modern Web Guidance `dark-mode-toggle` 規範
   * -------------------------------------------------------------------------- */
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const value = localStorage.getItem(THEME_STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function applyColorScheme(value) {
    if (colorSchemeMeta) {
      colorSchemeMeta.content = value ?? "light dark";
    }
  }

  function toggleTheme() {
    const system = systemDarkQuery.matches ? "dark" : "light";
    const current = getStoredScheme() ?? system;
    const target = current === "dark" ? "light" : "dark";

    if (target === system) {
      try {
        localStorage.removeItem(THEME_STORAGE_KEY);
      } catch {}
      applyColorScheme(null);
    } else {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, target);
      } catch {}
      applyColorScheme(target);
    }
  }

  for (const btn of document.querySelectorAll("[data-theme-toggle]")) {
    btn.addEventListener("click", toggleTheme);
  }

  window.addEventListener("storage", (event) => {
    if (event.key === THEME_STORAGE_KEY) {
      applyColorScheme(getStoredScheme());
    }
    if (event.key === MEMO_STORAGE_KEY) {
      loadMemo();
    }
  });

  /* --------------------------------------------------------------------------
   * 2. 原生 <dialog closedby="any"> 跨瀏覽器輕點外部關閉 Fallback
   *    （Modern Web Guidance `light-dismiss-a-dialog`：Safari 等尚未支援 closedby 時生效）
   * -------------------------------------------------------------------------- */
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutsideDialog = (event, dialog) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutsideDialog(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutsideDialog(e, dialog)) {
          dialog.close();
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
   * 3. 分類導覽列渲染與統計
   * -------------------------------------------------------------------------- */
  function countByCategory(catId) {
    if (catId === "all") return TOOLS_DATA.length;
    return TOOLS_DATA.filter((tool) => tool.category === catId).length;
  }

  function renderCategories() {
    if (desktopNav) {
      desktopNav.innerHTML = CATEGORIES.map((cat) => {
        const isActive = cat.id === activeCategory;
        const count = countByCategory(cat.id);
        return `
          <button
            type="button"
            class="nav-item w-full flex items-start gap-3 px-3 py-2.5 rounded-xl text-left cursor-pointer"
            data-category="${cat.id}"
            aria-pressed="${isActive}"
          >
            <i data-lucide="${cat.icon}" class="nav-icon w-4 h-4 mt-0.5 shrink-0"></i>
            <span class="flex-1 min-w-0">
              <span class="block text-sm font-semibold leading-snug">${cat.name}</span>
              <span class="block text-[11px] leading-snug mt-0.5 break-words" style="color: var(--ink-muted);">${cat.subtitle}</span>
            </span>
            <span class="nav-count font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-md shrink-0" style="background-color: var(--surface-subtle); color: var(--ink-muted);">
              ${count}
            </span>
          </button>
        `;
      }).join("");
    }

    if (mobileNav) {
      mobileNav.innerHTML = CATEGORIES.map((cat) => {
        const isActive = cat.id === activeCategory;
        const count = countByCategory(cat.id);
        return `
          <button
            type="button"
            class="nav-item shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold cursor-pointer"
            style="${isActive ? "background-color: var(--accent); color: var(--accent-ink); border-color: var(--accent);" : "background-color: var(--surface); border-color: var(--border);"}"
            data-category="${cat.id}"
            aria-pressed="${isActive}"
          >
            <i data-lucide="${cat.icon}" class="w-3.5 h-3.5"></i>
            <span>${cat.shortName}</span>
            <span class="font-mono-num opacity-80">${count}</span>
          </button>
        `;
      }).join("");
    }

    // 綁定分類點擊事件
    for (const btn of document.querySelectorAll("[data-category]")) {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderCategories();
        renderTools();
      });
    }

    // 更新統計數字
    const onlineCount = TOOLS_DATA.filter((t) => t.status === "online").length;
    const upcomingCount = TOOLS_DATA.filter((t) => t.status === "upcoming").length;
    if (sidebarTotalBadge) sidebarTotalBadge.textContent = String(TOOLS_DATA.length);
    if (statOnlineEl) statOnlineEl.textContent = String(onlineCount);
    if (statUpcomingEl) statUpcomingEl.textContent = String(upcomingCount);

    // 更新主區分類標題
    const currentCat = CATEGORIES.find((c) => c.id === activeCategory) ?? CATEGORIES[0];
    if (activeCategoryTitle) activeCategoryTitle.textContent = currentCat.name;
    if (activeCategoryDesc) activeCategoryDesc.textContent = currentCat.subtitle;
  }

  /* --------------------------------------------------------------------------
   * 4. 工具卡片渲染（遵循 Modern Web Guidance `card` 語意與 stretched-link）
   * -------------------------------------------------------------------------- */
  function getCategoryLabel(catId) {
    return CATEGORIES.find((c) => c.id === catId)?.shortName ?? "";
  }

  function escapeHtml(text) {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function renderTools() {
    const query = searchQuery.trim().toLowerCase();

    const filtered = TOOLS_DATA.filter((tool) => {
      const matchesCat = activeCategory === "all" || tool.category === activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;

      const haystack = [
        tool.title,
        tool.description,
        getCategoryLabel(tool.category),
        ...(tool.tags ?? []),
        tool.keywords ?? ""
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    if (visibleCountEl) visibleCountEl.textContent = String(filtered.length);

    if (filtered.length === 0) {
      toolsGrid.innerHTML = "";
      emptyState.hidden = false;
      refreshIcons();
      return;
    }

    emptyState.hidden = true;

    toolsGrid.innerHTML = filtered
      .map((tool) => {
        const isOnline = tool.status === "online";
        const isExternal = tool.actionType === "link" && tool.openInNewTab;
        const statusBadge = isOnline
          ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold" style="background-color: var(--ok-soft); color: var(--ok);">
               <span class="w-1.5 h-1.5 rounded-full" style="background-color: var(--ok);"></span>已上線
             </span>`
          : `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold" style="background-color: var(--warn-soft); color: var(--warn);">
               即將上線
             </span>`;

        const iconStyle = isOnline
          ? "background-color: var(--accent-soft); color: var(--accent);"
          : "background-color: var(--warn-soft); color: var(--warn);";

        let titleTriggerHtml = "";
        let ctaHtml = "";

        if (tool.actionType === "link") {
          const safeHref = encodeURI(tool.url);
          const targetAttr = tool.openInNewTab ? ' target="_blank" rel="noopener noreferrer"' : "";
          const workspaceAttr = !tool.openInNewTab ? ` data-workspace-tool="${escapeHtml(tool.id)}"` : "";
          titleTriggerHtml = `<a class="card-link" href="${safeHref}"${targetAttr}${workspaceAttr}>${escapeHtml(tool.title)}</a>`;
          ctaHtml = isExternal
            ? `<span class="inline-flex items-center gap-1 text-xs font-bold" style="color: var(--accent);" aria-hidden="true">前往系統 <i data-lucide="external-link" class="cta-arrow w-3.5 h-3.5"></i></span>`
            : `<span class="inline-flex items-center gap-1 text-xs font-bold" style="color: var(--accent);" aria-hidden="true">開啟計算機 <i data-lucide="arrow-right" class="cta-arrow w-3.5 h-3.5"></i></span>`;
        } else if (tool.actionType === "drawer") {
          titleTriggerHtml = `<button type="button" class="card-link" data-open-drawer="${escapeHtml(tool.targetId)}">${escapeHtml(tool.title)}</button>`;
          ctaHtml = `<span class="inline-flex items-center gap-1 text-xs font-bold" style="color: var(--accent);" aria-hidden="true">立即速算 <i data-lucide="panel-right-open" class="cta-arrow w-3.5 h-3.5"></i></span>`;
        } else {
          titleTriggerHtml = `<button type="button" class="card-link" data-upcoming-id="${escapeHtml(tool.id)}">${escapeHtml(tool.title)}</button>`;
          ctaHtml = `<span class="inline-flex items-center gap-1 text-xs font-semibold" style="color: var(--warn);" aria-hidden="true">查看規劃 <i data-lucide="clock" class="cta-arrow w-3.5 h-3.5"></i></span>`;
        }

        const tagsHtml = (tool.tags ?? [])
          .map(
            (tag) =>
              `<li class="px-2 py-0.5 rounded-md text-[11px] font-medium" style="background-color: var(--surface-subtle); color: var(--ink-muted); border: 1px solid var(--border);">${escapeHtml(tag)}</li>`
          )
          .join("");

        return `
          <article class="tool-card ${isOnline ? "" : "tool-card-upcoming"} rounded-2xl p-5">
            <div class="flex items-center justify-between gap-3">
              <span class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style="${iconStyle}" aria-hidden="true">
                <i data-lucide="${escapeHtml(tool.icon)}" class="w-5 h-5"></i>
              </span>
              ${statusBadge}
            </div>

            <header class="space-y-1">
              <span class="block text-[11px] font-semibold tracking-wide" style="color: var(--accent);">
                ${escapeHtml(getCategoryLabel(tool.category))}
              </span>
              <h3 class="text-base font-bold leading-snug" style="color: var(--ink);">
                ${titleTriggerHtml}
              </h3>
            </header>

            <p class="text-sm leading-relaxed" style="color: var(--ink-secondary);">
              ${escapeHtml(tool.description)}
            </p>

            <footer class="pt-3 border-t flex flex-wrap items-center justify-between gap-2" style="border-color: var(--border);">
              <ul class="flex flex-wrap gap-1.5" aria-label="功能標籤">
                ${tagsHtml}
              </ul>
              ${ctaHtml}
            </footer>
          </article>
        `;
      })
      .join("");

    // 綁定站內工具卡片：改以整合工作區開啟，讓背景音樂跨工具連續播放不中斷
    // （若按住 Ctrl / Cmd / Shift 或中鍵點擊，仍保留瀏覽器原生新分頁開啟行為）
    for (const link of toolsGrid.querySelectorAll("a[data-workspace-tool]")) {
      link.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }
        const tool = TOOLS_DATA.find((t) => t.id === link.dataset.workspaceTool);
        if (!tool) return;
        event.preventDefault();
        openToolInWorkspace(tool, { pushHistory: true, triggerEl: link });
      });
    }

    // 綁定卡片內建抽屜與「即將上線」按鈕
    for (const btn of toolsGrid.querySelectorAll("[data-open-drawer]")) {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.openDrawer);
        if (target && typeof target.showModal === "function") {
          target.showModal();
        }
      });
    }

    for (const btn of toolsGrid.querySelectorAll("[data-upcoming-id]")) {
      btn.addEventListener("click", () => {
        const tool = TOOLS_DATA.find((t) => t.id === btn.dataset.upcomingId);
        if (!tool || !comingSoonDialog) return;
        comingSoonTitle.textContent = tool.title;
        comingSoonDesc.textContent = tool.description;
        comingSoonDialog.showModal();
      });
    }

    refreshIcons();
  }

  /* --------------------------------------------------------------------------
   * 5. 工具快選下拉式選單（自動同步 TOOLS_DATA 所有工具標題，選取即開啟）
   * -------------------------------------------------------------------------- */
  const toolQuickSelect = document.getElementById("tool-quick-select");

  function renderQuickSelect() {
    if (!toolQuickSelect) return;
    const frag = document.createDocumentFragment();

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "快速選擇工具（點選直接開啟…）";
    frag.appendChild(placeholder);

    const onlineTools = TOOLS_DATA.filter((t) => t.status === "online");
    const upcomingTools = TOOLS_DATA.filter((t) => t.status !== "online");

    if (onlineTools.length > 0) {
      const grp = document.createElement("optgroup");
      grp.label = "已上線工具（直接開啟）";
      for (const tool of onlineTools) {
        const opt = document.createElement("option");
        opt.value = tool.id;
        opt.textContent = tool.title;
        grp.appendChild(opt);
      }
      frag.appendChild(grp);
    }

    if (upcomingTools.length > 0) {
      const grp = document.createElement("optgroup");
      grp.label = "規劃中工具（即將上線）";
      for (const tool of upcomingTools) {
        const opt = document.createElement("option");
        opt.value = tool.id;
        opt.textContent = `${tool.title}（即將上線）`;
        grp.appendChild(opt);
      }
      frag.appendChild(grp);
    }

    toolQuickSelect.replaceChildren(frag);
  }

  if (toolQuickSelect) {
    renderQuickSelect();
    toolQuickSelect.addEventListener("change", () => {
      const selectedId = toolQuickSelect.value;
      if (!selectedId) return;
      const tool = TOOLS_DATA.find((t) => t.id === selectedId);
      // 立即重置回預設提示，方便下次再切換其他工具
      toolQuickSelect.value = "";
      if (!tool) return;

      if (tool.actionType === "link" && tool.url) {
        if (tool.openInNewTab) {
          window.open(encodeURI(tool.url), "_blank", "noopener,noreferrer");
        } else {
          openToolInWorkspace(tool, { pushHistory: true, triggerEl: toolQuickSelect });
        }
      } else if (tool.actionType === "drawer" && tool.targetId) {
        const target = document.getElementById(tool.targetId);
        if (target && typeof target.showModal === "function") target.showModal();
      } else if (comingSoonDialog) {
        comingSoonTitle.textContent = tool.title;
        comingSoonDesc.textContent = tool.description;
        comingSoonDialog.showModal();
      }
    });
  }

  if (searchInput) {
    const syncClearBtn = () => {
      if (btnClearSearch) {
        btnClearSearch.hidden = searchInput.value.trim().length === 0;
      }
    };
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      syncClearBtn();
      renderTools();
    });
    btnClearSearch?.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      syncClearBtn();
      renderTools();
      searchInput.focus();
    });
    syncClearBtn();
  }

  if (btnResetFilters) {
    btnResetFilters.addEventListener("click", () => {
      activeCategory = "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      if (btnClearSearch) btnClearSearch.hidden = true;
      renderCategories();
      renderTools();
    });
  }

  /* --------------------------------------------------------------------------
   * 6. 今日工地備忘快速便籤（LocalStorage 自動儲存＋手機複製/分享）
   * -------------------------------------------------------------------------- */
  const memoTextarea = document.getElementById("memo-textarea");
  const memoStatus = document.getElementById("memo-status");
  const btnClearMemo = document.getElementById("btn-clear-memo");
  const btnCopyMemo = document.getElementById("btn-copy-memo");
  const btnShareMemo = document.getElementById("btn-share-memo");
  const memoDots = document.querySelectorAll("[data-memo-dot]");

  function legacyCopyText(text) {
    const previousFocus = document.activeElement;
    const field = Object.assign(document.createElement("textarea"), { value: text });
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;inset-block-start:0;opacity:0;";
    document.body.append(field);
    field.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      previousFocus?.focus?.({ preventScroll: true });
    }
  }

  if (btnShareMemo && typeof navigator.share === "function") {
    btnShareMemo.hidden = false;
    btnShareMemo.addEventListener("click", async () => {
      const text = memoTextarea?.value.trim() ?? "";
      if (!text) {
        if (memoStatus) memoStatus.textContent = "目前沒有備忘內容可分享";
        return;
      }
      try {
        await navigator.share({ title: "呈安工程｜今日工地備忘", text });
        if (memoStatus) memoStatus.textContent = "✓ 已開啟系統分享";
      } catch (err) {
        if (err?.name !== "AbortError" && memoStatus) {
          memoStatus.textContent = "無法呼叫分享，請改點「複製備忘（貼 LINE）」";
        }
      }
    });
  }

  function updateMemoBadge(hasContent) {
    for (const dot of memoDots) {
      dot.classList.toggle("hidden", !hasContent);
    }
  }

  function loadMemo() {
    let text = "";
    let savedAt = "";
    try {
      text = localStorage.getItem(MEMO_STORAGE_KEY) ?? "";
      savedAt = localStorage.getItem(MEMO_TIME_KEY) ?? "";
    } catch {}
    if (memoTextarea && memoTextarea.value !== text) {
      memoTextarea.value = text;
    }
    updateMemoBadge(text.trim().length > 0);
    if (memoStatus) {
      memoStatus.textContent = savedAt
        ? `已自動儲存於此裝置 ${savedAt}`
        : "僅儲存於此裝置瀏覽器（不與他人同步）";
    }
  }

  function saveMemo() {
    const text = memoTextarea?.value ?? "";
    const now = new Date().toLocaleTimeString("zh-TW", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    try {
      localStorage.setItem(MEMO_STORAGE_KEY, text);
      localStorage.setItem(MEMO_TIME_KEY, now);
      if (memoStatus) memoStatus.textContent = `已自動儲存於此裝置 ${now}`;
    } catch {
      if (memoStatus) memoStatus.textContent = "本機儲存受限（目前僅保留於此分頁）";
    }
    updateMemoBadge(text.trim().length > 0);
  }

  for (const btn of document.querySelectorAll("[data-open-memo]")) {
    btn.addEventListener("click", () => {
      loadMemo();
      memoDrawer?.showModal();
    });
  }

  memoTextarea?.addEventListener("input", saveMemo);

  for (const tplBtn of document.querySelectorAll(".memo-tpl-btn")) {
    tplBtn.addEventListener("click", () => {
      const tpl = tplBtn.dataset.memoTpl ?? "";
      const prefix = memoTextarea.value.trim().length > 0 ? "\n\n" : "";
      memoTextarea.value += prefix + tpl;
      saveMemo();
      memoTextarea.focus();
    });
  }

  btnClearMemo?.addEventListener("click", () => {
    if (!memoTextarea.value.trim()) return;
    memoTextarea.value = "";
    saveMemo();
    if (memoStatus) memoStatus.textContent = "已清空備忘便籤";
  });

  btnCopyMemo?.addEventListener("click", async () => {
    const text = memoTextarea?.value.trim() ?? "";
    if (!text) {
      if (memoStatus) memoStatus.textContent = "目前沒有備忘內容可複製";
      return;
    }
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else if (!legacyCopyText(text)) {
        throw new Error("Copy failed");
      }
      if (memoStatus) memoStatus.textContent = "✓ 已複製全部備忘內容（可直接貼 LINE）";
    } catch {
      if (legacyCopyText(text)) {
        if (memoStatus) memoStatus.textContent = "✓ 已複製全部備忘內容（可直接貼 LINE）";
      } else if (memoStatus) {
        memoStatus.textContent = "瀏覽器未授權剪貼簿，請手動全選複製";
      }
    }
  });

  /* --------------------------------------------------------------------------
   * 7. 整合式工具工作區（跨工具操作時背景音樂持續播放不中斷）
   * -------------------------------------------------------------------------- */
  const toolWorkspace = document.getElementById("tool-workspace");
  const toolFrame = document.getElementById("tool-frame");
  const workspaceTitle = document.getElementById("workspace-tool-title");
  const workspaceOpenStandalone = document.getElementById("workspace-open-standalone");
  const btnCloseWorkspace = document.getElementById("btn-close-workspace");
  const btnToggleMaximize = document.getElementById("btn-toggle-maximize");
  const btnExitMaximize = document.getElementById("btn-exit-maximize");

  let activeWorkspaceToolId = null;
  let lastWorkspaceTrigger = null;

  function updateWorkspaceTitleDisplay(tool) {
    if (!workspaceTitle || !tool) return;
    const isNarrow = window.matchMedia("(max-width: 639px)").matches;
    workspaceTitle.textContent = isNarrow ? (tool.shortTitle || tool.title) : tool.title;
  }

  window.addEventListener("resize", () => {
    if (!activeWorkspaceToolId) return;
    const tool = TOOLS_DATA.find((t) => t.id === activeWorkspaceToolId);
    if (tool) updateWorkspaceTitleDisplay(tool);
  });

  function setWorkspaceMaximized(maximized) {
    if (!toolWorkspace) return;
    toolWorkspace.classList.toggle("is-maximized", maximized);
    if (btnToggleMaximize) {
      btnToggleMaximize.setAttribute("aria-pressed", String(maximized));
    }
    window.ChenganBGM?.ensurePlaying?.();
  }

  function openToolInWorkspace(tool, { pushHistory = true, triggerEl = null } = {}) {
    if (!toolWorkspace || !toolFrame || !tool?.url) return;
    const encodedUrl = encodeURI(tool.url);
    activeWorkspaceToolId = tool.id;
    if (triggerEl) lastWorkspaceTrigger = triggerEl;

    updateWorkspaceTitleDisplay(tool);
    if (workspaceOpenStandalone) workspaceOpenStandalone.href = encodedUrl;
    toolFrame.title = tool.title;

    if (toolFrame.getAttribute("src") !== encodedUrl) {
      toolFrame.setAttribute("src", encodedUrl);
    }

    setWorkspaceMaximized(false);
    toolWorkspace.hidden = false;
    document.body.classList.add("workspace-open");
    document.title = `${tool.title}｜呈安工程`;

    if (pushHistory) {
      const targetHash = `#tool=${encodeURIComponent(tool.id)}`;
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState({ toolId: tool.id }, "", targetHash);
        } catch {}
      }
    }
    refreshIcons();
  }

  function closeToolWorkspace({ updateHistory = true } = {}) {
    if (!toolWorkspace || toolWorkspace.hidden) return;
    setWorkspaceMaximized(false);
    toolWorkspace.hidden = true;
    document.body.classList.remove("workspace-open");
    document.title = "呈安工程｜空調機電數位工具箱";
    activeWorkspaceToolId = null;

    if (updateHistory && window.location.hash.startsWith("#tool=")) {
      try {
        window.history.pushState({}, "", window.location.pathname + window.location.search);
      } catch {
        window.location.hash = "";
      }
    }

    if (lastWorkspaceTrigger && document.contains(lastWorkspaceTrigger)) {
      lastWorkspaceTrigger.focus();
    }
  }

  btnCloseWorkspace?.addEventListener("click", () => {
    closeToolWorkspace({ updateHistory: true });
  });

  btnToggleMaximize?.addEventListener("click", () => {
    const isMax = toolWorkspace?.classList.contains("is-maximized");
    setWorkspaceMaximized(!isMax);
  });

  btnExitMaximize?.addEventListener("click", () => {
    setWorkspaceMaximized(false);
  });

  // 攔截同源子工具頁內的「返回工具箱」連結，並標記 in-workspace 隱藏子頁重複頂列
  toolFrame?.addEventListener("load", () => {
    try {
      const doc = toolFrame.contentDocument;
      if (!doc) return;
      doc.documentElement.classList.add("in-workspace");
      doc.addEventListener("click", (event) => {
        const anchor = event.target.closest?.("a[href]");
        if (!anchor) return;
        const href = anchor.getAttribute("href") ?? "";
        if (href === "../index.html" || href === "./index.html" || href === "../") {
          event.preventDefault();
          closeToolWorkspace({ updateHistory: true });
        }
      });
    } catch {
      // 跨網域或受限情境略過
    }
  });

  // 瀏覽器上一頁 / 下一頁或網址 hash 變動時同步工作區狀態
  function syncWorkspaceFromHash() {
    const match = window.location.hash.match(/^#tool=([^&]+)$/);
    if (match) {
      const toolId = decodeURIComponent(match[1]);
      const tool = TOOLS_DATA.find((t) => t.id === toolId && t.actionType === "link" && !t.openInNewTab);
      if (tool) {
        if (activeWorkspaceToolId !== tool.id) {
          openToolInWorkspace(tool, { pushHistory: false });
        }
        return;
      }
    }
    closeToolWorkspace({ updateHistory: false });
  }

  window.addEventListener("popstate", syncWorkspaceFromHash);
  window.addEventListener("hashchange", syncWorkspaceFromHash);

  /* --------------------------------------------------------------------------
   * 8. 初次啟動渲染
   * -------------------------------------------------------------------------- */
  loadMemo();
  renderCategories();
  renderTools();
  refreshIcons();
  syncWorkspaceFromHash();
})();
