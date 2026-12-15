import React, { useMemo, useState } from 'react';
import { AlertTriangle, MessageCircle, Phone, Trash2 } from 'lucide-react';
import {
  CalculatedCycleStatus,
  HusbandNote,
  PeriodEntry,
  SituationTag,
  UserSettings,
} from '../../types/cycle';
import { calculateCycleStatus } from '../../utils/cycleCalculator';
import { formatMalayDate, getTodayISO } from '../../utils/dateUtils';
import {
  detectSafetyNotice,
  Guidance,
  resolveGuidance,
  suggestTags,
  TAG_INFO,
} from '../../content/situationGuidance';
import { PhaseBadge } from '../common/PhaseBadge';
import { analyzePatterns, describePattern } from '../../utils/patterns';

interface HusbandSituationScreenProps {
  periods: PeriodEntry[];
  settings: UserSettings;
  status: CalculatedCycleStatus;
  notes: HusbandNote[];
  onSaveNote: (note: HusbandNote) => void;
  onDeleteNote: (id: string) => void;
}

const MAX_TEXT = 1000;

const TAG_LABEL = Object.fromEntries(TAG_INFO.map((t) => [t.id, t.label])) as Record<SituationTag, string>;

const GuidanceView: React.FC<{ guidance: Guidance }> = ({ guidance }) => {
  const section = (title: string, items: string[], quote = false) =>
    items.length > 0 && (
      <div className="space-y-1.5">
        <h4 className="text-xs font-semibold text-[#262422]">{title}</h4>
        <ul className="space-y-1.5">
          {items.map((item) => (
            <li
              key={item}
              className={`text-xs leading-relaxed ${
                quote
                  ? 'bg-[#F7EDF0] border border-[#E3C7D0] rounded-xl px-3 py-2 text-[#5C2B3B] italic'
                  : 'text-[#423D39] pl-3 relative before:content-["•"] before:absolute before:left-0'
              }`}
            >
              {quote ? `"${item}"` : item}
            </li>
          ))}
        </ul>
      </div>
    );

  return (
    <div className="space-y-3.5">
      <p className="text-[11px] font-medium text-[#8C4A5E]">{guidance.contextLine}</p>
      {guidance.phaseNote && (
        <p className="text-xs text-[#5C5652] leading-relaxed">{guidance.phaseNote}</p>
      )}
      <div className="rounded-xl bg-[#F3F6F1] border border-[#DCE5D7] px-3 py-2.5">
        <h4 className="text-xs font-semibold text-[#2F5A43] mb-1">Bersabar dengan cara yang membantu</h4>
        <p className="text-xs text-[#3E6B52] leading-relaxed">{guidance.patience}</p>
      </div>
      {section('Apa yang boleh dibuat sekarang', guidance.steps)}
      {section('Ayat yang boleh digunakan', guidance.phrases, true)}
      {section('Supaya tidak berulang', guidance.prevent)}
      {section('Elakkan', guidance.avoid)}
      <p className="text-[10.5px] text-[#80776F] leading-snug">{guidance.disclaimer}</p>
    </div>
  );
};

export const HusbandSituationScreen: React.FC<HusbandSituationScreenProps> = ({
  periods,
  settings,
  status,
  notes,
  onSaveNote,
  onDeleteNote,
}) => {
  const today = getTodayISO();
  const [text, setText] = useState('');
  const [tags, setTags] = useState<SituationTag[]>([]);
  const [shownId, setShownId] = useState<string | null>(null);

  const suggested = useMemo(
    () => suggestTags(text).filter((t) => !tags.includes(t)),
    [text, tags]
  );
  const liveSafety = useMemo(() => detectSafetyNotice(text), [text]);

  const sortedNotes = useMemo(
    () => [...notes].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [notes]
  );
  const patterns = useMemo(() => analyzePatterns(notes).slice(0, 4), [notes]);
  const shownNote = sortedNotes.find((n) => n.id === shownId) ?? null;

  const toggleTag = (tag: SituationTag) =>
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

  const handleSave = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const dayStatus = calculateCycleStatus(periods, settings, today);
    const note: HusbandNote = {
      id: 'hn-' + Date.now(),
      date: today,
      text: trimmed.slice(0, MAX_TEXT),
      tags,
      cycleDay: dayStatus.currentDayInCycle,
      phase: dayStatus.currentPhase,
      createdAt: new Date().toISOString(),
    };
    onSaveNote(note);
    setShownId(note.id);
    setText('');
    setTags([]);
  };

  const shownGuidance = shownNote
    ? resolveGuidance({ phase: shownNote.phase, cycleDay: shownNote.cycleDay, tags: shownNote.tags })
    : null;
  const shownSafety = shownNote ? detectSafetyNotice(shownNote.text) : null;

  const SafetyBox: React.FC<{ notice: NonNullable<typeof liveSafety> }> = ({ notice }) => (
    <div role="alert" className="rounded-xl border border-[#E8B4B4] bg-[#FDF1F1] p-3 space-y-1.5">
      <div className="flex items-center gap-1.5 text-[#9B2C2C]">
        <AlertTriangle className="w-4 h-4" aria-hidden="true" />
        <h4 className="text-xs font-semibold">{notice.title}</h4>
      </div>
      <p className="text-xs text-[#5A2323] leading-relaxed">{notice.message}</p>
      <ul className="text-xs text-[#5A2323] font-medium space-y-0.5">
        {notice.contacts.map((c) => {
          const num = c.match(/\d[\d-]*\d/)?.[0].replace(/-/g, '');
          return (
            <li key={c} className="flex items-center gap-1.5">
              <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
              {num ? (
                <a href={`tel:${num}`} className="underline underline-offset-2">
                  {c}
                </a>
              ) : (
                c
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      <div className="tk-card-elevated p-4 bg-[#FFFDFB] space-y-2">
        <div className="flex items-center gap-2 text-[#8C4A5E]">
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider">Catatan perjalanan</span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <PhaseBadge phase={status.currentPhase} size="sm" />
          <span className="text-xs text-[#5C5652]">
            {status.currentDayInCycle
              ? `Hari ke-${status.currentDayInCycle} kitaran`
              : 'Tarikh haid belum direkod'}
          </span>
        </div>
        <label htmlFor="situasi-text" className="block text-xs text-[#5C5652]">
          Tulis apa yang berlaku, contohnya: haid hari ke-3, dia masih belum okey. Kena leteran tadi kerana lambat
          bersihkan tandas kucing.
        </label>
        <textarea
          id="situasi-text"
          value={text}
          maxLength={MAX_TEXT}
          rows={4}
          onChange={(e) => setText(e.target.value)}
          className="w-full px-3 py-2 bg-white rounded-xl border border-[#DDD5CB] text-xs text-[#262422] focus:outline-hidden focus:border-[#8C4A5E]"
          placeholder="Tulis dengan bahasa sendiri…"
        />

        {liveSafety && <SafetyBox notice={liveSafety} />}

        <div className="space-y-1.5">
          <span className="text-[11px] text-[#78716A]">Tag (pilih yang sesuai)</span>
          <div className="flex flex-wrap gap-1.5">
            {TAG_INFO.map((t) => {
              const on = tags.includes(t.id);
              const isSuggested = suggested.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleTag(t.id)}
                  className={`text-[11px] px-2.5 py-1 rounded-full border transition-colors ${
                    on
                      ? 'bg-[#8C4A5E] text-white border-[#8C4A5E]'
                      : isSuggested
                        ? 'bg-[#F7EDF0] text-[#8C4A5E] border-[#8C4A5E] border-dashed'
                        : 'bg-white text-[#5C5652] border-[#DDD5CB] hover:bg-[#F8F7F4]'
                  }`}
                >
                  {isSuggested ? '+ ' : ''}
                  {t.label}
                </button>
              );
            })}
          </div>
          {suggested.length > 0 && (
            <p className="text-[10.5px] text-[#80776F]">Tag bergaris putus ialah cadangan daripada teks anda.</p>
          )}
        </div>

        <button
          type="button"
          disabled={!text.trim()}
          onClick={handleSave}
          className={`w-full py-2.5 rounded-xl text-white text-xs font-semibold transition-colors ${
            text.trim() ? 'bg-[#8C4A5E] hover:bg-[#753B4D]' : 'bg-[#BFA5AD] cursor-not-allowed opacity-70'
          }`}
        >
          Simpan & lihat panduan
        </button>
      </div>

      {shownNote && shownGuidance && (
        <div className="tk-card p-4 bg-white space-y-3" aria-live="polite">
          <div>
            <p className="text-[11px] text-[#78716A]">{formatMalayDate(shownNote.date, true)}</p>
            <p className="text-xs text-[#262422] mt-0.5">{shownNote.text}</p>
          </div>
          {shownSafety ? (
            <>
              <SafetyBox notice={shownSafety} />
              <p className="text-[10.5px] text-[#80776F]">
                Panduan komunikasi biasa disembunyikan kerana perkara ini lebih penting.
              </p>
            </>
          ) : (
            <GuidanceView guidance={shownGuidance} />
          )}
        </div>
      )}

      {patterns.length > 0 && (
        <div className="tk-card p-4 bg-white space-y-2">
          <h3 className="font-serif text-sm font-semibold text-[#262422]">Apa yang kerap dicatat</h3>
          <ul className="space-y-1.5">
            {patterns.map((p) => (
              <li key={p.tag} className="text-xs text-[#423D39] leading-relaxed">
                {describePattern(p)}
              </li>
            ))}
          </ul>
          <p className="text-[10.5px] text-[#80776F]">
            Corak hanya disebut apabila ada sekurang-kurangnya tiga catatan pada hari berbeza dan kebanyakannya jatuh pada fasa yang sama.
          </p>
        </div>
      )}

      {sortedNotes.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-serif text-sm font-semibold text-[#262422]">Catatan terdahulu</h3>
          <ul className="space-y-2">
            {sortedNotes.map((n) => (
              <li key={n.id} className="tk-card bg-white p-3 flex items-start gap-2">
                <button
                  type="button"
                  onClick={() => setShownId(n.id === shownId ? null : n.id)}
                  className="flex-1 text-left space-y-1"
                >
                  <span className="block text-[11px] text-[#78716A]">
                    {formatMalayDate(n.date, true)}
                    {n.cycleDay ? ` · hari ke-${n.cycleDay}` : ''}
                  </span>
                  <span className="block text-xs text-[#262422] line-clamp-2">{n.text}</span>
                  {n.tags.length > 0 && (
                    <span className="flex flex-wrap gap-1 pt-0.5">
                      {n.tags.map((t) => (
                        <span key={t} className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#F7EDF0] text-[#8C4A5E]">
                          {TAG_LABEL[t]}
                        </span>
                      ))}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Padam catatan"
                  onClick={() => {
                    onDeleteNote(n.id);
                    if (n.id === shownId) setShownId(null);
                  }}
                  className="p-1.5 rounded-lg text-[#8C847D] hover:text-[#9B2C2C] hover:bg-[#FDF1F1]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
