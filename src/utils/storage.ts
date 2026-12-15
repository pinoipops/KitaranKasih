import { DailyLog, HusbandNote, PartnerNote, PeriodEntry, UserRole, UserSettings } from '../types/cycle';
import { addDays, getTodayISO, isValidISODate } from './dateUtils';

const STORAGE_KEYS = {
  SETTINGS: 'teman_kitaran_settings_v1',
  PERIODS: 'teman_kitaran_periods_v1',
  DAILY_LOGS: 'teman_kitaran_daily_logs_v1',
  PARTNER_NOTES: 'teman_kitaran_partner_notes_v1',
  HUSBAND_NOTES: 'teman_kitaran_husband_notes_v1',
  IS_SAMPLE_DATA: 'teman_kitaran_is_sample_data_v1',
};

export const DEFAULT_SETTINGS: UserSettings = {
  wifeName: 'Pasangan A',
  husbandName: 'Pasangan B',
  defaultCycleLength: 28,
  defaultPeriodDuration: 5,
  estimatedLutealLength: 14,
  hasCompletedOnboarding: false,
  showSampleDataNotification: false,
  partnerSharingConsent: false, // Default is private!
  remindersEnabled: true,
};

const VALID_MOODS: ReadonlyArray<NonNullable<DailyLog['mood']>> = [
  'tenang',
  'gembira',
  'sensitif',
  'letih',
  'cemas',
  'bersemangat',
  'neutral',
];

function isUserRole(val: unknown): val is UserRole {
  return val === 'suami' || val === 'isteri';
}

/**
 * Settings saved before roles existed have no role but a finished onboarding.
 * That data was always written from the wife's side, so it becomes 'isteri'.
 * A user who has not finished onboarding keeps no role and is asked to choose.
 */
export function withMigratedRole(settings: UserSettings): UserSettings {
  if (isUserRole(settings.role)) return settings;
  const { role: _ignored, ...rest } = settings;
  return settings.hasCompletedOnboarding ? { ...rest, role: 'isteri' } : rest;
}

export function getStoredSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return DEFAULT_SETTINGS;
    return withMigratedRole({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) });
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

export const SITUATION_TAGS = [
  'kerja_rumah',
  'ditegur',
  'kata_kata',
  'masa_bersama',
  'letih_sakit',
  'senyap',
] as const;

export function sanitizeHusbandNotes(raw: unknown): HusbandNote[] | null {
  if (!Array.isArray(raw)) return null;
  const out: HusbandNote[] = [];
  for (const item of raw) {
    if (
      !isPlainObject(item) ||
      typeof item.id !== 'string' ||
      !item.id.trim() ||
      typeof item.date !== 'string' ||
      !isValidISODate(item.date) ||
      typeof item.text !== 'string'
    ) {
      return null;
    }
    const tags = Array.isArray(item.tags)
      ? item.tags.filter((t): t is HusbandNote['tags'][number] =>
          (SITUATION_TAGS as readonly unknown[]).includes(t)
        )
      : [];
    const phase =
      item.phase === 'haid' ||
      item.phase === 'folikular' ||
      item.phase === 'ovulasi_anggaran' ||
      item.phase === 'luteal'
        ? item.phase
        : null;
    out.push({
      id: item.id.trim().slice(0, 100),
      date: item.date,
      text: item.text.slice(0, 2000),
      tags: Array.from(new Set(tags)),
      cycleDay: typeof item.cycleDay === 'number' && Number.isFinite(item.cycleDay) ? Math.round(item.cycleDay) : null,
      phase,
      createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
    });
  }
  return out;
}

export function getStoredHusbandNotes(): HusbandNote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HUSBAND_NOTES);
    if (!raw) return [];
    return sanitizeHusbandNotes(JSON.parse(raw)) ?? [];
  } catch (e) {
    console.error('Failed to parse husband notes', e);
    return [];
  }
}

export function saveHusbandNotes(notes: HusbandNote[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.HUSBAND_NOTES, JSON.stringify(notes));
  } catch (e) {
    console.error('Failed to save husband notes', e);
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
  localStorage.removeItem(STORAGE_KEYS.HUSBAND_NOTES);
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

  const sampleLogs: DailyLog[] = [];
  for (let i = 25; i >= 0; i--) {
    const d = addDays(today, -i);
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
      content: 'Terima kasih kerana uruskan sarapan pagi tadi. Petang nanti makanan kegemaran akan disediakan.',
      isSharedWithPartner: true,
      category: 'penghargaan',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'sample-note-2',
      date: addDays(today, -1),
      author: 'isteri',
      content: 'Pinggang rasa lenguh sikit hari ini, bersyukur kerana dibantu basuh pinggan dan sediakan air suam.',
      isSharedWithPartner: true,
      category: 'refleksi_bersama',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const sampleSettings: UserSettings = {
    wifeName: 'Pasangan A',
    husbandName: 'Pasangan B',
    defaultCycleLength: 28,
    defaultPeriodDuration: 5,
    estimatedLutealLength: 14,
    hasCompletedOnboarding: true,
    showSampleDataNotification: true,
    partnerSharingConsent: false,
    remindersEnabled: true,
    role: getStoredSettings().role ?? 'isteri',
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
    product: 'KitaranKasih',
    settings: getStoredSettings(),
    periods: getStoredPeriods(),
    dailyLogs: getStoredDailyLogs(),
    partnerNotes: getStoredPartnerNotes(),
    husbandNotes: getStoredHusbandNotes(),
  };
  return JSON.stringify(exportPayload, null, 2);
}

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val);
}

function clampInt(val: unknown, fallback: number, min: number, max: number): number {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Math.round(num)));
}

export function importDataFromJSON(jsonString: string): { success: boolean; error?: string } {
  try {
    const data: unknown = JSON.parse(jsonString);
    if (!isPlainObject(data)) {
      return { success: false, error: 'Format fail JSON tidak sah.' };
    }

    let nextSettings: UserSettings | null = null;
    if (data.settings !== undefined) {
      if (!isPlainObject(data.settings)) {
        return { success: false, error: 'Struktur tetapan (settings) dalam fail JSON tidak sah.' };
      }
      const s = data.settings;
      nextSettings = {
        ...DEFAULT_SETTINGS,
        role: isUserRole(s.role) ? s.role : undefined,
        wifeName:
          typeof s.wifeName === 'string' && s.wifeName.trim()
            ? s.wifeName.trim().slice(0, 60)
            : DEFAULT_SETTINGS.wifeName,
        husbandName:
          typeof s.husbandName === 'string' && s.husbandName.trim()
            ? s.husbandName.trim().slice(0, 60)
            : DEFAULT_SETTINGS.husbandName,
        defaultCycleLength: clampInt(s.defaultCycleLength, DEFAULT_SETTINGS.defaultCycleLength, 18, 60),
        defaultPeriodDuration: clampInt(s.defaultPeriodDuration, DEFAULT_SETTINGS.defaultPeriodDuration, 1, 15),
        estimatedLutealLength: clampInt(s.estimatedLutealLength, DEFAULT_SETTINGS.estimatedLutealLength, 7, 21),
        hasCompletedOnboarding:
          typeof s.hasCompletedOnboarding === 'boolean'
            ? s.hasCompletedOnboarding
            : DEFAULT_SETTINGS.hasCompletedOnboarding,
        showSampleDataNotification:
          typeof s.showSampleDataNotification === 'boolean'
            ? s.showSampleDataNotification
            : DEFAULT_SETTINGS.showSampleDataNotification,
        partnerSharingConsent:
          typeof s.partnerSharingConsent === 'boolean'
            ? s.partnerSharingConsent
            : DEFAULT_SETTINGS.partnerSharingConsent,
        remindersEnabled:
          typeof s.remindersEnabled === 'boolean'
            ? s.remindersEnabled
            : DEFAULT_SETTINGS.remindersEnabled,
        lastDataClearedAt: typeof s.lastDataClearedAt === 'string' ? s.lastDataClearedAt : undefined,
      };
      nextSettings = withMigratedRole(nextSettings);
    }

    let nextPeriods: PeriodEntry[] | null = null;
    if (data.periods !== undefined) {
      if (!Array.isArray(data.periods)) {
        return { success: false, error: 'Struktur rekod haid (periods) tidak sah.' };
      }
      nextPeriods = [];
      for (const item of data.periods) {
        if (
          !isPlainObject(item) ||
          typeof item.id !== 'string' ||
          !item.id.trim() ||
          typeof item.startDate !== 'string' ||
          !isValidISODate(item.startDate)
        ) {
          return { success: false, error: 'Rekod haid mengandungi tarikh atau ID yang tidak sah.' };
        }
        if (item.endDate !== undefined && (typeof item.endDate !== 'string' || !isValidISODate(item.endDate))) {
          return { success: false, error: 'Tarikh tamat haid dalam fail JSON tidak sah.' };
        }
        if (typeof item.endDate === 'string' && item.endDate < item.startDate) {
          return { success: false, error: 'Tarikh tamat haid tidak boleh lebih awal daripada tarikh mula.' };
        }
        nextPeriods.push({
          id: item.id.trim().slice(0, 100),
          startDate: item.startDate,
          endDate: typeof item.endDate === 'string' ? item.endDate : undefined,
          durationDays: item.durationDays !== undefined ? clampInt(item.durationDays, 5, 1, 20) : undefined,
          flowIntensity:
            item.flowIntensity === 'ringan' || item.flowIntensity === 'sederhana' || item.flowIntensity === 'banyak'
              ? item.flowIntensity
              : undefined,
          isEstimated: typeof item.isEstimated === 'boolean' ? item.isEstimated : undefined,
          notes: typeof item.notes === 'string' ? item.notes.slice(0, 1000) : undefined,
        });
      }
    }

    let nextLogs: DailyLog[] | null = null;
    if (data.dailyLogs !== undefined) {
      if (!Array.isArray(data.dailyLogs)) {
        return { success: false, error: 'Struktur log harian (dailyLogs) tidak sah.' };
      }
      nextLogs = [];
      for (const item of data.dailyLogs) {
        if (
          !isPlainObject(item) ||
          typeof item.date !== 'string' ||
          !isValidISODate(item.date) ||
          (item.author !== 'isteri' && item.author !== 'suami') ||
          !Array.isArray(item.physicalSymptoms)
        ) {
          return { success: false, error: 'Log harian mengandungi tarikh, penulis, atau gejala yang tidak sah.' };
        }
        const validMood =
          typeof item.mood === 'string' && VALID_MOODS.includes(item.mood as NonNullable<DailyLog['mood']>)
            ? (item.mood as DailyLog['mood'])
            : undefined;
        nextLogs.push({
          date: item.date,
          author: item.author,
          mood: validMood,
          energyLevel: item.energyLevel !== undefined ? clampInt(item.energyLevel, 3, 1, 5) : undefined,
          physicalSymptoms: item.physicalSymptoms.filter((sym): sym is string => typeof sym === 'string').slice(0, 25),
          symptomSeverity: item.symptomSeverity !== undefined ? clampInt(item.symptomSeverity, 1, 1, 5) : undefined,
          sleepHours: item.sleepHours !== undefined ? clampInt(item.sleepHours, 7, 0, 24) : undefined,
          personalNotes: typeof item.personalNotes === 'string' ? item.personalNotes.slice(0, 1000) : undefined,
          updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : new Date().toISOString(),
        });
      }
    }

    let nextNotes: PartnerNote[] | null = null;
    if (data.partnerNotes !== undefined) {
      if (!Array.isArray(data.partnerNotes)) {
        return { success: false, error: 'Struktur nota pasangan (partnerNotes) tidak sah.' };
      }
      nextNotes = [];
      for (const item of data.partnerNotes) {
        if (
          !isPlainObject(item) ||
          typeof item.id !== 'string' ||
          !item.id.trim() ||
          typeof item.date !== 'string' ||
          !isValidISODate(item.date) ||
          (item.author !== 'isteri' && item.author !== 'suami') ||
          typeof item.content !== 'string'
        ) {
          return { success: false, error: 'Nota pasangan mengandungi data tidak sah.' };
        }
        nextNotes.push({
          id: item.id.trim().slice(0, 100),
          date: item.date,
          author: item.author,
          content: item.content.slice(0, 2000),
          isSharedWithPartner: Boolean(item.isSharedWithPartner),
          category:
            item.category === 'penghargaan' ||
            item.category === 'keperluan_hari_ini' ||
            item.category === 'refleksi_bersama' ||
            item.category === 'peribadi'
              ? item.category
              : 'peribadi',
          createdAt: typeof item.createdAt === 'string' ? item.createdAt : new Date().toISOString(),
          updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : new Date().toISOString(),
        });
      }
    }

    let nextHusbandNotes: HusbandNote[] | null = null;
    if (data.husbandNotes !== undefined) {
      nextHusbandNotes = sanitizeHusbandNotes(data.husbandNotes);
      if (!nextHusbandNotes) {
        return { success: false, error: 'Struktur catatan situasi suami (husbandNotes) tidak sah.' };
      }
    }

    if (nextSettings) saveSettings(nextSettings);
    if (nextPeriods) savePeriods(nextPeriods);
    if (nextLogs) saveDailyLogs(nextLogs);
    if (nextNotes) savePartnerNotes(nextNotes);
    if (nextHusbandNotes) saveHusbandNotes(nextHusbandNotes);

    setSampleDataActive(false);
    return { success: true };
  } catch (e) {
    return { success: false, error: (e as Error).message };
  }
}