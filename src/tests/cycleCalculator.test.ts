import { describe, expect, it } from 'vitest';
import {
  calculateCycleHistory,
  calculateCycleStatus,
  getDayClassification,
  PHASE_CONFIG,
  sortPeriodEntries,
} from '../utils/cycleCalculator';
import { addDays, diffDays, isLeapYear, isValidISODate, parseISODate } from '../utils/dateUtils';
import { DEFAULT_SETTINGS } from '../utils/storage';
import { PeriodEntry } from '../types/cycle';

describe('Teman Kitaran — Date Utils & Leap Year', () => {
  it('correctly identifies leap years', () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2026)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(1900)).toBe(false);
  });

  it('calculates calendar difference accurately across month boundaries', () => {
    expect(diffDays('2026-03-01', '2026-02-28')).toBe(1);
    expect(diffDays('2026-01-01', '2025-12-31')).toBe(1);
    expect(diffDays('2026-10-26', '2026-10-26')).toBe(0);
    expect(diffDays('2026-10-20', '2026-10-26')).toBe(-6);
    expect(addDays('2024-02-28', 1)).toBe('2024-02-29');
  });

  it('validates ISO dates properly and throws on invalid parseISODate', () => {
    expect(isValidISODate('2026-02-28')).toBe(true);
    expect(isValidISODate('2026-02-29')).toBe(false);
    expect(isValidISODate('2024-02-29')).toBe(true);
    expect(isValidISODate('invalid-date')).toBe(false);
    expect(isValidISODate('2026-13-01')).toBe(false);
    expect(() => parseISODate('2026-02-30')).toThrow();
  });
});

describe('Teman Kitaran — Cycle Calculations & Rules', () => {
  it('returns empty/uncertain state when no period records exist', () => {
    const status = calculateCycleStatus([], DEFAULT_SETTINGS, '2026-10-26');
    expect(status.currentDayInCycle).toBeNull();
    expect(status.currentPhase).toBeNull();
    expect(status.isEstimateUncertain).toBe(true);
    expect(status.recordedCycleCount).toBe(0);
  });

  it('sorts out-of-order period entries chronologically', () => {
    const unsorted: PeriodEntry[] = [
      { id: '2', startDate: '2026-09-28' },
      { id: '1', startDate: '2026-08-31' },
    ];
    const sorted = sortPeriodEntries(unsorted);
    expect(sorted[0].id).toBe('1');
    expect(sorted[1].id).toBe('2');
  });

  it('accurately calculates day of cycle and phase for a recorded period', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-20', durationDays: 5 },
    ];

    const day1 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-10-20');
    expect(day1.currentDayInCycle).toBe(1);
    expect(day1.currentPhase).toBe('haid');
    expect(day1.phaseDetails?.key).toBe(PHASE_CONFIG.haid.key);

    const day5 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-10-24');
    expect(day5.currentDayInCycle).toBe(5);
    expect(day5.currentPhase).toBe('haid');

    const day8 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-10-27');
    expect(day8.currentDayInCycle).toBe(8);
    expect(day8.currentPhase).toBe('folikular');

    const day14 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-11-02');
    expect(day14.currentDayInCycle).toBe(14);
    expect(day14.currentPhase).toBe('ovulasi_anggaran');

    const day22 = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-11-10');
    expect(day22.currentDayInCycle).toBe(22);
    expect(day22.currentPhase).toBe('luteal');
  });

  it('handles targetDate prior to first recorded period and overdue cycle uncertainty', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-07-01' },
      { id: '2', startDate: '2026-07-29' },
      { id: '3', startDate: '2026-08-26' },
      { id: '4', startDate: '2026-09-23' },
    ];

    const beforeFirst = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-06-15');
    expect(beforeFirst.currentDayInCycle).toBeNull();
    expect(beforeFirst.currentPhase).toBeNull();

    const overdue = calculateCycleStatus(entries, DEFAULT_SETTINGS, '2026-11-15');
    expect(overdue.isEstimateUncertain).toBe(true);
    expect(overdue.uncertaintyReason).toBeDefined();
  });

  it('STRICT REQUIREMENT: Does NOT present 3-cycle average unless at least 3 valid cycles exist', () => {
    const summary1 = calculateCycleHistory([
      { id: '1', startDate: '2026-08-01' },
    ]);
    expect(summary1.canShowAverage).toBe(false);
    expect(summary1.averageCycleLength).toBeNull();

    const summary2 = calculateCycleHistory([
      { id: '1', startDate: '2026-08-01' },
      { id: '2', startDate: '2026-08-29' },
    ]);
    expect(summary2.canShowAverage).toBe(false);
    expect(summary2.averageCycleLength).toBeNull();
    expect(summary2.cycles.length).toBe(1);

    const summary3 = calculateCycleHistory([
      { id: '1', startDate: '2026-07-01' },
      { id: '2', startDate: '2026-07-29' },
      { id: '3', startDate: '2026-08-27' },
    ]);
    expect(summary3.canShowAverage).toBe(false);
    expect(summary3.averageCycleLength).toBeNull();
    expect(summary3.cycles.length).toBe(2);

    const summary4 = calculateCycleHistory([
      { id: '1', startDate: '2026-07-01' },
      { id: '2', startDate: '2026-07-29' },
      { id: '3', startDate: '2026-08-27' },
      { id: '4', startDate: '2026-09-24' },
    ]);
    expect(summary4.canShowAverage).toBe(true);
    expect(summary4.averageCycleLength).toBe(28);
    expect(summary4.cycles.length).toBe(3);
  });

  it('correctly distinguishes recorded period vs estimated future period on calendar', () => {
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5, isEstimated: false },
    ];

    const recDay = getDayClassification('2026-10-02', entries, DEFAULT_SETTINGS);
    expect(recDay.isRecordedPeriod).toBe(true);
    expect(recDay.isEstimatedPeriod).toBe(false);

    const estDay = getDayClassification('2026-10-29', entries, DEFAULT_SETTINGS);
    expect(estDay.isRecordedPeriod).toBe(false);
    expect(estDay.isEstimatedPeriod).toBe(true);

    const midDay = getDayClassification('2026-10-15', entries, DEFAULT_SETTINGS);
    expect(midDay.isRecordedPeriod).toBe(false);
    expect(midDay.isEstimatedPeriod).toBe(false);
    expect(midDay.estimatedPhase).toBe('ovulasi_anggaran');
  });

  it('supports custom user-configured cycle lengths (e.g. 35 days)', () => {
    const customSettings = {
      ...DEFAULT_SETTINGS,
      defaultCycleLength: 35,
      estimatedLutealLength: 14,
    };
    const entries: PeriodEntry[] = [
      { id: '1', startDate: '2026-10-01', durationDays: 5 },
    ];
    const status = calculateCycleStatus(entries, customSettings, '2026-10-15');
    expect(status.currentDayInCycle).toBe(15);
    expect(status.currentPhase).toBe('folikular');
    expect(status.estimatedNextPeriodStart).toBe('2026-11-05');
  });
});