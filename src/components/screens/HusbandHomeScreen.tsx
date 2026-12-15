import React, { useState } from 'react';
import { ArrowRight, CalendarPlus, CheckCircle2, ChevronDown, Circle, Clock, MessageCircle, Quote } from 'lucide-react';
import { CalculatedCycleStatus, CyclePhase, UserSettings } from '../../types/cycle';
import { HUSBAND_HOME, PHASE_ORDER } from '../../content/husbandHome';
import { PHASE_CONFIG } from '../../utils/cycleCalculator';
import { formatMalayDate } from '../../utils/dateUtils';
import type { Reminder } from '../../utils/patterns';

interface HusbandHomeScreenProps {
  status: CalculatedCycleStatus;
  settings: UserSettings;
  reminder?: Reminder | null;
  onNavigateToCalendar: () => void;
  onNavigateToSituation: () => void;
  onNavigateToGuide: () => void;
}

const PHASE_NAME: Record<CyclePhase, string> = {
  haid: 'Haid',
  folikular: 'Folikular',
  ovulasi_anggaran: 'Ovulasi',
  luteal: 'Luteal',
};

const DEFAULT_WIFE_NAMES = ['', 'Isteri', 'Pasangan A'];

export const HusbandHomeScreen: React.FC<HusbandHomeScreenProps> = ({
  status,
  settings,
  reminder = null,
  onNavigateToCalendar,
  onNavigateToSituation,
  onNavigateToGuide,
}) => {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [showMain, setShowMain] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setDone((p) => ({ ...p, [id]: !p[id] }));

  const wifeName = (settings.wifeName ?? '').trim();
  const who = DEFAULT_WIFE_NAMES.includes(wifeName) ? 'isteri anda' : wifeName;
  const phase: CyclePhase | null = status.currentPhase;
  const content = phase ? HUSBAND_HOME[phase] : null;
  const cfg = phase ? PHASE_CONFIG[phase] : null;

  // No period date yet: ask for it, nothing else makes sense.
  if (!phase || !content || !cfg) {
    return (
      <div className="space-y-4 pb-4 px-4 pt-4">
        <div className="tk-card-elevated p-6 text-center space-y-3 bg-[#FFFDFB]">
          <div className="mx-auto w-11 h-11 rounded-full bg-[#F7EDF0] text-[#8C4A5E] flex items-center justify-center">
            <CalendarPlus className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-xl font-bold text-[#262422]">Mulakan dengan satu tarikh</h2>
          <p className="text-xs text-[#5C5652] leading-relaxed">
            Masukkan tarikh mula haid terakhir {who}. Dengan itu aplikasi boleh menunjukkan fasa semasa dan apa yang
            sesuai dilakukan hari ini. Jika tidak pasti, tanya terus kepadanya.
          </p>
          <button
            type="button"
            onClick={onNavigateToCalendar}
            className="w-full py-2.5 rounded-xl bg-[#8C4A5E] text-white text-xs font-semibold hover:bg-[#753B4D]"
          >
            Masukkan tarikh di Peta
          </button>
        </div>
      </div>
    );
  }

  const heading = DEFAULT_WIFE_NAMES.includes(wifeName)
    ? 'Hari Ini Bersama Isteri Tersayang'
    : `Hari Ini Bersama ${wifeName}`;
  const phaseIndex = PHASE_ORDER.indexOf(phase);
  const cycleLen = settings.defaultCycleLength || 28;

  const days = status.daysUntilNextPeriod;
  const nextText =
    days === null
      ? null
      : days > 0
        ? `Haid dijangka dalam ${days} hari`
        : days === 0
          ? 'Haid dijangka hari ini'
          : `Haid lewat ${Math.abs(days)} hari daripada anggaran`;

  const actions = content.otherActions.map((t, i) => ({ id: 'o' + i, text: t.title, detail: t.detail }));
  const doneCount = actions.filter((a) => done[a.id]).length;

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      {reminder && (
        <div role="status" className="rounded-2xl border border-[#E3C7D0] bg-[#FEF2F5] p-4 space-y-1.5">
          <h3 className="text-sm font-serif font-semibold text-[#5C2B3B]">{reminder.title}</h3>
          <p className="text-xs text-[#5C2B3B] leading-relaxed">{reminder.message}</p>
          {reminder.hints.length > 0 && (
            <ul className="space-y-1">
              {reminder.hints.map((h) => (
                <li key={h} className="text-xs text-[#423D39] pl-3 relative before:content-['•'] before:absolute before:left-0">
                  {h}
                </li>
              ))}
            </ul>
          )}
          {reminder.caveat && <p className="text-[10.5px] text-[#80776F]">{reminder.caveat}</p>}
        </div>
      )}

      {/* Where she is now: the start of the journey */}
      <section
        className="rounded-3xl p-5 border space-y-3"
        style={{ background: cfg.bgColor, borderColor: cfg.borderColor }}
        aria-label="Keadaan semasa"
      >
        <p className="text-[11px] font-medium tracking-wide" style={{ color: cfg.textColor }}>
          {heading}
        </p>
        <div>
          <h2 className="text-2xl font-serif font-bold" style={{ color: cfg.textColor }}>
            Fasa {PHASE_NAME[phase]}
          </h2>
          <p className="text-xs mt-1 leading-relaxed" style={{ color: cfg.textColor }}>
            Hari ke-{status.currentDayInCycle} kitaran (jangkaan), mengikut anggaran di kalendar.
          </p>
        </div>
        <p className="text-sm leading-relaxed text-[#262422]">{content.headline}</p>

        <div>
          <p className="text-[10.5px] mb-2" style={{ color: cfg.textColor }}>
            Perjalanan kitaran · hari {status.currentDayInCycle} daripada kira-kira {cycleLen}
          </p>
          <ol className="space-y-0" aria-label="Perjalanan melalui empat perhentian">
            {PHASE_ORDER.map((p, i) => {
              const c = PHASE_CONFIG[p];
              const current = p === phase;
              const passed = i < phaseIndex;
              const last = i === PHASE_ORDER.length - 1;
              return (
                <li key={p} aria-current={current ? 'step' : undefined} className="flex gap-3">
                  <div className="flex flex-col items-center w-3.5 shrink-0">
                    <span
                      className="mt-1 w-3 h-3 rounded-full shrink-0"
                      style={{
                        background: passed || current ? c.accentColor : 'transparent',
                        border: `2px solid ${passed || current ? c.accentColor : '#B5ADA4'}`,
                        boxShadow: current ? `0 0 0 4px ${c.borderColor}` : undefined,
                      }}
                      aria-hidden="true"
                    />
                    {!last && (
                      <span
                        className="flex-1 w-0.5 min-h-[14px]"
                        style={{ background: passed ? c.accentColor : 'rgba(0,0,0,0.12)' }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="pb-3 flex-1 min-w-0">
                    <p className={`text-xs ${current ? 'font-semibold text-[#262422]' : 'text-[#4A443F]'}`}>
                      Perhentian {i + 1}: {PHASE_NAME[p]}
                      {current ? ' (anda di sini)' : ''}
                    </p>
                    {current ? null : (
                      <p className="text-[10.5px] text-[#80776F]">
                        {passed ? 'Sudah dilalui' : i === phaseIndex + 1 ? 'Perhentian seterusnya' : 'Di hadapan'}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {nextText && (
          <p className="flex items-center gap-1.5 text-xs text-[#4A443F]">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {nextText}
              {status.estimatedNextPeriodStart ? ` (${formatMalayDate(status.estimatedNextPeriodStart)})` : ''}
              {status.isEstimateUncertain ? ', anggaran sahaja' : ''}
            </span>
          </p>
        )}
      </section>

      {/* One thing today */}
      <section className="tk-card p-4 bg-[#FFFDFB] space-y-3">
        <div className="rounded-2xl bg-[#F3F6F1] border border-[#DCE5D7]">
          <button
            type="button"
            aria-expanded={showMain}
            onClick={() => setShowMain((v) => !v)}
            className="w-full text-left p-3 flex items-start gap-2"
          >
            <span className="flex-1">
              <span className="block text-[10.5px] font-semibold uppercase tracking-wider text-[#2F5A43]">
                Satu perkara hari ini
              </span>
              <span className="block font-serif text-base font-semibold text-[#262422] mt-0.5">
                {content.mainAction.title}
              </span>
              {!showMain && <span className="block text-[11px] text-[#3E5A4A] mt-1">Ketik untuk penerangan lanjut</span>}
            </span>
            <ChevronDown
              className={`w-4 h-4 mt-1 shrink-0 text-[#2F5A43] transition-transform ${showMain ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
          {showMain && (
            <p className="px-3 pb-3 text-xs text-[#3E5A4A] leading-relaxed">{content.mainAction.detail}</p>
          )}
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-[#4A443E]">
            Langkah kecil, kira-kira 10 minit ({doneCount}/{actions.length})
          </span>
          <button type="button" onClick={onNavigateToGuide} className="text-[11px] text-[#8C4A5E] hover:underline">
            Buka Bekal →
          </button>
        </div>
        <ul className="space-y-1.5">
          {actions.map((a) => {
            const on = !!done[a.id];
            const isOpen = !!open[a.id];
            return (
              <li
                key={a.id}
                className={`rounded-xl border transition-colors ${
                  on ? 'bg-[#F2F7F4] border-[#CADDCF] text-[#2E4C3E]' : 'bg-white border-[#E2E5DE] text-[#4A443F]'
                }`}
              >
                <div className="flex items-start gap-1">
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={on ? `Batal tanda: ${a.text}` : `Tandakan selesai: ${a.text}`}
                    onClick={() => toggle(a.id)}
                    className="p-2.5 pr-1.5"
                  >
                    {on ? (
                      <CheckCircle2 className="w-4 h-4 text-[#3E6B52]" aria-hidden="true" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#B5ADA4]" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen((p) => ({ ...p, [a.id]: !p[a.id] }))}
                    className="flex-1 text-left py-2.5 pr-2.5 flex items-start gap-2"
                  >
                    <span className={`flex-1 text-xs ${on ? 'line-through opacity-80' : ''}`}>{a.text}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 mt-0.5 shrink-0 text-[#80776F] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
                {isOpen && <p className="px-3 pb-3 pl-9 text-[11.5px] leading-relaxed text-[#4A443F]">{a.detail}</p>}
              </li>
            );
          })}
        </ul>
      </section>

      {/* What she may feel */}
      <section className="tk-card p-4 bg-white space-y-2">
        <h3 className="font-serif text-sm font-semibold text-[#262422]">Apa yang mungkin dirasainya</h3>
        <ul className="space-y-1.5">
          {content.feeling.map((f) => (
            <li key={f} className="text-xs text-[#423D39] leading-relaxed pl-3 relative before:content-['•'] before:absolute before:left-0">
              {f}
            </li>
          ))}
        </ul>
        <p className="text-[10.5px] text-[#80776F]">Fasa ini anggaran. Setiap wanita berbeza, jadi tanya dia.</p>
      </section>

      {/* A sentence to use */}
      <section className="tk-card p-4 bg-white space-y-2">
        <div className="flex items-center gap-1.5 text-[#8C4A5E]">
          <Quote className="w-4 h-4" aria-hidden="true" />
          <h3 className="font-serif text-sm font-semibold text-[#262422]">Ayat untuk hari ini</h3>
        </div>
        <p className="text-sm italic text-[#5C2B3B] bg-[#F7EDF0] border border-[#E3C7D0] rounded-xl px-3 py-2.5 leading-relaxed">
          "{content.phrase}"
        </p>
        <p className="text-[10.5px] text-[#80776F]">Ubah mengikut cara anda berdua bercakap.</p>
      </section>

      {/* Avoid */}
      <section className="tk-card p-4 bg-white space-y-2">
        <h3 className="font-serif text-sm font-semibold text-[#262422]">Elakkan hari ini</h3>
        <ul className="space-y-1.5">
          {content.avoid.map((a) => (
            <li key={a} className="text-xs text-[#423D39] leading-relaxed pl-3 relative before:content-['•'] before:absolute before:left-0">
              {a}
            </li>
          ))}
        </ul>
      </section>

      {/* Something happened */}
      <button
        type="button"
        onClick={onNavigateToSituation}
        className="w-full rounded-2xl bg-[#8C4A5E] text-white p-4 text-left flex items-center gap-3 hover:bg-[#753B4D] transition-colors"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="flex-1">
          <span className="block text-sm font-semibold">Ada sesuatu berlaku?</span>
          <span className="block text-xs text-[#F2D7DE]">Tulis situasi dan dapatkan panduan cara menanganinya.</span>
        </span>
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </button>
    </div>
  );
};
