/**
 * Teman Kitaran — Engine Stress Test
 * Tests edge cases beyond the existing suite
 */
import { describe, expect, it } from 'vitest';
import {
  calculateCycleHistory,
  calculateCycleStatus,
  getDayClassification,
} from '../utils/cycleCalculator';
import { addDays, diffDays } from '../utils/dateUtils';
import { DEFAULT_SETTINGS } from '../utils/storage';
import type { PeriodEntry } from '../types/cycle';

// ─── EDGE CASE 1: Kitaran sangat pendek (21 hari) ───────────────────────────
describe('Edge Case — Kitaran Pendek 21 Hari', () => {
  const shortSettings = { ...DEFAULT_SETTINGS, defaultCycleLength: 21, estimatedLutealLength: 14 };
  const entries: PeriodEntry[] = [
    { id: '1', startDate: '2026-11-01', durationDays: 4 },
  ];

  it('fasa haid berakhir pada hari 4', () => {
    const d4 = calculateCycleStatus(entries, shortSettings, '2026-11-04');
    expect(d4.currentPhase).toBe('haid');
    expect(d4.currentDayInCycle).toBe(4);
  });

  it('fasa folikular hanya hari 5 — kitaran pendek = folikular sangat singkat', () => {
    // ovDay = max(4+2, 21-14) = max(6,7) = 7
    // Day 5: 5 < (7-1=6) → true → folikular
    // Day 6: 6 < 6 → false; 6 <= 8 → true → ovulasi_anggaran (compressed!)
    const d5 = calculateCycleStatus(entries, shortSettings, '2026-11-05');
    expect(d5.currentPhase).toBe('folikular');
    // Day 6 sudah masuk ovulasi kerana kitaran pendek — engine betul
    const d6 = calculateCycleStatus(entries, shortSettings, '2026-11-06');
    expect(d6.currentPhase).toBe('ovulasi_anggaran');
  });

  it('unjuran kitaran seterusnya = D1 + 21', () => {
    const s = calculateCycleStatus(entries, shortSettings, '2026-11-01');
    expect(s.estimatedNextPeriodStart).toBe('2026-11-22');
  });

  it('3 kitaran lengkap memberikan purata betul', () => {
    const threeShort: PeriodEntry[] = [
      { id: '1', startDate: '2026-09-01', durationDays: 4 },
      { id: '2', startDate: '2026-09-22', durationDays: 4 }, // 21 hari
      { id: '3', startDate: '2026-10-13', durationDays: 4 }, // 21 hari
      { id: '4', startDate: '2026-11-03', durationDays: 4 }, // 21 hari
    ];
    const h = calculateCycleHistory(threeShort, 4);
    expect(h.canShowAverage).toBe(true);
    expect(h.averageCycleLength).toBe(21);
    expect(h.cycles.length).toBe(3);
  });
});

// ─── EDGE CASE 2: Kitaran sangat panjang (40 hari) ──────────────────────────
describe('Edge Case — Kitaran Panjang 40 Hari', () => {
  const longSettings = { ...DEFAULT_SETTINGS, defaultCycleLength: 40, estimatedLutealLength: 14 };
  const entries: PeriodEntry[] = [
    { id: '1', startDate: '2026-10-01', durationDays: 7 },
  ];

  it('fasa haid berakhir hari 7, bukan hari 5 (default)', () => {
    const d7 = calculateCycleStatus(entries, longSettings, '2026-10-07');
    expect(d7.currentPhase).toBe('haid');
    const d8 = calculateCycleStatus(entries, longSettings, '2026-10-08');
    expect(d8.currentPhase).toBe('folikular');
  });

  it('ovulasi anggaran sekitar hari 26 (40 - 14)', () => {
    // ovDay = max(7+2, 40-14) = max(9, 26) = 26
    const d26 = calculateCycleStatus(entries, longSettings, '2026-10-26');
    expect(d26.currentDayInCycle).toBe(26);
    expect(d26.currentPhase).toBe('ovulasi_anggaran');
  });

  it('fasa luteal aktif selepas ovulasi', () => {
    const d28 = calculateCycleStatus(entries, longSettings, '2026-10-28');
    expect(d28.currentPhase).toBe('luteal');
  });
});

// ─── EDGE CASE 3: Dua rekod bertindih (data input error) ────────────────────
describe('Edge Case — Rekod Haid Bertindih', () => {
  it('kedua-dua rekod diproses, hanya tarikh awal yang relevan digunakan', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5 },
      { id: '2', startDate: '2026-10-03', durationDays: 5 }, // bertindih dengan entry 1
    ];
    // Should not crash, entry 2 starts D1 from Oct 3
    const h = calculateCycleHistory(entries, 5);
    // cycle length = Oct 3 - Oct 1 = 2 days (unusual but valid)
    expect(h.cycles.length).toBe(1);
    expect(h.cycles[0].cycleLength).toBe(2);
  });
});

// ─── EDGE CASE 4: Kitaran merentas tahun baru ───────────────────────────────
describe('Edge Case — Merentas Tahun Baru', () => {
  const entries: PeriodEntry[] = [
    { id: '1', startDate: '2025-12-20', durationDays: 5 },
  ];

  it('hari ke-12 jatuh pada tahun berikutnya (Jan 1)', () => {
    const jan1 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-01-01');
    expect(jan1.currentDayInCycle).toBe(13); // Dec 20 to Jan 1 = 12 days apart → day 13
    expect(jan1.currentPhase).not.toBe('haid');
  });

  it('unjuran kitaran seterusnya merentas tahun dengan betul', () => {
    const s = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2025-12-20');
    expect(s.estimatedNextPeriodStart).toBe('2026-01-17'); // Dec 20 + 28 = Jan 17
  });
});

// ─── EDGE CASE 5: Rekod masa depan (tarikh haid belum berlaku) ───────────────
describe('Edge Case — Rekod Masa Depan', () => {
  it('rekod haid masa depan tidak mempengaruhi lastPeriodStart dan currentDayInCycle', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5 },
      { id: '2', startDate: '2026-12-25', durationDays: 5 }, // masa depan
    ];
    // Status pada Nov 1 — lastPeriodStart dan currentDay berdasarkan entry 1 sahaja
    const nov1 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-11-01');
    expect(nov1.lastPeriodStart).toBe('2026-10-01'); // bukan Dec 25
    expect(nov1.currentDayInCycle).toBe(32); // Nov 1 - Oct 1 = 31 days → day 32
  });

  it('KNOWN LIMITATION: rekod masa depan mendistort effectiveCycleLength dan unjuran', () => {
    // calculateCycleHistory memproses SEMUA entries termasuk masa depan.
    // Oct 1 → Dec 25 = 85 hari → engine anggap cycleLength = 85, bukan 28.
    // Ini adalah tingkah laku engine yang diketahui dan belum diperbaiki.
    // Test ini mendokumenkan had ini supaya regresi dapat dikesan.
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5 },
      { id: '2', startDate: '2026-12-25', durationDays: 5 }, // masa depan
    ];
    const nov1 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-11-01');
    // Oct 1 + 85 = Dec 25 (distorted) — bukan Oct 1 + 28 = Oct 29
    // Ini bukan hari 29 Okt, engine sudah distort kepada 25 Dis
    expect(nov1.estimatedNextPeriodStart).toBe('2026-12-25'); // distorted — sengaja didokumen
    // Jika fix diimplementasi (tapis entries masa depan), nilai ini perlu dikemas kini kepada:
    // expect(nov1.estimatedNextPeriodStart).toBe('2026-10-29'); // Oct 1 + 28
  });
});

// ─── EDGE CASE 6: Ketepatan getDayClassification untuk 3 kitaran ke hadapan ──
describe('Edge Case — Klasifikasi Tarikh Masa Hadapan (3 Kitaran)', () => {
  const entries: PeriodEntry[] = [
    { id: '1', startDate: '2026-10-01', durationDays: 5 },
  ];

  it('kitaran 1 ke hadapan ditanda sebagai Anggaran', () => {
    // Oct 1 + 28 = Oct 29
    const d = getDayClassification('2026-10-29', entries, DEFAULT_SETTINGS);
    expect(d.isEstimatedPeriod).toBe(true);
    expect(d.isRecordedPeriod).toBe(false);
  });

  it('kitaran 2 ke hadapan ditanda sebagai Anggaran', () => {
    // Oct 1 + 56 = Nov 26
    const d = getDayClassification('2026-11-26', entries, DEFAULT_SETTINGS);
    expect(d.isEstimatedPeriod).toBe(true);
  });

  it('kitaran 3 ke hadapan ditanda sebagai Anggaran', () => {
    // Oct 1 + 84 = Dec 24
    const d = getDayClassification('2026-12-24', entries, DEFAULT_SETTINGS);
    expect(d.isEstimatedPeriod).toBe(true);
  });

  it('kitaran 4 ke hadapan (melebihi 3) TIDAK ditanda sebagai Anggaran', () => {
    // Oct 1 + 112 = Jan 21
    const d = getDayClassification('2027-01-21', entries, DEFAULT_SETTINGS);
    expect(d.isEstimatedPeriod).toBe(false); // batas 3 kitaran
  });
});

// ─── EDGE CASE 7: isEstimateUncertain logic ──────────────────────────────────
describe('Edge Case — Kepastian Unjuran', () => {
  it('isEstimateUncertain TRUE bila hanya 1 kitaran', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5 },
    ];
    const s = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-10-15');
    expect(s.isEstimateUncertain).toBe(true);
  });

  it('isEstimateUncertain TRUE bila haid tertunggak > cycleLength + 14', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-01-01', durationDays: 5 },
      { id: '2', startDate: '2026-01-29', durationDays: 5 }, // 2 entries = 1 kitaran lengkap
    ];
    // Jan 29 → Apr 8 = 69 hari selepas period terakhir → hari ke-70 dalam kitaran.
    // Threshold: effectiveCycleLength (28) + 14 = 42 hari. 69 > 42 → isEstimateUncertain TRUE.
    const late = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-04-08');
    expect(late.isEstimateUncertain).toBe(true);
    expect(late.uncertaintyReason).toContain('Tempoh sejak haid terakhir');
  });

  it('isEstimateUncertain FALSE apabila dalam kitaran normal', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5 },
      { id: '2', startDate: '2026-10-29', durationDays: 5 },
    ];
    const s = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-11-10');
    expect(s.isEstimateUncertain).toBe(false);
  });
});

// ─── EDGE CASE 8: Purata dikira betul dengan kitaran tidak sekata ─────────────
describe('Edge Case — Kitaran Tidak Sekata', () => {
  it('purata 3 kitaran panjang berbeza dikira dengan betul', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-01-01' },
      { id: '2', startDate: '2026-01-25' }, // 24 hari
      { id: '3', startDate: '2026-02-28' }, // 34 hari
      { id: '4', startDate: '2026-03-25' }, // 25 hari
    ];
    const h = calculateCycleHistory(entries, 5);
    expect(h.canShowAverage).toBe(true);
    // (24 + 34 + 25) / 3 = 83/3 = 27.67 → round = 28
    expect(h.averageCycleLength).toBe(28);
    expect(h.shortestCycle).toBe(24);
    expect(h.longestCycle).toBe(34);
  });
});
