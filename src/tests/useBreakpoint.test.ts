import { describe, it, expect } from 'vitest';
import { DESKTOP_BREAKPOINT } from '../hooks/useBreakpoint';

describe('useBreakpoint — DESKTOP_BREAKPOINT constant', () => {
  it('exports DESKTOP_BREAKPOINT as 1024', () => {
    expect(DESKTOP_BREAKPOINT).toBe(1024);
  });
});
