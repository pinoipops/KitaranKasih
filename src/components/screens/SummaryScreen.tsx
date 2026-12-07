import React from 'react';
import {
  Calendar,
  History,
  Info,
  TrendingUp,
} from 'lucide-react';
import { PeriodEntry, UserSettings } from '../../types/cycle';
import { calculateCycleHistory, calculateCycleStatus } from '../../utils/cycleCalculator';
import { formatMalayDate, formatShortMalayDate, getTodayISO } from '../../utils/dateUtils';
import { DisclaimerBox } from '../common/DisclaimerBox';

interface SummaryScreenProps {
  periods: PeriodEntry[];
  settings: UserSettings;
  onNavigateToCalendar: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  periods,
  settings,
  onNavigateToCalendar,
}) => {
  const history = calculateCycleHistory(periods, settings.defaultPeriodDuration);
  const status = calculateCycleStatus(periods, settings, getTodayISO());

  return (
    <div className="space-y-4 pb-24 px-4 pt-3">
      {/* Header Info */}
      <div className="tk-card-elevated p-5 bg-gradient-to-br from-[#FFFDFB] to-[#FAF6F2] border-[#EAE2D6]">
        <div className="flex items-center gap-2 text-[#8C4A5E] mb-1">
          <History className="w-5 h-5" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Ringkasan & Corak Kitaran
          </span>
        </div>
        <h2 className="text-xl font-serif font-bold text-[#262422]">
          Analisis Rekod Kitaran
        </h2>
        <p className="text-xs text-[#6B645D] mt-1 leading-relaxed">
          Statistik dipaparkan berdasarkan <strong>rekod sebenar</strong> yang dimasukkan. Anggaran tidak akan ditayangkan seolah-olah data muktamad.
        </p>

        {/* Counter of actual recorded cycles */}
        <div className="mt-4 p-3 rounded-xl bg-white border border-[#E8DFD3] flex items-center justify-between">
          <div>
            <span className="text-[11px] text-[#7A726A] block">Jumlah Kitaran Direkod</span>
            <span className="text-lg font-serif font-bold text-[#262422]">
              {history.totalRecordedCycles} Rekod Kitaran
            </span>
          </div>
          <div className="text-right">
            <span className="text-[11px] text-[#7A726A] block">Kitaran Lengkap</span>
            <span className="text-lg font-serif font-bold text-[#8C4A5E]">
              {history.cycles.length} Kitaran
            </span>
          </div>
        </div>
      </div>

      {/* 3-Cycle Average Rule Enforced */}
      <div className="tk-card p-4 space-y-3 bg-white">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-sm font-semibold text-[#262422] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#8C4A5E]" />
            <span>Purata Panjang Kitaran (3-Kitaran)</span>
          </h3>
          {history.canShowAverage ? (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F2F7F4] text-[#2E4C3E] border border-[#C8DBD1] font-medium">
              Purata tersedia (≥3 kitaran direkodkan)
            </span>
          ) : (
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FAF3EE] text-[#7A4B2A] border border-[#ECD4C4] font-medium">
              Data Belum Mencukupi
            </span>
          )}
        </div>

        {history.canShowAverage ? (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              <div className="p-3 rounded-xl bg-[#FAF6F2] border border-[#EAE2D6] hover:shadow-sm transition-all">
                <span className="text-[10px] text-[#80776F] block">Purata Kitaran</span>
                <span className="text-xl font-serif font-bold text-[#8C4A5E]">
                  {history.averageCycleLength}
                </span>
                <span className="text-[10px] text-[#80776F]"> hari</span>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF6F2] border border-[#EAE2D6]">
                <span className="text-[10px] text-[#80776F] block">Terpendek</span>
                <span className="text-xl font-serif font-bold text-[#262422]">
                  {history.shortestCycle}
                </span>
                <span className="text-[10px] text-[#80776F]"> hari</span>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF6F2] border border-[#EAE2D6]">
                <span className="text-[10px] text-[#80776F] block">Terpanjang</span>
                <span className="text-xl font-serif font-bold text-[#262422]">
                  {history.longestCycle}
                </span>
                <span className="text-[10px] text-[#80776F]"> hari</span>
              </div>
            </div>

            <p className="text-[11px] text-[#696159] bg-[#F8F7F4] p-2.5 rounded-xl border border-[#EDE5DA] leading-relaxed">
              ✓ Purata dikira daripada 3 kitaran lengkap terakhir. Perbezaan beberapa hari antara kitaran adalah normal dan lumrah fisiologi.
            </p>
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-[#EEF1EC] border border-[#ECD9C5] text-xs text-[#7A5A38] space-y-2">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-[#B87A3E] shrink-0 mt-0.5" />
              <p>
                <strong>Syarat Integriti Data:</strong> Mengikut prinsip kebolehpercayaan kami, purata 3-kitaran <em>hanya</em> akan dikira dan ditunjukkan apabila sekurang-kurangnya <strong>3 kitaran lengkap</strong> telah dicatatkan.
              </p>
            </div>
            <p className="text-[11px] text-[#8C6B4B]">
              Setakat ini anda mempunyai <strong>{history.cycles.length}</strong> kitaran lengkap. Masih memerlukan{' '}
              <strong>{Math.max(0, 3 - history.cycles.length)}</strong> kitaran lagi untuk purata stabil.
            </p>
          </div>
        )}
      </div>

      {/* Historical Cycles List */}
      <div className="tk-card p-4 space-y-3 bg-white">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-sm font-semibold text-[#262422]">
            Sejarah Setiap Kitaran Direkod
          </h3>
          <button
            onClick={onNavigateToCalendar}
            className="text-xs text-[#8C4A5E] font-medium hover:underline"
          >
            + Rekod di Kalendar
          </button>
        </div>

        {history.cycles.length > 0 ? (
          <div className="space-y-2">
            {history.cycles.map((c) => (
              <div
                key={c.cycleNumber}
                className="p-3 rounded-xl bg-[#F8F7F4] border border-[#E2E5DE] flex items-center justify-between text-xs hover:shadow-sm transition-all duration-150"
              >
                <div>
                  <span className="font-medium text-[#262422] block">
                    Kitaran #{c.cycleNumber}
                  </span>
                  <span className="text-[11px] text-[#7A726A]">
                    {formatShortMalayDate(c.startDate)} – {formatShortMalayDate(c.endDate)}
                  </span>
                </div>

                <div className="text-right">
                  <span className="font-semibold text-[#8C4A5E] text-sm block">
                    {c.cycleLength} hari
                  </span>
                  <span className="text-[10px] text-[#7A726A]">
                    Aliran haid: {c.periodDuration} hari
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-6 text-center text-xs text-[#8A837E] bg-[#F8F7F4] rounded-xl border border-dashed border-[#DDD5CB] space-y-1">
            <Calendar className="w-6 h-6 mx-auto text-[#B8ADA2] mb-1" />
            <p className="font-medium text-[#59524C]">Belum ada sejarah kitaran lengkap</p>
            <p className="text-[11px] text-[#8A837E]">
              Kitaran lengkap memerlukan sekurang-kurangnya dua tarikh mula haid yang direkodkan berturut-turut.
            </p>
          </div>
        )}
      </div>

      {/* Next Period Estimation Card */}
      <div className="tk-card p-4 space-y-2 bg-[#FFFDFB]">
        <h3 className="font-serif text-sm font-semibold text-[#262422]">
          Anggaran Kitaran Seterusnya
        </h3>
        {status.estimatedNextPeriodStart ? (
          <div className="text-xs space-y-1 text-[#5C554F]">
            <p>
              Tarikh anggaran mula haid seterusnya:{' '}
              <strong className="text-[#8C4A5E]">
                {formatMalayDate(status.estimatedNextPeriodStart)}
              </strong>
            </p>
            {/* BUG-04 fix (rev 2): match the effective cycle length calculateCycleStatus actually uses.
                 ≥3 complete cycles → averageCycleLength (canShowAverage).
                 Exactly 2 cycles  → raw average of those 2 (averageCycleLength is null here, but
                                     calculateCycleStatus computes it via the same formula on line 169).
                 1 cycle           → that cycle's length.
                 0 cycles          → settings default. */}
            <p className="text-[11px] text-[#80776F]">
              {history.cycles.length >= 3 && history.averageCycleLength
                ? `(Berdasarkan purata ${history.averageCycleLength} hari daripada ${history.cycles.length} kitaran direkodkan)`
                : history.cycles.length === 2
                  ? `(Berdasarkan purata ${Math.round((history.cycles[0].cycleLength + history.cycles[1].cycleLength) / 2)} hari daripada 2 kitaran direkodkan — purata akan dipaparkan setelah 3 kitaran lengkap)`
                  : history.cycles.length === 1
                    ? `(Berdasarkan 1 kitaran direkodkan: ${history.cycles[0].cycleLength} hari)`
                    : `(Menggunakan anggaran lalai ${settings.defaultCycleLength} hari — rekodkan lebih kitaran untuk unjuran tepat)`}
            </p>
          </div>
        ) : (
          <p className="text-xs text-[#8A837E] italic">
            Belum ada data mula haid terkini untuk membuat unjuran.
          </p>
        )}
      </div>

      <DisclaimerBox />
    </div>
  );
};
