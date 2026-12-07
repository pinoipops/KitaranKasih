/**
 * Robust date utilities for Teman Kitaran.
 * Treats YYYY-MM-DD as local calendar dates to avoid UTC timezone drift.
 */

export function parseISODate(dateStr: string): Date {
  if (!isValidISODate(dateStr)) {
    throw new Error(`Tarikh ISO tidak sah: ${dateStr}`);
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function formatISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayISO(): string {
  return formatISODate(new Date());
}

export function addDays(dateStr: string, days: number): string {
  const d = parseISODate(dateStr);
  d.setDate(d.getDate() + days);
  return formatISODate(d);
}

export function diffDays(dateStrA: string, dateStrB: string): number {
  // Returns A - B in calendar days
  const a = parseISODate(dateStrA);
  const b = parseISODate(dateStrB);
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcA - utcB) / (1000 * 60 * 60 * 24));
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function formatMalayDate(dateStr: string, includeDayName = false): string {
  if (!dateStr || !isValidISODate(dateStr)) return '';
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d);

  const monthsMalay = [
    'Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun',
    'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'
  ];

  const daysMalay = [
    'Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'
  ];

  const monthName = monthsMalay[m - 1] || '';
  const dayName = daysMalay[date.getDay()] || '';

  if (includeDayName) {
    return `${dayName}, ${d} ${monthName} ${y}`;
  }
  return `${d} ${monthName} ${y}`;
}

export function formatShortMalayDate(dateStr: string): string {
  if (!dateStr || !isValidISODate(dateStr)) return '';
  const [, m, d] = dateStr.split('-').map(Number);
  const monthsMalayShort = [
    'Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun',
    'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'
  ];
  return `${d} ${monthsMalayShort[m - 1] || ''}`;
}

export function isValidISODate(str: string): boolean {
  if (!str || !/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
  const [y, m, d] = str.split('-').map(Number);
  if (m < 1 || m > 12) return false;
  const daysInM = getDaysInMonth(y, m - 1);
  return d >= 1 && d <= daysInM;
}