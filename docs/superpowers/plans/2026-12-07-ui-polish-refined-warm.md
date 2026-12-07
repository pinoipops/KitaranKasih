# KitaranKasih UI Polish — Refined Warm Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Polish semua 20 komponen UI kepada "Refined Warm" standard — premium feel, konsisten, tanpa ubah warna, font, layout, atau content.

**Architecture:** Bermula dari CSS foundation (index.css), kemudian shared components (common/ → layout/), akhir sekali semua screens. Setiap task bebas kecuali Task 1 yang mesti siap dulu sebelum task lain.

**Tech Stack:** React 18, TypeScript, Tailwind CSS v4, Lucide React, Vite

**Spec:** `docs/superpowers/plans/2026-12-07-ui-polish-refined-warm.md` (dokumen ini)

## Global Constraints

- Warna TIDAK berubah — semua hex color yang sedia ada kekal sama
- Font TIDAK berubah — Newsreader serif + Plus Jakarta Sans
- Layout & navigasi TIDAK berubah — BottomNav mobile, Sidebar desktop
- Semua content & copy Bahasa Melayu TIDAK berubah
- Tailwind CSS v4 syntax — guna `@layer`, bukan `@apply` yang deprecated
- CSS variables dalam `index.css` adalah sumber kebenaran untuk warna

## Review Focus

- **window.confirm/alert** di LogScreen dan SettingsScreen — perlu diganti Modal; pastikan Modal import dan props betul
- **MiniCalendar inline styles** — convert ke Tailwind; pastikan responsif kekal sama
- **Sidebar hover state** — tukar dari JS `onMouseEnter/Leave` ke Tailwind; pastikan `isActive` logic tidak terganggu
- **tk-card shadow upgrade** — pastikan shadow tidak terlalu kuat pada card yang nested (card dalam card)
- **ActiveTab type** diimport dari BottomNav ke Sidebar dan TopBar — jangan pindah type; biar import kekal dari BottomNav

---

## Task 1: CSS Foundation — index.css + App.css cleanup

**Files:**
- Modify: `src/index.css`
- Modify: `src/App.css`

**What changes:**
- Upgrade `tk-card` shadow dari `0 2px 8px -2px rgba(45,40,36,0.04)` ke `0 2px 12px -2px rgba(122,34,59,0.07), 0 1px 3px -1px rgba(45,40,36,0.05)` (warm-tinted, dua layer)
- Tambah `.tk-card-elevated` class: `box-shadow: 0 4px 20px -4px rgba(122,34,59,0.10), 0 2px 6px -2px rgba(45,40,36,0.06)`
- Tambah custom text selection: `::selection { background: #F5D5DC; color: #242120; }`
- Tambah focus ring global: `*:focus-visible { outline: 2px solid #7A223B; outline-offset: 2px; border-radius: 4px; }`
- **Padam** semua content dalam `App.css` (`.counter`, `.hero`, `#center`, `#next-steps`, `#docs`, `#spacer`, `.ticks`) — ini sisa template Vite yang tidak digunakan

- [ ] **Step 1:** Buka `src/index.css`, cari blok `.tk-card` (baris 62–68), gantikan `box-shadow` dengan nilai warm-tinted dua-layer di atas
- [ ] **Step 2:** Tambah class `.tk-card-elevated` selepas blok `.tk-card-interactive:hover`
- [ ] **Step 3:** Tambah blok `::selection` selepas scrollbar styles
- [ ] **Step 4:** Tambah blok `*:focus-visible` selepas `::selection`
- [ ] **Step 5:** Buka `src/App.css`, padam semua content (gantikan dengan komen `/* Reserved */` sahaja)
- [ ] **Step 6:** Commit `git commit -m "style: upgrade tk-card shadow, add focus ring, clean App.css"`

---

## Task 2: common/DisclaimerBox.tsx — Elegant "trusted note"

**Files:**
- Modify: `src/components/common/DisclaimerBox.tsx`

**What changes:**
- Mode `compact`: tukar dari border `border-[#ECD4C4]` yang keras ke `border-[#F0E6DC]` dengan `bg-[#FEFCFA]` — lebih subtle
- Mode full (default): tambah `tk-card-elevated` class pada wrapper div; tukar icon background dari `bg-[#EFE3D5]` ke `bg-[#FAF0F3]`; padding dari `p-3.5` ke `p-4`
- `showTechnicalPrivacy` block: tambah `rounded-2xl` (dari `rounded-xl`) dan soft shadow

- [ ] **Step 1:** Edit `src/components/common/DisclaimerBox.tsx` — compact mode: tukar class div dalam dari `bg-[#FAF3EE] border border-[#ECD4C4]` ke `bg-[#FEFCFA] border border-[#F0E6DC]`
- [ ] **Step 2:** Edit full mode wrapper div — tambah `shadow-sm` dan `rounded-2xl` (dari `rounded-xl`)
- [ ] **Step 3:** Edit icon wrapper — tukar `bg-[#EFE3D5]` ke `bg-[#FAF0F3]`
- [ ] **Step 4:** Commit `git commit -m "style: polish DisclaimerBox to elegant trusted-note style"`

---

## Task 3: common/Modal.tsx — Smooth entrance + better backdrop

**Files:**
- Modify: `src/components/common/Modal.tsx`

**What changes:**
- Backdrop: tukar `bg-[#242120]/40` ke `bg-[#1A0D08]/50` — lebih dalam tapi masih warm
- Dialog container: tambah `shadow-2xl` explicit + `animate-in slide-in-from-bottom-2 duration-200` pada div role="dialog"
- Header: tukar `bg-[#FFFDFB]` ke `bg-white`; tambah `rounded-t-2xl sm:rounded-t-2xl` pada header div
- Close button: tambah `rounded-xl` (dari `rounded-full`) untuk konsisten dengan app style

- [ ] **Step 1:** Edit backdrop div class — tambah `duration-200` pada `animate-in fade-in`
- [ ] **Step 2:** Edit dialog div — tambah `animate-in slide-in-from-bottom-2 duration-200` pada className
- [ ] **Step 3:** Edit close button — tukar `rounded-full` ke `rounded-xl`
- [ ] **Step 4:** Commit `git commit -m "style: polish Modal with smooth entrance animation"`

---

## Task 4: common/PhaseBadge.tsx — Minor refinement

**Files:**
- Modify: `src/components/common/PhaseBadge.tsx`

**What changes:**
- Tambah `font-semibold` pada semua saiz (sekarang hanya `lg` ada `font-medium`)
- Dot size: tukar dari `w-1.5 h-1.5` ke `w-2 h-2` untuk saiz `md` dan `lg`

- [ ] **Step 1:** Edit `sizeClasses` — tukar `md: 'px-2.5 py-0.5 text-xs'` ke `md: 'px-2.5 py-0.5 text-xs font-semibold'`
- [ ] **Step 2:** Edit dot span — tambah conditional size: `size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2'`
- [ ] **Step 3:** Commit `git commit -m "style: refine PhaseBadge dot size and weight"`

---

## Task 5: layout/Header.tsx + TopBar.tsx — Header polish

**Files:**
- Modify: `src/components/layout/Header.tsx`
- Modify: `src/components/layout/TopBar.tsx`

**Header.tsx changes:**
- Logo div: tambah `shadow-sm` dan tukar `rounded-full` ke `rounded-xl` untuk konsisten
- "Catat" button: tambah `shadow-sm` pada class
- Sticky header: tambah `shadow-sm` pada header element apabila scroll (guna `border-b border-[#ECE4DB]` yang dah ada — tambah `shadow-sm`)

**TopBar.tsx changes:**
- Header element: tambah `box-shadow: 0 1px 3px rgba(45,40,36,0.06)` via `style` prop
- "Catat Hari Ini" button: shadow `0 1px 3px rgba(122,34,59,0.15)` via `style` prop

- [ ] **Step 1:** Edit `Header.tsx` — logo div tambah `shadow-sm`; header tambah `shadow-sm` pada className
- [ ] **Step 2:** Edit `Header.tsx` — "Catat" button tambah `shadow-sm`
- [ ] **Step 3:** Edit `TopBar.tsx` — header style prop tambah `boxShadow: '0 1px 3px rgba(45,40,36,0.06)'`
- [ ] **Step 4:** Edit `TopBar.tsx` — "Catat Hari Ini" button style prop tambah `boxShadow: '0 1px 3px rgba(122,34,59,0.15)'`
- [ ] **Step 5:** Commit `git commit -m "style: add subtle shadow to Header and TopBar"`

---

## Task 6: layout/BottomNav.tsx — Polish nav + bottom sheet

**Files:**
- Modify: `src/components/layout/BottomNav.tsx`

**What changes:**
- Nav element: tambah `shadow-[0_-2px_12px_-2px_rgba(45,40,36,0.08)]` pada className
- Active tab indicator: tambah `after:` pseudo dot bawah icon yang active (`after:absolute after:bottom-0 after:w-1 after:h-1 after:rounded-full after:bg-[#7A223B]`)
- More sheet: tukar `rounded-t-3xl` ke `rounded-t-2xl`; tambah `shadow-[0_-4px_24px_-4px_rgba(45,40,36,0.12)]`
- More items: tambah `shadow-sm` pada setiap button

- [ ] **Step 1:** Edit nav element className — tambah `shadow-[0_-2px_12px_-2px_rgba(45,40,36,0.08)]`
- [ ] **Step 2:** Edit More sheet div — tukar `rounded-t-3xl` ke `rounded-t-2xl`; tambah shadow class
- [ ] **Step 3:** Edit more items button — tambah `shadow-sm` pada className kedua-dua state (active dan tidak)
- [ ] **Step 4:** Commit `git commit -m "style: polish BottomNav with shadow and refined bottom sheet"`

---

## Task 7: layout/Sidebar.tsx — Replace JS hover dengan CSS

**Files:**
- Modify: `src/components/layout/Sidebar.tsx`

**What changes:**
- `SidebarNavItem` button: **buang** `onMouseEnter` dan `onMouseLeave` handlers sepenuhnya
- Gantikan dengan CSS pseudo-class dalam inline style: `'&:hover': ...` tidak berfungsi dengan inline styles — perlu tukar ke pendekatan lain
- Tambah `className` pada button yang handle hover via Tailwind: `hover:bg-white/[0.07] hover:text-white/80 transition-all`
- Active left border: tukar dari `position: absolute` hardcoded ke lebih refined — tukar warna dari `#9E324E` ke `#C47D8C` (lebih soft)
- Footer couple card: tambah `border border-[rgba(255,255,255,0.08)]` pada wrapper div

- [ ] **Step 1:** Edit `SidebarNavItem` button — buang `onMouseEnter` dan `onMouseLeave` handlers
- [ ] **Step 2:** Tambah `className="hover:bg-white/[0.07] hover:!text-white/80 transition-all duration-150"` pada button (selain dari inline style)
- [ ] **Step 3:** Tukar active border warna dari `'#9E324E'` ke `'#E8A0B4'` (lebih warm, kurang keras)
- [ ] **Step 4:** Footer card: tambah `border: '1px solid rgba(255,255,255,0.08)'` dalam style
- [ ] **Step 5:** Commit `git commit -m "style: replace JS hover with CSS in Sidebar, refine active border"`

---

## Task 8: layout/MiniCalendar.tsx — Convert ke Tailwind

**Files:**
- Modify: `src/components/layout/MiniCalendar.tsx`

**What changes:**
- Semua `style={{ ... }}` pada wrapper divs dan labels — convert ke Tailwind classes
- Month header div: `style={{ display: 'flex', ... }}` → `className="flex items-center justify-between mb-2.5"`
- Month span: `style={{ fontFamily: ..., fontSize: '13px', ... }}` → `className="font-serif text-[13px] font-semibold text-[#242120]"`
- "Buka →" button: convert inline style ke Tailwind
- Day headers grid: convert ke Tailwind
- Calendar grid: convert ke Tailwind
- Legend: convert ke Tailwind
- **Jangan ubah** fungsi `cellStyle()` dan `dotVisible()` — ini perlu kekal inline kerana bergantung pada nilai dinamik dari `getDayClassification`

- [ ] **Step 1:** Edit wrapper — tambah `className` pada top-level div: `"space-y-1"`
- [ ] **Step 2:** Convert month header div dari inline style ke Tailwind
- [ ] **Step 3:** Convert month span dan "Buka →" button dari inline style ke Tailwind
- [ ] **Step 4:** Convert day headers div dari inline style ke Tailwind
- [ ] **Step 5:** Convert calendar grid div dari inline style ke Tailwind
- [ ] **Step 6:** Convert legend div dari inline style ke Tailwind (kekalkan legend items' inline style untuk dot/square)
- [ ] **Step 7:** Commit `git commit -m "style: convert MiniCalendar from inline styles to Tailwind"`

---

## Task 9: layout/ViewportFrame.tsx — Preview bar polish

**Files:**
- Modify: `src/components/layout/ViewportFrame.tsx`

**What changes:**
- Preview bar: tukar `bg-[#EFE7DC]` ke `bg-[#F5EDE6]`; tambah `shadow-sm`
- Button group: tukar `bg-[#FAF8F5]` ke `bg-white`

- [ ] **Step 1:** Edit preview bar div className — tukar background dan tambah `shadow-sm`
- [ ] **Step 2:** Edit button group div — tukar ke `bg-white`
- [ ] **Step 3:** Commit `git commit -m "style: minor polish on ViewportFrame preview bar"`

---

## Task 10: screens/DashboardScreen.tsx — Card + spacing polish

**Files:**
- Modify: `src/components/screens/DashboardScreen.tsx`

**What changes:**
- Card 1 (Status Kitaran): tambah `tk-card-elevated` class; padding dari `p-5` ke `p-6`
- Card 2 (Gejala & Tenaga): tambah `shadow-sm` explicit
- Card 3 (Tindakan Prihatin): tambah `shadow-sm`; checklist items hover state lebih smooth
- Checklist button: tambah `hover:shadow-sm` pada kedua state; `transition-all duration-150`
- Uncertainty notice: tukar `rounded-xl` ke `rounded-2xl`

- [ ] **Step 1:** Card 1 — tambah `tk-card-elevated` pada className; tukar `p-5` ke `p-6`
- [ ] **Step 2:** Card 2 dan Card 3 — tambah `shadow-sm` pada className
- [ ] **Step 3:** Checklist button — tambah `hover:shadow-sm transition-all duration-150`
- [ ] **Step 4:** Uncertainty div — tukar `rounded-xl` ke `rounded-2xl`
- [ ] **Step 5:** Commit `git commit -m "style: polish DashboardScreen cards and checklist"`

---

## Task 11: screens/CalendarScreen.tsx — Calendar + modal polish

**Files:**
- Modify: `src/components/screens/CalendarScreen.tsx`

**What changes:**
- Calendar grid container card: tambah `tk-card-elevated` class
- Day cells: tambah `hover:shadow-sm` pada semua states; tukar `rounded-xl` ke `rounded-xl` (kekal — sudah baik)
- Selected day: gantikan `ring-1 ring-[#242120]` dengan `ring-2 ring-[#7A223B] ring-offset-1` untuk konsisten dengan plum brand
- Detail card: tambah `shadow-sm`

- [ ] **Step 1:** Main calendar card — tambah `tk-card-elevated`
- [ ] **Step 2:** Day cell button — tambah `hover:shadow-sm` pada base `dayBg` logic
- [ ] **Step 3:** Selected state borderStyle — tukar ke `'border-2 border-[#7A223B] ring-2 ring-[#7A223B]/20 ring-offset-1'`
- [ ] **Step 4:** Detail card div — tambah `shadow-sm`
- [ ] **Step 5:** Commit `git commit -m "style: polish CalendarScreen grid and selected state"`

---

## Task 12: screens/LogScreen.tsx — Replace window.confirm dengan Modal

**Files:**
- Modify: `src/components/screens/LogScreen.tsx`

**What changes:**
- Import `Modal` dari `../common/Modal`
- Tambah state: `const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false)`
- `handleDelete`: buang `window.confirm(...)`, gantikan dengan `setIsDeleteConfirmOpen(true)`
- Tambah fungsi `handleConfirmDelete()` yang panggil `onDeleteLog(selectedDate, author); onBack(); setIsDeleteConfirmOpen(false)`
- Tambah `<Modal>` component di hujung JSX dengan title "Padam Catatan", butang Batal dan Padam
- Styling polish: semua form card tambah `shadow-sm`; toast div tambah `shadow-lg`

- [ ] **Step 1:** Tambah import `Modal` di bahagian atas fail
- [ ] **Step 2:** Tambah state `isDeleteConfirmOpen`
- [ ] **Step 3:** Tukar `handleDelete` untuk buka modal sahaja (buang `window.confirm`)
- [ ] **Step 4:** Tambah `handleConfirmDelete` function
- [ ] **Step 5:** Tambah Modal JSX sebelum closing `</div>` utama:
  ```tsx
  <Modal
    isOpen={isDeleteConfirmOpen}
    onClose={() => setIsDeleteConfirmOpen(false)}
    title="Padam Catatan Pemerhatian"
    subtitle={`Catatan bagi ${formatMalayDate(selectedDate)} akan dipadamkan.`}
  >
    <div className="flex gap-2 pt-2">
      <button onClick={() => setIsDeleteConfirmOpen(false)}
        className="flex-1 py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5650] hover:bg-[#F2ECE4] transition-colors">
        Batal
      </button>
      <button onClick={handleConfirmDelete}
        className="flex-1 py-2.5 px-4 rounded-xl bg-[#A8324E] text-white text-xs font-medium hover:bg-[#8C1F3A] transition-colors flex items-center justify-center gap-1.5">
        <Trash2 className="w-4 h-4" />Padam
      </button>
    </div>
  </Modal>
  ```
- [ ] **Step 6:** Tambah `shadow-sm` pada semua form card
- [ ] **Step 7:** Commit `git commit -m "fix: replace window.confirm with Modal in LogScreen"`

---

## Task 13: screens/SettingsScreen.tsx — Replace window.confirm/alert dengan Modal

**Files:**
- Modify: `src/components/screens/SettingsScreen.tsx`

**What changes:**
- Import `Modal` (sudah ada common/Modal)
- Tambah state: `const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false)`
- `handleResetConfirm`: buang `window.confirm(...)`, gantikan dengan `setIsResetConfirmOpen(true)`
- Tambah `handleConfirmReset()`: panggil `onClearAllData(); window.location.reload()`
- Import fail: `handleFileChange` — tukar `alert(...)` ke toast state atau console (untuk error); success `alert` buang — `window.location.reload()` sahaja sudah cukup
- Tambah Modal untuk reset confirmation
- Tambah state `importError` dan tunjuk dalam inline error message bawah import button (gantikan `alert`)

- [ ] **Step 1:** Tambah import `Modal`
- [ ] **Step 2:** Tambah state `isResetConfirmOpen` dan `importError`
- [ ] **Step 3:** Tukar `handleResetConfirm` untuk set state modal
- [ ] **Step 4:** Tambah `handleConfirmReset` function
- [ ] **Step 5:** Tukar `handleFileChange` — buang kedua-dua `alert()`; set `importError` jika gagal; `window.location.reload()` jika berjaya
- [ ] **Step 6:** Tambah `{importError && <p className="text-xs text-red-600 mt-1">{importError}</p>}` bawah import button
- [ ] **Step 7:** Tambah Modal reset confirmation JSX
- [ ] **Step 8:** Commit `git commit -m "fix: replace window.confirm/alert with Modal in SettingsScreen"`

---

## Task 14: screens/GuideScreen.tsx + PartnerNotesScreen.tsx — Card polish

**Files:**
- Modify: `src/components/screens/GuideScreen.tsx`
- Modify: `src/components/screens/PartnerNotesScreen.tsx`

**GuideScreen changes:**
- Header card: tambah `tk-card-elevated`
- Phase selector buttons: tambah `transition-all duration-150`
- Action cards (supportActions): tambah `hover:shadow-sm transition-all duration-150`
- Phrase cards: tambah `hover:border-[#D4C8BB]` untuk subtle interaction

**PartnerNotesScreen changes:**
- Header card: tambah `tk-card-elevated`
- Empty state: tukar icon dari `text-[#B8ADA2]` ke `text-[#C8B8AD]`; tambah `border-[#E5DDD2]` (lebih refined dari dashed)
- Note cards: tambah `hover:shadow-sm transition-all` pada note div

- [ ] **Step 1:** GuideScreen — header card tambah `tk-card-elevated`
- [ ] **Step 2:** GuideScreen — supportAction cards tambah `hover:shadow-sm transition-all duration-150`
- [ ] **Step 3:** PartnerNotes — header card tambah `tk-card-elevated`
- [ ] **Step 4:** PartnerNotes — empty state: tukar `border-dashed border-[#DDD5CB]` ke `border-[#E5DDD2]`; tambah `bg-[#FEFCFA]`
- [ ] **Step 5:** PartnerNotes — note divs tambah `hover:shadow-sm transition-all duration-150`
- [ ] **Step 6:** Commit `git commit -m "style: polish GuideScreen and PartnerNotesScreen cards"`

---

## Task 15: screens/ChartsScreen.tsx + SummaryScreen.tsx + ComparisonScreen.tsx — Analytics screens

**Files:**
- Modify: `src/components/screens/ChartsScreen.tsx`
- Modify: `src/components/screens/SummaryScreen.tsx`
- Modify: `src/components/screens/ComparisonScreen.tsx`

**ChartsScreen changes:**
- Main header card: tambah `tk-card-elevated`
- SVG chart container div: tambah `bg-white rounded-2xl p-2`
- Phase band section: tambah `shadow-sm` pada setiap band div

**SummaryScreen changes:**
- Header card: tambah `tk-card-elevated`
- Stats grid cards (Purata/Terpendek/Terpanjang): tambah `hover:shadow-sm transition-all`
- History cycle cards: tambah `hover:shadow-sm transition-all duration-150`

**ComparisonScreen changes:**
- Header card: tambah `tk-card-elevated`
- Recurring symptom tags: tambah `shadow-sm` pada setiap span
- Cycle breakdown cards: tambah `hover:shadow-sm transition-all`
- Empty state: tukar `border-dashed border-[#DDD5CB]` ke `border-[#E5DDD2]`; tambah `bg-[#FEFCFA]`

- [ ] **Step 1:** ChartsScreen — header card tambah `tk-card-elevated`; SVG container tambah wrapper classes
- [ ] **Step 2:** SummaryScreen — header card tambah `tk-card-elevated`; stats cards tambah hover
- [ ] **Step 3:** SummaryScreen — history cycle cards tambah hover
- [ ] **Step 4:** ComparisonScreen — header card tambah `tk-card-elevated`; symptom tags tambah shadow
- [ ] **Step 5:** ComparisonScreen — empty state polish
- [ ] **Step 6:** Commit `git commit -m "style: polish analytics screens (Charts, Summary, Comparison)"`

---

## Task 16: screens/OnboardingModal.tsx — Landing page polish

**Files:**
- Modify: `src/components/screens/OnboardingModal.tsx`

**What changes:**
- Step 0 (landing) feature cards: tambah `hover:shadow-md hover:-translate-y-0.5 transition-all duration-200` pada setiap card
- "Mula Sekarang" button: tambah `shadow-md hover:shadow-lg transition-all`
- Step 1-3 dialog container: tambah `shadow-2xl`
- Step stepper dots: tambah `transition-all duration-300` (sudah ada tapi pastikan smooth)
- Couple artwork div: tambah `shadow-inner`

- [ ] **Step 1:** Feature cards (3 cards) — tambah `hover:shadow-md hover:-translate-y-0.5 transition-all duration-200`
- [ ] **Step 2:** "Mula Sekarang" button — tambah `shadow-md hover:shadow-lg transition-shadow duration-200`
- [ ] **Step 3:** Dialog container — tambah `shadow-2xl` explicit (gantikan yang ada)
- [ ] **Step 4:** Couple artwork div — tambah `shadow-inner`
- [ ] **Step 5:** Commit `git commit -m "style: polish OnboardingModal landing and setup steps"`

---

## Execution Order

Tasks **1 → 2 → 3 → 4** (foundation dulu, kemudian common components).
Tasks **5 → 6 → 7 → 8 → 9** (layout components, bebas antara satu sama lain).
Tasks **10 → 11 → 12 → 13 → 14 → 15 → 16** (screens, bebas antara satu sama lain).
Task 1 adalah prerequisite untuk semua task lain.
