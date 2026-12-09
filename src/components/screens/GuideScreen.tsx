import React, { useState } from 'react';
import { Check, CheckCircle2, Circle, Copy, Gift, Heart, Lightbulb, Quote } from 'lucide-react';
import { CyclePhase, UserSettings } from '../../types/cycle';
import { PHASE_CONFIG } from '../../utils/cycleCalculator';
import { PhaseBadge } from '../common/PhaseBadge';
import { GENERIC_TIP, PHASE_GUIDES, PHASE_ORDER } from '../../data/phaseGuides';
import { useToday } from '../../hooks/useToday';
import { pickForDay } from '../../utils/dailyPick';

interface GuideScreenProps {
  currentPhase: CyclePhase | null;
  settings: UserSettings;
}


export const GuideScreen: React.FC<GuideScreenProps> = ({
  currentPhase,
  settings: _settings,
}) => {
  const [selectedPhase, setSelectedPhase] = useState<CyclePhase>(currentPhase || 'haid');
  const [doneActions, setDoneActions] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showAllActions, setShowAllActions] = useState(false);
  const today = useToday();

  const activeGuide = PHASE_GUIDES[selectedPhase];
  const todayGuide = currentPhase ? PHASE_GUIDES[currentPhase] : null;
  const todayItems = todayGuide?.todayActions ?? [];
  const pickedAction = pickForDay(todayItems, today);
  const pickedIndex = pickedAction ? todayItems.indexOf(pickedAction) : -1;
  const visibleIndexes = todayItems
    .map((_, i) => i)
    .filter((i) => showAllActions || i === pickedIndex);
  const doneCount = todayItems.filter((_, i) => doneActions[`${currentPhase}-${i}`]).length;

  const toggleAction = (key: string) => {
    setDoneActions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const copyPhrase = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      <div className="px-1 pt-1">
        <h2 className="text-2xl font-serif text-ink leading-tight">
          Memahami Ritma & Sokongan
        </h2>
        <p className="text-[13px] text-ink-3 mt-1.5 leading-relaxed">
          Panduan praktikal dan contoh ayat untuk menemani pasangan di setiap fasa kitaran.
        </p>
      </div>

      <section className="tk-card p-4 space-y-3 bg-[#FFFDFB]" aria-labelledby="today-care">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-[#FAF3EE] text-[#965636]">
            <Lightbulb className="w-[18px] h-[18px]" aria-hidden="true" />
          </div>
          <div>
            <h3 id="today-care" className="font-serif text-lg leading-tight text-ink">
              Tindakan Prihatin Suami Hari Ini
            </h3>
            <p className="text-xs text-ink-4">Ikut fasa kitaran dan empati harian</p>
          </div>
        </div>

        <p className="p-3.5 rounded-xl bg-[#FAF6F2] text-[13px] font-medium text-[#4A3C32] leading-relaxed">
          {todayGuide ? todayGuide.husbandMindset : GENERIC_TIP}
        </p>

        {todayGuide && (
          <div>
            <div className="flex items-center justify-between text-[13px] pb-1">
              <span className="font-medium text-[#4A443E]">
                {showAllActions ? 'Semua cadangan fasa ini' : 'Pilihan hari ini'}
              </span>
              {showAllActions && (
                <span className="text-xs text-ink-4" aria-live="polite">
                  {doneCount} daripada {todayItems.length} selesai
                </span>
              )}
            </div>
            <div className="divide-y divide-mist">
              {visibleIndexes.map((i) => {
                const text = todayItems[i];
                const key = `${currentPhase}-${i}`;
                const checked = !!doneActions[key];
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleAction(key)}
                    className={`w-full text-left px-1 py-3 min-h-11 rounded-lg transition-colors flex items-start gap-3 ${
                      checked ? 'text-[#2E4C3E]' : 'text-ink-2 hover:bg-paper'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0">
                      {checked ? (
                        <CheckCircle2 className="w-[18px] h-[18px] text-[#3E6B52]" aria-hidden="true" />
                      ) : (
                        <Circle className="w-[18px] h-[18px] text-[#9A9189]" aria-hidden="true" />
                      )}
                    </span>
                    <span className={`text-[13px] leading-snug ${checked ? 'line-through opacity-75' : ''}`}>
                      {text}
                    </span>
                  </button>
                );
              })}
            </div>
            {todayItems.length > 1 && (
              <button
                type="button"
                aria-expanded={showAllActions}
                onClick={() => setShowAllActions((v) => !v)}
                className="mt-1 min-h-11 text-[13px] text-plum font-medium hover:underline"
              >
                {showAllActions ? 'Tunjuk pilihan hari ini sahaja' : `Lihat ${todayItems.length - 1} cadangan lain`}
              </button>
            )}
          </div>
        )}
      </section>

      <div
        role="tablist"
        aria-label="Pilih fasa kitaran"
        className="grid grid-cols-4 gap-1.5 bg-white p-1.5 rounded-2xl border border-line"
      >
        {PHASE_ORDER.map((phase) => {
          const cfg = PHASE_CONFIG[phase];
          const isSelected = selectedPhase === phase;
          const isCurrent = currentPhase === phase;
          return (
            <button
              key={phase}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedPhase(phase)}
              className={`py-2.5 px-1 min-h-12 rounded-xl text-center flex flex-col items-center justify-center transition-colors ${
                isSelected
                  ? 'bg-plum text-white font-medium'
                  : 'text-[#5C5650] hover:bg-paper'
              }`}
            >
              <span className="text-[13px] capitalize">{cfg.shortLabel.split(' ')[0]}</span>
              {isCurrent && (
                <span
                  className={`text-xs mt-0.5 px-1.5 rounded ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-plum-soft text-plum'
                  }`}
                >
                  Hari Ini
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="tk-card p-5 space-y-5 bg-white" role="tabpanel">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-serif text-ink leading-tight">{activeGuide.title}</h3>
            <p className="text-xs text-ink-4 mt-1">Apa yang berlaku dan cara menyokong</p>
          </div>
          <PhaseBadge phase={selectedPhase} size="md" />
        </div>

        <section className="space-y-1.5">
          <h4 className="font-serif text-base text-ink">Apa yang berlaku pada badannya</h4>
          <p className="text-[13px] text-[#524C46] leading-relaxed">{activeGuide.biologicalContext}</p>
        </section>

        <section className="space-y-1.5">
          <h4 className="font-serif text-base text-ink">Sikap yang membantu</h4>
          <p className="text-[13px] text-[#634832] font-medium leading-relaxed">
            {activeGuide.husbandMindset}
          </p>
        </section>

        <section className="space-y-1 pt-4 border-t border-[#F0EAE2]">
          <h4 className="font-serif text-base text-ink pb-1">Apa yang boleh anda buat</h4>
          <ul className="divide-y divide-[#F0EAE2]">
            {activeGuide.supportActions.map((act) => {
              const Icon = act.icon;
              return (
                <li key={act.title} className="py-3 flex items-start gap-3">
                  <span className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-plum-soft text-plum">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h5 className="text-sm font-semibold text-ink">{act.title}</h5>
                    <p className="text-[13px] text-ink-3 mt-0.5 leading-relaxed">{act.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="space-y-2 pt-4 border-t border-[#F0EAE2]">
          <h4 className="font-serif text-base text-ink flex items-center gap-2">
            <Gift className="w-4 h-4 text-plum" aria-hidden="true" />
            <span>Gestur kecil yang bermakna</span>
          </h4>
          <ul className="space-y-1.5">
            {activeGuide.gestures.map((g) => (
              <li key={g} className="flex items-start gap-2.5 text-[13px] text-ink-2 leading-snug">
                <Heart className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#C97B8E]" aria-hidden="true" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3 pt-4 border-t border-[#F0EAE2]">
          <h4 className="font-serif text-base text-ink flex items-center gap-2">
            <Quote className="w-4 h-4 text-plum" aria-hidden="true" />
            <span>Ayat yang boleh diguna</span>
          </h4>
          <ul className="space-y-3">
            {activeGuide.phrases.map((phrase, i) => {
              const key = `${selectedPhase}-${i}`;
              const copied = copiedKey === key;
              return (
                <li key={key} className="p-3.5 rounded-xl bg-[#FAF6F2] space-y-2">
                  <p className="text-[15px] font-serif italic text-[#382B24] leading-snug">
                    &ldquo;{phrase.prompt}&rdquo;
                  </p>
                  <p className="text-xs text-[#6B5E52] leading-relaxed">
                    <strong className="font-semibold">Kenapa berkesan:</strong> {phrase.why}
                  </p>
                  <button
                    type="button"
                    onClick={() => copyPhrase(key, phrase.prompt)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-plum hover:underline min-h-11"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span aria-live="polite">{copied ? 'Disalin' : 'Salin ayat'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="p-3.5 rounded-xl bg-[#FFF5F5] space-y-1.5">
          <h4 className="font-serif text-base text-[#8A2B2B]">Perkara yang patut dielakkan</h4>
          <ul className="list-disc pl-5 space-y-1 text-[13px] text-[#7D2929] leading-snug">
            {activeGuide.thingsToAvoid.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <p className="text-xs text-ink-3 leading-relaxed px-1">
          * Berdasarkan kalendar dan purata, bukan ujian. Setiap orang berbeza. Jika haid sangat banyak atau sakitnya teruk, galakkan dia berjumpa doktor.
        </p>
      </div>
    </div>
  );
};
