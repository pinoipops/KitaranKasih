export type CyclePhase = 'haid' | 'folikular' | 'ovulasi_anggaran' | 'luteal';

export interface PhaseDetails {
  key: CyclePhase;
  label: string;
  shortLabel: string;
  description: string;
  partnerTip: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
}

export interface PeriodEntry {
  id: string;
  startDate: string; // YYYY-MM-DD
  endDate?: string;   // YYYY-MM-DD (inclusive)
  durationDays?: number;
  flowIntensity?: 'ringan' | 'sederhana' | 'banyak';
  isEstimated?: boolean;
  notes?: string;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  author: 'isteri' | 'suami';
  mood?: 'tenang' | 'gembira' | 'sensitif' | 'letih' | 'cemas' | 'bersemangat' | 'neutral';
  energyLevel?: number; // 1 to 5
  physicalSymptoms: string[]; // e.g. ['kembung', 'senggugut', 'sakit_kepala', 'sakit_pinggang', 'lenguh_badan', 'tiada']
  symptomSeverity?: number; // 1 to 5
  sleepHours?: number;
  personalNotes?: string;
  updatedAt: string;
}

export interface PartnerNote {
  id: string;
  date: string; // YYYY-MM-DD
  author: 'suami' | 'isteri';
  content: string;
  isSharedWithPartner: boolean;
  category: 'penghargaan' | 'keperluan_hari_ini' | 'refleksi_bersama' | 'peribadi';
  createdAt: string;
  updatedAt: string;
}

export type UserRole = 'suami' | 'isteri';

export type SituationTag =
  | 'kerja_rumah'
  | 'ditegur'
  | 'kata_kata'
  | 'masa_bersama'
  | 'letih_sakit'
  | 'senyap';

/** A situation the husband writes down, e.g. "haid hari ke 3, kena leteran pasal tandas kucing". */
export interface HusbandNote {
  id: string;
  date: string; // YYYY-MM-DD
  text: string;
  tags: SituationTag[];
  cycleDay: number | null;
  phase: CyclePhase | null;
  createdAt: string;
}

export interface UserSettings {
  role?: UserRole; // chosen in onboarding; legacy data without a role is treated as 'isteri'
  wifeName: string;
  husbandName: string;
  defaultCycleLength: number; // default 28 days
  defaultPeriodDuration: number; // default 5 days
  estimatedLutealLength: number; // default 14 days
  hasCompletedOnboarding: boolean;
  showSampleDataNotification: boolean;
  partnerSharingConsent: boolean; // Consent to share notes
  remindersEnabled?: boolean;
  lastDataClearedAt?: string;
}

export interface CalculatedCycleStatus {
  currentDayInCycle: number | null;
  currentPhase: CyclePhase | null;
  phaseDetails: PhaseDetails | null;
  daysUntilNextPeriod: number | null;
  estimatedNextPeriodStart: string | null;
  lastPeriodStart: string | null;
  isEstimateUncertain: boolean;
  uncertaintyReason?: string;
  recordedCycleCount: number;
}

export interface CycleHistorySummary {
  totalRecordedCycles: number;
  averageCycleLength: number | null; // null if < 3 cycles
  canShowAverage: boolean;
  shortestCycle: number | null;
  longestCycle: number | null;
  averagePeriodDuration: number | null;
  cycles: Array<{
    cycleNumber: number;
    startDate: string;
    endDate: string;
    cycleLength: number;
    periodDuration: number;
  }>;
}
