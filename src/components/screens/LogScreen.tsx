import React, { useState } from 'react';
import {
  Activity,
  Check,
  ChevronLeft,
  Moon,
  Smile,
  Trash2,
  Zap,
} from 'lucide-react';
import { DailyLog, UserSettings } from '../../types/cycle';
import { formatMalayDate, getTodayISO } from '../../utils/dateUtils';
import { DisclaimerBox } from '../common/DisclaimerBox';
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

  const moodOptions: Array<{ id: DailyLog['mood']; label: string; emoji: string }> = [
    { id: 'tenang', label: 'Tenang', emoji: '🌿' },
    { id: 'gembira', label: 'Ceria', emoji: '✨' },
    { id: 'bersemangat', label: 'Bersemangat', emoji: '⚡' },
    { id: 'neutral', label: 'Biasa', emoji: '☁️' },
    { id: 'sensitif', label: 'Sensitif', emoji: '🕊️' },
    { id: 'letih', label: 'Letih', emoji: '🥀' },
    { id: 'cemas', label: 'Gelisah', emoji: '🌧️' },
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

  return (
    <div className="space-y-4 pb-28 px-4 pt-3">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1 text-xs text-[#5C5650] hover:text-[#262422] py-1 px-2 rounded-lg hover:bg-[#EEF1EC] transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>

        <span className="text-xs font-serif font-bold text-[#8C4A5E]">
          {currentLog ? 'Kemaskini Catatan' : 'Catatan Pemerhatian'}
        </span>

        {currentLog && (
          <button
            type="button"
            onClick={handleDelete}
            className="p-1.5 rounded-lg text-[#94314C] hover:bg-[#F7EDF0] transition-colors"
            title="Padam Catatan Hari Ini"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="tk-card p-4 space-y-3 bg-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <label className="block text-xs font-medium text-[#4D4742]">Tarikh Catatan</label>
              <input
                type="date"
                value={selectedDate}
                max={getTodayISO()}
                onChange={(e) => handleDateChange(e.target.value)}
                className="mt-1 px-3 py-1.5 bg-[#F8F7F4] rounded-xl border border-[#DDD5CB] text-xs text-[#262422] focus:outline-hidden focus:border-[#8C4A5E]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#4D4742]">Penulis Catatan</label>
              <div className="flex items-center gap-1 mt-1 bg-[#F8F7F4] p-0.5 rounded-xl border border-[#DDD5CB]">
                <button
                  type="button"
                  onClick={() => handleAuthorChange('isteri')}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    author === 'isteri'
                      ? 'bg-[#8C4A5E] text-white shadow-xs'
                      : 'text-[#696159] hover:bg-[#EEF1EC]'
                  }`}
                >
                  {settings.wifeName || 'Pasangan A'}
                </button>
                <button
                  type="button"
                  onClick={() => handleAuthorChange('suami')}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    author === 'suami'
                      ? 'bg-[#8C4A5E] text-white shadow-xs'
                      : 'text-[#696159] hover:bg-[#EEF1EC]'
                  }`}
                >
                  {settings.husbandName || 'Pasangan B'}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="tk-card p-4 space-y-3 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#262422] flex items-center gap-1.5">
              <Smile className="w-4 h-4 text-[#8C4A5E]" />
              <span>Mood Hari Ini</span>
            </span>
            <span className="text-[11px] text-[#80776F] capitalize">
              {mood}
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
            {moodOptions.map((opt) => {
              const isSelected = mood === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMood(opt.id)}
                  className={`py-2 px-1 rounded-xl text-center flex flex-col items-center gap-1 border transition-all ${
                    isSelected
                      ? 'bg-[#F7EDF0] border-[#8C4A5E] text-[#8C4A5E] font-semibold'
                      : 'bg-[#F8F7F4] border-[#E2E5DE] text-[#5C5650] hover:bg-[#EEF1EC]'
                  }`}
                >
                  <span className="text-base">{opt.emoji}</span>
                  <span className="text-[10px]">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="tk-card p-4 space-y-3 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#262422] flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#965636]" />
              <span>Tahap Tenaga Fizikal</span>
            </span>
            <span className="text-xs font-bold text-[#965636]">
              {energyLevel} / 5
            </span>
          </div>

          <div className="space-y-1">
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value={energyLevel}
              onChange={(e) => setEnergyLevel(Number(e.target.value))}
              className="w-full accent-[#965636] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#8C847D]">
              <span>1 - Sangat Rendah</span>
              <span>3 - Sederhana</span>
              <span>5 - Cergas Penuh</span>
            </div>
          </div>
        </div>

        <div className="tk-card p-4 space-y-3 bg-white">
          <span className="text-xs font-semibold text-[#262422] flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-[#8C4A5E]" />
            <span>Pemerhatian Gejala Fizikal</span>
          </span>

          <div className="flex flex-wrap gap-1.5">
            {symptomList.map((item) => {
              const isSelected = physicalSymptoms.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleToggleSymptom(item.id)}
                  className={`text-xs py-1.5 px-3 rounded-full border transition-all ${
                    isSelected
                      ? 'bg-[#8C4A5E] text-white border-[#753B4D] font-medium'
                      : 'bg-[#F8F7F4] text-[#5C5650] border-[#E0D7CC] hover:bg-[#EEF1EC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {physicalSymptoms.length > 0 && !physicalSymptoms.includes('tiada') && (
            <div className="pt-2 border-t border-[#F0EAE2] space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#696159]">Keterukan Gejala:</span>
                <span className="font-semibold text-[#8C4A5E]">
                  Tahap {symptomSeverity} / 5
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={symptomSeverity}
                onChange={(e) => setSymptomSeverity(Number(e.target.value))}
                className="w-full accent-[#8C4A5E] cursor-pointer"
              />
            </div>
          )}
        </div>

        <div className="tk-card p-4 space-y-2 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#262422] flex items-center gap-1.5">
              <Moon className="w-4 h-4 text-[#4A6B5B]" />
              <span>Tempoh Tidur Semalam</span>
            </span>
            <span className="text-xs font-bold text-[#4A6B5B]">
              {sleepHours} jam
            </span>
          </div>

          <div className="flex items-center gap-2">
            {[5, 6, 7, 8, 9].map((hrs) => (
              <button
                key={hrs}
                type="button"
                onClick={() => setSleepHours(hrs)}
                className={`flex-1 py-1 text-xs rounded-lg border transition-colors ${
                  sleepHours === hrs
                    ? 'bg-[#F2F7F4] border-[#CADDCF] text-[#2E4C3E] font-bold'
                    : 'bg-[#F8F7F4] border-[#E2D9CE] text-[#696159]'
                }`}
              >
                {hrs}j
              </button>
            ))}
          </div>
        </div>

        <div className="tk-card p-4 space-y-2 bg-white">
          <label className="block text-xs font-semibold text-[#262422]">
            Catatan Peribadi Ringkas (Pilihan)
          </label>
          <textarea
            rows={2}
            value={personalNotes}
            onChange={(e) => setPersonalNotes(e.target.value)}
            placeholder="cth. Rasa lenguh selepas kerja petang, minum susu suam sebelum tidur."
            className="w-full px-3 py-2 bg-[#F8F7F4] rounded-xl border border-[#DDD5CB] text-xs text-[#262422] focus:outline-hidden focus:border-[#8C4A5E]"
          />
        </div>

        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={onBack}
            className="py-3 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5650] hover:bg-[#EEF1EC] transition-colors"
          >
            Batal
          </button>

          <button
            type="submit"
            className="flex-1 py-3 px-4 rounded-xl bg-[#8C4A5E] text-white text-sm font-medium hover:bg-[#753B4D] transition-colors flex items-center justify-center gap-2 shadow-xs"
          >
            <Check className="w-4 h-4" />
            <span>Simpan Catatan Harian</span>
          </button>
        </div>
      </form>

      {showSavedToast && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#262422] text-white text-xs px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-[#8CD1A6]" />
          <span>Catatan berjaya disimpan!</span>
        </div>
      )}

      <DisclaimerBox compact />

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
            className="flex-1 py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5650] hover:bg-[#EEF1EC] transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirmDelete}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#A8324E] text-white text-xs font-medium hover:bg-[#8C1F3A] transition-colors flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            <span>Padam</span>
          </button>
        </div>
      </Modal>
    </div>
  );
};