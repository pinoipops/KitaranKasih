import React from 'react';
import { Info, Lock } from 'lucide-react';
import { calculateCycleStatus } from '../../utils/cycleCalculator';
import { diffDays, formatMalayDate, formatShortMalayDate } from '../../utils/dateUtils';
import { ShareSnapshot, snapshotToData } from '../../utils/shareLink';
import { HusbandTodayCard } from '../common/HusbandTodayCard';
import { PhaseBadge } from '../common/PhaseBadge';
import { ViewportFrame } from '../layout/ViewportFrame';

interface SharedViewProps {
  snapshot: ShareSnapshot;
  today: string;
  onClose: () => void;
}

const STALE_AFTER_DAYS = 35;

const CATEGORY_LABEL: Record<string, string> = {
  penghargaan: 'Penghargaan',
  keperluan_hari_ini: 'Keperluan hari ini',
  refleksi_bersama: 'Refleksi',
  peribadi: 'Catatan',
};

/** What the husband sees when he opens the link his wife sent. Read-only, nothing is stored on his device. */
export const SharedView: React.FC<SharedViewProps> = ({ snapshot, today, onClose }) => {
  const { settings, periods, notes } = snapshotToData(snapshot);
  const status = calculateCycleStatus(periods, settings, today);
  const ageDays = diffDays(today, snapshot.c);
  const isStale = ageDays > STALE_AFTER_DAYS;
  const needText = notes.find((n) => n.date === today && n.category === 'keperluan_hari_ini')?.content;
  const wife = settings.wifeName;

  return (
    <ViewportFrame>
      <header className="px-4 pt-4 pb-3 border-b border-line bg-paper">
        <span className="font-brand text-xl text-plum">KitaranKasih</span>
        <p className="text-xs text-ink-4">Hari ini {formatMalayDate(today, true)}</p>
      </header>

      <main className="flex-1 space-y-5 px-4 pt-4 pb-6">
        <h1 className="sr-only">Paparan dikongsi oleh {wife}</h1>

        <p className="flex items-start gap-2 text-[13px] text-ink-2 leading-relaxed">
          <Lock className="w-4 h-4 mt-0.5 shrink-0 text-ink-4" aria-hidden="true" />
          <span>
            Dikongsi oleh <strong>{wife}</strong>. Ini salinan baca sahaja dan tiada apa disimpan di peranti ini.
          </span>
        </p>

        {isStale && (
          <div role="status" className="p-3.5 rounded-xl bg-[#FBF4EC] text-[#6E4F2E] text-[13px] leading-snug flex items-start gap-2.5">
            <Info className="w-[18px] h-[18px] shrink-0 mt-0.5 text-[#B87A3E]" aria-hidden="true" />
            <span>
              Salinan ini dibuat pada {formatShortMalayDate(snapshot.c)}, {ageDays} hari lalu. Minta {wife} hantar pautan baharu supaya maklumat tepat.
            </span>
          </div>
        )}

        <section className="tk-card-elevated p-5 bg-white" aria-labelledby="shared-day">
          <p className="text-sm text-ink-3 mb-1.5">Kitaran {wife}</p>
          <h2 id="shared-day" className="text-4xl font-serif text-ink leading-none">
            {status.currentDayInCycle !== null ? `Hari ke-${status.currentDayInCycle}` : 'Belum direkod'}
          </h2>
          {status.currentPhase && status.phaseDetails && (
            <div className="mt-3 flex flex-wrap items-start gap-x-3 gap-y-2">
              <PhaseBadge
                phase={status.currentPhase}
                size="md"
                label={`${status.phaseDetails.label.replace(/\s*\(Anggaran\)/, '')}*`}
                className="shrink-0"
              />
              <p className="flex-1 min-w-[14rem] text-[13px] text-ink-2 leading-snug">
                {status.phaseDetails.description}
              </p>
            </div>
          )}
          {status.estimatedNextPeriodStart && (
            <p className="mt-5 pt-4 border-t border-mist text-sm text-ink-3">
              Kitaran haid seterusnya mungkin bermula{' '}
              <span className="font-semibold text-ink">
                {formatMalayDate(status.estimatedNextPeriodStart)}*
              </span>
            </p>
          )}
        </section>

        <HusbandTodayCard
          phase={status.currentPhase}
          wifeName={wife}
          needText={needText}
          today={today}
        />

        {notes.length > 0 && (
          <section className="tk-card p-5 bg-white" aria-labelledby="shared-notes">
            <h3 id="shared-notes" className="font-serif text-xl leading-tight text-ink">
              Catatan daripada {wife}
            </h3>
            <ul className="divide-y divide-mist mt-3">
              {notes.slice(0, 5).map((n) => (
                <li key={n.id} className="py-3">
                  <p className="text-xs text-ink-3">
                    {formatShortMalayDate(n.date)} · {CATEGORY_LABEL[n.category]}
                  </p>
                  <p className="text-sm text-ink leading-relaxed mt-0.5">{n.content}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="text-xs text-ink-3 leading-relaxed px-1">
          * Berdasarkan kalendar dan purata, bukan ujian. Setiap orang berbeza, jadi tanyalah khabarnya hari ini.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-11 px-4 rounded-xl border border-line-2 text-[13px] font-medium text-ink-2 hover:bg-paper transition-colors"
        >
          Tutup dan guna aplikasi sendiri
        </button>
      </main>
    </ViewportFrame>
  );
};
