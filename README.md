# Naengsu Studio · Micro Web Tool 03 — 2027 Weekly Timeblock & Meeting 3-Line Summary (A4 PDF)

**Live:** https://aniag8043-debug.github.io/weekly-timeblock/ (GitHub Pages — verified 2026-12-22)
**Hub:** https://aniag8043-debug.github.io/ (untouched by this deploy — separate repository)
**Repo:** `aniag8043-debug/weekly-timeblock` (public, standalone — the hub repo is not modified)

A zero-cost, zero-server micro web tool: everything is client-side JavaScript (no API keys, no accounts, no cookies, no analytics, no network calls after the page loads). English + Korean live toggle (EN · 한) with automatic browser-language detection and `?lang=ko` / `?lang=en` override.

## What's inside

### Mode 1 — Weekly timeblock
- **Week** — week of (Monday) date picker, `This week` jump, and a **Mon – Fri** / **Mon – Sun** switch
- **08:00 – 20:00** time grid (13 one-hour rows) with editable cells for every day
- **Block types** — Focus (theme accent) · Meeting (violet) · Admin (gold) · Erase. Pick a type, click the strip on the left of a cell (or a blank cell) to paint it and type; click a coloured cell to edit its text
- **Top 3 priorities** with done checkboxes on the sheet
- **Theme colour** — Sage (default) · Navy · Rose · Charcoal
- **One-line note** for the week, `Fill example` (language-aware sample) and `Reset` (asks for confirmation)
- Live stats: Focus h · Meeting h · Blocks

### Mode 2 — Meeting 3-line summary
- **Meeting name**, **date** (with `Today`), **attendees**
- **Decisions — 3 lines** (three text areas)
- **Action items** table — Action · Owner · Due date; 3 rows by default, add up to 6, remove down to 1
- **Notes / next step**
- **Copy summary** → formatted plain text for email / chat (Clipboard API with `execCommand` fallback)
- Live stats: Decisions n/3 · Actions · Owners

### A4 print / PDF for both sheets
- The paper sheet on the right updates as you type.
- **Print / Save as PDF** → `window.print()` with `@media print` that hides the site chrome and lays the current sheet out on exactly **one A4 portrait page** (`@page { size: A4 portrait; margin: 9mm; }`, `print-color-adjust: exact` so block colours print).
- Autosaves to `localStorage` on every change (with a `Saved · HH:MM` indicator).

### Export — 100% in-browser
- **JSON** — full state (`tasks`, `cells`, `note`, `meeting`, dates, theme, mode)
- **CSV** — depends on the active mode:
  - Timeblock: `Time × days` grid (`[Focus] text`), then the 3 priorities and the note
  - Meeting: title, date, attendees, decisions 1–3, `Action / Owner / Due` table, notes
- Both use `Blob` + `URL.createObjectURL` — no server, no upload. UTF-8 BOM so Excel opens Korean text correctly.

### Monetisation & traffic
- **AdSense slots reserved (3, hidden while empty):** `#ad-slot-top` (after hero), `#ad-slot-side` (below the side cards), `#ad-slot-inline` (before resources). `.ad-slot:empty { display: none; }` — paste a responsive AdSense unit inside the div and it appears without touching the layout. No AdSense script is loaded yet (0원 지출).
- **Every outbound link carries `utm_source=webtool3&utm_medium=organic`** (YouTube channel link excluded).
- **Live products only:**
  - Free: Notion Korean Lite (`2027-1-OS-AI-3-Lite-…`), Gumroad Free Starter Kit ($0+), Micro tool 01 (`prompt-builder`), Micro tool 02 (`habit-tracker`)
  - Gumroad, 50% off with `LAUNCH50` (code attached to every link): All-in-One Master Bundle ($39 → **$19.50**) · Minimalist Planner ($9 → **$4.50**) · 30 AI Prompts ($7 → **$3.50**) · Second Brain & Life OS ($12 → **$6.00**) · Executive AI Prompt Bible ($15 → **$7.50**) · New Year & Spring Pack ($9 → **$4.50**) · 4K Wallpaper & Backdrop Pack ($7 → **$3.50**) · store link
  - Amazon (live 2): Executive AI Prompt Bible — Kindle $7.99 (`B0HX4DQXVJ`) · 2027 Minimalist Daily & Weekly Planner — Paperback $14.99 (`B0HX4LBDPH`)
  - Etsy (Share & Save link `https://naengsustudio.etsy.com/` — the Share & Save host only — no `www.` Etsy links): 2027 Minimalist Daily and Weekly Planner $8.90 (listing `4645923815`) · 4K Wallpaper & Presentation Backdrop Pack $9.90 (listing `4646134358`) · 2027 New Year & Spring Digital Stickers 18 PNG $4.90 (listing `4646145510`) · shop
  - Hub: https://aniag8043-debug.github.io/
  - **The paid Korean Notion product URL appears 0 times** — enforced by the publish script (it refuses to publish if the product page id fragment shows up in any file), together with any `www.` Etsy link.
- Done-CTA ribbon after the builder + full resources section + footer AI disclosure.

## Files

```
index.html                  single page (inline CSS, local fonts, semantic landmarks; loads app.js?v=2)
app.js                      all logic + EN/KO dictionary + sample data (no dependencies)
assets/favicon.svg          brand mark (same as the hub)
assets/og-image-1200x630.jpg  social preview (built by build_og.py)
assets/cover-*.jpg          seven product covers (800×450, copied from the hub assets)
assets/fonts/*.ttf          EB Garamond, Inter, JetBrains Mono (SIL OFL)
README.md                   this file
publish_weekly_timeblock.py creates the standalone repo, uploads, enables Pages, verifies live (local only)
build_og.py                 regenerates the OG image (local only)
screenshots/                desktop + mobile + print QA captures (local only)
```

## Storage keys & privacy

- `naengsu-wt-03-planner-v1` — language, theme, mode, week start, days, brush, tasks, cells, note, meeting (title, date, attendees, decisions, actions, notes)
- Nothing is sent to a server. Clearing site data removes everything.

## QA record (2026-12-22, KST)

- **Deployed from:** `aniag8043-debug/weekly-timeblock` (public, standalone repo — the root hub repo `aniag8043-debug.github.io` was never touched; hub HEAD stayed `ae6977f58c`).
  Commits: `3a55e4d197` seed (README via Contents API) → `4527d93f47` first publish → `274c51ce61` distinct Korean heading, 7-day print type size, roomier meeting sheet, `app.js?v=2` → this README QA commit.
- **GitHub Pages:** status `built`, HTTPS enforced, source `main` / root; `http://` → 301 → `https://`; live page (96,811 B), `app.js?v=2`, OG image, favicon, covers, fonts and README all HTTP 200; hub 200. Repo topics 10, description/homepage set.
- **Behaviour tested live (browser, 1920×945):** Fill example in KO/EN (18 focus h · 7 meeting h · 31 blocks) · Mon–Fri ↔ Mon–Sun (5 ↔ 7 day columns, range label) · themes Sage → Navy (accent + focus blocks recolour) · mode tab switch Block ↔ Meeting with per-mode controls, sheets, stats and help card · paint a block with the Meeting brush on a blank cell → stats 7 → 8 meeting h, 31 → 32 blocks, input focused → typed "테스트 회의" → saved · Erase brush on the cell → text cleared, stats back to 7 / 31 · priority checkbox 0/3 → 1/3 on the sheet · meeting fields (title, date, attendees, decisions, owner/due rows) update the sheet live · add/remove action rows (3 / 6 counter) · Copy summary → toast "요약을 클립보드에 복사했습니다." (Clipboard API; clipboard read-back is permission-blocked in this browser) · Reset → confirm dialog (KO copy) → sheet cleared, stats 0 → toast "시트를 비웠습니다." · localStorage state survived reload (lang, theme, mode, days, tasks, cells, note, meeting).
- **Exports:** `Export JSON` → `2027-meeting-summary-2026-12-22.json` (4,002 B, full state) and block `2027-weekly-timeblock-2026-12-21.csv` (1,238 B, UTF-8 BOM, 7 day columns, `[Focus] …` cells, priorities + note) verified; meeting CSV (`2027-meeting-summary-2026-12-22.csv`, 636 B) verified (decisions 1–3, Action/owner/due, notes).
- **Print / Save as PDF** (real `window.print()` → PDF in downloads): block KO 5-day sage, block EN 7-day navy, meeting KO sage, meeting EN — each exactly **1 page at 594.96 × 841.92 pt (A4 portrait)**; rendered previews inspected (`wt-print-*.png`).
- **Layout checks:** no horizontal page overflow at 1920 or 390 px; on phones the timeblock grid scrolls inside `.tb-scroll` (390 px iframe wrapper, 375 px client width, scroll width 375); mobile top/builder/sheet/resources captures inspected. Mobile captures used a temporary 390 px same-origin iframe wrapper injected into the live page and then removed — no wrapper file was ever published.
- **Link audit (DOM):** 43 links; 30 external `https://` (0 non-HTTPS); every external link except the YouTube channel carries `utm_source=webtool3&utm_medium=organic` (37 occurrences in the HTML); 28 `LAUNCH50` mentions. Etsy: 10 links, all `naengsustudio.etsy.com` (planner `4645923815`, 4K wallpaper `4646134358`, stickers `4646145510`, shop ×3) — live `www.` Etsy links 0. **The paid Korean Notion product page id fragment appears 0 times** in live HTML/JS/README (enforced by the publish script, which also blocks any `www.` Etsy link). 7 images, 2 scripts (JSON-LD + app.js), 0 third-party requests; ad slots `#ad-slot-top`, `#ad-slot-side`, `#ad-slot-inline` empty and hidden.
- **Screenshots (`screenshots/`, local only):**
  - Desktop: `wt-desktop-top-ko.png` · `wt-desktop-builder-ko-filled.png` · `wt-desktop-block-ko-filled.png` · `wt-desktop-block-7day-navy-ko.png` · `wt-desktop-block-7day-navy-en.png` · `wt-desktop-meet-ko-filled.png`
  - Mobile (390×945): `wt-mobile-top-ko.png` · `wt-mobile-builder-ko.png` · `wt-mobile-sheet-ko.png` · `wt-mobile-resources-ko.png`
  - Print: `wt-print-block-ko-5day.pdf/.png` · `wt-print-block-en-7day.pdf/.png` · `wt-print-meet-ko.pdf/.png` · `wt-print-meet-en.pdf/.png`
  - OG: `assets/og-image-1200x630.jpg` (built by build_og.py; `read_file` inspected)

## Deploy

Served by GitHub Pages from the `main` branch (root) of `aniag8043-debug/weekly-timeblock`.

```bash
cd projects/zero-base-income/webtool-weekly-timeblock
python3 publish_weekly_timeblock.py        # reads $GITHUB_NAENGSUSTUDIO_PAT from the vault
```

The script creates the repo if missing, pushes changed blobs through the Git Data API, enables Pages, sets topics, waits for `built`, and verifies HTTP 200 on the live URL and its assets. It refuses to publish if the paid Korean Notion product page id fragment or a `www.` Etsy link appears in any file.

## AI disclosure

This tool's code, copy and design were drafted and edited with the help of an AI assistant (Pickle AI assistant), and directed and reviewed by the publisher. The footer of the page states this as well.

## License

Site copy, code and artwork © 2026 Naengsu Studio. Bundled fonts are licensed under the SIL Open Font License.
