import React from 'react';
import { DailyLog, PeriodEntry, UserSettings } from '../../types/cycle';
import { getDayClassification } from '../../utils/cycleCalculator';
import { formatISODate, getTodayISO } from '../../utils/dateUtils';

interface MiniCalendarProps {
  periods: PeriodEntry[];
  dailyLogs: DailyLog[];
  settings: UserSettings;
  onNavigateToCalendar: () => void;
}

const DAY_HEADERS = ['Ah', 'Is', 'Se', 'Ra', 'Kh', 'Ju', 'Sa'];

const MONTHS_MALAY = [
  'Januari','Februari','Mac','April','Mei','Jun',
  'Julai','Ogos','September','Oktober','November','Disember',
];

export const MiniCalendar: React.FC<MiniCalendarProps> = ({
  periods,
  dailyLogs,
  settings,
  onNavigateToCalendar,
}) => {
  const today = getTodayISO();
  const [ty, tm] = today.split('-').map(Number);

  // Days in current month
  const daysInMonth = new Date(ty, tm, 0).getDate();
  // Day-of-week of 1st (0=Sun)
  const firstDow = new Date(ty, tm - 1, 1).getDay();

  // Build flat array of cells (nulls for leading blanks)
  const cells: (number | null)[] = [
    ...Array(firstDow).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null);

  const logDates = new Set(dailyLogs.map((l) => l.date));

  function cellStyle(day: number | null): React.CSSProperties {
    if (!day) return { visibility: 'hidden' };
    const dateStr = formatISODate(new Date(ty, tm - 1, day));
    const isToday = dateStr === today;
    const hasLog = logDates.has(dateStr);
    const { isRecordedPeriod, isEstimatedPeriod, estimatedPhase } =
      getDayClassification(dateStr, periods, settings);

    const base: React.CSSProperties = {
      width: '28px',
      height: '28px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '11px',
      fontWeight: 500,
      cursor: 'pointer',
      position: 'relative',
      margin: '0 auto',
      transition: 'background .1s',
    };

    if (isToday) {
      return { ...base, background: '#7A223B', color: 'white', fontWeight: 700 };
    }
    if (isRecordedPeriod) {
      return { ...base, background: '#F5D5DC', color: '#7A223B', fontWeight: 600 };
    }
    if (isEstimatedPeriod) {
      return {
        ...base,
        background: '#FEF2F5',
        color: '#9E324E',
        border: '1.5px dashed #E8CCD6',
      };
    }
    if (estimatedPhase === 'ovulasi_anggaran') {
      return { ...base, background: 'rgba(107,82,130,.10)', color: '#6B5282' };
    }
    if (hasLog) {
      return { ...base, color: '#4A4440' };
    }
    return { ...base, color: '#8A837E' };
  }

  function dotVisible(day: number | null): boolean {
    if (!day) return false;
    const dateStr = formatISODate(new Date(ty, tm - 1, day));
    return logDates.has(dateStr) && dateStr !== today;
  }

  return (
    <div>
      {/* Month header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
        <span style={{ fontFamily: "'Newsreader', serif", fontSize: '13px', fontWeight: 600, color: '#242120' }}>
          {MONTHS_MALAY[tm - 1]} {ty}
        </span>
        <button
          onClick={onNavigateToCalendar}
          style={{
            fontSize: '11px',
            fontWeight: 600,
            color: '#7A223B',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          Buka →
        </button>
      </div>

      {/* Day headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '2px' }}>
        {DAY_HEADERS.map((h) => (
          <div
            key={h}
            style={{ textAlign: 'center', fontSize: '9.5px', fontWeight: 700, color: '#A39890', paddingBottom: '4px' }}
          >
            {h}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px' }}>
        {cells.map((day, idx) => (
          <div
            key={idx}
            onClick={() => day && onNavigateToCalendar()}
            style={{ textAlign: 'center', paddingBottom: '1px' }}
          >
            <div style={cellStyle(day)}>
              {day ?? ''}
              {/* Log dot */}
              {dotVisible(day) && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: '1px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '3px',
                    height: '3px',
                    borderRadius: '50%',
                    background: '#7A223B',
                  }}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '8px' }}>
        {[
          { color: '#F5D5DC', label: 'Haid direkod' },
          { color: '#FEF2F5', label: 'Anggaran', border: '1.5px dashed #E8CCD6' },
          { color: '#7A223B', label: 'Hari ini', isRound: true },
        ].map(({ color, label, border, isRound }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div
              style={{
                width: '8px',
                height: '8px',
                borderRadius: isRound ? '50%' : '2px',
                background: color,
                border,
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: '9.5px', color: '#8A837E' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
