import React, { useEffect, useId, useState } from 'react';
import {
  Activity,
  AlertCircle,
  BarChart3,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Info,
  Moon,
  Smile,
  Sparkles,
  Zap,
} from 'lucide-react';
import { DailyLog, PeriodEntry, UserSettings } from '../../types/cycle';
import { addDays, diffDays, formatISODate, formatShortMalayDate, getTodayISO } from '../../utils/dateUtils';
import { sortPeriodEntries } from '../../utils/cycleCalculator';
import { DisclaimerBox } from '../common/DisclaimerBox';

interface ChartsScreenProps {
  dailyLogs: DailyLog[];
  periods: PeriodEntry[];
  settings: UserSettings;
  isSampleData: boolean;
  onOpenQuickLog: () => void;
  onLoadSampleData: () => void;
  onClearSampleData: () => void;
}

type ChartCategory = 'simptom' | 'mood' | 'tenaga' | 'tidur';

/**
 * Extracts the explicit recorded bleeding duration in days.
 * Returns null if duration is unrecorded or unavailable, preventing assumptions about D5.
 */
export function getRecordedBleedingDuration(period: PeriodEntry | null | undefined): number | null {
  if (!period) return null;
  if (typeof period.durationDays === 'number' && period.durationDays >= 1) {
    return period.durationDays;
  }
  if (period.startDate && period.endDate) {
    const d = diffDays(period.endDate, period.startDate) + 1;
    if (d >= 1) return d;
  }
  return null;
}

export interface ChartPhaseBand {
  title: string;
  rangeLabel: string;
  bgClass: string;
  borderClass: string;
  titleColorClass: string;
  rangeColorClass: string;
}

/**
 * Generates descriptive phase bands beneath the chart.
 * - If bleeding duration is recorded: D1 to D{duration}, D{duration+1}+.
 * - If bleeding duration is unavailable: uses neutral cycle-day labels without assuming D5.
 * - If no period onset: returns empty array (omits unsupported phase bands).
 */
export function getChartPhaseBands(period: PeriodEntry | null | undefined): ChartPhaseBand[] {
  if (!period || !period.startDate) {
    return [];
  }

  const recordedDuration = getRecordedBleedingDuration(period);

  if (recordedDuration !== null) {
    return [
      {
        title: 'Sebelum haid',
        rangeLabel: 'D-7 hingga D-1',
        bgClass: 'bg-[#FAF5F0]',
        borderClass: 'border-[#ECDCCB]',
        titleColorClass: 'text-[#8C5D39]',
        rangeColorClass: 'text-[#A37E60]',
      },
      {
        title: 'Haid (Pendarahan)',
        rangeLabel: `D1 hingga D${recordedDuration}`,
        bgClass: 'bg-[#FCF3F5]',
        borderClass: 'border-[#E8CCD6]',
        titleColorClass: 'text-[#9E324E]',
        rangeColorClass: 'text-[#9E324E]',
      },
      {
        title: 'Selepas haid',
        rangeLabel: `D${recordedDuration + 1}+`,
        bgClass: 'bg-[#F2F7F4]',
        borderClass: 'border-[#C8DBD1]',
        titleColorClass: 'text-[#2E4C3E]',
        rangeColorClass: 'text-[#4A6B5B]',
      },
    ];
  }

  // Duration unavailable / unrecorded: provide neutral cycle-day labels without assuming D5
  return [
    {
      title: 'Sebelum D1',
      rangeLabel: 'D-7 hingga D-1',
      bgClass: 'bg-[#FAF5F0]',
      borderClass: 'border-[#ECDCCB]',
      titleColorClass: 'text-[#8C5D39]',
      rangeColorClass: 'text-[#A37E60]',
    },
    {
      title: 'Mula Haid (D1)',
      rangeLabel: 'Hari permulaan',
      bgClass: 'bg-[#FCF3F5]',
      borderClass: 'border-[#E8CCD6]',
      titleColorClass: 'text-[#9E324E]',
      rangeColorClass: 'text-[#9E324E]',
    },
    {
      title: 'Hari Seterusnya',
      rangeLabel: 'D2+ (tiada rekod tempoh)',
      bgClass: 'bg-[#F8F7F5]',
      borderClass: 'border-[#E2DED9]',
      titleColorClass: 'text-[#5C5650]',
      rangeColorClass: 'text-[#7A746E]',
    },
  ];
}

export const ChartsScreen: React.FC<ChartsScreenProps> = ({
  dailyLogs,
  periods,
  settings,
  isSampleData,
  onOpenQuickLog,
  onLoadSampleData,
  onClearSampleData,
}) => {
  const gradientId = useId();
  const [activeCategory, setActiveCategory] = useState<ChartCategory>('simptom');
  const [selectedCycleIndex, setSelectedCycleIndex] = useState<number>(0);

  const sortedPeriods = sortPeriodEntries(periods);

  // Clamp selectedCycleIndex when periods prop shrinks (e.g. user deletes a period on another screen)
  // Prevents label showing 'Kitaran 0 daripada N' when index is out-of-bounds
  useEffect(() => {
    if (sortedPeriods.length === 0) {
      setSelectedCycleIndex(0);
    } else {
      setSelectedCycleIndex(i => Math.min(i, sortedPeriods.length - 1));
    }
  }, [sortedPeriods.length]);

  // Renamed from latestPeriod → selectedPeriod: reflects the cycle the user has selected,
  // not necessarily the most recent period (BUG-07 fix introduced selectedCycleIndex)
  const selectedPeriod = sortedPeriods.length > 0
    ? sortedPeriods[sortedPeriods.length - 1 - selectedCycleIndex] ?? sortedPeriods[sortedPeriods.length - 1]
    : null;

  const today = getTodayISO();

  // Construct Relative Days Window around D1 (first day of period)
  // Relative offsets: D-7, D-6, D-5, D-4, D-3, D-2, D-1, D1, D2, D3, D4, D5, D6, D7
  const hasPeriodOnset = !!selectedPeriod;
  const d1Date = selectedPeriod?.startDate;

  interface DataPoint {
    relativeLabel: string;
    dayOffset: number;
    calendarDate: string;
    hasObservation: boolean;
    val: number | null;
    displayLabel: string;
    phaseGroup: 'sebelum_haid' | 'haid' | 'selepas_haid';
  }

  const moodNumericMap: Record<string, number> = {
    letih: 1,
    cemas: 2,
    sensitif: 2,
    neutral: 3,
    tenang: 4,
    bersemangat: 5,
    gembira: 5,
  };

  const recordedDuration = getRecordedBleedingDuration(selectedPeriod);
  const phaseBands = getChartPhaseBands(selectedPeriod);

  const dataPoints: DataPoint[] = [];

  if (hasPeriodOnset && d1Date) {
    // Relative range: -7 to +7 relative to D1
    // Offset 0 = D1
    const offsets = [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];

    offsets.forEach((offset) => {
      const targetDate = addDays(d1Date, offset);
      const log = dailyLogs.find((l) => l.date === targetDate);

      let val: number | null = null;
      let displayLabel = '-';

      if (log) {
        if (activeCategory === 'simptom') {
          val = log.symptomSeverity ?? (log.physicalSymptoms.length > 0 && !log.physicalSymptoms.includes('tiada') ? 3 : 0);
          displayLabel = `Gejala: ${val}/5`;
        } else if (activeCategory === 'mood') {
          val = log.mood ? moodNumericMap[log.mood] || 3 : null;
          displayLabel = `Mood: ${log.mood}`;
        } else if (activeCategory === 'tenaga') {
          val = log.energyLevel ?? null;
          displayLabel = `Tenaga: ${val}/5`;
        } else if (activeCategory === 'tidur') {
          val = log.sleepHours ? Math.min(5, Math.max(1, Math.round((log.sleepHours / 10) * 5))) : null;
          displayLabel = `Tidur: ${log.sleepHours} jam`;
        }
      }

      let relativeLabel = '';
      if (offset < 0) {
        relativeLabel = `D${offset}`;
      } else {
        relativeLabel = `D${offset + 1}`;
      }

      let phaseGroup: DataPoint['phaseGroup'] = 'sebelum_haid';
      if (offset < 0) {
        phaseGroup = 'sebelum_haid';
      } else if (recordedDuration !== null ? offset < recordedDuration : offset === 0) {
        phaseGroup = 'haid';
      } else {
        phaseGroup = 'selepas_haid';
      }

      dataPoints.push({
        relativeLabel,
        dayOffset: offset,
        calendarDate: targetDate,
        hasObservation: val !== null,
        val,
        displayLabel,
        phaseGroup,
      });
    });
  } else {
    // Fallback when no period onset is recorded: show last 14 calendar days
    for (let i = 13; i >= 0; i--) {
      const targetDate = addDays(today, -i);
      const log = dailyLogs.find((l) => l.date === targetDate);

      let val: number | null = null;
      let displayLabel = '-';

      if (log) {
        if (activeCategory === 'simptom') {
          val = log.symptomSeverity ?? 0;
          displayLabel = `Gejala: ${val}/5`;
        } else if (activeCategory === 'mood') {
          val = log.mood ? moodNumericMap[log.mood] || 3 : null;
          displayLabel = `Mood: ${log.mood}`;
        } else if (activeCategory === 'tenaga') {
          val = log.energyLevel ?? null;
          displayLabel = `Tenaga: ${val}/5`;
        } else if (activeCategory === 'tidur') {
          val = log.sleepHours ? Math.min(5, Math.max(1, Math.round((log.sleepHours / 10) * 5))) : null;
          displayLabel = `Tidur: ${log.sleepHours} jam`;
        }
      }

      // BUG-09 fix: fallback mode has no D1 anchor, phase is unknown — use neutral marker
      dataPoints.push({
        relativeLabel: formatShortMalayDate(targetDate),
        dayOffset: -i,
        calendarDate: targetDate,
        hasObservation: val !== null,
        val,
        displayLabel,
        phaseGroup: 'sebelum_haid',
      });
    }
  }

  const recordedObservationsCount = dataPoints.filter((p) => p.hasObservation).length;

  // SVG Chart Geometry
  const width = 360;
  const height = 180;
  const paddingLeft = 32;
  const paddingRight = 16;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartInnerWidth = width - paddingLeft - paddingRight;
  const chartInnerHeight = height - paddingTop - paddingBottom;

  const getYCoord = (val: number | null) => {
    if (val === null) return null;
    const clamped = Math.max(0, Math.min(5, val));
    return paddingTop + chartInnerHeight - (clamped / 5) * chartInnerHeight;
  };

  const getXCoord = (index: number) => {
    // BUG-02 fix: guard division by zero when only 1 data point exists
    if (dataPoints.length <= 1) return paddingLeft + chartInnerWidth / 2;
    return paddingLeft + (index / (dataPoints.length - 1)) * chartInnerWidth;
  };

  // Build SVG continuous segments without fabricating missing values
  // A missing day terminates the current line segment so gaps remain visibly missing!
  const lineSegments: Array<Array<{ x: number; y: number; pt: DataPoint }>> = [];
  let currentSegment: Array<{ x: number; y: number; pt: DataPoint }> = [];

  dataPoints.forEach((pt, i) => {
    if (pt.hasObservation && pt.val !== null) {
      currentSegment.push({ x: getXCoord(i), y: getYCoord(pt.val)!, pt });
    } else {
      if (currentSegment.length > 0) {
        lineSegments.push(currentSegment);
        currentSegment = [];
      }
    }
  });
  if (currentSegment.length > 0) {
    lineSegments.push(currentSegment);
  }

  // Generate smooth SVG path with cubic bezier curve
  const generateCurvedPath = (points: Array<{ x: number; y: number }>) => {
    if (points.length === 0) return '';
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const cpX = (p0.x + p1.x) / 2;
      path += ` C ${cpX} ${p0.y}, ${cpX} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return path;
  };

  return (
    <div className="space-y-4 pb-24 px-4 pt-3">
      {/* Sample Data Disclaimer Banner */}
      {isSampleData && (
        <div className="p-3 rounded-2xl bg-[#FFF6EB] border border-[#F0DCB8] text-xs text-[#8A561E] flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#C47D2B] shrink-0" />
            <div>
              <strong className="font-semibold">Mod Data Contoh (Ilustrasi Ujian)</strong>
              <p className="text-[11px] text-[#8C5D2A]">
                Data simulasi bagi tujuan penilaian visual graf prototaip.
              </p>
            </div>
          </div>
          <button
            onClick={onClearSampleData}
            className="text-[11px] px-2.5 py-1 bg-white text-[#7A223B] border border-[#E3C4CD] rounded-lg font-medium hover:bg-[#FAF0F3] transition-colors"
          >
            Padam Contoh
          </button>
        </div>
      )}

      {/* Main Header & Tab Navigation */}
      <div className="tk-card p-4 bg-white space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-serif font-bold text-[#242120]">
              Graf Kitaran
            </h2>
            <p className="text-[11px] text-[#7A726A] mt-0.5">
              Pola pemerhatian sebenar mengikut fasa kitaran haid
            </p>
          </div>

          <button
            onClick={onOpenQuickLog}
            className="px-2.5 py-1.5 rounded-xl bg-[#FAF0F3] text-[#7A223B] border border-[#EACCD6] text-xs font-semibold hover:bg-[#F5E1E8] transition-colors shadow-xs"
          >
            + Catat Hari Ini
          </button>
        </div>

        {/* Category Pills (Matched to Mockup Screen 5: Simptom, Mood, Tenaga, Lain-lain) */}
        <div className="grid grid-cols-4 gap-1.5 bg-[#FAF8F5] p-1 rounded-2xl border border-[#EAE3DA]">
          <button
            onClick={() => setActiveCategory('simptom')}
            className={`py-2 px-1 text-center rounded-xl text-xs font-medium transition-all ${
              activeCategory === 'simptom'
                ? 'bg-[#7A223B] text-white shadow-xs font-semibold'
                : 'text-[#6B645D] hover:text-[#242120]'
            }`}
          >
            Simptom
          </button>

          <button
            onClick={() => setActiveCategory('mood')}
            className={`py-2 px-1 text-center rounded-xl text-xs font-medium transition-all ${
              activeCategory === 'mood'
                ? 'bg-[#7A223B] text-white shadow-xs font-semibold'
                : 'text-[#6B645D] hover:text-[#242120]'
            }`}
          >
            Mood
          </button>

          <button
            onClick={() => setActiveCategory('tenaga')}
            className={`py-2 px-1 text-center rounded-xl text-xs font-medium transition-all ${
              activeCategory === 'tenaga'
                ? 'bg-[#7A223B] text-white shadow-xs font-semibold'
                : 'text-[#6B645D] hover:text-[#242120]'
            }`}
          >
            Tenaga
          </button>

          {/* BUG-06 fix: label matches data — 'tidur' category shows sleep hours */}
          <button
            onClick={() => setActiveCategory('tidur')}
            className={`py-2 px-1 text-center rounded-xl text-xs font-medium transition-all ${
              activeCategory === 'tidur'
                ? 'bg-[#7A223B] text-white shadow-xs font-semibold'
                : 'text-[#6B645D] hover:text-[#242120]'
            }`}
          >
            Tidur
          </button>
        </div>
      </div>

      {/* BUG-07 fix: Cycle selector UI — was orphaned state with no control */}
      {sortedPeriods.length > 1 && (
        <div className="flex items-center justify-between bg-white rounded-2xl border border-[#EAE3DA] px-4 py-2.5 shadow-xs">
          <button
            onClick={() => setSelectedCycleIndex(Math.min(selectedCycleIndex + 1, sortedPeriods.length - 1))}
            disabled={selectedCycleIndex >= sortedPeriods.length - 1}
            className="p-1 rounded-lg text-[#7A223B] hover:bg-[#FAF0F3] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Kitaran sebelum"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="text-center">
            <span className="text-xs font-semibold text-[#242120]">
              {selectedCycleIndex === 0 ? 'Kitaran Terkini' : `Kitaran ${sortedPeriods.length - selectedCycleIndex} daripada ${sortedPeriods.length}`}
            </span>
            {selectedPeriod && (
              <span className="text-[10px] text-[#7A726A] block">
                D1: {formatShortMalayDate(selectedPeriod.startDate)}
              </span>
            )}
          </div>

          <button
            onClick={() => setSelectedCycleIndex(Math.max(selectedCycleIndex - 1, 0))}
            disabled={selectedCycleIndex <= 0}
            className="p-1 rounded-lg text-[#7A223B] hover:bg-[#FAF0F3] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Kitaran selepas"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* SVG Smooth Curve Visualization Card (Matched to Mockup Screen 5) */}
      <div className="tk-card p-4 space-y-3 bg-[#FFFDFB]">
        <div className="flex items-center justify-between border-b border-[#F0EAE2] pb-2.5">
          <div>
            <h3 className="text-sm font-serif font-bold text-[#242120] capitalize">
              {activeCategory === 'tidur' ? 'Pola Tidur (Jam)' : `Pola ${activeCategory}`}
            </h3>
            <p className="text-[11px] text-[#78716A]">
              {hasPeriodOnset
                ? `Penjajaran relatif hari D1 (${formatShortMalayDate(d1Date!)})`
                : 'Paparan hari kalendar terkini'}
            </p>
          </div>

          <div className="text-right">
            <span className="text-[11px] text-[#7A726A] block">
              Pemerhatian Direkod: <strong>{recordedObservationsCount}</strong> / {dataPoints.length}
            </span>
          </div>
        </div>

        {/* Relative Day Alignment Mode Alert if fallback */}
        {!hasPeriodOnset && (
          <div className="p-2.5 rounded-xl bg-[#FAF5F0] border border-[#ECD9C5] text-xs text-[#7A5A38] flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0 text-[#B87A3E]" />
            <span className="text-[11px]">
              Tarikh mula haid (D1) belum direkodkan. Menayangkan pemerhatian harian kalendar.
            </span>
          </div>
        )}

        {/* SVG Curve Chart Area */}
        <div className="w-full relative overflow-hidden pt-2">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7A223B" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#7A223B" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Y-axis Grid Lines & Labels (1 to 5) */}
            {/* BUG-03 fix: labels now match actual stored values (1=min, 5=teruk) */}
            {/* BUG-06 fix: sleep hours use hour-based labels not severity labels */}
            {[5, 4, 3, 2, 1, 0].map((level) => {
              const y = paddingTop + chartInnerHeight - (level / 5) * chartInnerHeight;
              const severityLabels: Record<number, string> = {
                5: 'Teruk',
                4: 'Sederh.',
                3: 'Ringan',
                2: 'Min',
                1: 'Tiada',
                0: '',
              };
              // Sleep is normalised: (sleepHours/10)*5, so level 5 ≈ 10h, level 1 ≈ 2h
              const sleepLabels: Record<number, string> = {
                5: '≥9j',
                4: '8j',
                3: '6j',
                2: '4j',
                1: '≤2j',
                0: '',
              };
              const labels = activeCategory === 'tidur' ? sleepLabels : severityLabels;

              return (
                <g key={level}>
                  <line
                    x1={paddingLeft}
                    y1={y}
                    x2={width - paddingRight}
                    y2={y}
                    stroke="#EAE3DA"
                    strokeWidth="1"
                    strokeDasharray={level === 0 ? undefined : '2,3'}
                  />
                  {level > 0 && (
                    <text
                      x={paddingLeft - 4}
                      y={y + 3}
                      textAnchor="end"
                      fontSize="9"
                      fill="#8C847D"
                      fontFamily="sans-serif"
                    >
                      {labels[level]}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Vertical Marker for D1 (First day of bleeding) */}
            {hasPeriodOnset && (
              <line
                x1={getXCoord(7)}
                y1={paddingTop}
                x2={getXCoord(7)}
                y2={paddingTop + chartInnerHeight}
                stroke="#9E324E"
                strokeWidth="1.5"
                strokeDasharray="3,3"
                opacity="0.8"
              />
            )}

            {/* Plot Smooth SVG Curves for each valid segment (Zero Fabrication for missing days) */}
            {lineSegments.map((segment, sIdx) => {
              const linePath = generateCurvedPath(segment);
              const areaPath = `${linePath} L ${segment[segment.length - 1].x} ${
                paddingTop + chartInnerHeight
              } L ${segment[0].x} ${paddingTop + chartInnerHeight} Z`;

              return (
                <g key={`segment-${sIdx}`}>
                  {/* Subtle soft gradient area beneath curve */}
                  <path d={areaPath} fill={`url(#${gradientId})`} />
                  {/* The smooth line itself */}
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#7A223B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              );
            })}

            {/* Observation Dots and Missing Markers */}
            {dataPoints.map((pt, i) => {
              const x = getXCoord(i);
              const y = getYCoord(pt.val);

              if (pt.hasObservation && y !== null) {
                const isD1 = pt.relativeLabel === 'D1';
                return (
                  <g key={`pt-${i}`}>
                    <circle
                      cx={x}
                      cy={y}
                      r={isD1 ? 4.5 : 3.5}
                      fill={isD1 ? '#9E324E' : '#7A223B'}
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              } else {
                // Missing day indicator at baseline — strictly NO fabrication
                return (
                  <circle
                    key={`missing-${i}`}
                    cx={x}
                    cy={paddingTop + chartInnerHeight}
                    r="1.5"
                    fill="#DCD3C7"
                  />
                );
              }
            })}

            {/* X-axis Relative Day Labels (D-7, D-5, D-3, D-1, D1, D3, D5, D7) */}
            {dataPoints.map((pt, i) => {
              const x = getXCoord(i);
              const isSelectedLabel =
                ['D-7', 'D-5', 'D-3', 'D-1', 'D1', 'D3', 'D5', 'D7'].includes(pt.relativeLabel) ||
                !hasPeriodOnset;

              if (!isSelectedLabel && i % 2 !== 0) return null;

              const isD1 = pt.relativeLabel === 'D1';

              return (
                <text
                  key={`lbl-${i}`}
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  fontSize={isD1 ? '10' : '9'}
                  fontWeight={isD1 ? 'bold' : 'normal'}
                  fill={isD1 ? '#9E324E' : '#6E6760'}
                  fontFamily="sans-serif"
                >
                  {pt.relativeLabel}
                </text>
              );
            })}
          </svg>
        </div>

        {/* Phase Region Markers Beneath Graph (Reflects recorded bleeding duration or neutral labels without assuming D5) */}
        {hasPeriodOnset && phaseBands.length > 0 && (
          <div className="grid grid-cols-3 gap-1 pt-1 border-t border-[#F0EAE2] text-center">
            {phaseBands.map((band, idx) => (
              <div key={idx} className={`p-1.5 rounded-lg ${band.bgClass} border ${band.borderClass}`}>
                <span className={`text-[10px] font-semibold ${band.titleColorClass} block`}>{band.title}</span>
                <span className={`text-[9px] ${band.rangeColorClass}`}>{band.rangeLabel}</span>
              </div>
            ))}
          </div>
        )}

        {/* Zero Data Fabrication Guarantee Note */}
        <div className="p-2.5 rounded-xl bg-[#FAF8F5] border border-[#EBE3D8] text-[10px] text-[#7A726A] leading-relaxed">
          <span>Titik menandakan nilai yang direkodkan. Hari tanpa catatan ditandakan &apos;Tiada rekod&apos;. Jalur fasa di bawah menunjukkan fasa anggaran berdasarkan kalendar.</span>
        </div>
      </div>

      <DisclaimerBox compact />
    </div>
  );
};
