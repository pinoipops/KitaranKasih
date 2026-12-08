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
            <h2 className="text-2xl font-serif text-ink leading-tight" aria-live="polite">
              {monthNamesMalay[currentMonthIndex]} {currentYear}
            </h2>
            <p className="text-xs text-ink-4 mt-0.5">
              Pilih tarikh untuk melihat fasa atau catat haid sebenar
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleJumpToToday}
              className="px-3 min-h-11 whitespace-nowrap text-[13px] font-medium rounded-lg text-plum bg-plum-soft hover:bg-[#F5E1E8] border border-plum-line transition-colors"
            >
              Hari Ini
            </button>
            <button
              onClick={handlePrevMonth}
              className="w-11 h-11 flex items-center justify-center rounded-lg text-ink-3 hover:bg-mist transition-colors"
              aria-label="Bulan sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              onClick={handleNextMonth}
              className="w-11 h-11 flex items-center justify-center rounded-lg text-ink-3 hover:bg-mist transition-colors"
              aria-label="Bulan seterusnya"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-ink-4 py-1.5 border-b border-[#F0EAE2]">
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
              dayBg = 'bg-plum';
              dayText = 'text-white font-semibold';
              borderStyle = 'border border-plum-dark';
            } else if (classInfo.isEstimatedPeriod) {
              dayBg = 'bg-[#FCF2F4]';
              dayText = 'text-plum font-medium';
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
              borderStyle = 'border-2 border-plum ring-2 ring-plum/20 ring-offset-1';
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
                        classInfo.isRecordedPeriod ? 'bg-white' : 'bg-plum'
                      }`}
                      title="Ada catatan harian"
                    />
                  )}
                </div>

                <div className="w-full flex justify-center text-xs leading-none tracking-tight overflow-hidden">
                  {classInfo.isRecordedPeriod ? (
                    <span>Haid</span>
                  ) : classInfo.isEstimatedPeriod ? (
                    <span className="text-plum">Haid*</span>
                  ) : classInfo.estimatedPhase === 'ovulasi_anggaran' ? (
                    <span className="text-[#5C4573]">Ovul.*</span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-3 border-t border-[#F0EAE2] space-y-1.5 text-xs text-ink-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-plum border border-plum-dark inline-block" />
              <span>Haid direkod</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-[#FCF2F4] border border-dashed border-[#D97D91] inline-block" />
              <span>Haid dijangka*</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-[#F4EFF8] border border-[#D7CCE3] inline-block" />
              <span>Fasa ovulasi*</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-[#F2F7F4] inline-block" />
              <span>Folikular*</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-[#FAF3EE] inline-block" />
              <span>Luteal*</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-plum inline-block" />
              <span>Ada catatan</span>
            </div>
          </div>
          <p className="text-xs text-ink-4 italic pt-1 leading-snug">
            * Berdasarkan kalendar dan purata, bukan ujian. Setiap orang berbeza.
          </p>
        </div>
      </div>

      <div className="tk-card p-4 space-y-3 bg-[#FFFDFB] shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-serif text-ink leading-tight">
              <span className="sr-only">Tarikh dipilih: </span>
              {formatMalayDate(selectedDate, true)}
            </h3>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleOpenAddPeriod(selectedDate)}
              className="flex items-center gap-1.5 px-3.5 min-h-11 rounded-xl text-[13px] font-medium bg-plum text-white hover:bg-plum-dark transition-colors"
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

        <div className="p-3.5 rounded-xl bg-mist space-y-2 text-[13px]">
          <div className="flex items-center justify-between">
            <span className="text-ink-3">Jenis hari:</span>
            <span className="font-medium text-ink">
              {selectedClassification.isRecordedPeriod ? (
                <span className="text-plum font-semibold">
                  Haid direkod
                </span>
              ) : selectedClassification.isEstimatedPeriod ? (
                <span className="text-[#8C5D39] font-semibold">
                  Haid dijangka*
                </span>
              ) : selectedClassification.estimatedPhase ? (
                <span>
                  {PHASE_CONFIG[selectedClassification.estimatedPhase].label.replace(/\s*\(Anggaran\)/, '')}*
                </span>
              ) : (
                'Tiada data kitaran'
              )}
            </span>
          </div>

          {selectedClassification.isRecordedPeriod && selectedClassification.entryDetails && (
            <div className="text-xs text-ink-3 pt-2 border-t border-[#E8DDD0] flex items-center justify-between">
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
            <span className="text-ink-3">Pemerhatian & Gejala:</span>
            {selectedLog ? (
              <button
                onClick={() => onSelectDateToLog(selectedDate)}
                className="text-plum font-medium hover:underline flex items-center gap-1 min-h-11"
              >
                <span>Mood: {selectedLog.mood || '-'}, Tenaga: {selectedLog.energyLevel || '-'}/5</span>
                <Edit2 className="w-3 h-3" />
              </button>
            ) : (
              <button
                onClick={() => onSelectDateToLog(selectedDate)}
                className="text-plum hover:underline min-h-11"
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
              className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-line-2 text-base sm:text-sm text-ink placeholder:text-[#9A9189] focus:outline-hidden focus:border-plum focus:ring-2 focus:ring-plum/20"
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
                className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-line-2 text-base sm:text-sm text-ink placeholder:text-[#9A9189] focus:outline-hidden focus:border-plum focus:ring-2 focus:ring-plum/20"
              />
            </div>

            <div>
              <label htmlFor="cal-flow" className="block text-xs font-medium text-[#4D4742]">Kadar Aliran</label>
              <select
                id="cal-flow"
                value={periodIntensity}
                onChange={(e) => setPeriodIntensity(e.target.value as 'ringan' | 'sederhana' | 'banyak')}
                className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-line-2 text-base sm:text-sm text-ink placeholder:text-[#9A9189] focus:outline-hidden focus:border-plum focus:ring-2 focus:ring-plum/20"
              >
                <option value="ringan">Ringan</option>
                <option value="sederhana">Sederhana</option>
                <option value="banyak">Banyak</option>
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
              className="w-full mt-1.5 px-3.5 py-3 bg-white rounded-xl border border-line-2 text-base sm:text-sm text-ink placeholder:text-[#9A9189] focus:outline-hidden focus:border-plum focus:ring-2 focus:ring-plum/20"
            />
          </div>

          <div className="flex gap-2 pt-2">
            {editingPeriodId && (
              <button
                type="button"
                onClick={handleDeleteCurrentEditingPeriod}
                className="w-12 flex items-center justify-center rounded-xl border border-plum-line text-[#A8324E] hover:bg-plum-soft transition-colors"
                title="Padam rekod ini"
                aria-label="Padam rekod ini"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsPeriodModalOpen(false)}
              className="py-3 px-4 min-h-11 rounded-xl border border-[#D5C7B8] text-sm text-[#5C5652] hover:bg-mist transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-xl bg-plum text-white text-sm font-semibold hover:bg-plum-dark transition-colors flex items-center justify-center gap-1.5"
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


