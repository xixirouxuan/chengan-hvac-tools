# AGENTS.md — 呈安工程｜空調機電數位工具箱 (chengan-hvac-tools)

- **Stack**: Pure static HTML5 + Tailwind CSS CDN + Vanilla JS + Lucide Icons CDN (`index.html`, `style.css`, `app.js`).
- **Existing Duct Calculator**: `tools/台灣風管鐵皮與保溫計算機_離線版.html` MUST stay untouched unless the user explicitly asks to edit it.
- **Adding Tools**: Put standalone tool HTML files in `tools/` and register them in `TOOLS_DATA` inside `app.js`.
- **Web Standards**: Always consult `.agents/skills/modern-web-guidance` (`npx -y modern-web-guidance@latest search/retrieve`) before modifying HTML/CSS/JS.
- **Deployment**: GitHub Pages from `main` branch root (`/`).
