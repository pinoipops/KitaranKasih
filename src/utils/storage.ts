import { DailyLog, PartnerNote, PeriodEntry, UserSettings } from '../types/cycle';
import { addDays, getTodayISO } from './dateUtils';

const STORAGE_KEYS = {
  SETTINGS: 'teman_kitaran_settings_v1',
  PERIODS: 'teman_kitaran_periods_v1',
  DAILY_LOGS: 'teman_kitaran_daily_logs_v1',
  PARTNER_NOTES: 'teman_kitaran_partner_notes_v1',
  IS_SAMPLE_DATA: 'teman_kitaran_is_sample_data_v1',
};

export const DEFAULT_SETTINGS: UserSettings = {
  wifeName: 'Isteri',
  husbandName: 'Suami',
  defaultCycleLength: 28,
  defaultPeriodDuration: 5,
  estimatedLutealLength: 14,
  hasCompletedOnboarding: false,
  showSampleDataNotification: false,
  partnerSharingConsent: false, // Default is private!
};

// Safe localStorage wrapper
export function getStoredSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch (e) {
    console.error('Failed to parse settings from localStorage', e);
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings', e);
  }
}

export function getStoredPeriods(): PeriodEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PERIODS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to parse periods', e);
    return [];
  }
}

export function savePeriods(periods: PeriodEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PERIODS, JSON.stringify(periods));
  } catch (e) {
    console.error('Failed to save periods', e);
  }
}

export function getStoredDailyLogs(): DailyLog[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DAILY_LOGS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to parse daily logs', e);
    return [];
  }
}

export function saveDailyLogs(logs: DailyLog[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.DAILY_LOGS, JSON.stringify(logs));
  } catch (e) {
    console.error('Failed to save daily logs', e);
  }
}

export function getStoredPartnerNotes(): PartnerNote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PARTNER_NOTES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to parse partner notes', e);
    return [];
  }
}

export function savePartnerNotes(notes: PartnerNote[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PARTNER_NOTES, JSON.stringify(notes));
  } catch (e) {
    console.error('Failed to save partner notes', e);
  }
}

export function isSampleDataActive(): boolean {
  return localStorage.getItem(STORAGE_KEYS.IS_SAMPLE_DATA) === 'true';
}

export function setSampleDataActive(active: boolean): void {
  localStorage.setItem(STORAGE_KEYS.IS_SAMPLE_DATA, active ? 'true' : 'false');
}

/**
 * Completely clears all local prototype data.
 */
export function clearAllLocalData(): void {
  localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  localStorage.removeItem(STORAGE_KEYS.PERIODS);
  localStorage.removeItem(STORAGE_KEYS.DAILY_LOGS);
  localStorage.removeItem(STORAGE_KEYS.PARTNER_NOTES);
  localStorage.removeItem(STORAGE_KEYS.IS_SAMPLE_DATA);
}

/**
 * Loads realistic, clearly-labeled illustrative sample data for evaluation.
 * Creates 3 past cycles so 3-cycle average, comparison, and charts can be thoroughly reviewed.
 */
export function loadSampleEvaluationData(): {
  settings: UserSettings;
  periods: PeriodEntry[];
  dailyLogs: DailyLog[];
  partnerNotes: PartnerNote[];
} {
  const today = getTodayISO();

  // Create 3 cycles ending near today:
  // Cycle 3 (current): started 18 days ago
  // Cycle 2: started 46 days ago (length: 28)
  // Cycle 1: started 75 days ago (length: 29)
  const c3Start = addDays(today, -18);
  const c2Start = addDays(today, -46);
  const c1Start = addDays(today, -75);

  const samplePeriods: PeriodEntry[] = [
    {
      id: 'sample-p1',
      startDate: c1Start,
      endDate: addDays(c1Start, 4),
      durationDays: 5,
      flowIntensity: 'sederhana',
      isEstimated: false,
      notes: 'Kitaran direkodkan (Data Contoh)',
    },
    {
      id: 'sample-p2',
      startDate: c2Start,
      endDate: addDays(c2Start, 4),
      durationDays: 5,
      flowIntensity: 'sederhana',
      isEstimated: false,
      notes: 'Kitaran kedua (Data Contoh)',
    },
    {
      id: 'sample-p3',
      startDate: c3Start,
      endDate: addDays(c3Start, 4),
      durationDays: 5,
      flowIntensity: 'sederhana',
      isEstimated: false,
      notes: 'Kitaran terkini (Data Contoh)',
    },
  ];

  // Daily logs for mood, energy, physical symptoms across recent days
  const sampleLogs: DailyLog[] = [];
  for (let i = 25; i >= 0; i--) {
    const d = addDays(today, -i);
    // Alternate realistic observations
    const cycleDay = (28 - i) % 28 || 28;
    let mood: DailyLog['mood'] = 'tenang';
    let energy = 4;
    let symptoms: string[] = ['tiada'];
    let severity = 1;

    if (cycleDay >= 1 && cycleDay <= 4) {
      mood = 'letih';
      energy = 2;
      symptoms = ['senggugut', 'lenguh_badan'];
      severity = 3;
    } else if (cycleDay >= 5 && cycleDay <= 12) {
      mood = 'bersemangat';
      energy = 4;
      symptoms = ['tiada'];
      severity = 1;
    } else if (cycleDay >= 13 && cycleDay <= 16) {
      mood = 'gembira';
      energy = 5;
      symptoms = ['tiada'];
      severity = 1;
    } else if (cycleDay >= 22) {
      mood = 'sensitif';
      energy = 2;
      symptoms = ['kembung', 'sakit_pinggang'];
      severity = 3;
    }

    sampleLogs.push({
      date: d,
      author: 'isteri',
      mood,
      energyLevel: energy,
      physicalSymptoms: symptoms,
      symptomSeverity: severity,
      sleepHours: 7,
      personalNotes: i === 0 ? 'Hari ini rasa sedikit letih sebelah petang.' : undefined,
      updatedAt: new Date().toISOString(),
    });
  }

  const sampleNotes: PartnerNote[] = [
    {
      id: 'sample-note-1',
      date: addDays(today, -2),
      author: 'suami',
      content: 'Terima kasih sayang uruskan sarapan pagi tadi. Petang nanti abang bungkus makanan kegemaran.',
      isSharedWithPartner: true,
      category: 'penghargaan',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'sample-note-2',
      date: addDays(today, -1),
      author: 'isteri',
      content: 'Pinggang rasa lenguh sikit hari ni, bersyukur suami tolong basuh pinggan dan sediakan air suam.',
      isSharedWithPartner: true, // Only visible when sharing consent is granted
      category: 'refleksi_bersama',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const sampleSettings: UserSettings = {
    wifeName: 'Siti',
    husbandName: 'Azlan',
    defaultCycleLength: 28,
    defaultPeriodDuration: 5,
    estimatedLutealLength: 14,
    hasCompletedOnboarding: true,
    showSampleDataNotification: true,
    partnerSharingConsent: true,
  };

  saveSettings(sampleSettings);
  savePeriods(samplePeriods);
  saveDailyLogs(sampleLogs);
  savePartnerNotes(sampleNotes);
  setSampleDataActive(true);

  return {
    settings: sampleSettings,
    periods: samplePeriods,
    dailyLogs: sampleLogs,
    partnerNotes: sampleNotes,
  };
}

export function exportDataAsJSON(): string {
  const exportPayload = {
    exportedAt: new Date().toISOString(),
    appVersion: '1.0.0',
    product: 'Teman Kitaran',
    settings: getStoredSettings(),
    periods: getStoredPeriods(),
    dailyLogs: getStoredDailyLogs(),
    partnerNotes: getStoredPartnerNotes(),
  };
  return JSON.stringify(exportPayload, null, 2);
}

export function importDataFromJSON(jsonString: string): { success: boolean; error?: string } {
  try {
    const data = JSON.parse(jsonString);
    if (!data || typeof data !== 'object') {
      return { success: false, error: 'Format fail JSON tidak sah.' };
    }

    if (data.settings) saveSettings({ ...DEFAULT_SETTINGS, ...data.settings });
    if (Array.isArray(data.periods)) savePeriods(data.periods);
    if (Array.isArray(data.dailyLogs)) saveDailyLogs(data.dailyLogs);
    if (Array.isArray(data.partnerNotes)) savePartnerNotes(data.partnerNotes);

    setSampleDataActive(false);
    return { success: true };
  } catch (e) {
    return { success: false, error: (e as Error).message };
  }
}
