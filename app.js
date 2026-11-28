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
 *                 "external" = 常用外部系統入口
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
  },
  {
    id: "external",
    name: "常用外部系統入口",
    shortName: "外部系統",
    subtitle: "公司雲端硬碟、標案系統等自訂捷徑",
    icon: "external-link"
  }
];

const TOOLS_DATA = [
  // --------------------------------------------------------------------------
  // 1. 【已上線 - 整合現有 APP】原封不動連結至 tools/ 內的既有離線計算機
  // --------------------------------------------------------------------------
  {
    id: "taiwan-duct-calculator",
    title: "台灣風管鐵皮與保溫計算機",
    category: "calc",
    status: "online",
    actionType: "link",
    url: "./台灣風管鐵皮與保溫計算機_離線版.html",
    openInNewTab: false,
    icon: "layers",
    description: "台製 3'×7' 鐵皮張數、20% 耗損與保溫材快速估算",
    tags: ["3'×7' 鐵皮", "20% 耗損", "保溫才數", "SMACNA/CNS"],
    keywords: "風管 鐵皮 白鐵 鍍鋅 保溫 才數 番號 料單 估算 duct"
  },

  // --------------------------------------------------------------------------
  // 2. 【已上線 - 獨立子頁工具】空調風量與風管風速計算器（矩形／圓形＋累計＋Excel）
  // --------------------------------------------------------------------------
  {
    id: "airflow-velocity-calc",
    title: "空調風量與風管風速計算器",
    category: "calc",
    status: "online",
    actionType: "link",
    url: "./tools/空調風量與風管風速計算器.html",
    openInNewTab: false,
    icon: "gauge",
    description: "支援矩形（W×H）與圓形（ØD）風管風速、相當圓管 De、壓損估算、清單累計與 Excel（.xlsx / .csv）匯入匯出。",
    tags: ["矩形 / 圓形", "清單累計", "Excel 匯入匯出", "靜音風速檢核"],
    keywords: "風量 風速 計算器 速算器 CMH CFM m/s 主風管 支風管 矩形 圓形 圓管 螺旋管 噪音 相當圓管 Excel CSV 壓損"
  },

  // --------------------------------------------------------------------------
  // 3. 【預留擴充卡片】點擊顯示「即將上線」規劃提示
  // --------------------------------------------------------------------------
  {
    id: "chilled-water-pipe-calc",
    title: "冰水管徑與摩擦損失估算表",
    category: "calc",
    status: "upcoming",
    actionType: "upcoming",
    icon: "droplets",
    description: "依冷凍噸（RT）或流量（GPM / LPM）速查黑鐵管／不鏽鋼管建議管徑、流速與單位摩擦水頭損失。",
    tags: ["冷凍噸 RT", "摩擦損失", "管徑選型"],
    keywords: "冰水 水管 管徑 摩擦損失 冷凍噸 GPM LPM 壓損"
  },
  {
    id: "nfb-electrical-load",
    title: "現場用電負載與無熔絲開關（NFB）選型速查",
    category: "site",
    status: "upcoming",
    actionType: "upcoming",
    icon: "zap",
    description: "輸入主機／送風機馬力或 kW、相數與電壓（220V / 380V），快速對照滿載電流、NFB 安培數與建議導線線徑。",
    tags: ["NFB 選型", "線徑對照", "電力負載"],
    keywords: "用電 負載 無熔絲開關 NFB 電流 電壓 220V 380V 配電 線徑 TAB"
  },
  {
    id: "autocad-hvac-lisp",
    title: "AutoCAD 空調動態圖塊與 AutoLISP 指令庫",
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
    category: "site",
    status: "upcoming",
    actionType: "upcoming",
    icon: "clipboard-check",
    description: "手機現場快速填寫出工紀錄、TAB 風量平衡查核點與驗收缺失拍照追蹤清單，支援匯出文字回報。",
    tags: ["施工日誌", "驗收缺失", "TAB 點檢"],
    keywords: "工地 施工日誌 驗收 缺失 點檢 TAB 測試 安全查核"
  },

  // --------------------------------------------------------------------------
  // 4. 【常用外部系統入口】未來可直接替換為公司專屬網址
  // --------------------------------------------------------------------------
  {
    id: "company-google-drive",
    title: "公司雲端硬碟（Google Drive）",
    category: "external",
    status: "online",
    actionType: "link",
    url: "https://drive.google.com/",
    openInNewTab: true,
    icon: "hard-drive",
    description: "快速開啟公司共用圖說、報價單、廠商型錄與專案歸檔資料夾（可於 app.js 修改為指定資料夾連結）。",
    tags: ["雲端圖說", "專案檔案", "外部捷徑"],
    keywords: "雲端硬碟 Google Drive 檔案 圖說 資料夾"
  },
  {
    id: "gov-procurement-portal",
    title: "政府電子採購網（標案查詢）",
    category: "external",
    status: "online",
    actionType: "link",
    url: "https://web.pcc.gov.tw/",
    openInNewTab: true,
    icon: "landmark",
    description: "直達行政院公共工程委員會政府電子採購網，快速查詢最新空調機電招標公告與決標資訊。",
    tags: ["標案系統", "招標公告", "外部捷徑"],
    keywords: "標案 採購網 政府電子採購網 PCC 招標 公共工程"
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
              <span class="block text-[11px] leading-snug mt-0.5 truncate" style="color: var(--ink-muted);">${cat.subtitle}</span>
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
          titleTriggerHtml = `<a class="card-link" href="${safeHref}"${targetAttr}>${escapeHtml(tool.title)}</a>`;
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
   * 5. 即時搜尋框
   * -------------------------------------------------------------------------- */
  function syncClearBtn() {
    if (!btnClearSearch) return;
    if (searchQuery.length > 0) {
      btnClearSearch.classList.remove("hidden");
      btnClearSearch.classList.add("flex");
    } else {
      btnClearSearch.classList.add("hidden");
      btnClearSearch.classList.remove("flex");
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      syncClearBtn();
      renderTools();
    });
  }

  if (btnClearSearch) {
    btnClearSearch.addEventListener("click", () => {
      searchQuery = "";
      searchInput.value = "";
      syncClearBtn();
      renderTools();
      searchInput.focus();
    });
  }

  if (btnResetFilters) {
    btnResetFilters.addEventListener("click", () => {
      activeCategory = "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      syncClearBtn();
      renderCategories();
      renderTools();
    });
  }

  /* --------------------------------------------------------------------------
   * 6. 今日工地備忘快速便籤（LocalStorage 自動儲存）
   * -------------------------------------------------------------------------- */
  const memoTextarea = document.getElementById("memo-textarea");
  const memoStatus = document.getElementById("memo-status");
  const btnClearMemo = document.getElementById("btn-clear-memo");
  const btnCopyMemo = document.getElementById("btn-copy-memo");
  const memoDots = document.querySelectorAll("[data-memo-dot]");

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
      memoStatus.textContent = savedAt ? `已自動儲存於 ${savedAt}` : "自動儲存於本機瀏覽器";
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
      if (memoStatus) memoStatus.textContent = `已自動儲存於 ${now}`;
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
      await navigator.clipboard.writeText(text);
      if (memoStatus) memoStatus.textContent = "✓ 已複製全部備忘內容";
    } catch {
      if (memoStatus) memoStatus.textContent = "瀏覽器未授權剪貼簿，請手動全選複製";
    }
  });

  /* --------------------------------------------------------------------------
   * 7. 初次啟動渲染
   * -------------------------------------------------------------------------- */
  loadMemo();
  renderCategories();
  renderTools();
  refreshIcons();
})();
