import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Calendar as CalendarIcon,
  Info,
  Edit2,
  Check,
} from 'lucide-react';
import { DailyLog, PeriodEntry, UserSettings } from '../../types/cycle';
import {
  addDays,
  diffDays,
  formatISODate,
  formatMalayDate,
  getDaysInMonth,
  getTodayISO,
  parseISODate,
} from '../../utils/dateUtils';
import { getDayClassification, PHASE_CONFIG } from '../../utils/cycleCalculator';
import { Modal } from '../common/Modal';
import { DisclaimerBox } from '../common/DisclaimerBox';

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
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonthIndex, setCurrentMonthIndex] = useState(today.getMonth()); // 0-11
  const [selectedDate, setSelectedDate] = useState<string>(getTodayISO());

  // Modal state for adding/editing a period entry
  const [isPeriodModalOpen, setIsPeriodModalOpen] = useState(false);
  const [editingPeriodId, setEditingPeriodId] = useState<string | null>(null);
  const [periodStartDate, setPeriodStartDate] = useState(getTodayISO());
  const [periodDuration, setPeriodDuration] = useState(settings.defaultPeriodDuration || 5);
  const [periodIntensity, setPeriodIntensity] = useState<'ringan' | 'sederhana' | 'banyak'>('sederhana');
  const [periodNotes, setPeriodNotes] = useState('');

  // Navigation handlers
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
    setCurrentYear(today.getFullYear());
    setCurrentMonthIndex(today.getMonth());
    setSelectedDate(getTodayISO());
  };

  // Open modal for a date
  const handleOpenAddPeriod = (dateStr: string) => {
    // Check if an existing period starts on or encompasses this date
    const existing = periods.find((p) => {
      const dur = p.durationDays || (p.endDate ? diffDays(p.endDate, p.startDate) + 1 : 5);
      const diff = diffDays(dateStr, p.startDate);
      return diff >= 0 && diff < dur;
    });

    if (existing) {
      setEditingPeriodId(existing.id);
      setPeriodStartDate(existing.startDate);
      setPeriodDuration(existing.durationDays || 5);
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
    const entry: PeriodEntry = {
      id: editingPeriodId || 'p-' + Date.now(),
      startDate: periodStartDate,
      endDate: addDays(periodStartDate, Number(periodDuration) - 1),
      durationDays: Number(periodDuration),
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

  // Build calendar matrix
  const daysInMonth = getDaysInMonth(currentYear, currentMonthIndex);
  const firstDayOfWeek = new Date(currentYear, currentMonthIndex, 1).getDay(); // 0 is Sunday

  const monthNamesMalay = [
    'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
    'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember',
  ];

  const weekdayNames = ['Ahd', 'Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab'];

  // Selected date classification & details
  const selectedClassification = getDayClassification(selectedDate, periods, settings);
  const selectedLog = dailyLogs.find((l) => l.date === selectedDate);
  const todayStr = getTodayISO();

  return (
    <div className="space-y-4 pb-24 px-4 pt-3">
      {/* Month Navigation Header */}
      <div className="tk-card p-4 bg-white space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-serif font-bold text-[#242120]">
              {monthNamesMalay[currentMonthIndex]} {currentYear}
            </h2>
            <p className="text-[11px] text-[#78716A]">
              Pilih tarikh untuk melihat fasa atau catat haid sebenar
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleJumpToToday}
              className="px-2 py-1 text-xs font-medium rounded-lg text-[#7A223B] bg-[#FAF0F3] hover:bg-[#F5E1E8] border border-[#EACCD6] transition-colors"
            >
              Hari Ini
            </button>
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded-lg text-[#5E5852] hover:bg-[#F5EFE6] transition-colors"
              aria-label="Bulan sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-lg text-[#5E5852] hover:bg-[#F5EFE6] transition-colors"
              aria-label="Bulan seterusnya"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Weekday Labels */}
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#8C847D] py-1 border-b border-[#F0EAE2]">
          {weekdayNames.map((w, idx) => (
            <div key={idx} className={idx === 0 || idx === 6 ? 'text-[#A37B75]' : ''}>
              {w}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells before 1st day of month */}
          {Array.from({ length: firstDayOfWeek }).map((_, i) => (
            <div key={`empty-${i}`} className="h-10 sm:h-12 rounded-lg" />
          ))}

          {/* Actual days */}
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
              // Solid Plum/Rose for actual recorded period
              dayBg = 'bg-[#7A223B]';
              dayText = 'text-white font-semibold';
              borderStyle = 'border border-[#5E182C]';
            } else if (classInfo.isEstimatedPeriod) {
              // Dashed / Soft striped for estimated next period
              dayBg = 'bg-[#FCF2F4]';
              dayText = 'text-[#7A223B] font-medium';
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
              borderStyle = 'border-2 border-[#242120] ring-1 ring-[#242120]';
            }

            return (
              <button
                key={dateStr}
                onClick={() => setSelectedDate(dateStr)}
                className={`h-10 sm:h-12 rounded-xl flex flex-col items-center justify-between p-1 transition-all relative ${dayBg} ${borderStyle} ${dayText}`}
              >
                <div className="flex items-center justify-between w-full px-0.5">
                  <span className={`text-xs ${isToday ? 'font-bold underline' : ''}`}>
                    {dayNum}
                  </span>
                  {hasDailyLog && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        classInfo.isRecordedPeriod ? 'bg-white' : 'bg-[#7A223B]'
                      }`}
                      title="Ada catatan harian"
                    />
                  )}
                </div>

                <div className="w-full flex justify-center text-[9px] truncate">
                  {classInfo.isRecordedPeriod ? (
                    <span className="scale-90 opacity-90">Haid</span>
                  ) : classInfo.isEstimatedPeriod ? (
                    <span className="scale-85 text-[#7A223B]">Anggaran</span>
                  ) : classInfo.estimatedPhase === 'ovulasi_anggaran' ? (
                    <span className="scale-75 text-[#5C4573]">Ovulasi</span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="pt-3 border-t border-[#F0EAE2] space-y-1.5 text-[11px] text-[#696159]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded bg-[#7A223B] border border-[#5E182C] inline-block" />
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
              <span className="w-1.5 h-1.5 rounded-full bg-[#7A223B] inline-block" />
              <span>Ada Catatan Gejala</span>
            </div>
          </div>
          <p className="text-[10px] text-[#8C847D] italic pt-1">
            * Nota: Fasa ovulasi adalah anggaran kalendar berasaskan statistik lazim, bukan ujian biologi hormon.
          </p>
        </div>
      </div>

      {/* Selected Date Detail Drawer Card */}
      <div className="tk-card p-4 space-y-3 bg-[#FFFDFB]">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#8C847D]">
              Tarikh Dipilih
            </span>
            <h3 className="text-base font-serif font-bold text-[#242120]">
              {formatMalayDate(selectedDate, true)}
            </h3>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleOpenAddPeriod(selectedDate)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-[#7A223B] text-white hover:bg-[#631B30] transition-colors"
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

        {/* Selected date status info */}
        <div className="p-3 rounded-xl bg-[#FAF5F0] border border-[#EAE0D3] space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[#696159]">Klasifikasi Hari:</span>
            <span className="font-medium text-[#242120]">
              {selectedClassification.isRecordedPeriod ? (
                <span className="text-[#7A223B] font-semibold">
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
            <div className="text-[11px] text-[#696159] pt-1 border-t border-[#E8DDD0] flex items-center justify-between">
              <span>
                Aliran: <strong className="capitalize">{selectedClassification.entryDetails.flowIntensity || 'Sederhana'}</strong>
                {selectedClassification.entryDetails.durationDays && ` (${selectedClassification.entryDetails.durationDays} hari)`}
              </span>
              {selectedClassification.entryDetails.notes && (
                <span className="italic">"{selectedClassification.entryDetails.notes}"</span>
              )}
            </div>
          )}

          {/* Daily symptom log for this day */}
          <div className="pt-1.5 border-t border-[#E8DDD0] flex items-center justify-between">
            <span className="text-[#696159]">Pemerhatian & Gejala:</span>
            {selectedLog ? (
              <button
                onClick={() => onSelectDateToLog(selectedDate)}
                className="text-[#7A223B] font-medium hover:underline flex items-center gap-1"
              >
                <span>Mood: {selectedLog.mood || '-'}, Tenaga: {selectedLog.energyLevel || '-'}/5</span>
                <Edit2 className="w-3 h-3" />
              </button>
            ) : (
              <button
                onClick={() => onSelectDateToLog(selectedDate)}
                className="text-[#7A223B] hover:underline"
              >
                + Tambah Gejala / Mood
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Period Add / Edit Modal */}
      <Modal
        isOpen={isPeriodModalOpen}
        onClose={() => setIsPeriodModalOpen(false)}
        title={editingPeriodId ? 'Kemaskini Tarikh Haid' : 'Rekod Tarikh Mula Haid'}
        subtitle="Hanya tarikh yang anda sahkan akan disimpan sebagai rekod sebenar."
      >
        <form onSubmit={handleSavePeriodForm} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#4D4742]">Tarikh Mula Haid</label>
            <input
              type="date"
              required
              value={periodStartDate}
              onChange={(e) => setPeriodStartDate(e.target.value)}
              className="w-full mt-1.5 px-3 py-2 bg-[#FAF8F5] rounded-xl border border-[#DDD5CB] text-sm text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#4D4742]">Tempoh (Bil. Hari)</label>
              <input
                type="number"
                min="1"
                max="14"
                required
                value={periodDuration}
                onChange={(e) => setPeriodDuration(Number(e.target.value))}
                className="w-full mt-1.5 px-3 py-2 bg-[#FAF8F5] rounded-xl border border-[#DDD5CB] text-sm text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#4D4742]">Kadar Aliran</label>
              <select
                value={periodIntensity}
                onChange={(e) => setPeriodIntensity(e.target.value as any)}
                className="w-full mt-1.5 px-3 py-2 bg-[#FAF8F5] rounded-xl border border-[#DDD5CB] text-sm text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
              >
                <option value="ringan">Ringan (Light)</option>
                <option value="sederhana">Sederhana (Medium)</option>
                <option value="banyak">Banyak (Heavy)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#4D4742]">Catatan Tambahan (Pilihan)</label>
            <input
              type="text"
              value={periodNotes}
              onChange={(e) => setPeriodNotes(e.target.value)}
              placeholder="cth. Mula waktu pagi, senggugut ringan"
              className="w-full mt-1.5 px-3 py-2 bg-[#FAF8F5] rounded-xl border border-[#DDD5CB] text-sm text-[#242120] focus:outline-hidden focus:border-[#7A223B]"
            />
          </div>

          <div className="flex gap-2 pt-2">
            {editingPeriodId && (
              <button
                type="button"
                onClick={handleDeleteCurrentEditingPeriod}
                className="p-2.5 rounded-xl border border-[#E8CCD6] text-[#A8324E] hover:bg-[#FAF0F3] transition-colors"
                title="Padam rekod ini"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsPeriodModalOpen(false)}
              className="py-2.5 px-4 rounded-xl border border-[#D5C7B8] text-xs text-[#5C5652] hover:bg-[#F2ECE4] transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#7A223B] text-white text-sm font-medium hover:bg-[#631B30] transition-colors flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Rekod</span>
            </button>
          </div>
        </form>
      </Modal>

      <DisclaimerBox compact />
    </div>
  );
};
