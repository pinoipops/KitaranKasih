# Desktop Shell Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a desktop command-centre shell (dark sidebar + 3-col layout) that activates at ≥ 1024px while leaving the mobile path completely unchanged.

**Architecture:** `useBreakpoint` detects viewport; `App.tsx` renders `DesktopShell` or the existing mobile path. `DesktopShell` composes `Sidebar`, `TopBar`, and `RightPanel` around `children` (the active screen component). All existing screen components are reused unchanged.

**Tech Stack:** React 19, TypeScript, TailwindCSS v4, Lucide React (already installed)

**Spec:** `docs/superpowers/specs/2026-12-07-desktop-shell-design.md`

## Global Constraints

- Desktop breakpoint: exactly `1024px` via `window.matchMedia('(min-width: 1024px)')`
- Sidebar bg: `#1A0D08`; sidebar width: `220px`; right panel width: `300px`; topbar height: `56px`
- Brand primary: `#7A223B`; active nav accent: `#9E324E`
- No new npm dependencies — only React, Lucide React, existing utils
- All existing 47 Vitest tests must pass after each task commit
- `tsc --noEmit` clean after each task commit
- Mobile path (ViewportFrame + BottomNav) must remain byte-identical to current

## Review Focus

1. **Viewport resize mid-session:** user resizes from desktop to mobile (or vice versa) — shell should switch instantly with no data loss or state reset
2. **Onboarding on desktop:** `isOnboardingOpen === true` — must render full-screen onboarding, not inside DesktopShell
3. **Sidebar "Lagi" items absent on mobile:** `BottomNav` bottom sheet items (Ringkasan, Perbandingan, Pasangan, Tetapan) are directly in Sidebar on desktop — ensure navigating to them from Sidebar sets `activeTab` correctly and renders the right screen in main
4. **RightPanel with zero data:** no periods, no logs, no partner notes — each section must render a graceful empty state, not crash
5. **Sub-tab analytics strip on desktop:** the analytics sub-tab strip (Graf / Ringkasan / Perbandingan) renders inside `App.tsx` when `activeTab` is one of those — it must be hidden on desktop (Sidebar handles navigation between them directly)

---

### Task 1: `useBreakpoint` hook

**Files:**
- Create: `src/hooks/useBreakpoint.ts`
- Test: `src/tests/useBreakpoint.test.ts`

**Interfaces:**
- Produces: `useBreakpoint(): { isDesktop: boolean }` — imported by `App.tsx` in Task 7

- [ ] **Step 1: Write failing test**

```ts
// src/tests/useBreakpoint.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { DESKTOP_BREAKPOINT } from '../hooks/useBreakpoint';

describe('useBreakpoint — DESKTOP_BREAKPOINT constant', () => {
  it('exports DESKTOP_BREAKPOINT as 1024', () => {
    expect(DESKTOP_BREAKPOINT).toBe(1024);
  });
});
```

- [ ] **Step 2: Run test — verify FAIL**

```
npx vitest run src/tests/useBreakpoint.test.ts
```
Expected: FAIL — `Cannot find module '../hooks/useBreakpoint'`

- [ ] **Step 3: Implement `src/hooks/useBreakpoint.ts`**

Export `DESKTOP_BREAKPOINT = 1024`.
Implement `useBreakpoint()` using `useState` (lazy initialiser reads `window.matchMedia`) and `useEffect` that adds/removes a `MediaQueryList` `change` listener, calling `setIsDesktop(e.matches)`. Return `{ isDesktop }`.
Guard against SSR: if `typeof window === 'undefined'` return `false` from the initialiser.

```ts
import { useEffect, useState } from 'react';

export const DESKTOP_BREAKPOINT = 1024;

export function useBreakpoint(): { isDesktop: boolean } { ... }
```

- [ ] **Step 4: Run test — verify PASS**

```
npx vitest run src/tests/useBreakpoint.test.ts
```
Expected: PASS

- [ ] **Step 5: Run full suite — verify no regression**

```
npx vitest run
```
Expected: 48 passed

- [ ] **Step 6: Type-check**

```
npx tsc --noEmit
```
Expected: no output (clean)

- [ ] **Step 7: Commit**

```
git add src/hooks/useBreakpoint.ts src/tests/useBreakpoint.test.ts
git commit -m "feat(desktop): add useBreakpoint hook (DESKTOP_BREAKPOINT=1024)"
```

---

### Task 2: `Sidebar.tsx`

**Files:**
- Create: `src/components/layout/Sidebar.tsx`

**Interfaces:**
- Consumes: `ActiveTab` from `src/components/layout/BottomNav.tsx`
- Consumes: `UserSettings` from `src/types/cycle.ts`
- Produces:
```ts
interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  settings: UserSettings;
  isSampleData: boolean;
  recordedCycleCount: number;
}
export const Sidebar: React.FC<SidebarProps>
```

- [ ] **Step 1: Implement `src/components/layout/Sidebar.tsx`**

Structure:
```
<aside> fixed col, 100vh, bg #1A0D08, border-right rgba(255,255,255,.06)
  <div> brand row (56px, logo + "KitaranKasih")
  <nav> flex-1, overflow-y auto, padding 12px 10px
    section-label "UTAMA"
    nav-item Hari Ini   → 'hari-ini'
    nav-item Kalendar   → 'kalender'
    nav-item Graf Gejala→ 'graf'
    section-label "SOKONGAN"
    nav-item Panduan Suami    → 'panduan'
    nav-item Catatan Pasangan → 'pasangan'
    section-label "ANALITIK"
    nav-item Ringkasan Kitaran  → 'ringkasan'
    nav-item Perbandingan Kitaran → 'perbandingan'
    section-label "TETAPAN"
    nav-item Tetapan & Privasi → 'tetapan'
  </nav>
  <div> footer — couple card: avatar (first letter of wifeName) + "settings.wifeName & settings.husbandName" + "{recordedCycleCount} kitaran direkodkan"
</aside>
```

Active nav item: left border `3px solid #9E324E` + bg `rgba(122,34,59,.30)` + text white.
Inactive: text `rgba(255,255,255,.45)`, hover `rgba(255,255,255,.07)`.
Section labels: `10px 700 #8C7268 uppercase tracking-widest`.
Use Lucide icons: `LayoutDashboard` (hari-ini), `Calendar` (kalender), `Activity` (graf), `Lightbulb` (panduan), `HeartHandshake` (pasangan), `History` (ringkasan), `GitCompare` (perbandingan), `Settings` (tetapan).
Show `isSampleData` badge "Contoh" pill in brand row when true.

- [ ] **Step 2: Type-check**

```
npx tsc --noEmit
```
Expected: clean

- [ ] **Step 3: Run full suite**

```
npx vitest run
```
Expected: 48 passed

- [ ] **Step 4: Commit**

```
git add src/components/layout/Sidebar.tsx
git commit -m "feat(desktop): add Sidebar component with dark nav shell"
```

---

### Task 3: `TopBar.tsx`

**Files:**
- Create: `src/components/layout/TopBar.tsx`

**Interfaces:**
- Consumes: `ActiveTab` from BottomNav; `UserSettings` from types
- Produces:
```ts
interface TopBarProps {
  activeTab: ActiveTab;
  settings: UserSettings;
  isSampleData: boolean;
  onOpenQuickLog: () => void;
  onOpenSettings: () => void;
}
export const TopBar: React.FC<TopBarProps>
```

- [ ] **Step 1: Implement `src/components/layout/TopBar.tsx`**

Screen title map (const inside file):
```ts
const TAB_TITLES: Record<ActiveTab, string> = {
  'hari-ini':    'Hari Ini',
  'kalender':    'Kalendar',
  'graf':        'Graf Gejala',
  'panduan':     'Panduan Empati',
  'catat':       'Catat Pemerhatian',
  'ringkasan':   'Ringkasan Kitaran',
  'perbandingan':'Perbandingan Kitaran',
  'pasangan':    'Catatan Pasangan',
  'tetapan':     'Tetapan & Privasi',
};
```

Structure: `<header>` h-14 (56px), bg `#FAF8F5`, border-bottom `#EAE3DA`.
Left: date string (`formatMalayDate(getTodayISO(), true)`) in `text-[11px] text-[#7A726A]` + screen title below in `font-serif text-xl font-semibold`.
Right: settings icon button + "Catat Hari Ini" primary button (bg `#7A223B`, icon `Plus` from lucide).

- [ ] **Step 2: Type-check + full suite**

```
npx tsc --noEmit && npx vitest run
```
Expected: clean + 48 passed

- [ ] **Step 3: Commit**

```
git add src/components/layout/TopBar.tsx
git commit -m "feat(desktop): add TopBar with screen title + quick-log action"
```

---

### Task 4: `MiniCalendar.tsx`

**Files:**
- Create: `src/components/layout/MiniCalendar.tsx`

**Interfaces:**
- Consumes: `getDayClassification` from `src/utils/cycleCalculator.ts`; `addDays`, `getDaysInMonth`, `formatShortMalayDate` from `src/utils/dateUtils.ts`
- Consumes: `PeriodEntry`, `DailyLog`, `UserSettings` from types
- Produces:
```ts
interface MiniCalendarProps {
  periods: PeriodEntry[];
  dailyLogs: DailyLog[];
  settings: UserSettings;
  onNavigateToCalendar: () => void;
}
export const MiniCalendar: React.FC<MiniCalendarProps>
```

- [ ] **Step 1: Implement `src/components/layout/MiniCalendar.tsx`**

Internal logic:
- Derive `year`, `month` from `getTodayISO()` — always shows current month (no prev/next nav for v1)
- Day-of-week offset: `new Date(year, month, 1).getDay()` — Ahad=0
- Day headers: `['Ah','Is','Se','Ra','Kh','Ju','Sa']`
- For each calendar cell that has a date: call `getDayClassification(dateStr, periods, settings)` to get `isRecordedPeriod`, `isEstimatedPeriod`, `estimatedPhase`
- Also check if `dailyLogs.some(l => l.date === dateStr)` for log dot
- Today: `dateStr === getTodayISO()`

Cell styling rules (apply the first that matches):
1. `isRecordedPeriod` → bg `#F5D5DC`, text `#7A223B`, rounded-full
2. `isEstimatedPeriod` → bg `#FEF2F5`, text `#9E324E`, dashed border `#E8CCD6`
3. Today → bg `#7A223B`, text white, rounded-full (overrides phase color)
4. `estimatedPhase === 'ovulasi_anggaran'` → bg `rgba(107,82,130,.10)`, text `#6B5282`
5. Otherwise → text `#4A4440`

Log dot: 3px maroon dot below date number (hide on today cell).
Click on any date: call `onNavigateToCalendar()`.
Legend: 3 items (Haid direkod, Anggaran haid, Hari ini) below grid.

- [ ] **Step 2: Type-check + full suite**

```
npx tsc --noEmit && npx vitest run
```
Expected: clean + 48 passed

- [ ] **Step 3: Commit**

```
git add src/components/layout/MiniCalendar.tsx
git commit -m "feat(desktop): add MiniCalendar for right panel"
```

---

### Task 5: `RightPanel.tsx`

**Files:**
- Create: `src/components/layout/RightPanel.tsx`

**Interfaces:**
- Consumes: `MiniCalendar` (Task 4)
- Consumes: `CalculatedCycleStatus`, `PeriodEntry`, `DailyLog`, `PartnerNote`, `UserSettings` from types
- Produces:
```ts
interface RightPanelProps {
  periods: PeriodEntry[];
  dailyLogs: DailyLog[];
  partnerNotes: PartnerNote[];
  settings: UserSettings;
  status: CalculatedCycleStatus;
  onNavigateToCalendar: () => void;
  onOpenQuickLog: () => void;
}
export const RightPanel: React.FC<RightPanelProps>
```

- [ ] **Step 1: Implement `src/components/layout/RightPanel.tsx`**

Layout: `<aside>` w-[300px] h-full overflow-y-auto bg `#FAF8F5` border-left `#EAE3DA` px-4 py-5 flex flex-col gap-4.

**Section 1 — Mini Calendar:**
Wrap `<MiniCalendar>` in a card (`bg-white rounded-2xl border border-[#EAE3DA]`), header "Kalendar" with "Buka →" link.

**Section 2 — Log Hari Ini:**
Derive `todayLog = dailyLogs.find(l => l.date === getTodayISO())`.
If log exists: show mood emoji + label, energy dots (5 dots, filled = energyLevel), sleep hours, symptom pills.
If no log: show "Belum ada catatan hari ini" empty state + "Catat Sekarang →" button that calls `onOpenQuickLog`.

Mood emoji map:
```ts
const MOOD_EMOJI: Record<string, string> = {
  tenang:'🌿', gembira:'✨', bersemangat:'⚡',
  neutral:'☁️', sensitif:'🕊️', letih:'🥀', cemas:'🌧️'
};
```

**Section 3 — Nota Pasangan:**
Show most recent 2 `partnerNotes` (sorted by `createdAt` desc).
Each note: author initial avatar + author name + date + content (italic, max 2 lines truncated).
If no notes: "Belum ada nota pasangan" empty state.

**Section 4 — Statistik Kitaran:**
Import `calculateCycleHistory` from cycleCalculator.
Derive `history = calculateCycleHistory(periods, settings.defaultPeriodDuration)`.
4 stat boxes in 2×2 grid:
- Purata Kitaran: `history.averageCycleLength ?? settings.defaultCycleLength` hari
- Purata Aliran: `history.averagePeriodDuration ?? settings.defaultPeriodDuration` hari
- Kitaran Direkod: `history.totalRecordedCycles` rekod
- Hari Log: `dailyLogs.length` hari

If `!history.averageCycleLength` add `*` annotation "Purata belum tersedia (< 3 kitaran)".

- [ ] **Step 2: Type-check + full suite**

```
npx tsc --noEmit && npx vitest run
```
Expected: clean + 48 passed

- [ ] **Step 3: Commit**

```
git add src/components/layout/RightPanel.tsx
git commit -m "feat(desktop): add RightPanel (calendar, log, notes, stats)"
```

---

### Task 6: `DesktopShell.tsx`

**Files:**
- Create: `src/components/layout/DesktopShell.tsx`

**Interfaces:**
- Consumes: `Sidebar` (Task 2), `TopBar` (Task 3), `RightPanel` (Task 5)
- Produces:
```ts
interface DesktopShellProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  settings: UserSettings;
  periods: PeriodEntry[];
  dailyLogs: DailyLog[];
  partnerNotes: PartnerNote[];
  status: CalculatedCycleStatus;
  isSampleData: boolean;
  onOpenQuickLog: () => void;
  onOpenSettings: () => void;
  children: React.ReactNode;
}
export const DesktopShell: React.FC<DesktopShellProps>
```

- [ ] **Step 1: Implement `src/components/layout/DesktopShell.tsx`**

```tsx
<div style={{ display:'grid', gridTemplateColumns:'220px 1fr 300px', gridTemplateRows:'56px 1fr', height:'100vh', overflow:'hidden' }}>
  {/* Sidebar spans all rows */}
  <Sidebar
    style={{ gridRow:'1 / -1' }}
    activeTab={activeTab}
    onSelectTab={onSelectTab}
    settings={settings}
    isSampleData={isSampleData}
    recordedCycleCount={status.recordedCycleCount}
  />
  {/* TopBar spans columns 2-3 */}
  <TopBar
    style={{ gridColumn:'2 / -1' }}
    activeTab={activeTab}
    settings={settings}
    isSampleData={isSampleData}
    onOpenQuickLog={onOpenQuickLog}
    onOpenSettings={onOpenSettings}
  />
  {/* Main content — scrollable */}
  <main style={{ overflowY:'auto', background:'#FAF8F5' }}>
    {children}
  </main>
  {/* Right panel */}
  <RightPanel
    periods={periods}
    dailyLogs={dailyLogs}
    partnerNotes={partnerNotes}
    settings={settings}
    status={status}
    onNavigateToCalendar={() => onSelectTab('kalender')}
    onOpenQuickLog={onOpenQuickLog}
  />
</div>
```

Use inline `style` for the grid layout (Tailwind v4 arbitrary grid values work but `style` is more reliable for the 3-col / 2-row grid definition).

- [ ] **Step 2: Type-check + full suite**

```
npx tsc --noEmit && npx vitest run
```
Expected: clean + 48 passed

- [ ] **Step 3: Commit**

```
git add src/components/layout/DesktopShell.tsx
git commit -m "feat(desktop): add DesktopShell 3-col grid container"
```

---

### Task 7: Wire `App.tsx` + CSS desktop overrides

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: `useBreakpoint` (Task 1); `DesktopShell` (Task 6)
- Review Focus item 1 (resize): `useBreakpoint` re-renders App on resize → both shells share the same state → no data loss
- Review Focus item 2 (onboarding on desktop): onboarding check runs before shell selection
- Review Focus item 3 (Sidebar tabs): `onSelectTab` passed through DesktopShell to Sidebar sets `activeTab` in App state → correct screen renders in `children`
- Review Focus item 5 (sub-tab strip on desktop): sub-tab strip JSX is inside a condition `(activeTab === 'graf' || ...)` — wrap that entire block in `{!isDesktop && (...)}` to hide on desktop

- [ ] **Step 1: Update `src/App.tsx`**

Add imports:
```ts
import { useBreakpoint } from './hooks/useBreakpoint';
import { DesktopShell } from './components/layout/DesktopShell';
```

Inside `App()`, after existing state declarations:
```ts
const { isDesktop } = useBreakpoint();
```

Existing onboarding early-return (unchanged — renders before shell selection):
```tsx
if (isOnboardingOpen) {
  return (
    <ViewportFrame>
      <OnboardingModal isOpen={true} onComplete={handleCompleteOnboarding} onLoadSampleData={handleLoadSampleData} />
    </ViewportFrame>
  );
}
```

New desktop branch (insert before the mobile `return`):
```tsx
if (isDesktop) {
  return (
    <DesktopShell
      activeTab={activeTab}
      onSelectTab={(tab) => setActiveTab(tab)}
      settings={settings}
      periods={periods}
      dailyLogs={dailyLogs}
      partnerNotes={partnerNotes}
      status={status}
      isSampleData={isSampleData}
      onOpenQuickLog={() => openQuickLogForDate(today)}
      onOpenSettings={() => setActiveTab('tetapan')}
    >
      {activeTab === 'hari-ini' && <DashboardScreen status={status} settings={settings} todayLog={todayLog} periods={periods} onOpenQuickLog={() => openQuickLogForDate(today)} onNavigateToCalendar={() => setActiveTab('kalender')} onNavigateToGuide={() => setActiveTab('panduan')} onNavigateToSummary={() => setActiveTab('ringkasan')} />}
      {activeTab === 'kalender' && <CalendarScreen periods={periods} dailyLogs={dailyLogs} settings={settings} onSavePeriod={handleSavePeriod} onDeletePeriod={handleDeletePeriod} onSelectDateToLog={(d) => openQuickLogForDate(d)} />}
      {activeTab === 'graf' && <ChartsScreen dailyLogs={dailyLogs} periods={periods} settings={settings} isSampleData={isSampleData} onOpenQuickLog={() => openQuickLogForDate(today)} onLoadSampleData={handleLoadSampleData} onClearSampleData={handleClearSampleData} />}
      {activeTab === 'ringkasan' && <SummaryScreen periods={periods} settings={settings} onNavigateToCalendar={() => setActiveTab('kalender')} />}
      {activeTab === 'perbandingan' && <ComparisonScreen periods={periods} dailyLogs={dailyLogs} settings={settings} onNavigateToCalendar={() => setActiveTab('kalender')} />}
      {activeTab === 'panduan' && <GuideScreen currentPhase={status.currentPhase} settings={settings} />}
      {activeTab === 'catat' && <LogScreen initialDate={selectedDateForLog} existingLogs={dailyLogs} settings={settings} onSaveLog={handleSaveDailyLog} onDeleteLog={handleDeleteDailyLog} onBack={() => setActiveTab('hari-ini')} />}
      {activeTab === 'pasangan' && <PartnerNotesScreen notes={partnerNotes} settings={settings} onSaveNote={handleSavePartnerNote} onDeleteNote={handleDeletePartnerNote} onToggleConsent={handleTogglePartnerConsent} />}
      {activeTab === 'tetapan' && <SettingsScreen settings={settings} isSampleData={isSampleData} onUpdateSettings={handleUpdateSettings} onLoadSampleData={handleLoadSampleData} onClearSampleData={handleClearSampleData} onClearAllData={handleClearAllData} onBack={() => setActiveTab('hari-ini')} />}
    </DesktopShell>
  );
}
```

Wrap the existing analytics sub-tab strip (the sticky div after `<Header>`) with `{!isDesktop && (...)}`.

Existing mobile `return` block: unchanged.

- [ ] **Step 2: Update `src/index.css` — desktop bottom-padding override**

Add at end of file:
```css
/* Desktop shell: screen components keep pb-24 from mobile but no bottom nav exists;
   override to collapse excess bottom padding in the desktop main panel */
@media (min-width: 1024px) {
  .safe-pb-nav { padding-bottom: 1.5rem; }
  /* Screen components use pb-24 — reduce to avoid excess whitespace */
  main > div[class*="pb-24"] { padding-bottom: 1.5rem; }
}
```

- [ ] **Step 3: Run full suite**

```
npx vitest run
```
Expected: 48 passed (no regressions)

- [ ] **Step 4: Type-check**

```
npx tsc --noEmit
```
Expected: clean

- [ ] **Step 5: Build**

```
npm run build
```
Expected: clean build, no errors

- [ ] **Step 6: Visual check in browser**

Start dev server (`npm run dev`), open `http://localhost:5173` at ≥ 1024px width.
Verify: dark sidebar visible, TopBar shows today's date + screen title, main area shows DashboardScreen, right panel shows mini calendar + log + notes + stats.
Resize to < 1024px: mobile layout (ViewportFrame + BottomNav) must reappear.

- [ ] **Step 7: Commit**

```
git add src/App.tsx src/index.css
git commit -m "feat(desktop): wire DesktopShell into App — desktop command centre live"
```

---

## Final: Deploy

After Task 7 passes visual check:

```bash
npm run build
npx wrangler pages deploy dist --project-name teman-kitaran --branch main
```

Expected: deployment complete message with URL.
