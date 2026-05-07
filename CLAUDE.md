# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server (auto-picks available port starting at 5173)
npm run build      # Production build → dist/
npm run preview    # Preview production build
npm run lint       # ESLint check
```

No test suite is configured.

## Architecture

Single-page React 19 app (Vite) — a hotel/lodge landing page for **Shree Savariya Seth Lodge**, Pratapgarh, UP. Styled to match the Zostel aesthetic: dark/light theme, EN/Hindi language toggle, no routing (pure anchor-scroll).

### Global state — two context providers (wrap entire app)

| Context | File | Persisted to |
|---|---|---|
| `ThemeContext` | `src/contexts/ThemeContext.jsx` | `localStorage` key `ss-theme` (default: `dark`) |
| `LangContext` | `src/contexts/LangContext.jsx` | `localStorage` key `ss-lang` (default: `en`) |

`LangContext` exposes `{ lang, toggle, t }`. The `t(key)` helper looks up `src/translations.js` which holds all copy in both `en` and `hi`. Components may use `t('key')` OR inline ternaries (`lang === 'en' ? '...' : '...'`) — both patterns exist.

### Theme system

CSS variables are declared on `:root[data-theme='light']` and `:root[data-theme='dark']` in `src/index.css`. `ThemeContext` sets the attribute on `document.documentElement`. Every component uses these variables (never hard-coded colours except `#E05A4A` primary red and the maroon promo banner `#7b1e3a`).

### Component structure

Each component is co-located with its CSS file in `src/components/`. Component order in `App.jsx` matches page scroll order:

`Navbar → Hero → About → KnowBefore → SelectRoom → Amenities → Location → Contact → CancellationPolicy → PropertyPolicy → Footer`

- **Navbar** — two-row sticky header: Row 1 (logo + search + controls), Row 2 (nav links + lang toggle). Promo banner rendered below navbar but outside sticky container. Section anchors: `#hero`, `#select-room`, `#amenities`, `#location`, `#cancellation`.
- **Hero** — Caveat (cursive) font for property title, 3-column photo grid (large left · tall center · 2-stacked right) matching Zostel layout.
- **SelectRoom** — primary booking CTA; anchor `#select-room`.

### Fonts

Loaded in `index.html` via Google Fonts:
- `Plus Jakarta Sans` — UI font (all weights 400–800)
- `Caveat` — hero title only (weights 700, 800)

### Images

All property images are Unsplash URLs (no local assets). Replace with actual lodge photos by swapping the `IMAGES` array in `Hero.jsx`.
