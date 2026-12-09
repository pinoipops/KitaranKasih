import React, { useState } from 'react';
import {
  Activity,
  BatteryLow,
  Check,
  ChevronLeft,
  Cloud,
  CloudRain,
  Feather,
  Leaf,
  Moon,
  Smile,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react';
import { DailyLog, UserSettings } from '../../types/cycle';
import { formatMalayDate, getTodayISO } from '../../utils/dateUtils';
import { Modal } from '../common/Modal';
import { effectiveSeverity } from '../../utils/symptomSeverity';

interface LogScreenProps {
  initialDate?: string;
  existingLogs: DailyLog[];
  settings: UserSettings;
  onSaveLog: (log: DailyLog) => void;
  onDeleteLog: (date: string, author?: 'isteri' | 'suami') => void;
  onBack: () => void;
}

export const LogScreen: React.FC<LogScreenProps> = ({
  initialDate = getTodayISO(),
  existingLogs,
  settings,
  onSaveLog,
  onDeleteLog,
  onBack,
}) => {
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [author, setAuthor] = useState<'isteri' | 'suami'>('isteri');

  const currentLog = existingLogs.find((l) => l.date === selectedDate && l.author === author);
  const [mood, setMood] = useState<DailyLog['mood']>(currentLog?.mood || 'tenang');
  const [energyLevel, setEnergyLevel] = useState<number>(currentLog?.energyLevel || 3);
  const [physicalSymptoms, setPhysicalSymptoms] = useState<string[]>(
    currentLog?.physicalSymptoms || []
  );
  const [symptomSeverity, setSymptomSeverity] = useState<number>(
    currentLog?.symptomSeverity || 1
  );
  const [sleepHours, setSleepHours] = useState<number>(currentLog?.sleepHours || 7);
  const [personalNotes, setPersonalNotes] = useState<string>(
    currentLog?.personalNotes || ''
  );

  const [showSavedToast, setShowSavedToast] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  const applyLogFields = (found?: DailyLog) => {
    if (found) {
      setMood(found.mood || 'tenang');
      setEnergyLevel(found.energyLevel || 3);
      setPhysicalSymptoms(found.physicalSymptoms || []);
      setSymptomSeverity(found.symptomSeverity || 1);
      setSleepHours(found.sleepHours || 7);
      setPersonalNotes(found.personalNotes || '');
    } else {
      setMood('tenang');
      setEnergyLevel(3);
      setPhysicalSymptoms([]);
      setSymptomSeverity(1);
      setSleepHours(7);
      setPersonalNotes('');
    }
  };

  const handleDateChange = (newDate: string) => {
    setSelectedDate(newDate);
    const found = existingLogs.find((l) => l.date === newDate && l.author === author);
    applyLogFields(found);
  };

  const handleAuthorChange = (nextAuthor: 'isteri' | 'suami') => {
    setAuthor(nextAuthor);
    const found = existingLogs.find((l) => l.date === selectedDate && l.author === nextAuthor);
    applyLogFields(found);
  };

  const handleToggleSymptom = (sym: string) => {
    if (sym === 'tiada') {
      setPhysicalSymptoms(['tiada']);
      return;
    }
    const filtered = physicalSymptoms.filter((s) => s !== 'tiada');
    if (filtered.includes(sym)) {
      setPhysicalSymptoms(filtered.filter((s) => s !== sym));
    } else {
      setPhysicalSymptoms([...filtered, sym]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLog: DailyLog = {
      date: selectedDate,
      author,
      mood,
      energyLevel,
      physicalSymptoms: physicalSymptoms.length > 0 ? physicalSymptoms : ['tiada'],
      symptomSeverity: effectiveSeverity(physicalSymptoms, symptomSeverity),
      sleepHours,
      personalNotes: personalNotes.trim() || undefined,
      updatedAt: new Date().toISOString(),
    };

    onSaveLog(newLog);
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
      onBack();
    }, 800);
  };

  const handleDelete = () => {
    setIsDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    onDeleteLog(selectedDate, author);
    setIsDeleteConfirmOpen(false);
    onBack();
  };

  const moodOptions: Array<{ id: NonNullable<DailyLog['mood']>; label: string; icon: React.ElementType }> = [
    { id: 'tenang', label: 'Tenang', icon: Leaf },
    { id: 'gembira', label: 'Ceria', icon: Sparkles },
    { id: 'bersemangat', label: 'Bersemangat', icon: Zap },
    { id: 'neutral', label: 'Biasa', icon: Cloud },
    { id: 'sensitif', label: 'Sensitif', icon: Feather },
    { id: 'letih', label: 'Letih', icon: BatteryLow },
    { id: 'cemas', label: 'Gelisah', icon: CloudRain },
  ];

  const symptomList = [
    { id: 'tiada', label: 'Tiada Gejala' },
    { id: 'senggugut', label: 'Senggugut / Kekejangan' },
    { id: 'kembung', label: 'Kembung Perut' },
    { id: 'sakit_kepala', label: 'Sakit Kepala' },
    { id: 'sakit_pinggang', label: 'Sakit Pinggang' },
    { id: 'lenguh_badan', label: 'Lenguh Sendi' },
    { id: 'lembut_payudara', label: 'Sensitiviti Dada' },
    { id: 'jerawat', label: 'Perubahan Kulit' },
  ];

  const moodLabel = moodOptions.find((o) => o.id === mood)?.label ?? '';
  const inputClass =
    'w-full px-3.5 py-3 bg-paper rounded-xl border border-line-2 text-base sm:text-sm text-ink placeholder:text-[#8A837E] focus:outline-hidden focus:border-plum focus:ring-2 focus:ring-plum/20';

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-[13px] text-ink-3 hover:text-ink min-h-11 px-2.5 -ml-2.5 rounded-lg hover:bg-mist transition-colors"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali</span>
        </button>

        {currentLog && (
          <button
            type="button"
            onClick={handleDelete}
            className="w-11 h-11 flex items-center justify-center rounded-lg text-[#94314C] hover:bg-plum-soft transition-colors"
            title="Padam catatan ini"
            aria-label="Padam catatan ini"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="px-1">
        <h2 className="text-2xl font-serif text-ink leading-tight">
          {currentLog ? 'Kemaskini Jurnal' : 'Catat Jurnal'}
        </h2>
        <p className="text-[13px] text-ink-3 mt-1">{formatMalayDate(selectedDate, true)}</p>
        <p className="text-xs text-ink-3 mt-1">Disimpan dalam peranti ini sahaja dan tidak masuk dalam pautan kongsi.</p>
      </div>

      <form onSubmit={handleSubmit} className="tk-card bg-white divide-y divide-mist">
        <section className="p-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="log-date" className="block text-xs font-medium text-ink-2 mb-1.5">
              Tarikh catatan
            </label>
            <input
              id="log-date"
              type="date"
              value={selectedDate}
              max={getTodayISO()}
              onChange={(e) => handleDateChange(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <span id="log-author" className="block text-xs font-medium text-ink-2 mb-1.5">
              Penulis catatan
            </span>
            <div
              role="group"
              aria-labelledby="log-author"
              className="grid grid-cols-2 gap-1 bg-paper p-1 rounded-xl border border-line-2"
            >
              {(
                [
                  ['isteri', settings.wifeName || 'Pasangan A'],
                  ['suami', settings.husbandName || 'Pasangan B'],
                ] as Array<['isteri' | 'suami', string]>
              ).map(([id, name]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={author === id}
                  onClick={() => handleAuthorChange(id)}
                  className={`min-h-11 px-3 rounded-lg text-[13px] font-medium truncate transition-colors ${
                    author === id ? 'bg-plum text-white' : 'text-ink-3 hover:bg-mist'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="p-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-serif text-lg text-ink flex items-center gap-2">
              <Smile className="w-[18px] h-[18px] text-plum" aria-hidden="true" />
              <span>Mood hari ini</span>
            </h3>
            <span className="text-[13px] text-ink-3" aria-live="polite">
              {moodLabel}
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {moodOptions.map((opt) => {
              const isSelected = mood === opt.id;
              const Icon = opt.icon;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setMood(opt.id)}
                  className={`min-h-16 py-2 px-1 rounded-xl text-center flex flex-col items-center justify-center gap-1.5 border transition-colors ${
                    isSelected
                      ? 'bg-plum-soft border-plum text-plum font-semibold'
                      : 'bg-paper border-line text-ink-3 hover:bg-mist'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  <span className="text-xs leading-none">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="p-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h3 id="log-energy-title" className="font-serif text-lg text-ink flex items-center gap-2">
              <Zap className="w-[18px] h-[18px] text-[#965636]" aria-hidden="true" />
              <span>Tahap tenaga fizikal</span>
            </h3>
            <span className="text-sm font-semibold text-[#965636]">{energyLevel} / 5</span>
          </div>

          <input
            id="log-energy"
            aria-labelledby="log-energy-title"
            type="range"
            min="1"
            max="5"
            step="1"
            value={energyLevel}
            onChange={(e) => setEnergyLevel(Number(e.target.value))}
            aria-valuetext={`${energyLevel} daripada 5`}
            className="w-full h-8 accent-[#965636] cursor-pointer"
          />
          <div className="flex justify-between text-xs text-ink-3">
            <span>1 · Sangat rendah</span>
            <span>5 · Cergas penuh</span>
          </div>
        </section>

        <section className="p-5 space-y-3">
          <h3 className="font-serif text-lg text-ink flex items-center gap-2">
            <Activity className="w-[18px] h-[18px] text-plum" aria-hidden="true" />
            <span>Gejala fizikal</span>
          </h3>

          <div className="flex flex-wrap gap-2">
            {symptomList.map((item) => {
              const isSelected = physicalSymptoms.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleToggleSymptom(item.id)}
                  className={`text-[13px] min-h-11 px-3.5 rounded-full border transition-colors ${
                    isSelected
                      ? 'bg-plum text-white border-plum-dark font-medium'
                      : 'bg-paper text-ink-2 border-line-2 hover:bg-mist'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {physicalSymptoms.length > 0 && !physicalSymptoms.includes('tiada') && (
            <div className="pt-2 space-y-1">
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="log-severity" className="text-ink-2">
                  Keterukan gejala
                </label>
                <span className="font-semibold text-plum">Tahap {symptomSeverity} / 5</span>
              </div>
              <input
                id="log-severity"
                type="range"
                min="1"
                max="5"
                value={symptomSeverity}
                onChange={(e) => setSymptomSeverity(Number(e.target.value))}
                aria-valuetext={`Tahap ${symptomSeverity} daripada 5`}
                className="w-full h-8 accent-plum cursor-pointer"
              />
              <div className="flex justify-between text-xs text-ink-3">
                <span>1 · Ringan</span>
                <span>5 · Sangat teruk</span>
              </div>
            </div>
          )}
        </section>

        <section className="p-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-serif text-lg text-ink flex items-center gap-2">
              <Moon className="w-[18px] h-[18px] text-[#4A6B5B]" aria-hidden="true" />
              <span>Tempoh tidur semalam</span>
            </h3>
            <span className="text-sm font-semibold text-[#3E5F4F]">{sleepHours} jam</span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {[5, 6, 7, 8, 9].map((hrs) => (
              <button
                key={hrs}
                type="button"
                aria-pressed={sleepHours === hrs}
                onClick={() => setSleepHours(hrs)}
                className={`min-h-11 text-sm rounded-xl border transition-colors ${
                  sleepHours === hrs
                    ? 'bg-[#F2F7F4] border-[#4A6B5B] text-[#2E4C3E] font-semibold'
                    : 'bg-paper border-line-2 text-ink-3 hover:bg-mist'
                }`}
              >
                {hrs} j
              </button>
            ))}
          </div>
        </section>

        <section className="p-5 space-y-2">
          <h3 id="log-notes-title" className="font-serif text-lg text-ink">
            Catatan peribadi ringkas <span className="font-ui text-xs text-ink-3">(pilihan)</span>
          </h3>
          <textarea
            id="log-notes"
            aria-labelledby="log-notes-title"
            rows={3}
            value={personalNotes}
            onChange={(e) => setPersonalNotes(e.target.value)}
            placeholder="cth. Rasa lenguh selepas kerja petang, minum susu suam sebelum tidur."
            className={`${inputClass} resize-none`}
          />
        </section>

        <div className="p-5 flex gap-2">
          <button
            type="button"
            onClick={onBack}
            className="py-3 px-5 min-h-11 rounded-xl border border-[#D5C7B8] text-sm text-ink-3 hover:bg-mist transition-colors"
          >
            Batal
          </button>

          <button
            type="submit"
            className="flex-1 py-3 px-4 rounded-xl bg-plum text-white text-sm font-semibold hover:bg-plum-dark transition-colors flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>Simpan Catatan Harian</span>
          </button>
        </div>
      </form>

      {showSavedToast && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-ink text-white text-[13px] px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 animate-in fade-in"
        >
          <Check className="w-4 h-4 text-[#8CD1A6]" aria-hidden="true" />
          <span>Catatan berjaya disimpan</span>
        </div>
      )}

      <Modal
        isOpen={isDeleteConfirmOpen}
        onClose={() => setIsDeleteConfirmOpen(false)}
        title="Padam Catatan Pemerhatian"
        subtitle={`Catatan bagi ${formatMalayDate(selectedDate)} akan dipadamkan.`}
      >
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={() => setIsDeleteConfirmOpen(false)}
            className="flex-1 py-3 px-4 min-h-11 rounded-xl border border-[#D5C7B8] text-sm text-ink-3 hover:bg-mist transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmDelete}
            className="flex-1 py-3 px-4 rounded-xl bg-[#A8324E] text-white text-sm font-semibold hover:bg-[#8C1F3A] transition-colors flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Padam</span>
          </button>
        </div>
      </Modal>
    </div>
  );
};
