import { useEffect, useState } from 'react';

export const DESKTOP_BREAKPOINT = 1024;

/**
 * Returns { isDesktop: true } when viewport width is >= DESKTOP_BREAKPOINT (1024px).
 * Uses matchMedia for efficient resize detection without polling.
 */
export function useBreakpoint(): { isDesktop: boolean } {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT}px)`).matches;
  });

  useEffect(() => {
    const mql = window.matchMedia(`(min-width: ${DESKTOP_BREAKPOINT}px)`);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener('change', handler);
    setIsDesktop(mql.matches);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return { isDesktop };
}
