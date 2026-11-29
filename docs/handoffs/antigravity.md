# Handoff: Portfolio Redesign (`redesign` branch)

- **Agent:** Antigravity
- **Repo:** `mohammed-saray/mohammed-saray.github.io`
- **Branch:** `redesign` (not merged to `main`)
- **Date:** 2026-11-28

## What Changed

1. **Full Redesign From Scratch (Static HTML/CSS/JS, No Build Step)**
   - Split cleanly into `index.html`, `styles.css`, and `app.js` with zero third-party JS CDN dependencies (removed GSAP and Lenis for faster mobile load).
   - **Mobile-first** layout tuned for visitors arriving from Instagram bio (`@m7.ai.g`).
   - **Arabic RTL by default** (`lang="ar" dir="rtl"`) with instant **English LTR toggle** (`EN` / `عربي`), persisted in `localStorage` and supporting `?lang=ar|en`.
   - **Dark by default** (`#0b0b0d` obsidian) with a **light theme toggle** (`#f5f2ea` warm archival paper), applied before first paint to prevent flash.
   - **Single accent color** (`#ff6b35` dark / `#c84312` light); removed the old 4 color-palette dots (`swatches`), palette CSS rules, and unused `bg-circuit.webp`.
   - Enforced zero `letter-spacing` and zero `monospace` font on all Arabic text (monospace restricted strictly to Latin code/slugs/numeric counters).

2. **CODE ZERO Removed & Real Numbers Recounted**
   - Removed all CODE ZERO sections, links, specs, and README entries. Verified zero `code-zero` / `CODE ZERO` strings remain in any file.
   - Kept all real bio text, real stack items, real GitHub/Instagram/YouTube/Facebook links, and all **15** remaining real open-source projects (no invented projects, metrics, clients, or testimonials):
     - **15** open-source projects total (`1` flagship skill + `10` AI limits tools + `4` interactive labs & workflow repos)
     - **10** AI usage-limit tools (`burnrate`, `context-diet`, `mcp-token-audit`, `ai-handoff`, `ai-error-decoder`, `ratelimit-retry`, `logslim`, `chunkwise`, `chat-export-md`, `AI Reset Clock`)
     - **3** live interactive web apps (`خُطوة · Khatwa`, `AI Reset Clock`, `PIC18 Simulator`)

3. **Sections & Interactive Features**
   - **Hero:** Editorial typography, bio, mobile-first primary CTAs (`Explore projects`, `GitHub`, `@m7.ai.g`), and toolkit snapshot (`15`, `10`, `03`, `AR / EN`).
   - **Featured:** Flagship **ReelVet** split card (3 steps, bespoke SVG pipeline art, copy-to-clipboard Claude Code install commands, GitHub + Arabic guide links) plus a 3-card strip for the live interactive web apps with real screenshots.
   - **Filterable Project Grid:** All 15 projects with accessible category filters (`All 15`, `AI Limits 10`, `Live Demos 3`, `Skills & Workflows 3`) and `aria-live="polite"` status text.
   - **Visual for Every Project (15/15):**
     - Real optimized WebP screenshots captured from the live demos (`assets/shots/khatwa.webp` 30 KB, `assets/shots/ai-reset-clock.webp` 31 KB, `assets/shots/pic18-simulator.webp` 39 KB).
     - 12 original, theme-adaptive inline SVG technical artworks tailored to each CLI/library/skill project.
   - **About & Contact:** Real bio + stack ledger + 4 large thumb-friendly social/contact cards (Instagram, GitHub, YouTube, Facebook) preserving exact URLs and channel descriptions.

4. **SEO, Metadata & Assets**
   - Preserved `google564a4fcdfe0669bf.html`, `robots.txt`, and `sitemap.xml` (updated `<lastmod>` to `2026-11-28`).
   - Updated `<meta>`, Open Graph, Twitter Card, JSON-LD `Person` schema, and inline SVG favicon.
   - Regenerated `og.png` (1200x630, 154 KB) to match the new dark obsidian + single vermilion accent design and updated domain (`mohammed-saray.github.io`, replacing the old `mohammed2345353.github.io` and 4 color dots).
   - Updated `README.md` to remove CODE ZERO and include `خُطوة · Khatwa`.

## Verification Results

Tested locally via headless Google Chrome + Playwright at **375x812** (mobile) and **1440x900** (desktop):
- Default state verified: `lang="ar"`, `dir="rtl"`, `data-theme="dark"`.
- Language toggle (`AR RTL ↔ EN LTR`) and theme toggle (`dark ↔ light`) verified on both viewports.
- Horizontal overflow check: `0px` overflow at 375px and 1440px in both AR dark and EN light.
- Filter counts verified: `All = 15`, `AI Limits = 10`, `Live Demos = 3`, `Skills & Workflows = 3`.
- Visual check: all 15 project cards render either a loaded WebP screenshot (`naturalWidth > 0`) or a non-zero SVG visual; all screenshots visually inspected.
- Arabic typography audit: zero visible Arabic text nodes with non-zero `letter-spacing` or `monospace` font.
- Keyboard Tab focus and `prefers-reduced-motion: reduce` verified (`0` hidden reveal elements).
- Zero console errors, zero uncaught page errors, zero failed local asset requests.

## Unfinished / Not Verified

- **Real mobile hardware testing:** Tested in headless Chromium at 375px, not on physical iOS Safari or Android Chrome (including iOS Safari clipboard copy UX and Instagram in-app browser viewport height).
- **External social links live-click check:** Social profile links (Instagram, YouTube, Facebook) were preserved verbatim from the original `index.html` and verified visually in HTML, not end-to-end browsed through social login walls.
- **GitHub Pages live deploy & OG card preview:** Not yet merged to `main`, so live `https://mohammed-saray.github.io/` and social-share OG scrapers (Twitter/Meta/WhatsApp) have not been tested against the new branch yet.
- **Merge decision:** Branch `redesign` is pushed to `origin/redesign` and ready for review/merge to `main`.
