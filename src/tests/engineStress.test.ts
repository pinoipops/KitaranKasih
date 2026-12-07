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
    const d5 = calculateCycleStatus(entries, shortSettings, '2026-11-05');
    expect(d5.currentPhase).toBe('folikular');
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
      { id: '2', startDate: '2026-09-22', durationDays: 4 },
      { id: '3', startDate: '2026-10-13', durationDays: 4 },
      { id: '4', startDate: '2026-11-03', durationDays: 4 },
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
      { id: '2', startDate: '2026-10-03', durationDays: 5 },
    ];
    const h = calculateCycleHistory(entries, 5);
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
    expect(jan1.currentDayInCycle).toBe(13);
    expect(jan1.currentPhase).not.toBe('haid');
  });

  it('unjuran kitaran seterusnya merentas tahun dengan betul', () => {
    const s = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2025-12-20');
    expect(s.estimatedNextPeriodStart).toBe('2026-01-17');
  });
});

// ─── EDGE CASE 5: Rekod masa depan (tarikh haid belum berlaku) ───────────────
describe('Edge Case — Rekod Masa Depan', () => {
  it('rekod haid masa depan tidak mempengaruhi lastPeriodStart dan currentDayInCycle', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5 },
      { id: '2', startDate: '2026-12-25', durationDays: 5 },
    ];
    const nov1 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-11-01');
    expect(nov1.lastPeriodStart).toBe('2026-10-01');
    expect(nov1.currentDayInCycle).toBe(32);
  });

  it('rekod masa depan tidak mendistorsi unjuran apabila purata 3-kitaran belum mencukupi', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5 },
      { id: '2', startDate: '2026-12-25', durationDays: 5 },
    ];
    const nov1 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-11-01');
    expect(nov1.estimatedNextPeriodStart).toBe('2026-10-29');
    expect(nov1.isEstimateUncertain).toBe(true);
  });
});

// ─── EDGE CASE 6: Ketepatan getDayClassification untuk 3 kitaran ke hadapan ──
describe('Edge Case — Klasifikasi Tarikh Masa Hadapan (3 Kitaran)', () => {
  const entries: PeriodEntry[] = [
    { id: '1', startDate: '2026-10-01', durationDays: 5 },
  ];

  it('kitaran 1 ke hadapan ditanda sebagai Anggaran', () => {
    const d = getDayClassification('2026-10-29', entries, DEFAULT_SETTINGS);
    expect(d.isEstimatedPeriod).toBe(true);
    expect(d.isRecordedPeriod).toBe(false);
  });

  it('kitaran 2 ke hadapan ditanda sebagai Anggaran', () => {
    const d = getDayClassification('2026-11-26', entries, DEFAULT_SETTINGS);
    expect(d.isEstimatedPeriod).toBe(true);
  });

  it('kitaran 3 ke hadapan ditanda sebagai Anggaran', () => {
    const d = getDayClassification('2026-12-24', entries, DEFAULT_SETTINGS);
    expect(d.isEstimatedPeriod).toBe(true);
  });

  it('kitaran 4 ke hadapan (melebihi 3) TIDAK ditanda sebagai Anggaran', () => {
    const d = getDayClassification('2027-01-21', entries, DEFAULT_SETTINGS);
    expect(d.isEstimatedPeriod).toBe(false);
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

  it('isEstimateUncertain TRUE bila kitaran lengkap kurang daripada 3', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-01-01', durationDays: 5 },
      { id: '2', startDate: '2026-01-29', durationDays: 5 },
    ];
    const late = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-04-08');
    expect(late.isEstimateUncertain).toBe(true);
    expect(late.uncertaintyReason).toContain('Purata 3-kitaran belum mencukupi');
  });

  it('isEstimateUncertain TRUE bila haid tertunggak > cycleLength + 14 dengan >= 3 kitaran lengkap', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-06-01', durationDays: 5 },
      { id: '2', startDate: '2026-06-29', durationDays: 5 },
      { id: '3', startDate: '2026-07-27', durationDays: 5 },
      { id: '4', startDate: '2026-08-24', durationDays: 5 },
    ];
    const overdue = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-10-10');
    expect(overdue.isEstimateUncertain).toBe(true);
    expect(overdue.uncertaintyReason).toContain('Tempoh sejak haid terakhir');
  });

  it('isEstimateUncertain FALSE apabila dalam kitaran normal dengan >= 3 kitaran lengkap', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-07-01', durationDays: 5 },
      { id: '2', startDate: '2026-07-29', durationDays: 5 },
      { id: '3', startDate: '2026-08-26', durationDays: 5 },
      { id: '4', startDate: '2026-09-23', durationDays: 5 },
    ];
    const s = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-10-11');
    expect(s.isEstimateUncertain).toBe(false);
  });
});

// ─── EDGE CASE 8: Purata dikira betul dengan kitaran tidak sekata ─────────────
describe('Edge Case — Kitaran Tidak Sekata', () => {
  it('purata 3 kitaran panjang berbeza dikira dengan betul', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-01-01' },
      { id: '2', startDate: '2026-01-25' },
      { id: '3', startDate: '2026-02-28' },
      { id: '4', startDate: '2026-03-25' },
    ];
    const h = calculateCycleHistory(entries, 5);
    expect(h.canShowAverage).toBe(true);
    expect(h.averageCycleLength).toBe(28);
    expect(h.shortestCycle).toBe(24);
    expect(h.longestCycle).toBe(34);
  });
});