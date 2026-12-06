# SDD Ledger — Bug Fix Audit 2026-12-06

Branch: fix/bugs-audit-2026-12-06

## Tasks

| Bug | File | Status |
|-----|------|--------|
| BUG-01: LogScreen state tidak reset bila tukar tarikh kosong | LogScreen.tsx | pending |
| BUG-02: getXCoord division by zero bila 1 data point | ChartsScreen.tsx | pending |
| BUG-03: Y-axis labels silap nombor | ChartsScreen.tsx | pending |
| BUG-04: SummaryScreen papar defaultCycleLength bukan actual | SummaryScreen.tsx | pending |
| BUG-05: ComparisonScreen avgEnergy impute 3 untuk null | ComparisonScreen.tsx | pending |
| BUG-06: Tab "Lain-lain" sepatutnya "Tidur" | ChartsScreen.tsx | pending |
| BUG-07: selectedCycleIndex orphan — tambah cycle selector UI | ChartsScreen.tsx | pending |
| BUG-08: DisclaimerBox URL typo "googblogs" | DisclaimerBox.tsx | pending |
| BUG-09: phaseGroup hardcoded 'haid' dalam fallback mode | ChartsScreen.tsx | pending |

## Rulings

- Ruling: BUG-07 scope — tambah UI cycle selector sebagai bahagian fix, bukan feature baru. State sudah ada dalam kod, feature separuh siap adalah bug. — Cost if wrong: scope creep minimal, hanya ~20 baris UI tambahan.
- Ruling: Testing strategy — Vitest unit tests cover calculator logic sahaja. UI state bugs (BUG-01, BUG-07) tidak ada component test harness (no @testing-library/react setup). Verification via: (a) unit tests untuk logic bugs, (b) visual browser check untuk UI state bugs. — Cost if wrong: UI regressions undetected until manual QA.

## Progress Log
