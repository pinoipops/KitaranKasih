import { useEffect, useState } from 'react';
import { getTodayISO } from '../utils/dateUtils';

/**
 * Today's date (ISO), kept current while the app stays open.
 * Refreshes at local midnight and whenever the tab becomes visible again.
 */
export function useToday(): string {
  const [today, setToday] = useState<string>(getTodayISO);

  useEffect(() => {
    const refresh = () => setToday((prev) => {
      const next = getTodayISO();
      return next === prev ? prev : next;
    });

    let timer: ReturnType<typeof setTimeout>;
    const scheduleMidnight = () => {
      const now = new Date();
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
      timer = setTimeout(() => {
        refresh();
        scheduleMidnight();
      }, nextMidnight.getTime() - now.getTime());
    };
    scheduleMidnight();

    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', refresh);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  return today;
}
