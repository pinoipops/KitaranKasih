import React from 'react';
import { Calendar, Info, TrendingUp } from 'lucide-react';
import { PeriodEntry, UserSettings } from '../../types/cycle';
import { calculateCycleHistory, calculateCycleStatus } from '../../utils/cycleCalculator';
import { formatMalayDate, formatShortMalayDate, getTodayISO } from '../../utils/dateUtils';

interface SummaryScreenProps {
  periods: PeriodEntry[];
  settings: UserSettings;
  onNavigateToCalendar: () => void;
}

const REQUIRED_CYCLES = 3;

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  periods,
  settings,
  onNavigateToCalendar,
}) => {
  const history = calculateCycleHistory(periods, settings.defaultPeriodDuration);
  const status = calculateCycleStatus(periods, settings, getTodayISO());

  const completed = history.cycles.length;
  const remaining = Math.max(0, REQUIRED_CYCLES - completed);

  const basis =
    completed >= REQUIRED_CYCLES && history.averageCycleLength
      ? `Berdasarkan purata ${history.averageCycleLength} hari daripada ${completed} kitaran.`
      : completed === 2
        ? `Berdasarkan purata ${Math.round(
            (history.cycles[0].cycleLength + history.cycles[1].cycleLength) / 2
          )} hari daripada 2 kitaran. Purata penuh dipaparkan selepas 3 kitaran lengkap.`
        : completed === 1
          ? `Berdasarkan 1 kitaran: ${history.cycles[0].cycleLength} hari.`
          : `Menggunakan ${settings.defaultCycleLength} hari sebagai asas. Rekodkan lebih banyak kitaran untuk tarikh yang lebih tepat.`;

  return (
    <div className="space-y-5 pb-4 px-4 pt-3">
      <section className="tk-card p-5 space-y-2 bg-[#FFFDFB]" aria-labelledby="next-title">
        <h3 id="next-title" className="font-serif text-xl leading-tight text-ink">
          Kitaran haid seterusnya
        </h3>
        {status.estimatedNextPeriodStart ? (
          <>
            <p className="text-[13px] text-ink-2">Mungkin bermula pada</p>
            <p className="font-serif text-2xl leading-tight text-plum">
              {formatMalayDate(status.estimatedNextPeriodStart)}*
            </p>
            <p className="text-xs text-ink-3 leading-relaxed pt-1">{basis}</p>
          </>
        ) : (
          <p className="text-[13px] text-ink-3">
            Belum ada tarikh mula haid terkini untuk menentukan tarikh seterusnya.
          </p>
        )}
      </section>

      <section className="tk-card-elevated p-5 bg-white" aria-labelledby="summary-title">
        <h2 id="summary-title" className="text-2xl font-serif text-ink leading-tight lg:sr-only">
          Ringkasan Kitaran
        </h2>
        <p className="text-[13px] text-ink-3 mt-1.5 leading-relaxed">
          Dikira daripada tarikh haid yang direkodkan. Tarikh jangkaan ditanda *.
        </p>

        <dl className="mt-5 pt-5 border-t border-mist grid grid-cols-2 divide-x divide-mist">
          <div className="pr-4 flex flex-col-reverse">
            <dt className="text-[13px] text-ink-3 mt-1.5">Kitaran direkod</dt>
            <dd className="text-3xl font-serif text-ink leading-none">
              {history.totalRecordedCycles}
            </dd>
          </div>
          <div className="pl-5 flex flex-col-reverse">
            <dt className="text-[13px] text-ink-3 mt-1.5">Kitaran lengkap</dt>
            <dd className="text-3xl font-serif text-plum leading-none">{completed}</dd>
          </div>
        </dl>
        <p className="text-xs text-ink-3 mt-4 leading-snug">
          Kitaran lengkap ialah kitaran yang sudah ada tarikh mula haid berikutnya.
        </p>
      </section>

      <section className="tk-card p-5 space-y-4 bg-white" aria-labelledby="avg-title">
        <div className="flex items-start justify-between gap-3">
          <h3 id="avg-title" className="font-serif text-xl leading-tight text-ink flex items-center gap-2">
            <TrendingUp className="w-[18px] h-[18px] text-plum shrink-0" aria-hidden="true" />
            <span>Purata panjang kitaran</span>
          </h3>
          {history.canShowAverage ? (
            <span className="shrink-0 text-xs px-2.5 py-1 rounded-full bg-[#F2F7F4] text-[#2E4C3E] border border-[#C8DBD1] font-medium">
              Tersedia
            </span>
          ) : (
            <span className="shrink-0 text-xs px-2.5 py-1 rounded-full bg-[#FAF3EE] text-[#7A4B2A] border border-[#ECD4C4] font-medium">
              Belum cukup data
            </span>
          )}
        </div>

        {history.canShowAverage ? (
          <>
            <dl className="grid grid-cols-3 divide-x divide-mist text-center">
              {[
                ['Purata', history.averageCycleLength, 'text-plum'],
                ['Terpendek', history.shortestCycle, 'text-ink'],
                ['Terpanjang', history.longestCycle, 'text-ink'],
              ].map(([label, value, color]) => (
                <div key={label as string} className="px-2 flex flex-col-reverse">
                  <dt className="text-xs text-ink-3 mt-1.5">{label}</dt>
                  <dd className={`text-3xl font-serif leading-none ${color}`}>
                    {value}
                    <span className="text-sm font-sans text-ink-3 ml-1">hari</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-[13px] text-ink-2 leading-relaxed">
              Purata dikira daripada 3 kitaran lengkap terakhir. Beza beberapa hari antara kitaran adalah perkara biasa.
            </p>
          </>
        ) : (
          <div className="space-y-3">
            <div className="flex items-start gap-2.5 text-[13px] text-ink-2 leading-relaxed">
              <Info className="w-[18px] h-[18px] text-[#B87A3E] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Purata hanya dipaparkan selepas sekurang-kurangnya <strong>3 kitaran lengkap</strong> direkodkan, supaya angka ini boleh dipercayai.
              </p>
            </div>

            <div>
              <div
                className="flex gap-1.5"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={REQUIRED_CYCLES}
                aria-valuenow={Math.min(completed, REQUIRED_CYCLES)}
                aria-label={`${completed} daripada ${REQUIRED_CYCLES} kitaran lengkap`}
              >
                {Array.from({ length: REQUIRED_CYCLES }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2 flex-1 rounded-full ${i < completed ? 'bg-plum' : 'bg-[#E8E2DA]'}`}
                  />
                ))}
              </div>
              <p className="text-[13px] text-ink-3 mt-2">
                {completed} daripada {REQUIRED_CYCLES} kitaran lengkap
                {remaining > 0 ? `. Perlu ${remaining} lagi.` : '.'}
              </p>
            </div>
          </div>
        )}
      </section>

      <section className="tk-card p-5 space-y-3 bg-white" aria-labelledby="history-title">
        <div className="flex items-center justify-between gap-3">
          <h3 id="history-title" className="font-serif text-xl leading-tight text-ink">
            Sejarah setiap kitaran
          </h3>
          <button
            type="button"
            onClick={onNavigateToCalendar}
            className="shrink-0 text-[13px] text-plum font-medium hover:underline min-h-11 inline-flex items-center"
          >
            + Rekod di Kalendar
          </button>
        </div>

        {history.cycles.length > 0 ? (
          <ul className="divide-y divide-mist">
            {history.cycles.map((c) => (
              <li key={c.cycleNumber} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <span className="text-sm font-medium text-ink block">
                    Kitaran #{c.cycleNumber}
                  </span>
                  <span className="text-xs text-ink-3">
                    {formatShortMalayDate(c.startDate)} – {formatShortMalayDate(c.endDate)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-semibold text-plum text-base block">{c.cycleLength} hari</span>
                  <span className="text-xs text-ink-3">Haid {c.periodDuration} hari</span>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-6 text-center bg-paper rounded-xl space-y-1.5">
            <Calendar className="w-6 h-6 mx-auto text-[#9A9189]" aria-hidden="true" />
            <p className="text-sm font-medium text-ink-2">Belum ada sejarah kitaran lengkap</p>
            <p className="text-[13px] text-ink-3 px-4 leading-snug">
              Satu kitaran lengkap perlukan sekurang-kurangnya dua tarikh mula haid berturut-turut.
            </p>
          </div>
        )}
      </section>

      <p className="text-xs text-ink-3 leading-relaxed px-1">
        * Berdasarkan kalendar dan purata, bukan ujian. Setiap orang berbeza.
      </p>
    </div>
  );
};
