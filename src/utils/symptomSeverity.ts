import type { DailyLog } from '../types/cycle';

/** True when at least one real symptom (not "tiada") is selected. */
export function hasRealSymptoms(symptoms: string[]): boolean {
  return symptoms.length > 0 && !symptoms.includes('tiada');
}

/**
 * Severity to persist: 0 means "no symptom". The slider is hidden for
 * "Tiada Gejala", so a stale slider value must never be saved with it.
 */
export function effectiveSeverity(symptoms: string[], sliderValue: number): number {
  return hasRealSymptoms(symptoms) ? sliderValue : 0;
}

/**
 * Value plotted on the symptom chart (0 = none, 1-5 = severity).
 * Derived from the symptoms too, so legacy logs saved with a stale
 * severity next to "tiada" still plot as 0.
 */
export function symptomChartValue(log: DailyLog): number {
  if (!hasRealSymptoms(log.physicalSymptoms)) return 0;
  const raw = log.symptomSeverity ?? 3;
  return Math.min(5, Math.max(1, raw));
}
