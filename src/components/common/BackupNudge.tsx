import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { addDays } from '../../utils/dateUtils';
import {
  BACKUP_SNOOZE_DAYS,
  downloadBackup,
  shouldShowBackupNudge,
} from '../../utils/backup';
import { getBackupSnoozeUntil, getLastBackupDate, snoozeBackupNudge } from '../../utils/storage';

interface BackupNudgeProps {
  recordCount: number;
  isSampleData: boolean;
  today: string;
}

/** Gentle reminder to export a copy, because everything lives only in this browser. */
export const BackupNudge: React.FC<BackupNudgeProps> = ({ recordCount, isSampleData, today }) => {
  const [hidden, setHidden] = useState(false);

  const show =
    !hidden &&
    shouldShowBackupNudge({
      recordCount,
      isSampleData,
      lastBackupDate: getLastBackupDate(),
      snoozedUntil: getBackupSnoozeUntil(),
      today,
    });

  if (!show) return null;

  return (
    <section
      className="tk-card p-4 bg-[#FFFDFB] flex items-start gap-3"
      aria-labelledby="backup-nudge-title"
    >
      <span className="w-9 h-9 shrink-0 flex items-center justify-center rounded-lg bg-[#EEF1EC] text-[#2E4C3E]">
        <Download className="w-[18px] h-[18px]" aria-hidden="true" />
      </span>
      <div className="flex-1 min-w-0">
        <h3 id="backup-nudge-title" className="font-serif text-lg leading-tight text-[#262422]">
          Simpan salinan data anda
        </h3>
        <p className="text-[13px] text-[#4A443F] leading-snug mt-1">
          Data hanya ada dalam pelayar ini. Jika pelayar dibersihkan, rekod akan hilang.
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          <button
            type="button"
            onClick={() => {
              downloadBackup(today);
              setHidden(true);
            }}
            className="min-h-10 px-4 rounded-xl bg-[#8C4A5E] text-white text-[13px] font-semibold hover:bg-[#753B4D] transition-colors"
          >
            Eksport sekarang
          </button>
          <button
            type="button"
            onClick={() => {
              snoozeBackupNudge(addDays(today, BACKUP_SNOOZE_DAYS));
              setHidden(true);
            }}
            className="min-h-10 px-4 rounded-xl text-[13px] font-medium text-[#5C564F] hover:bg-[#EEF1EC] transition-colors"
          >
            Nanti
          </button>
        </div>
      </div>
    </section>
  );
};
