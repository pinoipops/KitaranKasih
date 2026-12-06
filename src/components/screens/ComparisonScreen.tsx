import React from 'react';
import {
  AlertCircle,
  GitCompare,
  HelpCircle,
  History,
  Info,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { DailyLog, PeriodEntry, UserSettings } from '../../types/cycle';
import { calculateCycleHistory } from '../../utils/cycleCalculator';
import { diffDays, formatShortMalayDate } from '../../utils/dateUtils';
import { DisclaimerBox } from '../common/DisclaimerBox';

interface ComparisonScreenProps {
  periods: PeriodEntry[];
  dailyLogs: DailyLog[];
  settings: UserSettings;
  onNavigateToCalendar: () => void;
}

export const ComparisonScreen: React.FC<ComparisonScreenProps> = ({
  periods,
  dailyLogs,
  settings,
  onNavigateToCalendar,
}) => {
  const history = calculateCycleHistory(periods, settings.defaultPeriodDuration);

  // Group daily logs by cycle
  const cyclesWithData = history.cycles.map((c) => {
    const logsInCycle = dailyLogs.filter(
      (l) => l.date >= c.startDate && l.date <= c.endDate
    );

    // Analyze symptoms in luteal phase (last 7 days of cycle)
    const lutealStart = diffDays(c.endDate, c.startDate) - 7;
    const lutealLogs = logsInCycle.filter((l) => {
      const dayIndex = diffDays(l.date, c.startDate);
      return dayIndex >= lutealStart;
    });

    const recurringSymptoms: Record<string, number> = {};
    logsInCycle.forEach((l) => {
      l.physicalSymptoms.forEach((s) => {
        if (s !== 'tiada') {
          recurringSymptoms[s] = (recurringSymptoms[s] || 0) + 1;
        }
      });
    });

    // BUG-05 fix: exclude logs without energyLevel from average — imputing 3 skews results
    const logsWithEnergy = logsInCycle.filter((l) => l.energyLevel != null);
    const avgEnergy =
      logsWithEnergy.length > 0
        ? Math.round(
            (logsWithEnergy.reduce((acc, l) => acc + l.energyLevel!, 0) /
              logsWithEnergy.length) *
              10
          ) / 10
        : null;

    return {
      ...c,
      logsCount: logsInCycle.length,
      lutealLogsCount: lutealLogs.length,
      avgEnergy,
      recurringSymptoms,
    };
  });

  const hasEnoughCycles = history.cycles.length >= 2;

  // Identify recurring symptoms across cycles (present in 2+ cycles)
  const crossCycleSymptomCount: Record<string, number> = {};
  cyclesWithData.forEach((c) => {
    Object.keys(c.recurringSymptoms).forEach((s) => {
      crossCycleSymptomCount[s] = (crossCycleSymptomCount[s] || 0) + 1;
    });
  });

  const recurringAcrossCycles = Object.entries(crossCycleSymptomCount)
    .filter(([_, count]) => count >= 2)
    .map(([sym]) => sym);

  const symptomMalayLabels: Record<string, string> = {
    senggugut: 'Senggugut / Kekejangan',
    kembung: 'Kembung Perut',
    sakit_kepala: 'Sakit Kepala',
    sakit_pinggang: 'Sakit Pinggang',
    lenguh_badan: 'Lenguh Sendi / Badan',
    lembut_payudara: 'Sensitiviti Dada',
  };

  return (
    <div className="space-y-4 pb-24 px-4 pt-3">
      {/* Header */}
      <div className="tk-card p-5 bg-gradient-to-br from-[#FFFDFB] to-[#FAF5F0] border-[#EAE2D6]">
        <div className="flex items-center gap-2 text-[#7A223B] mb-1">
          <GitCompare className="w-5 h-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Perbandingan Kitaran
          </span>
        </div>
        <h2 className="text-xl font-serif font-bold text-[#242120]">
          Pola Berulang Merentasi Kitaran
        </h2>
        <p className="text-xs text-[#6B645D] mt-1 leading-relaxed">
          Mengenal pasti corak konsisten melalui perbandingan kitaran yang telah direkodkan. Corak ini dirumus daripada catatan yang anda masukkan. Ia tidak mengukur tahap hormon dan bukan diagnosis perubatan.
        </p>
      </div>

      {/* Cross-Cycle Pattern Identification */}
      <div className="tk-card p-4 space-y-3 bg-white">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-sm font-semibold text-[#242120] flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-[#7A223B]" />
            <span>Pemerhatian Konsisten</span>
          </h3>
          <span className="text-[11px] text-[#7A726A]">
            {hasEnoughCycles ? `${cyclesWithData.length} Kitaran Dibandingkan` : 'Perlu ≥2 Kitaran'}
          </span>
        </div>

        {hasEnoughCycles ? (
          recurringAcrossCycles.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs text-[#524D48]">
                Gejala berikut direkodkan secara berulang dalam lebih daripada satu kitaran:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {recurringAcrossCycles.map((sym) => (
                  <span
                    key={sym}
                    className="px-2.5 py-1 rounded-full text-xs bg-[#FAF0F3] text-[#7A223B] border border-[#EACCD6] font-medium"
                  >
                    ✦ {symptomMalayLabels[sym] || sym}
                  </span>
                ))}
              </div>
              <div className="p-2.5 rounded-xl bg-[#FAF6F2] border border-[#EAE1D5] text-[11px] text-[#6E6155] leading-relaxed">
                💡 <strong>Catatan Kefahaman:</strong> Kehadiran gejala yang berulang ini membantu suami membuat persediaan awal (contohnya menyediakan air suam atau membantu kerja berat) beberapa hari sebelum fasa berkenaan tiba.
              </div>
            </div>
          ) : (
            <p className="text-xs text-[#6B645D] italic p-3 bg-[#FAF8F5] rounded-xl border border-[#EDE5DA]">
              Belum ada gejala fizikal yang direkodkan secara konsisten merentasi 2 kitaran.
            </p>
          )
        ) : (
          <div className="p-3.5 rounded-xl bg-[#FAF5F0] border border-[#ECD9C5] text-xs text-[#7A5A38] space-y-1.5">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-[#B87A3E] shrink-0 mt-0.5" />
              <p>
                <strong>Batasan Data Semasa:</strong> Perbandingan kitaran memerlukan sekurang-kurangnya <strong>2 kitaran lengkap</strong> untuk membezakan kebetulan daripada corak yang bermakna.
              </p>
            </div>
            <p className="text-[11px] text-[#8C6B4B]">
              Teruskan merekod tarikh mula haid dan gejala harian di skrin Kalender untuk membuka perbandingan penuh.
            </p>
          </div>
        )}
      </div>

      {/* Cycle-by-Cycle Breakdown Comparison Cards */}
      <div className="tk-card p-4 space-y-3 bg-white">
        <h3 className="font-serif text-sm font-semibold text-[#242120]">
          Perincian Setiap Kitaran
        </h3>

        {cyclesWithData.length > 0 ? (
          <div className="space-y-3">
            {cyclesWithData.map((c) => (
              <div
                key={c.cycleNumber}
                className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D6] space-y-2 text-xs"
              >
                <div className="flex items-center justify-between border-b border-[#EBE3D8] pb-2">
                  <div>
                    <span className="font-bold text-[#242120]">Kitaran #{c.cycleNumber}</span>
                    <span className="text-[11px] text-[#7A726A] block">
                      {formatShortMalayDate(c.startDate)} – {formatShortMalayDate(c.endDate)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#7A223B] font-bold text-sm block">
                      {c.cycleLength} hari
                    </span>
                    <span className="text-[10px] text-[#7A726A]">
                      Tempoh aliran: {c.periodDuration} hari
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div>
                    <span className="text-[#7A726A] block">Hari Pemerhatian Direkod:</span>
                    <span className="font-medium text-[#242120]">
                      {c.logsCount > 0 ? `${c.logsCount} hari` : 'Tiada catatan gejala'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#7A726A] block">Purata Tenaga:</span>
                    <span className="font-medium text-[#242120]">
                      {c.avgEnergy !== null ? `${c.avgEnergy} / 5` : '-'}
                    </span>
                  </div>
                </div>

                {Object.keys(c.recurringSymptoms).length > 0 && (
                  <div className="pt-1.5 border-t border-[#EAE3DA]">
                    <span className="text-[10px] text-[#7A726A] block mb-1">
                      Gejala yang dicatatkan:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {Object.keys(c.recurringSymptoms).map((sym) => (
                        <span
                          key={sym}
                          className="px-2 py-0.5 rounded bg-white border border-[#DDD5CB] text-[10px] text-[#5C5650]"
                        >
                          {symptomMalayLabels[sym] || sym} ({c.recurringSymptoms[sym]}x)
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="py-6 text-center text-xs text-[#8A837E] bg-[#FAF8F5] rounded-xl border border-dashed border-[#DDD5CB] space-y-1">
            <History className="w-6 h-6 mx-auto text-[#B8ADA2] mb-1" />
            <p className="font-medium text-[#59524C]">Belum ada kitaran lengkap untuk diperbandingkan</p>
            <button
              onClick={onNavigateToCalendar}
              className="text-[#7A223B] text-xs font-medium hover:underline pt-1"
            >
              Masukkan rekod haid di Kalender →
            </button>
          </div>
        )}
      </div>

      <DisclaimerBox />
    </div>
  );
};
