import { CalculatedCycleStatus, CycleHistorySummary, CyclePhase, PeriodEntry, PhaseDetails, UserSettings } from '../types/cycle';
import { addDays, diffDays, getTodayISO } from './dateUtils';

export const PHASE_CONFIG: Record<CyclePhase, PhaseDetails> = {
  haid: {
    key: 'haid',
    label: 'Fasa Haid',
    shortLabel: 'Haid',
    description: 'Mungkin ada senggugut, badan lenguh dan rasa letih, jadi dia perlukan lebih rehat dan kehangatan.',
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
    description: 'Tenaga mula pulih, dan mood serta fokus biasanya makin baik.',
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
    description: 'Dia mungkin rasa lebih yakin dan mudah berbual, dan ada yang rasa senak di perut bawah.',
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
    description: 'Mungkin lebih sensitif, mudah letih, kembung atau sakit kepala, dan emosi pun boleh berubah.',
    partnerTip: 'Amalkan kesabaran ekstra, elakkan membesarkan perkara remeh, dan tanyakan: "Ada apa-apa yang boleh dibantu ringankan hari ini?"',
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
    const duration =
      current.durationDays ||
      (current.endDate ? diffDays(current.endDate, current.startDate) + 1 : defaultPeriodDuration);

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

  const averagePeriodDuration =
    durations.length > 0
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

export interface PhaseSegment {
  phase: CyclePhase;
  startDay: number;
  endDay: number;
}

/**
 * Day ranges for each phase in one cycle. Mirrors resolvePhaseForDay so the chart
 * and the phase badge always agree.
 */
export function getPhaseSegments(
  periodDuration: number,
  cycleLength: number,
  lutealLength: number
): PhaseSegment[] {
  const ovDay = Math.max(periodDuration + 2, cycleLength - lutealLength);
  const raw: PhaseSegment[] = [
    { phase: 'haid', startDay: 1, endDay: periodDuration },
    { phase: 'folikular', startDay: periodDuration + 1, endDay: ovDay - 2 },
    { phase: 'ovulasi_anggaran', startDay: ovDay - 1, endDay: ovDay + 1 },
    { phase: 'luteal', startDay: ovDay + 2, endDay: cycleLength },
  ];
  return raw
    .map((seg) => ({ ...seg, endDay: Math.min(seg.endDay, cycleLength) }))
    .filter((seg) => seg.startDay <= seg.endDay);
}

export interface CycleTimeline {
  cycleLength: number;
  todayDay: number;
  todayDate: string;
  segments: PhaseSegment[];
  currentPhase: CyclePhase;
  nextPhase: { phase: CyclePhase; startDay: number; startDate: string; daysUntil: number } | null;
  nextPeriodDate: string;
  daysUntilNextPeriod: number;
}

/**
 * Everything the Hari Ini chart needs: where today sits in the cycle, when the next
 * phase begins and when the next period may start. Null when there is not enough data.
 */
export function buildCycleTimeline(
  status: CalculatedCycleStatus,
  periodDuration: number,
  lutealLength: number
): CycleTimeline | null {
  if (
    status.currentDayInCycle === null ||
    status.currentPhase === null ||
    status.lastPeriodStart === null ||
    status.estimatedNextPeriodStart === null ||
    status.daysUntilNextPeriod === null
  ) {
    return null;
  }

  const cycleLength = diffDays(status.estimatedNextPeriodStart, status.lastPeriodStart);
  if (cycleLength < 1) return null;

  const segments = getPhaseSegments(
    Math.min(periodDuration, cycleLength),
    cycleLength,
    lutealLength
  );
  const currentIndex = segments.findIndex((seg) => seg.phase === status.currentPhase);
  const upcoming = currentIndex >= 0 ? segments[currentIndex + 1] : undefined;
  const todayDay = status.currentDayInCycle;

  return {
    cycleLength,
    todayDay,
    todayDate: addDays(status.lastPeriodStart, todayDay - 1),
    segments,
    currentPhase: status.currentPhase,
    nextPhase: upcoming
      ? {
          phase: upcoming.phase,
          startDay: upcoming.startDay,
          startDate: addDays(status.lastPeriodStart, upcoming.startDay - 1),
          daysUntil: upcoming.startDay - todayDay,
        }
      : null,
    nextPeriodDate: status.estimatedNextPeriodStart,
    daysUntilNextPeriod: status.daysUntilNextPeriod,
  };
}

function resolvePhaseForDay(
  cycleDay: number,
  periodDuration: number,
  cycleLength: number,
  lutealLength: number
): CyclePhase {
  const ovDay = Math.max(periodDuration + 2, cycleLength - lutealLength);
  if (cycleDay <= periodDuration) return 'haid';
  if (cycleDay < ovDay - 1) return 'folikular';
  if (cycleDay <= ovDay + 1) return 'ovulasi_anggaran';
  return 'luteal';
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

  const pastEntries = sorted.filter((e) => e.startDate <= targetDate);
  const latestEntry = pastEntries.length > 0 ? pastEntries[pastEntries.length - 1] : sorted[0];

  const history = calculateCycleHistory(sorted, settings.defaultPeriodDuration);
  const effectiveCycleLength =
    history.canShowAverage && history.averageCycleLength
      ? history.averageCycleLength
      : settings.defaultCycleLength;

  const daysSinceStart = diffDays(targetDate, latestEntry.startDate);
  const currentDayInCycle = daysSinceStart >= 0 ? daysSinceStart + 1 : null;

  const estimatedNextPeriodStart = addDays(latestEntry.startDate, effectiveCycleLength);
  const daysUntilNextPeriod = diffDays(estimatedNextPeriodStart, targetDate);

  const currentPeriodDuration = latestEntry.durationDays || settings.defaultPeriodDuration;
  const currentPhase: CyclePhase | null =
    currentDayInCycle !== null
      ? resolvePhaseForDay(
          currentDayInCycle,
          currentPeriodDuration,
          effectiveCycleLength,
          settings.estimatedLutealLength
        )
      : null;

  let isEstimateUncertain = false;
  let uncertaintyReason: string | undefined;

  if (!history.canShowAverage) {
    isEstimateUncertain = true;
    uncertaintyReason =
      'Purata 3-kitaran belum mencukupi (kurang 3 kitaran lengkap), jadi tarikh ini guna tetapan asas.';
  } else if (daysSinceStart > effectiveCycleLength + 14) {
    isEstimateUncertain = true;
    uncertaintyReason =
      'Tempoh sejak haid terakhir sudah melebihi panjang kitaran biasa. Kemas kini tarikh haid baharu supaya tarikh ini lebih tepat.';
  }

  return {
    currentDayInCycle,
    currentPhase,
    phaseDetails: currentPhase ? PHASE_CONFIG[currentPhase] : null,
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

  for (const entry of sorted) {
    const duration =
      entry.durationDays ||
      (entry.endDate ? diffDays(entry.endDate, entry.startDate) + 1 : settings.defaultPeriodDuration);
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

  const history = calculateCycleHistory(sorted, settings.defaultPeriodDuration);
  const cycleLen =
    history.canShowAverage && history.averageCycleLength
      ? history.averageCycleLength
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

  const pastStarts = sorted.filter((e) => e.startDate <= dateStr);
  if (pastStarts.length > 0) {
    const baseEntry = pastStarts[pastStarts.length - 1];
    const cycleDay = diffDays(dateStr, baseEntry.startDate) + 1;
    if (cycleDay > 0) {
      const duration = baseEntry.durationDays || settings.defaultPeriodDuration;
      const wrappedDay = ((cycleDay - 1) % cycleLen) + 1;
      const phase = resolvePhaseForDay(
        wrappedDay,
        duration,
        cycleLen,
        settings.estimatedLutealLength
      );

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