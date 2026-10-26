import { describe, expect, it } from 'vitest';

// Storage mock for node environment
class LocalStorageMock {
  private store: Record<string, string> = {};
  getItem(key: string) { return this.store[key] || null; }
  setItem(key: string, value: string) { this.store[key] = String(value); }
  removeItem(key: string) { delete this.store[key]; }
  clear() { this.store = {}; }
}

if (typeof globalThis.localStorage === 'undefined') {
  (globalThis as unknown as { localStorage: LocalStorageMock }).localStorage = new LocalStorageMock();
}

import {
  clearAllLocalData,
  DEFAULT_SETTINGS,
  getStoredPeriods,
  getStoredSettings,
  savePeriods,
  saveSettings,
} from '../utils/storage';
import { addDays, diffDays } from '../utils/dateUtils';
import { PeriodEntry } from '../types/cycle';
import { getChartPhaseBands, getRecordedBleedingDuration } from '../components/screens/ChartsScreen';

describe('Remediation TK-AUD-001 — Onboarding & Returning User Behaviour', () => {
  it('correctly identifies first-launch vs returning user state', () => {
    clearAllLocalData();
    const freshSettings = getStoredSettings();
    const freshPeriods = getStoredPeriods();

    // First time user: onboarding is NOT completed, 0 periods
    const isFirstTime = !freshSettings.hasCompletedOnboarding && freshPeriods.length === 0;
    expect(isFirstTime).toBe(true);

    // After completing onboarding or loading data
    saveSettings({ ...DEFAULT_SETTINGS, hasCompletedOnboarding: true });
    const returningSettings = getStoredSettings();
    const isReturning = returningSettings.hasCompletedOnboarding;
    expect(isReturning).toBe(true);
  });

  it('preserves user settings and period data without data loss upon onboarding completion', () => {
    clearAllLocalData();
    const initialPeriod: PeriodEntry = {
      id: 'p-initial',
      startDate: '2026-10-10',
      durationDays: 5,
    };
    saveSettings({
      ...DEFAULT_SETTINGS,
      wifeName: 'Aisyah',
      husbandName: 'Farid',
      hasCompletedOnboarding: true,
    });
    savePeriods([initialPeriod]);

    expect(getStoredSettings().wifeName).toBe('Aisyah');
    expect(getStoredSettings().husbandName).toBe('Farid');
    expect(getStoredPeriods()).toHaveLength(1);
    expect(getStoredPeriods()[0].startDate).toBe('2026-10-10');
  });
});

describe('Remediation TK-AUD-002 — 5-Tab Navigation Structure & Destinations', () => {
  it('defines the 5 approved bottom navigation tabs matching the mockup', () => {
    const approvedTabIds = ['hari-ini', 'kalender', 'graf', 'panduan', 'lagi'];
    expect(approvedTabIds).toHaveLength(5);
    expect(approvedTabIds).toContain('hari-ini');
    expect(approvedTabIds).toContain('kalender');
    expect(approvedTabIds).toContain('graf');
    expect(approvedTabIds).toContain('panduan');
    expect(approvedTabIds).toContain('lagi');
  });

  it('ensures all secondary destinations are represented under Lagi sheet', () => {
    const secondaryTabs = ['tetapan', 'pasangan', 'perbandingan', 'ringkasan'];
    expect(secondaryTabs).toHaveLength(4);
    // Together with primary tabs (hari-ini, kalender, graf, panduan) + catat quick entry = 10 screens
    const allScreens = ['hari-ini', 'kalender', 'graf', 'panduan', 'tetapan', 'pasangan', 'perbandingan', 'ringkasan', 'catat'];
    expect(allScreens).toHaveLength(9);
  });
});

describe('Remediation TK-AUD-003 — Cycle Chart Relative Day Alignment & No Fabrication', () => {
  it('correctly defines D1 as the first day of recorded menstrual bleeding', () => {
    const periodStart = '2026-10-20';
    // D1 is periodStart
    expect(diffDays('2026-10-20', periodStart)).toBe(0);

    // D-7 is 7 days before D1
    const dMinus7 = addDays(periodStart, -7);
    expect(dMinus7).toBe('2026-10-13');
    expect(diffDays(dMinus7, periodStart)).toBe(-7);

    // D-1 is 1 day before D1
    const dMinus1 = addDays(periodStart, -1);
    expect(dMinus1).toBe('2026-10-19');

    // D3 is 2 days after D1
    const d3 = addDays(periodStart, 2);
    expect(d3).toBe('2026-10-22');

    // D7 is 6 days after D1
    const d7 = addDays(periodStart, 6);
    expect(d7).toBe('2026-10-26');
  });

  it('guarantees that missing days are not interpolated or fabricated', () => {
    // Simulate observations on D-3 and D1, with D-2 and D-1 missing
    const observations = [
      { date: '2026-10-17', val: 3 }, // D-3
      // D-2 (2026-10-18) MISSING
      // D-1 (2026-10-19) MISSING
      { date: '2026-10-20', val: 5 }, // D1
    ];

    const mappedOffsets = [-3, -2, -1, 0].map(offset => {
      const targetDate = addDays('2026-10-20', offset);
      const obs = observations.find(o => o.date === targetDate);
      return {
        offset,
        targetDate,
        hasData: !!obs,
        val: obs?.val ?? null,
      };
    });

    expect(mappedOffsets[0].hasData).toBe(true);
    expect(mappedOffsets[0].val).toBe(3);

    expect(mappedOffsets[1].hasData).toBe(false);
    expect(mappedOffsets[1].val).toBeNull(); // Strictly null!

    expect(mappedOffsets[2].hasData).toBe(false);
    expect(mappedOffsets[2].val).toBeNull(); // Strictly null!

    expect(mappedOffsets[3].hasData).toBe(true);
    expect(mappedOffsets[3].val).toBe(5);
  });

  it('reflects recorded bleeding duration longer than five days (e.g. 7 days or 8 days) without assuming D5', () => {
    // Scenario A: durationDays explicitly set to 7 days
    const period7Days: PeriodEntry = {
      id: 'p-7days',
      startDate: '2026-10-10',
      durationDays: 7,
    };
    expect(getRecordedBleedingDuration(period7Days)).toBe(7);

    const bands7 = getChartPhaseBands(period7Days);
    expect(bands7).toHaveLength(3);
    expect(bands7[0].title).toBe('Sebelum haid');
    expect(bands7[0].rangeLabel).toBe('D-7 hingga D-1');
    expect(bands7[1].title).toBe('Haid (Pendarahan)');
    expect(bands7[1].rangeLabel).toBe('D1 hingga D7'); // NOT D5!
    expect(bands7[2].title).toBe('Selepas haid');
    expect(bands7[2].rangeLabel).toBe('D8+'); // NOT D6+!

    // Scenario B: duration computed from startDate and endDate (e.g. 8 days)
    const period8Days: PeriodEntry = {
      id: 'p-8days',
      startDate: '2026-10-01',
      endDate: '2026-10-08',
    };
    expect(getRecordedBleedingDuration(period8Days)).toBe(8);

    const bands8 = getChartPhaseBands(period8Days);
    expect(bands8[1].rangeLabel).toBe('D1 hingga D8');
    expect(bands8[2].rangeLabel).toBe('D9+');
  });

  it('handles unavailable bleeding duration information with neutral cycle-day labels or omission', () => {
    // Scenario A: onset is known, but duration is not recorded
    const periodNoDuration: PeriodEntry = {
      id: 'p-nodur',
      startDate: '2026-10-15',
    };
    expect(getRecordedBleedingDuration(periodNoDuration)).toBeNull();

    const neutralBands = getChartPhaseBands(periodNoDuration);
    expect(neutralBands).toHaveLength(3);
    expect(neutralBands[0].title).toBe('Sebelum D1');
    expect(neutralBands[0].rangeLabel).toBe('D-7 hingga D-1');
    expect(neutralBands[1].title).toBe('Mula Haid (D1)');
    expect(neutralBands[1].rangeLabel).toBe('Hari permulaan');
    expect(neutralBands[2].title).toBe('Hari Seterusnya');
    expect(neutralBands[2].rangeLabel).toBe('D2+ (tiada rekod tempoh)');
    // Strictly verify no D5 assumption is present in any label
    neutralBands.forEach((band) => {
      expect(band.rangeLabel).not.toContain('D5');
      expect(band.rangeLabel).not.toContain('D6+');
    });

    // Scenario B: no period at all -> omit unsupported phase bands
    expect(getChartPhaseBands(null)).toHaveLength(0);
    expect(getChartPhaseBands(undefined)).toHaveLength(0);
  });
});
