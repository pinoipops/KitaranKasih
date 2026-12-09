import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Heart, Lightbulb, MessageCircle } from 'lucide-react';
import { CyclePhase } from '../../types/cycle';
import { GENERIC_TIP, PHASE_GUIDES } from '../../data/phaseGuides';
import { pickForDay } from '../../utils/dailyPick';

interface HusbandTodayCardProps {
  phase: CyclePhase | null;
  wifeName?: string;
  /** What she asked for today, only when she chose to share it. */
  needText?: string;
  today: string;
  /** e.g. "Hari ke-19 · Fasa Luteal*" */
  contextLine?: string;
  onOpenGuide?: () => void;
}

/** The one thing a husband can do today, and a sentence he can say. */
export const HusbandTodayCard: React.FC<HusbandTodayCardProps> = ({
  phase,
  wifeName,
  needText,
  today,
  contextLine,
  onOpenGuide,
}) => {
  const [copied, setCopied] = useState(false);
  const guide = phase ? PHASE_GUIDES[phase] : null;
  const action = guide ? pickForDay(guide.todayActions, today) : undefined;
  const phrase = guide ? pickForDay(guide.phrases, today) : undefined;

  const copyPhrase = async () => {
    if (!phrase) return;
    try {
      await navigator.clipboard.writeText(phrase.prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="tk-card p-5 bg-[#FFFDFB] space-y-4" aria-labelledby="husband-today">
      <div className="flex items-center gap-2.5">
        <span className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-[#FAF3EE] text-[#965636]">
          <Lightbulb className="w-[18px] h-[18px]" aria-hidden="true" />
        </span>
        <div>
          <h3 id="husband-today" className="font-serif text-xl leading-tight text-ink">
            Apa yang boleh anda buat hari ini
          </h3>
          {contextLine && <p className="text-xs text-ink-3 mt-0.5">{contextLine}</p>}
        </div>
      </div>

      {needText && (
        <div className="p-3.5 rounded-xl bg-plum-soft flex items-start gap-2.5">
          <Heart className="w-[18px] h-[18px] shrink-0 mt-0.5 text-plum" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold text-plum-dark">
              {wifeName ? `Pesanan ${wifeName} hari ini` : 'Pesanan dia hari ini'}
            </p>
            <p className="text-[13px] text-[#4A2F38] leading-snug mt-0.5">{needText}</p>
          </div>
        </div>
      )}

      {action ? (
        <p className="text-[15px] text-ink leading-relaxed">{action}</p>
      ) : (
        <p className="text-[15px] text-ink leading-relaxed">{GENERIC_TIP}</p>
      )}

      {phrase && (
        <div className="pt-4 border-t border-mist">
          <p className="flex items-center gap-1.5 text-xs font-medium text-ink-3">
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ayat yang boleh diguna</span>
          </p>
          <p className="text-[15px] text-ink italic leading-relaxed mt-1.5">
            &ldquo;{phrase.prompt}&rdquo;
          </p>
          <button
            type="button"
            onClick={copyPhrase}
            className="mt-2 min-h-11 px-4 rounded-xl border border-line-2 text-[13px] font-medium text-ink-2 hover:bg-paper transition-colors inline-flex items-center gap-2"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#3E6B52]" aria-hidden="true" />
                <span>Disalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Salin ayat</span>
              </>
            )}
          </button>
        </div>
      )}

      {onOpenGuide && (
        <button
          type="button"
          onClick={onOpenGuide}
          className="min-h-11 text-[13px] text-plum font-medium hover:underline inline-flex items-center gap-1"
        >
          <span>Lihat panduan penuh</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      )}
    </section>
  );
};
