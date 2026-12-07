import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Edit2,
  Check,
} from 'lucide-react';
import { DailyLog, PeriodEntry, UserSettings } from '../../types/cycle';
import {
  addDays,
  diffDays,
  formatMalayDate,
  getDaysInMonth,
  getTodayISO,
} from '../../utils/dateUtils';
import { getDayClassification, PHASE_CONFIG } from '../../utils/cycleCalculator';
import { Modal } from '../common/Modal';

interface CalendarScreenProps {
  periods: PeriodEntry[];
  dailyLogs: DailyLog[];
  settings: UserSettings;
  onSavePeriod: (entry: PeriodEntry) => void;
  onDeletePeriod: (id: string) => void;
  onSelectDateToLog: (date: string) => void;
}

export const CalendarScreen: React.FC<CalendarScreenProps> = ({
  periods,
  dailyLogs,
  settings,
  onSavePeriod,
  onDeletePeriod,
  onSelectDateToLog,
}) => {
  const [currentYear, setCurrentYear] = useState(() => new Date().getFullYear());
  const [currentMonthIndex, setCurrentMonthIndex] = useState(() => new Date().getMonth());
  const [selectedDate, setSelectedDate] = useState<string>(getTodayISO());

  const [isPeriodModalOpen, setIsPeriodModalOpen] = useState(false);
  const [editingPeriodId, setEditingPeriodId] = useState<string | null>(null);
  const [periodStartDate, setPeriodStartDate] = useState(getTodayISO());
  const [periodDuration, setPeriodDuration] = useState(settings.defaultPeriodDuration || 5);
  const [periodIntensity, setPeriodIntensity] = useState<'ringan' | 'sederhana' | 'banyak'>('sederhana');
  const [periodNotes, setPeriodNotes] = useState('');

  const handlePrevMonth = () => {
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonthIndex((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonthIndex((m) => m + 1);
    }
  };

  const handleJumpToToday = () => {
    const now = new Date();
    setCurrentYear(now.getFullYear());
    setCurrentMonthIndex(now.getMonth());
    setSelectedDate(getTodayISO());
  };

  const handleOpenAddPeriod = (dateStr: string) => {
    const existing = periods.find((p) => {
      const dur = p.durationDays || (p.endDate ? diffDays(p.endDate, p.startDate) + 1 : settings.defaultPeriodDuration || 5);
      const diff = diffDays(dateStr, p.startDate);
      return diff >= 0 && diff < dur;
    });

    if (existing) {
      setEditingPeriodId(existing.id);
      setPeriodStartDate(existing.startDate);
      setPeriodDuration(existing.durationDays || settings.defaultPeriodDuration || 5);
      setPeriodIntensity(existing.flowIntensity || 'sederhana');
      setPeriodNotes(existing.notes || '');
    } else {
      setEditingPeriodId(null);
      setPeriodStartDate(dateStr);
      setPeriodDuration(settings.defaultPeriodDuration || 5);
      setPeriodIntensity('sederhana');
      setPeriodNotes('');
    }
    setIsPeriodModalOpen(true);
  };

  const handleSavePeriodForm = (e: React.FormEvent) => {
    e.preventDefault();
    const durationNum = Number(periodDuration);
    const entry: PeriodEntry = {
      id: editingPeriodId || 'p-' + Date.now(),
      startDate: periodStartDate,
      endDate: addDays(periodStartDate, durationNum - 1),
      durationDays: durationNum,
      flowIntensity: periodIntensity,
      isEstimated: false,
      notes: periodNotes.trim() || undefined,
    };
    onSavePeriod(entry);
    setIsPeriodModalOpen(false);
  };

  const handleDeleteCurrentEditingPeriod = () => {
    if (editingPeriodId) {
      onDeletePeriod(editingPeriodId);
      setIsPeriodModalOpen(false);
    }
  };

  const daysInMonth = getDaysInMonth(currentYear, currentMonthIndex);
  const firstDayOfWeek = new Date(currentYear, currentMonthIndex, 1).getDay();

  const monthNamesMalay = [
    'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
    'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember',
  ];

  const weekdayNames = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'];

  const selectedClassification = getDayClassification(selectedDate, periods, settings);
  const selectedLog =
    dailyLogs.find((l) => l.date === selectedDate && l.author === 'isteri') ||
    dailyLogs.find((l) => l.date === selectedDate);
  const todayStr = getTodayISO();

  return (
    <div className="space-y-4 pb-4 px-4 pt-3">
      <div className="tk-card-elevated p-4 bg-white space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-serif text-[#262422] leading-tight">
              {monthNamesMalay[currentMonthIndex]} {currentYear}
            </h2>
            <p className="text-xs text-[#6B645D] mt-0.5">
              Pilih tarikh untuk melihat fasa atau catat haid sebenar
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleJumpToToday}
              className="px-3 h-10 whitespace-nowrap text-[13px] font-medium rounded-lg text-[#8C4A5E] bg-[#F7EDF0] hover:bg-[#F5E1E8] border border-[#E3C7D0] transition-colors"
            >
              Hari Ini
            </button>
            <button
              onClick={handlePrevMonth}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-[#5E5852] hover:bg-[#EEF1EC] transition-colors"
              aria-label="Bulan sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              onClick={handleNextMonth}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-[#5E5852] hover:bg-[#EEF1EC] transition-colors"
              aria-label="Bulan seterusnya"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[#6B645D] py-1.5 border-b border-[#F0EAE2]">
          {weekdayNames.map((w, idx) => (
            <div key={idx} className={idx === 0 || idx === 6 ? 'text-[#8F5F58]' : ''}>
              {w}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} className="h-11 sm:h-12 rounded-lg" />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const dateStr = `${currentYear}-${String(currentMonthIndex + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
            const isToday = dateStr === todayStr;
            const isSelected = dateStr === selectedDate;
            const classInfo = getDayClassification(dateStr, periods, settings);
            const hasDailyLog = dailyLogs.some((l) => l.date === dateStr);

            let dayBg = 'hover:bg-[#F7F2EB]';
            let dayText = 'text-[#2D2A28]';
            let borderStyle = 'border border-transparent';

            if (classInfo.isRecordedPeriod) {
              dayBg = 'bg-[#8C4A5E]';
              dayText = 'text-white font-semibold';
              borderStyle = 'border border-[#753B4D]';
            } else if (classInfo.isEstimatedPeriod) {
              dayBg = 'bg-[#FCF2F4]';
              dayText = 'text-[#8C4A5E] font-medium';
              borderStyle = 'border border-dashed border-[#D97D91]';
            } else if (classInfo.estimatedPhase === 'ovulasi_anggaran') {
              dayBg = 'bg-[#F4EFF8]';
              dayText = 'text-[#47325B]';
              borderStyle = 'border border-[#D7CCE3]';
            } else if (classInfo.estimatedPhase === 'folikular') {
              dayBg = 'bg-[#F2F7F4]';
              dayText = 'text-[#2E4C3E]';
            } else if (classInfo.estimatedPhase === 'luteal') {
              dayBg = 'bg-[#FAF3EE]';
              dayText = 'text-[#68361C]';
            }

            if (isSelected) {
              borderStyle = 'border-2 border-[#8C4A5E] ring-2 ring-[#8C4A5E]/20 ring-offset-1';
            }

            return (
              <button
                key={dateStr}
                onClick={() => setSelectedDate(dateStr)}
                aria-label={`${formatMalayDate(dateStr, true)}${isToday ? ', hari ini' : ''}${
                  classInfo.isRecordedPeriod
                    ? ', haid direkod'
                    : classInfo.isEstimatedPeriod
                    ? ', haid anggaran'
                    : classInfo.estimatedPhase === 'ovulasi_anggaran'
                    ? ', fasa ovulasi anggaran'
                    : ''
                }${hasDailyLog ? ', ada catatan' : ''}`}
                aria-pressed={isSelected}
                aria-current={isToday ? 'date' : undefined}
                className={`h-11 sm:h-12 rounded-xl flex flex-col items-center justify-between px-0.5 py-1 transition-all relative ${dayBg} ${borderStyle} ${dayText}`}
              >
                <div className="flex items-center justify-between w-full px-0.5">
                  <span className={`text-xs ${isToday ? 'font-bold underline' : ''}`}>
                    {dayNum}
                  </span>
                  {hasDailyLog && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        classInfo.isRecordedPeriod ? 'bg-white' : 'bg-[#8C4A5E]'
                      }`}
                      title="Ada catatan harian"
                    />
                  )}
                </div>

                <div className="w-full flex justify-center text-[10px] leading-none tracking-tight overflow-hidden">
                  {classInfo.isRecordedPeriod ? (
                    <span>Haid</span>
                  ) : classInfo.isEstimatedPeriod ? (
                    <span className="text-[#8C4A5E]">Anggaran</span>
                  ) : classInfo.estimatedPhase === 'ovulasi_anggaran' ? (
                    <span className="text-[#5C4573]">Ovulasi</span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-3 border-t border-[#F0EAE2] space-y-1.5 text-xs text-[#5C564F]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-[#8C4A5E] border border-[#753B4D] inline-block" />
              <span>Haid Direkod (Sebenar)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-[#FCF2F4] border border-dashed border-[#D97D91] inline-block" />
              <span>Haid Anggaran (Unjuran)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-[#F4EFF8] border border-[#D7CCE3] inline-block" />
              <span>Fasa Ovulasi (Anggaran)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8C4A5E] inline-block" />
              <span>Ada Catatan Gejala</span>
            </div>
          </div>
          <p className="text-xs text-[#6B645D] italic pt-1 leading-snug">
            * Nota: Fasa ovulasi adalah anggaran kalendar berasaskan statistik lazim, bukan ujian biologi hormon.
          </p>
        </div>
      </div>

      <div className="tk-card p-4 space-y-3 bg-[#FFFDFB] shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-serif text-[#262422] leading-tight">
              <span className="sr-only">Tarikh dipilih: </span>
              {formatMalayDate(selectedDate, true)}
            </h3>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleOpenAddPeriod(selectedDate)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-medium bg-[#8C4A5E] text-white hover:bg-[#753B4D] transition-colors"
            >
              {selectedClassification.isRecordedPeriod ? (
                <>
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Ubah Rekod Haid</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Rekod Mula Haid</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-[#EEF1EC] space-y-2 text-[13px]">
          <div className="flex items-center justify-between">
            <span className="text-[#5C564F]">Klasifikasi Hari:</span>
            <span className="font-medium text-[#262422]">
              {selectedClassification.isRecordedPeriod ? (
                <span className="text-[#8C4A5E] font-semibold">
                  Haid Sebenar (Direkod)
                </span>
              ) : selectedClassification.isEstimatedPeriod ? (
                <span className="text-[#8C5D39] font-semibold">
                  Anggaran Haid (Unjuran)
                </span>
              ) : selectedClassification.estimatedPhase ? (
                <span className="capitalize">
                  {PHASE_CONFIG[selectedClassification.estimatedPhase].label}
                </span>
              ) : (
                'Tiada data kitaran'
              )}
            </span>
          </div>

          {selectedClassification.isRecordedPeriod && selectedClassification.entryDetails && (
            <div className="text-xs text-[#5C564F] pt-2 border-t border-[#E8DDD0] flex items-center justify-between">
              <span>
                Aliran: <strong className="capitalize">{selectedClassification.entryDetails.flowIntensity || 'Sederhana'}</strong>
                {selectedClassification.entryDetails.durationDays && ` (${selectedClassification.entryDetails.durationDays} hari)`}
              </span>
              {selectedClassification.entryDetails.notes && (
                <span className="italic">"{selectedClassification.entryDetails.notes}"</span>
              )}
            </div>
          )}

          <div className="pt-2 border-t border-[#E0E4DA] flex items-center justify-between">
            <span className="text-[#5C564F]">Pemerhatian & Gejala:</span>
            {selectedLog ? (
              <button
                onClick={() => onSelectDateToLog(selectedDate)}
                className="text-[#8C4A5E] font-medium hover:underline flex items-center gap-1 py-1"
              >
                <span>Mood: {selectedLog.mood || '-'}, Tenaga: {selectedLog.energyLevel || '-'}/5</span>
                <Edit2 className="w-3 h-3" />
              </button>
            ) : (
              <button
                onClick={() => onSelectDateToLog(selectedDate)}
                className="text-[#8C4A5E] hover:underline py-1"
              >
                + Tambah Gejala / Mood
              </button>
            )}
          </div>
        </div>
      </div>

      <Modal
        isOpen={isPeriodModalOpen}
        onClose={() => setIsPeriodModalOpen(false)}
        title={editingPeriodId ? 'Kemaskini Tarikh Haid' : 'Rekod Tarikh Mula Haid'}
        subtitle="Hanya tarikh yang anda sahkan akan disimpan sebagai rekod sebenar."
      >
        <form onSubmit={handleSavePeriodForm} className="space-y-4">
          <div>
            <label htmlFor="cal-start" className="block text-xs font-medium text-[#4D4742]">Tarikh Mula Haid</label>
            <input
              id="cal-start"
              type="date"
              required
              value={periodStartDate}
              onChange={(e) => setPeriodStartDate(e.target.value)}
              className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-[#D3D8CE] text-base sm:text-sm text-[#262422] placeholder:text-[#9A9189] focus:outline-hidden focus:border-[#8C4A5E] focus:ring-2 focus:ring-[#8C4A5E]/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="cal-duration" className="block text-xs font-medium text-[#4D4742]">Tempoh (Bil. Hari)</label>
              <input
                id="cal-duration"
                type="number"
                inputMode="numeric"
                min="1"
                max="14"
                required
                value={periodDuration}
                onChange={(e) => setPeriodDuration(Number(e.target.value))}
                className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-[#D3D8CE] text-base sm:text-sm text-[#262422] placeholder:text-[#9A9189] focus:outline-hidden focus:border-[#8C4A5E] focus:ring-2 focus:ring-[#8C4A5E]/20"
              />
            </div>

            <div>
              <label htmlFor="cal-flow" className="block text-xs font-medium text-[#4D4742]">Kadar Aliran</label>
              <select
                id="cal-flow"
                value={periodIntensity}
                onChange={(e) => setPeriodIntensity(e.target.value as 'ringan' | 'sederhana' | 'banyak')}
                className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-[#D3D8CE] text-base sm:text-sm text-[#262422] placeholder:text-[#9A9189] focus:outline-hidden focus:border-[#8C4A5E] focus:ring-2 focus:ring-[#8C4A5E]/20"
              >
                <option value="ringan">Ringan (Light)</option>
                <option value="sederhana">Sederhana (Medium)</option>
                <option value="banyak">Banyak (Heavy)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cal-notes" className="block text-xs font-medium text-[#4D4742]">Catatan Tambahan (Pilihan)</label>
            <input
              id="cal-notes"
              type="text"
              value={periodNotes}
              onChange={(e) => setPeriodNotes(e.target.value)}
              placeholder="cth. Mula waktu pagi, senggugut ringan"
              className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-[#D3D8CE] text-base sm:text-sm text-[#262422] placeholder:text-[#9A9189] focus:outline-hidden focus:border-[#8C4A5E] focus:ring-2 focus:ring-[#8C4A5E]/20"
            />
          </div>

          <div className="flex gap-2 pt-2">
            {editingPeriodId && (
              <button
                type="button"
                onClick={handleDeleteCurrentEditingPeriod}
                className="w-12 flex items-center justify-center rounded-xl border border-[#E3C7D0] text-[#A8324E] hover:bg-[#F7EDF0] transition-colors"
                title="Padam rekod ini"
                aria-label="Padam rekod ini"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsPeriodModalOpen(false)}
              className="py-3 px-4 rounded-xl border border-[#D5C7B8] text-sm text-[#5C5652] hover:bg-[#EEF1EC] transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-xl bg-[#8C4A5E] text-white text-sm font-semibold hover:bg-[#753B4D] transition-colors flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Rekod</span>
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};


