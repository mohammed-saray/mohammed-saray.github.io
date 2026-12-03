# Personal Site Redesign Spec (`redesign/cards`)

- **Repository:** `mohammed-saray/mohammed-saray.github.io`
- **Target branch:** `redesign/cards` (branched from `main`; never merge or publish without explicit approval)
- **Preview mock:** `docs/redesign-preview.html` (on `redesign/cards`)
- **Implementer:** Codex (pure static HTML + CSS + vanilla JS; zero frameworks, zero build step, zero paid APIs)
- **Untouched files:** `google564a4fcdfe0669bf.html`, `googlecca4bc27645ca7e1.html`, `robots.txt`, `sitemap.xml`, `og.png`, `assets/shots/*.webp`

---

## 1. Design Goals & Information Architecture

1. **Cleaner visual hierarchy & ~60% less visible copy:** Eliminate repetitive paragraphs, remove the bulky hero side-box, drop `.sec-desc` sub-paragraphs from section headers, and keep every blurb to a single scannable line.
2. **Progressive-disclosure projects (hidden by default):** Zero project cards are rendered open on initial page load. Visitors see compact category launchers first, expand a category drawer on click, and open full project details inside a native `<dialog>` modal.
3. **Logical section order (`hero > about > skills > projects > contact`):**
   - Split `.stack-list` out of `#about` into its own `#skills` section.
   - Fold `#featured` (`ReelVet` + 3 live apps) into `#projects` as the first category launcher (`Featured · 04`), keeping an anchor alias (`id="featured"` inside `#projects`) so existing `#featured` links never break.
4. **English first, Arabic second (`setLang` preserved):** Keep `<html lang="en" dir="ltr" data-theme="dark">`, paired `<span data-l="en">` / `<span data-l="ar">` nodes, pre-paint language/theme script, and full RTL parity via CSS logical properties.

### Header & Section Spine

| Order | Landmark / ID | Nav Label (EN / AR) | Purpose |
| :--- | :--- | :--- | :--- |
| 0 | `header#site-header` | Brand + `About · Skills · Projects · Contact` + `عربي/EN` + Theme | Sticky hairline glass bar (`64px` mobile, `68px` desktop) |
| 1 | `section#hero` | — | 1-line display statement, 1-sentence lead (≤ 14 words), 2 CTAs, inline stat strip |
| 2 | `section#about` | `About` / `عنّي` | Eyebrow + short `h2` + 2 concise sentences (≤ 32 words total) |
| 3 | `section#skills` | `Skills` / `المهارات` | 5 compact capability tiles (`Claude Code`, `MCP`, `Python · JS`, `Codex · Gemini`, `Content`) |
| 4 | `section#projects` | `Projects` / `المشاريع` | 4 category launcher cards; cards drawer `[hidden]` by default; `<dialog id="project-modal">` for card detail |
| 5 | `section#contact` + `footer` | `Contact` / `تواصل` | Short headline + 4 compact channel pills (`Instagram`, `GitHub`, `YouTube`, `Facebook`) + minimal 1-line footer |

---

## 2. Layout & Spacing Scale

- **Container (`.wrap`):** `--max: 1080px` (tightened from `1220px` for calmer editorial measure), `--gutter: clamp(18px, 4.5vw, 48px)`.
- **Vertical section rhythm:**
  - `--sec-py: clamp(52px, 7vw, 88px)` (whole collapsed page fits in ~2.3 desktop viewports).
  - Top-bordered sections (`border-top: 1px solid var(--border)`) for `#about`, `#skills`, `#projects`, `#contact`.
- **8pt spacing tokens:**
  - `--s-1: 4px`, `--s-2: 8px`, `--s-3: 12px`, `--s-4: 16px`, `--s-5: 24px`, `--s-6: 32px`, `--s-7: 48px`.
- **Radii & motion:**
  - `--radius-sm: 10px`, `--radius-md: 14px`, `--radius-lg: 20px`
  - `--ease: cubic-bezier(0.22, 1, 0.36, 1)` (`180ms` hover/focus, `240ms` drawer/modal; `0ms` under `prefers-reduced-motion: reduce`).

---

## 3. Typography

Keep existing Google Fonts (`Instrument Serif`, `IBM Plex Sans Arabic`, `JetBrains Mono`) — zero new font requests.

| Role | EN (`html[lang="en"]`) | AR (`html[lang="ar"]`) | Size / Line-height |
| :--- | :--- | :--- | :--- |
| Hero `h1` | `Instrument Serif`, `-0.02em`, weight `400` | `IBM Plex Sans Arabic`, `0`, weight `700` | `clamp(2.35rem, 5.2vw, 4rem)` / `1.06` (EN), `1.22` (AR) |
| Section `h2` | `Instrument Serif`, `-0.015em`, weight `400` | `IBM Plex Sans Arabic`, `0`, weight `700` | `clamp(1.65rem, 3vw, 2.35rem)` / `1.14` (EN), `1.28` (AR) |
| Card / Tile `h3` | `IBM Plex Sans Arabic`, weight `600` | `IBM Plex Sans Arabic`, weight `600` | `1.05rem` (`16.8px`) / `1.35` |
| Body / Summary | `IBM Plex Sans Arabic`, weight `400` | `IBM Plex Sans Arabic`, weight `400` | `0.975rem` (`15.6px`) / `1.65`, max-measure `58ch` |
| Eyebrow / Meta | `JetBrains Mono`, `0.06em` uppercase | `IBM Plex Sans Arabic`, `0` (never mono/tracked) | `0.78rem` (`12.5px`, never `< 12px`) / `1.4` |

**Strict Arabic rules:** Never apply `letter-spacing`, `text-transform: uppercase`, italic synthesis, or `--mono` to Arabic strings; wrap Latin tokens inside Arabic copy (e.g. `Claude Code`, `MCP`, `01`) in `.latin-mono` with `dir="ltr"`.

---

## 4. Color Tokens (Refined Editorial Dark & Warm Paper Light)

Keep dark as default (`data-theme="dark"`) and preserve `#theme-toggle`. Restrain `--accent` strictly to active states, primary CTA, and focus rings.

| Token | Dark (`:root`) | Light (`:root[data-theme="light"]`) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | `#0a0a0c` | `#f6f3ec` | Page canvas |
| `--bg-elev` | `#111115` | `#fcfaf6` | Elevated drawer / modal surface |
| `--bg-card` | `#15151a` | `#ffffff` | Launcher tiles, skill tiles, compact cards |
| `--bg-card-hover` | `#1b1b22` | `#f9f6ef` | Hover / active surface |
| `--ink` | `#f4f1ea` | `#161513` | Primary text & headings (≥ 14:1 contrast) |
| `--ink-2` | `#a9a59b` | `#524e47` | Secondary copy (≥ 7:1 contrast) |
| `--ink-3` | `#7d7970` | `#6f6a61` | Muted meta / indices (≥ 4.6:1 contrast) |
| `--border` | `rgba(244, 241, 234, 0.08)` | `rgba(22, 21, 19, 0.09)` | Default 1px hairline |
| `--border-strong` | `rgba(244, 241, 234, 0.18)` | `rgba(22, 21, 19, 0.20)` | Hover / active border |
| `--accent` | `#ff6b35` | `#c84312` | Primary CTA, active category indicator, `:focus-visible` |
| `--accent-soft` | `rgba(255, 107, 53, 0.12)` | `rgba(200, 67, 18, 0.10)` | Active badge/chip background |
| `--accent-border` | `rgba(255, 107, 53, 0.38)` | `rgba(200, 67, 18, 0.34)` | Active tile border |

---

## 5. Section-by-Section Content & UI Spec

### 5.1 Hero (`#hero`)
- **Single-column focused composition** (start-aligned; max-width `720px`) replacing the 2-column `.hero-aside` box.
- **Elements:**
  1. Kicker: `AI Developer · Open Source` / `مطوّر ذكاء اصطناعي · مفتوح المصدر`
  2. `h1#hero-title`: `"Tools that make AI cheaper and clearer."` / `"أدوات تجعل الذكاء الاصطناعي أوفر وأوضح."`
  3. `.hero-lead`: `"15 open-source CLIs, agent skills, and interactive web apps."` / `"١٥ أداة مفتوحة المصدر بين طرفية ومهارات وكلاء وتطبيقات تفاعلية."`
  4. `.hero-actions`: Primary button `Explore projects` (`#projects`) + ghost button `GitHub` (`https://github.com/mohammed-saray`).
  5. `.hero-stats` (compact horizontal strip): `15 Open-source tools` · `10 Quota CLIs` · `03 Live apps` · `EN / AR`.

### 5.2 About (`#about`)
- Asymmetric 2-column row on `>= 860px` (`0.38fr 0.62fr`): start column has `.sec-eyebrow` + `h2` (`"Built from daily work"` / `"أدوات من واقع الشغل"`); end column has **one short paragraph** (2 sentences max: lean developer utilities keeping token budgets predictable, rate limits transparent, and multi-agent workflows smooth, paired with bilingual content).

### 5.3 Skills (`#skills`)
- Header: `.sec-eyebrow` (`Skills` / `المهارات`) + `h2` (`"Core stack"` / `"المجالات الأساسية"`).
- **5-tile responsive grid** (`grid-template-columns: repeat(auto-fit, minmax(185px, 1fr))`, `gap: 12px`):
  1. `Claude Code` — `Skills · Plugins · Hooks`
  2. `MCP` — `Servers · Token audits`
  3. `Python · JS` — `CLIs · Zero-dep libraries`
  4. `Codex · Gemini` — `Multi-model handoffs`
  5. `Content` / `المحتوى` — `Reels · Motion · Labs`

### 5.4 Projects (`#projects`) — Hidden-by-Default Interaction Model
Preserves all 15 projects in `PROJECTS` (`app.js`) while removing upfront visual overload. Include anchor alias `<span id="featured" hidden></span>` inside `#projects`.

#### Layer 1: Category Launcher Grid (Visible on Load)
4 interactive `<button class="cat-launcher" type="button" data-cat="..." aria-expanded="false" aria-controls="projects-drawer">` tiles in a `2×2` grid on `>= 640px` (`1-col` on mobile):
1. `featured` — **Featured & Live Apps** / **المختارة والتطبيقات الحية** (`04` — `ReelVet`, `Khatwa`, `AI Reset Clock`, `PIC18 Simulator`)
2. `limits` — **Quota & Token Tools** / **أدوات الحصص والتوكنز** (`10`)
3. `skills` — **Agent Skills & Prompts** / **مهارات الوكلاء والبرومبت** (`03`)
4. `all` — **All Open-Source Projects** / **كل المشاريع مفتوحة المصدر** (`15`)

#### Layer 2: Expandable Compact Card Drawer (`#projects-drawer[hidden]`)
- **Default state (`hidden`):** Completely collapsed on initial load (`#projects-drawer[hidden] { display: none !important; }`). Zero project cards visible on load.
- **Expanded state:**
  - Clicking an inactive `.cat-launcher` sets `aria-expanded="true"` (`false` on siblings), renders matching `.project-compact` buttons, removes `hidden` from `#projects-drawer`, and updates `#filter-status` (`aria-live="polite"`).
  - Clicking the **already-active** `.cat-launcher` OR `#close-drawer` (`Hide cards` / `إخفاء البطاقات`) collapses `#projects-drawer` back to `hidden` and resets `aria-expanded="false"`.
- **Compact Card anatomy (`.project-compact`):** Button (`type="button"`, `min-height: 70px`, `padding: 14px 16px`, `3-col` at `>= 960px`, `2-col` at `>= 600px`, `1-col` on mobile) showing `.card-index` (`01`–`15`), `.card-kind`, `<h3 class="card-title">`, and `.dir-arrow` (`↗`) — **no paragraph copy, no thumbnails, no multi-button rows inside the grid**.

#### Layer 3: Project Detail Modal (`<dialog id="project-modal">`)
- Triggered on `.project-compact` click via `dialog.showModal()`.
- **Modal anatomy** (`max-width: 540px`, `width: calc(100% - 32px)`, `border-radius: var(--radius-lg)`, backdrop `rgba(0, 0, 0, 0.68)` + `backdrop-filter: blur(6px)`):
  1. Top bar: `.card-index` + `.card-kind` + `#modal-close` (`44×44px`, `aria-label="Close" / "إغلاق"`).
  2. Media frame (`16:9`): `project.shot` (`assets/shots/*.webp`, lazy) or `renderArt(project.art)`.
  3. `<h3 id="modal-title">` + 1-sentence `<p id="modal-desc">`.
  4. Optional command box (`#modal-code`, rendered **only** for `reelvet`): preserves Claude Code `/plugin` snippet and `#copy-reelvet`.
  5. Footer actions: Primary CTA (`Open live app` or `View on GitHub`, `min-height: 44px`) + optional secondary link (`GitHub` or `Arabic guide`).
- **Dismissal & focus:** Closes on `#modal-close`, `Esc`, or backdrop click (`event.target === dialog`), restoring focus to the triggering `.project-compact` button.

### 5.5 Contact (`#contact`) & Footer
- Compact header (`"Have a tool in mind? Say hello."` / `"عندك فكرة أداة؟ تواصل معي."`) + 4 pill cards (`Instagram`, `GitHub`, `YouTube`, `Facebook`) + 1-line `.site-footer`.

---

## 6. Interactive States Matrix

| Component | Default | Hover (`@media (hover: hover)`) | Active / Expanded | `:focus-visible` |
| :--- | :--- | :--- | :--- | :--- |
| `.cat-launcher` | `--bg-card`, `--border`, `aria-expanded="false"` | `--bg-card-hover`, `--border-strong`, `translateY(-1px)` | `--accent-soft` tint, `--accent-border`, `aria-expanded="true"` | `2px solid var(--accent)`, `outline-offset: 2px` |
| `#projects-drawer` | `hidden` (`display: none`) | — | Visible panel (`--bg-elev`, `1px solid var(--border-strong)`, `220ms` fade+slide) | — |
| `.project-compact` | `--bg-card`, `--border`, title + badge only | `--bg-card-hover`, `--border-strong` | Opens `dialog#project-modal` | `2px solid var(--accent)`, `outline-offset: 2px` |
| `dialog#project-modal` | Closed | — | Centered sheet (desktop) / bottom sheet (`<= 639px`) | Native focus trap; `Esc` closes & restores trigger focus |

---

## 7. Mobile & Responsive Behavior (`320px` – `1440px+`)

- **Zero horizontal overflow** at `320px`, `375px`, `768px`, and `1440px` in both `ltr` (`en`) and `rtl` (`ar`).
- **Tap targets:** Every interactive control (`#menu-toggle`, `#lang-toggle`, `#theme-toggle`, `.cat-launcher`, `#close-drawer`, `.project-compact`, `#modal-close`, modal CTAs, `.social-card`) `>= 44×44px`.
- **Minimum font size:** `>= 12px` across all labels, badges, and meta text.
- **Mobile navigation (`< 860px`):** Keep `#menu-toggle` disclosure dropdown (`About`, `Skills`, `Projects`, `Contact`), closing on link click, `Esc`, and outside click.
- **Mobile modal (`< 640px`):** Bottom-sheet alignment (`margin: auto 0 0 0`, `width: 100%`, `max-height: 88dvh`, rounded top corners `20px 20px 0 0`, internal `overflow-y: auto`).
- **Remove `#show-projects` mobile cap:** Obsolete now that `#projects-drawer` is hidden by default and cards are compact.

---

## 8. Minimal `app.js` Adaptation Notes for Codex

Do **not** rewrite `app.js` from scratch or alter `setLang` architecture:
1. Keep `PROJECTS` (add `'featured'` category to `reelvet`, `khatwa`, `ai-reset-clock`, `pic18-simulator`), `renderArt()`, `setLang()`, `syncImageAlts()`, theme toggle, and mobile menu logic.
2. Replace always-open `buildCard()` + `#show-projects` with `buildCompactCard()`, `.cat-launcher` drawer toggle, and `openProjectModal(projectId, triggerEl)` using paired `<span data-l="en">` / `<span data-l="ar">` spans.
3. Auto-expand the `featured` drawer if `location.hash === '#featured'`.
