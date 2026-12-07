# KitaranKasih — Desktop Command Centre Design

**Date:** 2026-12-07  
**Status:** Approved by owner

## Intent & Why

KitaranKasih currently renders inside a `max-w-md` mobile viewport frame on desktop.
The owner wants a proper desktop-first "command centre" experience — all key information
visible at once without navigating — before adapting mobile.

## Goals

- Persistent 3-column layout on desktop (≥ 1024px): dark sidebar + main content + right panel
- All key info visible at once: phase status, checklist, mini calendar, today's log, partner notes
- Same screen components (DashboardScreen, CalendarScreen, etc.) reused — zero duplication
- Mobile path (< 1024px) remains completely unchanged

## Non-Goals

- Redesigning individual screen components for desktop (phase 2)
- Push notifications, cloud sync, PWA (separate features)
- Removing mobile bottom nav padding from screen components (acceptable whitespace for v1)

## Approach Chosen: Dual Shell (Approach A)

`App.tsx` detects viewport via `useBreakpoint` hook. On desktop it renders `DesktopShell`;
on mobile it renders the existing `ViewportFrame` + `BottomNav` path unchanged.

## Desktop Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ [Sidebar 220px fixed] │ [TopBar 56px, cols 2-3]                 │
│                       ├─────────────────────────┬───────────────┤
│  Logo + Nav items     │ Main content area        │ Right panel   │
│  Couple footer        │ (active screen)          │ 300px fixed   │
│                       │ overflow-y: auto         │ overflow-y:   │
│                       │                          │ auto          │
└───────────────────────┴──────────────────────────┴───────────────┘
```

Grid: `grid-template-columns: 220px 1fr 300px; grid-template-rows: 56px 1fr; height: 100vh`

## Sidebar

- Background: `#1A0D08` (deep warm dark)
- Nav sections: Utama (Hari Ini, Kalendar, Graf Gejala), Sokongan (Panduan, Pasangan), Analitik (Ringkasan, Perbandingan), bottom: Tetapan
- No "Lagi" bottom sheet on desktop — all items directly in sidebar
- Active indicator: left border `#9E324E` + subtle maroon bg tint
- Footer: couple card (avatar + wifeName & husbandName + cycle count)

## TopBar

- Height: 56px; background: `#FAF8F5`
- Left: date string + screen title (derived from activeTab)
- Right: "Catat Hari Ini" primary button + settings icon button
- Shows "Contoh" badge when isSampleData

## Right Panel (always visible)

Four sections stacked vertically:
1. **Mini Calendar** — current month, phase colors, today highlight, log dots
2. **Log Hari Ini** — mood, energy dots, symptoms; "Kemaskini" link
3. **Nota Pasangan** — most recent 2 notes
4. **Statistik Kitaran** — 4 stat boxes (avg cycle, avg period, cycles recorded, days logged)

## Constraints

- Desktop breakpoint: `1024px` (via `matchMedia`)
- Tailwind v4 (no config file; use inline classes or CSS vars from index.css)
- No new npm dependencies
- All existing 47 tests must still pass
- TypeScript strict — all props typed
