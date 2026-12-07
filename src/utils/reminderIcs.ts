const escapeText = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * A daily repeating calendar event (iCalendar) the user can add to their phone's calendar.
 * No server needed: the phone's own calendar app does the reminding.
 * `startDate` is ISO (YYYY-MM-DD); time is floating local time.
 */
export function buildDailyReminderICS(startDate: string, hour: number, now: Date = new Date()): string {
  const h = Math.min(23, Math.max(0, Math.round(hour)));
  const dtStart = `${startDate.replace(/-/g, '')}T${pad(h)}0000`;
  const stamp =
    `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}` +
    `T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
  const title = 'Tanya khabar pasangan hari ini';
  const note = 'Buka KitaranKasih untuk tip ringkas hari ini. Dijangka sahaja, bukan nasihat perubatan.';

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KitaranKasih//Peringatan Harian//MS',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:kitarankasih-daily-reminder@kitarankasih',
    `DTSTAMP:${stamp}`,
    `DTSTART:${dtStart}`,
    'DURATION:PT15M',
    'RRULE:FREQ=DAILY',
    `SUMMARY:${escapeText(title)}`,
    `DESCRIPTION:${escapeText(note)}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'TRIGGER:PT0S',
    `DESCRIPTION:${escapeText(title)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function downloadDailyReminder(startDate: string, hour = 8): void {
  const blob = new Blob([buildDailyReminderICS(startDate, hour)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kitarankasih-peringatan-harian.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
