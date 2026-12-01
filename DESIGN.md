# Design System — Alikhan Atadjanov Memorial (`alikhan-atadjanov.com`)

**Visual World:** *The Pipeline Monograph* — an archival blueprint-cartographic memorial monograph pairing dark navy screening-room surfaces, brushed brass, and Soviet-era cobalt blueprint cartography of Uzbekistan's natural gas network with a warm parchment light mode.

---

## 1. Color Tokens

### Dark Monograph (Default — unified with `/film/en/` & `/film/ru/`)
- **Ground (`--bg`):** `#0B111C`
- **Alternate Band (`--bg-alt`):** `#0E1624`
- **Documentary Screening Band (`--bg-film-band`):** `#0E1726`
- **Elevated Surface (`--bg-elev`):** `#121C2D`
- **Dossier / Data Plate (`--bg-dossier`, `--bg-plate`):** `#101928` / `#101A2B`
- **Blueprint Spine (`--blueprint-dark` → `--blueprint-mid`):** `#0F2344` → `#163361`
- **Primary Text (`--text`):** `#DBD6CC`
- **Display Heading (`--text-heading`):** `#F2EDE4`
- **Muted Metadata (`--text-muted`):** `#A1AAB8`
- **Brushed Brass Accent (`--gold`, `--gold-light`, `--gold-text`):** `#C5A053`, `#E0C585`, `#D9BA74`
- **Cobalt Link & Chart Accent (`--accent`, `--chart-bar`):** `#6A9ED4`, `#3A6DA8`

### Light Parchment (`data-theme="light"`)
- **Ground (`--bg`):** `#FAF6F0`
- **Alternate / Band (`--bg-alt`, `--bg-film-band`):** `#F2ECE1` / `#F3EDE2`
- **Dossier / Plate (`--bg-dossier`, `--bg-plate`):** `#F5EFE4` / `#F4EEE3`
- **Primary Text (`--text`):** `#272932`
- **Display Heading (`--text-heading`):** `#121E33`
- **Muted Metadata (`--text-muted`):** `#565B68`
- **Antique Bronze Accent (`--gold`, `--gold-text`):** `#A78234`, `#7D5E1E`
- **Cobalt Accent (`--accent`, `--chart-bar`):** `#1A4480`

### Archival Museum Matting (Constant Across Themes)
- **Mat Board (`--ivory-mat`):** `#F0E9D8` (warm archival cotton framing every historical family photograph)

---

## 2. Typography

Loaded via Google Fonts with Latin-Extended and Cyrillic subsets (shared with `/film/en/` and `/film/ru/`):
- **Display (`--font-display`):** `Cormorant Garamond`, weights `400–700` + italics. Used for `h1`, section `h2` titles, pull quote, bilingual Cyrillic subtitle, and monumental figures (`font-variant-numeric: lining-nums tabular-nums`).
- **Longform Body (`--font-body`):** `Literata` (optical size), weights `400–600`, `line-height: 1.76`, `max-width: 66ch`.
- **UI, Data & Chronology (`--font-ui`):** `IBM Plex Sans`, weights `400–600`, `font-variant-numeric: tabular-nums` across dates, career spans, chart values, and dossier entries.

---

## 3. Structural Patterns

- **Brand Seal (`favicon.svg` & inline header/footer/dossier crest):** Double-ring circular brushed-brass monogram `"A"`, adapting via `currentColor` between dark brass and light antique bronze.
- **Hero Split-Spine Canvas:** Left 31% cobalt blueprint cartographic spine (inline SVG of Uzbekistan's Gazli–Bukhara–Mubarek–Shurtan–Tashkent trunk gas lines, localized to Cyrillic in Russian), bridged by the warm ivory-matted 1979 desk portrait (`photos/office-1979-desk.jpg`), opposite monumental serif typography, documentary CTAs, right-edge `1938–2023` milestone rail, and a bottom fold strip bridging straight into the embedded documentary theatre.
- **Documentary Screening Room (`#documentary`):** Full-width 16:9 cinema container with EN/RU toggle, direct link to `/film/en/` or `/film/ru/` (*Chapters & synchronized transcript*), one-click shareable link copy, and direct video file link.
- **Archival Reading Room:** Asymmetric two-column layout (`minmax(0, 1fr) 338px`) pairing the narrative chapters, proportional `1960–1995` Career Chronology Ladder, verified Narkhoz SSSR `1960–1975` Uzbek SSR Natural Gas Output SVG chart & 1982 Reach Ledger, Primary Source Dossier strip (Daimler-Benz 1992/1995 & *Za Rulem* 1999), and warm-matted 6-photograph Archival Exhibition with a sticky biographical dossier sidebar.
- **Archival Photography Integrity:** All six family & archival photographs remain unretouched, framed in warm ivory museum mats with below-image placards (never obscuring faces with gradient overlays) and zero hover zoom distortion; clicking any photograph opens a keyboard-navigable lightbox (`←`, `→`, `Esc`).

---

## 4. Accessibility & Multilingual Support

- **5 Interface Languages:** Complete translations for `EN`, `RU`, `UZ`, `FR`, and `ES` via compact top-bar menu, `?lang=` URL query parameter, and `localStorage.lang`, with live synchronization to the documentary player, `/film/en/` vs `/film/ru/` links, and hero blueprint map labels.
- **Interaction & Motion:** Visible brass `:focus-visible` outlines, themed scrollbars & text selection, skip-to-content link, `44px` touch targets, and full `prefers-reduced-motion` support.
