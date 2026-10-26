import { CalculatedCycleStatus, CycleHistorySummary, CyclePhase, PeriodEntry, PhaseDetails, UserSettings } from '../types/cycle';
import { addDays, diffDays, getTodayISO, parseISODate } from './dateUtils';

export const PHASE_CONFIG: Record<CyclePhase, PhaseDetails> = {
  haid: {
    key: 'haid',
    label: 'Fasa Haid',
    shortLabel: 'Haid',
    description: 'Badan sedang melepaskan lapisan rahim. Tahap tenaga lazimnya lebih rendah dan memerlukan lebih rehat serta kehangatan.',
    partnerTip: 'Sediakan minuman hangat, ringankan kerja rumah tanpa diminta, dan berikan ruang rehat yang tenang.',
    accentColor: '#9E324E',
    bgColor: '#FCF3F5',
    textColor: '#6B1D32',
    borderColor: '#E8CCD6',
  },
  folikular: {
    key: 'folikular',
    label: 'Fasa Folikular',
    shortLabel: 'Folikular',
    description: 'Selepas haid berakhir, badan mula memulihkan tenaga secara beransur-ansur. Mood dan fokus selalunya meningkat.',
    partnerTip: 'Masa yang baik untuk berbincang rancangan santai bersama, aktiviti luar ringan, atau meluangkan masa berkualiti.',
    accentColor: '#4A6B5B',
    bgColor: '#F2F7F4',
    textColor: '#2E4C3E',
    borderColor: '#C8DBD1',
  },
  ovulasi_anggaran: {
    key: 'ovulasi_anggaran',
    label: 'Fasa Ovulasi (Anggaran)',
    shortLabel: 'Ovulasi (Anggaran)',
    description: 'Zon pertengahan kitaran secara anggaran kalendar. Tahap keyakinan dan komunikasi biasanya berada pada tahap positif.',
    partnerTip: 'Puji usahanya, dengar dengan minat, dan nikmati perbualan mendalam tanpa gangguan gajet.',
    accentColor: '#6B5282',
    bgColor: '#F6F3F9',
    textColor: '#47325B',
    borderColor: '#D7CCE3',
  },
  luteal: {
    key: 'luteal',
    label: 'Fasa Luteal',
    shortLabel: 'Luteal',
    description: 'Fasa sebelum kitaran seterusnya. Badan mungkin lebih sensitif terhadap tekanan, perubahan emosi, atau rasa letih.',
    partnerTip: 'Amalkan kesabaran ekstra, elakkan membesarkan perkara remeh, dan tanyakan: "Ada apa-apa yang abang boleh tolong mudahkan hari ini?"',
    accentColor: '#965636',
    bgColor: '#FAF3EE',
    textColor: '#68361C',
    borderColor: '#ECD4C4',
  },
};

/**
 * Sorts period entries chronologically by startDate.
 */
export function sortPeriodEntries(entries: PeriodEntry[]): PeriodEntry[] {
  return [...entries].sort((a, b) => a.startDate.localeCompare(b.startDate));
}

/**
 * Calculates historical cycle summary strictly based on recorded entries.
 * Adheres to rule: No 3-cycle average unless at least 3 valid cycles exist.
 */
export function calculateCycleHistory(
  entries: PeriodEntry[],
  defaultPeriodDuration = 5
): CycleHistorySummary {
  const sorted = sortPeriodEntries(entries);
  const cycleCount = sorted.length;

  if (cycleCount < 2) {
    return {
      totalRecordedCycles: cycleCount,
      averageCycleLength: null,
      canShowAverage: false,
      shortestCycle: null,
      longestCycle: null,
      averagePeriodDuration: cycleCount === 1 ? (sorted[0].durationDays || defaultPeriodDuration) : null,
      cycles: [],
    };
  }

  const cycles: Array<{
    cycleNumber: number;
    startDate: string;
    endDate: string;
    cycleLength: number;
    periodDuration: number;
  }> = [];

  const lengths: number[] = [];
  const durations: number[] = [];

  for (let i = 0; i < sorted.length - 1; i++) {
    const current = sorted[i];
    const next = sorted[i + 1];
    const length = diffDays(next.startDate, current.startDate);
    const duration = current.durationDays || (current.endDate ? diffDays(current.endDate, current.startDate) + 1 : defaultPeriodDuration);

    if (length > 0) {
      lengths.push(length);
      durations.push(duration);
      cycles.push({
        cycleNumber: i + 1,
        startDate: current.startDate,
        endDate: addDays(next.startDate, -1),
        cycleLength: length,
        periodDuration: duration,
      });
    }
  }

  const completedCyclesCount = cycles.length;
  const canShowAverage = completedCyclesCount >= 3;

  const averageCycleLength = canShowAverage
    ? Math.round(lengths.reduce((a, b) => a + b, 0) / lengths.length)
    : null;

  const shortestCycle = lengths.length > 0 ? Math.min(...lengths) : null;
  const longestCycle = lengths.length > 0 ? Math.max(...lengths) : null;

  const averagePeriodDuration = durations.length > 0
    ? Math.round((durations.reduce((a, b) => a + b, 0) / durations.length) * 10) / 10
    : defaultPeriodDuration;

  return {
    totalRecordedCycles: cycleCount,
    averageCycleLength,
    canShowAverage,
    shortestCycle,
    longestCycle,
    averagePeriodDuration,
    cycles,
  };
}

/**
 * Calculates current cycle status for today (or a specific date).
 */
export function calculateCycleStatus(
  entries: PeriodEntry[],
  settings: UserSettings,
  targetDate: string = getTodayISO()
): CalculatedCycleStatus {
  const sorted = sortPeriodEntries(entries);

  if (sorted.length === 0) {
    return {
      currentDayInCycle: null,
      currentPhase: null,
      phaseDetails: null,
      daysUntilNextPeriod: null,
      estimatedNextPeriodStart: null,
      lastPeriodStart: null,
      isEstimateUncertain: true,
      uncertaintyReason: 'Belum ada tarikh haid yang direkodkan. Sila masukkan tarikh mula haid terkini.',
      recordedCycleCount: 0,
    };
  }

  // Find the most recent period start on or before targetDate, or the latest recorded
  const pastEntries = sorted.filter(e => e.startDate <= targetDate);
  const latestEntry = pastEntries.length > 0 ? pastEntries[pastEntries.length - 1] : sorted[0];

  const history = calculateCycleHistory(sorted, settings.defaultPeriodDuration);
  // Use measured average if at least 2 completed cycles exist, otherwise fall back to user setting
  const effectiveCycleLength = (history.cycles.length >= 2 && history.averageCycleLength)
    ? history.averageCycleLength
    : (history.cycles.length > 0
        ? Math.round(history.cycles.reduce((acc, c) => acc + c.cycleLength, 0) / history.cycles.length)
        : settings.defaultCycleLength);

  const daysSinceStart = diffDays(targetDate, latestEntry.startDate);
  const currentDayInCycle = daysSinceStart >= 0 ? daysSinceStart + 1 : null;

  // Next period projection
  const estimatedNextPeriodStart = addDays(latestEntry.startDate, effectiveCycleLength);
  const daysUntilNextPeriod = diffDays(estimatedNextPeriodStart, targetDate);

  // Period duration for current cycle
  const currentPeriodDuration = latestEntry.durationDays || settings.defaultPeriodDuration;

  // Ovulation estimate window (e.g. Day effectiveCycleLength - 14)
  const estimatedOvulationDay = Math.max(currentPeriodDuration + 2, effectiveCycleLength - settings.estimatedLutealLength);

  let currentPhase: CyclePhase = 'folikular';

  if (currentDayInCycle !== null) {
    if (currentDayInCycle <= currentPeriodDuration) {
      currentPhase = 'haid';
    } else if (currentDayInCycle < estimatedOvulationDay - 1) {
      currentPhase = 'folikular';
    } else if (currentDayInCycle <= estimatedOvulationDay + 1) {
      currentPhase = 'ovulasi_anggaran';
    } else {
      currentPhase = 'luteal';
    }
  }

  // Uncertainty checks
  let isEstimateUncertain = false;
  let uncertaintyReason: string | undefined;

  if (sorted.length < 2) {
    isEstimateUncertain = true;
    uncertaintyReason = 'Unjuran menggunakan tetapan anggaran kerana hanya 1 kitaran direkodkan.';
  } else if (daysSinceStart > effectiveCycleLength + 14) {
    isEstimateUncertain = true;
    uncertaintyReason = 'Tempoh sejak haid terakhir melebihi panjang kitaran lazim. Kemaskini tarikh haid baharu untuk ketepatan.';
  }

  return {
    currentDayInCycle,
    currentPhase: currentDayInCycle !== null ? currentPhase : null,
    phaseDetails: currentDayInCycle !== null ? PHASE_CONFIG[currentPhase] : null,
    daysUntilNextPeriod,
    estimatedNextPeriodStart,
    lastPeriodStart: latestEntry.startDate,
    isEstimateUncertain,
    uncertaintyReason,
    recordedCycleCount: sorted.length,
  };
}

/**
 * Determines whether a specific calendar day is recorded period, estimated period, or estimated phase.
 */
export function getDayClassification(
  dateStr: string,
  entries: PeriodEntry[],
  settings: UserSettings
): {
  isRecordedPeriod: boolean;
  isEstimatedPeriod: boolean;
  estimatedPhase: CyclePhase | null;
  entryDetails?: PeriodEntry;
} {
  const sorted = sortPeriodEntries(entries);

  // 1. Check if directly covered by a recorded period
  for (const entry of sorted) {
    const duration = entry.durationDays || (entry.endDate ? diffDays(entry.endDate, entry.startDate) + 1 : settings.defaultPeriodDuration);
    const dayOffset = diffDays(dateStr, entry.startDate);
    if (dayOffset >= 0 && dayOffset < duration) {
      return {
        isRecordedPeriod: true,
        isEstimatedPeriod: false,
        estimatedPhase: 'haid',
        entryDetails: entry,
      };
    }
  }

  if (sorted.length === 0) {
    return {
      isRecordedPeriod: false,
      isEstimatedPeriod: false,
      estimatedPhase: null,
    };
  }

  // 2. Check future estimated periods (projected up to 3 upcoming cycles)
  const history = calculateCycleHistory(sorted, settings.defaultPeriodDuration);
  const cycleLen = (history.cycles.length > 0)
    ? Math.round(history.cycles.reduce((acc, c) => acc + c.cycleLength, 0) / history.cycles.length)
    : settings.defaultCycleLength;

  const latest = sorted[sorted.length - 1];

  for (let cycleAhead = 1; cycleAhead <= 3; cycleAhead++) {
    const projectedStart = addDays(latest.startDate, cycleLen * cycleAhead);
    const dayOffset = diffDays(dateStr, projectedStart);
    if (dayOffset >= 0 && dayOffset < settings.defaultPeriodDuration) {
      return {
        isRecordedPeriod: false,
        isEstimatedPeriod: true,
        estimatedPhase: 'haid',
      };
    }
  }

  // 3. Fallback estimated phase based on nearest preceding cycle
  const pastStarts = sorted.filter(e => e.startDate <= dateStr);
  if (pastStarts.length > 0) {
    const baseEntry = pastStarts[pastStarts.length - 1];
    const cycleDay = diffDays(dateStr, baseEntry.startDate) + 1;
    if (cycleDay > 0 && cycleDay <= cycleLen) {
      const duration = baseEntry.durationDays || settings.defaultPeriodDuration;
      const ovDay = Math.max(duration + 2, cycleLen - settings.estimatedLutealLength);

      let phase: CyclePhase = 'folikular';
      if (cycleDay <= duration) {
        phase = 'haid';
      } else if (cycleDay < ovDay - 1) {
        phase = 'folikular';
      } else if (cycleDay <= ovDay + 1) {
        phase = 'ovulasi_anggaran';
      } else {
        phase = 'luteal';
      }

      return {
        isRecordedPeriod: false,
        isEstimatedPeriod: false,
        estimatedPhase: phase,
      };
    }
  }

  return {
    isRecordedPeriod: false,
    isEstimatedPeriod: false,
    estimatedPhase: null,
  };
}
