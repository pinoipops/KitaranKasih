import { describe, expect, it } from 'vitest';
import { buildCycleTimeline, calculateCycleStatus, getPhaseSegments } from '../utils/cycleCalculator';
import { addDays } from '../utils/dateUtils';
import { DEFAULT_SETTINGS } from '../utils/storage';
import type { PeriodEntry } from '../types/cycle';

const entries: PeriodEntry[] = [{ id: '1', startDate: '2026-11-23', durationDays: 5 }];

describe('getPhaseSegments', () => {
  it('covers every day of the cycle exactly once, in order', () => {
    const segs = getPhaseSegments(5, 28, 14);
    expect(segs[0].startDay).toBe(1);
    expect(segs[segs.length - 1].endDay).toBe(28);
    for (let i = 1; i < segs.length; i++) {
      expect(segs[i].startDay).toBe(segs[i - 1].endDay + 1);
    }
  });

  it('agrees with the phase calculateCycleStatus reports for each day', () => {
    const settings = { ...DEFAULT_SETTINGS, defaultCycleLength: 28, defaultPeriodDuration: 5, estimatedLutealLength: 14 };
    const segs = getPhaseSegments(5, 28, 14);
    for (let day = 1; day <= 28; day++) {
      const status = calculateCycleStatus(entries, settings, addDays('2026-11-23', day - 1));
      const seg = segs.find((s) => day >= s.startDay && day <= s.endDay);
      expect(status.currentPhase).toBe(seg?.phase);
    }
  });
});

describe('buildCycleTimeline', () => {
  const settings = { ...DEFAULT_SETTINGS, defaultCycleLength: 28, defaultPeriodDuration: 5, estimatedLutealLength: 14 };

  it('returns null without period data', () => {
    const status = calculateCycleStatus([], settings, '2026-12-07');
    expect(buildCycleTimeline(status, 5, 14)).toBeNull();
  });

  it('reports today, the next phase and the next period', () => {
    const status = calculateCycleStatus(entries, settings, '2026-12-07');
    const t = buildCycleTimeline(status, 5, 14)!;
    expect(t.todayDay).toBe(15);
    expect(t.todayDate).toBe('2026-12-07');
    expect(t.currentPhase).toBe('ovulasi_anggaran');
    expect(t.nextPhase?.phase).toBe('luteal');
    expect(t.nextPhase?.startDate).toBe('2026-12-08');
    expect(t.nextPhase?.daysUntil).toBe(1);
    expect(t.nextPeriodDate).toBe('2026-12-21');
    expect(t.daysUntilNextPeriod).toBe(14);
  });

  it('has no next phase in luteal; the next period is what follows', () => {
    const status = calculateCycleStatus(entries, settings, '2026-12-15');
    const t = buildCycleTimeline(status, 5, 14)!;
    expect(t.currentPhase).toBe('luteal');
    expect(t.nextPhase).toBeNull();
  });
});
