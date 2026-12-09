import { diffDays } from './dateUtils';
import { exportDataAsJSON, markBackupDone } from './storage';

/** Show the backup reminder again this many days after the last export. */
export const BACKUP_INTERVAL_DAYS = 30;
/** "Nanti" hides the reminder for this many days. */
export const BACKUP_SNOOZE_DAYS = 7;

interface BackupNudgeInput {
  /** Number of period entries plus daily logs the user has recorded. */
  recordCount: number;
  isSampleData: boolean;
  lastBackupDate: string | null;
  snoozedUntil: string | null;
  today: string;
}

/**
 * Whether to remind the user to export a copy. Data lives only in this browser,
 * so a cleared browser means lost records. Never nags on sample data or an empty app.
 */
export function shouldShowBackupNudge({
  recordCount,
  isSampleData,
  lastBackupDate,
  snoozedUntil,
  today,
}: BackupNudgeInput): boolean {
  if (isSampleData || recordCount < 3) return false;
  if (snoozedUntil && snoozedUntil > today) return false;
  if (!lastBackupDate) return true;
  return diffDays(today, lastBackupDate) >= BACKUP_INTERVAL_DAYS;
}

/** Downloads the JSON export and remembers the date, so the reminder rests. */
export function downloadBackup(today: string): void {
  const blob = new Blob([exportDataAsJSON()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `kitarankasih-backup-${today}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  markBackupDone(today);
}
