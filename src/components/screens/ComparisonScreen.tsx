import React from 'react';
import { History, Info, Lightbulb, TrendingUp } from 'lucide-react';
import { DailyLog, PeriodEntry, UserSettings } from '../../types/cycle';
import { calculateCycleHistory } from '../../utils/cycleCalculator';
import { diffDays, formatShortMalayDate } from '../../utils/dateUtils';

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
    .filter(([, count]) => count >= 2)
    .map(([sym]) => sym);

  const symptomMalayLabels: Record<string, string> = {
    senggugut: 'Senggugut / Kekejangan',
    kembung: 'Kembung Perut',
    sakit_kepala: 'Sakit Kepala',
    sakit_pinggang: 'Sakit Pinggang',
    lenguh_badan: 'Lenguh Sendi / Badan',
    lembut_payudara: 'Sensitiviti Dada',
    jerawat: 'Perubahan Kulit',
  };

  return (
    <div className="space-y-5 pb-4 px-4 pt-3">
      <section className="tk-card-elevated p-5 bg-white" aria-labelledby="compare-title">
        <h2 id="compare-title" className="text-2xl font-serif text-ink leading-tight lg:sr-only">
          Perbandingan Kitaran
        </h2>
        <p className="text-[13px] text-ink-3 mt-1.5 leading-relaxed">
          Mencari corak yang berulang antara kitaran, daripada catatan yang anda masukkan. Ini bukan ukuran hormon dan bukan diagnosis perubatan.
        </p>
      </section>

      <section className="tk-card p-5 space-y-4 bg-white" aria-labelledby="consistent-title">
        <div className="flex items-start justify-between gap-3">
          <h3 id="consistent-title" className="font-serif text-xl leading-tight text-ink flex items-center gap-2">
            <TrendingUp className="w-[18px] h-[18px] text-plum shrink-0" aria-hidden="true" />
            <span>Pemerhatian konsisten</span>
          </h3>
          <span className="shrink-0 text-xs text-ink-3 pt-1">
            {hasEnoughCycles ? `${cyclesWithData.length} kitaran dibandingkan` : 'Perlu 2 kitaran'}
          </span>
        </div>

        {hasEnoughCycles ? (
          recurringAcrossCycles.length > 0 ? (
            <div className="space-y-3">
              <p className="text-[13px] text-ink-2">
                Gejala ini direkod berulang dalam lebih daripada satu kitaran:
              </p>
              <ul className="flex flex-wrap gap-2">
                {recurringAcrossCycles.map((sym) => (
                  <li
                    key={sym}
                    className="px-3 py-1.5 rounded-full text-[13px] bg-plum-soft text-[#7A3A4D] border border-plum-line font-medium"
                  >
                    {symptomMalayLabels[sym] || sym}
                  </li>
                ))}
              </ul>
              <p className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FAF6F2] text-[13px] text-[#4A3C32] leading-relaxed">
                <Lightbulb className="w-[18px] h-[18px] mt-0.5 shrink-0 text-[#965636]" aria-hidden="true" />
                <span>
                  Corak ini membantu suami bersedia awal, contohnya sediakan air suam atau ambil alih kerja berat beberapa hari sebelum fasa itu tiba.
                </span>
              </p>
            </div>
          ) : (
            <p className="text-[13px] text-ink-3 italic p-3.5 bg-paper rounded-xl">
              Belum ada gejala fizikal yang direkod berulang antara kitaran yang dibandingkan.
            </p>
          )
        ) : (
          <div className="space-y-3">
            <div className="flex items-start gap-2.5 text-[13px] text-ink-2 leading-relaxed">
              <Info className="w-[18px] h-[18px] text-[#B87A3E] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Perbandingan perlukan sekurang-kurangnya <strong>2 kitaran lengkap</strong>, supaya kebetulan tidak disangka corak.
              </p>
            </div>
            <p className="text-[13px] text-ink-3">
              Teruskan catat tarikh mula haid dan gejala harian di Kalendar.
            </p>
            <button
              type="button"
              onClick={onNavigateToCalendar}
              className="text-[13px] text-plum font-medium hover:underline min-h-11 inline-flex items-center"
            >
              Buka Kalendar →
            </button>
          </div>
        )}
      </section>

      <section className="tk-card p-5 space-y-3 bg-white" aria-labelledby="breakdown-title">
        <h3 id="breakdown-title" className="font-serif text-xl leading-tight text-ink">
          Perincian setiap kitaran
        </h3>

        {cyclesWithData.length > 0 ? (
          <ul className="divide-y divide-mist">
            {cyclesWithData.map((c) => (
              <li key={c.cycleNumber} className="py-4 first:pt-1 last:pb-1 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-base font-semibold text-ink block">
                      Kitaran #{c.cycleNumber}
                    </span>
                    <span className="text-xs text-ink-3">
                      {formatShortMalayDate(c.startDate)} – {formatShortMalayDate(c.endDate)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-plum font-semibold text-base block">{c.cycleLength} hari</span>
                    <span className="text-xs text-ink-3">Haid {c.periodDuration} hari</span>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-3 text-[13px]">
                  <div>
                    <dt className="text-xs text-ink-3">Hari dicatat</dt>
                    <dd className="font-medium text-ink mt-0.5">
                      {c.logsCount > 0 ? `${c.logsCount} hari` : 'Tiada catatan'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink-3">Purata tenaga</dt>
                    <dd className="font-medium text-ink mt-0.5">
                      {c.avgEnergy !== null ? `${c.avgEnergy} / 5` : '-'}
                    </dd>
                  </div>
                </dl>

                {Object.keys(c.recurringSymptoms).length > 0 && (
                  <div>
                    <p className="text-xs text-ink-3 mb-1.5">Gejala dicatat</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {Object.keys(c.recurringSymptoms).map((sym) => (
                        <li
                          key={sym}
                          className="px-2.5 py-1 rounded-lg bg-paper border border-line text-xs text-ink-2"
                        >
                          {symptomMalayLabels[sym] || sym} ({c.recurringSymptoms[sym]} kali)
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-6 text-center bg-paper rounded-xl space-y-1.5">
            <History className="w-6 h-6 mx-auto text-[#9A9189]" aria-hidden="true" />
            <p className="text-sm font-medium text-ink-2 px-4">
              Belum ada kitaran lengkap untuk dibandingkan
            </p>
            <button
              type="button"
              onClick={onNavigateToCalendar}
              className="text-[13px] text-plum font-medium hover:underline min-h-11 inline-flex items-center"
            >
              Masukkan rekod haid di Kalendar →
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
