import { describe, it, expect } from 'vitest';
import { effectiveSeverity, symptomChartValue } from '../utils/symptomSeverity';
import type { DailyLog } from '../types/cycle';

const base: DailyLog = {
  date: '2026-11-25',
  author: 'isteri',
  mood: 'tenang',
  energyLevel: 3,
  physicalSymptoms: ['senggugut'],
  symptomSeverity: 1,
  sleepHours: 7,
  updatedAt: '2026-11-25T00:00:00.000Z',
};

describe('effectiveSeverity (saved value)', () => {
  it('keeps slider value when a real symptom is chosen', () => {
    expect(effectiveSeverity(['senggugut', 'kembung'], 4)).toBe(4);
  });
  it('is 0 for "tiada" even if the slider was raised earlier', () => {
    expect(effectiveSeverity(['tiada'], 4)).toBe(0);
  });
  it('is 0 when no symptoms are selected', () => {
    expect(effectiveSeverity([], 3)).toBe(0);
  });
});

describe('symptomChartValue (plotted value)', () => {
  it('plots a real symptom at its severity, never 0', () => {
    expect(symptomChartValue(base)).toBe(1);
  });
  it('plots 0 for a "tiada" log even with stale severity (legacy data)', () => {
    expect(symptomChartValue({ ...base, physicalSymptoms: ['tiada'], symptomSeverity: 4 })).toBe(0);
  });
  it('falls back to 3 for a real symptom with no stored severity', () => {
    expect(symptomChartValue({ ...base, symptomSeverity: undefined })).toBe(3);
  });
  it('clamps out-of-range severity to 1-5 for real symptoms', () => {
    expect(symptomChartValue({ ...base, symptomSeverity: 9 })).toBe(5);
    expect(symptomChartValue({ ...base, symptomSeverity: 0 })).toBe(1);
  });
});
