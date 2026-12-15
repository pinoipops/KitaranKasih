import { describe, expect, it } from 'vitest';
import { HUSBAND_HOME, PHASE_ORDER } from '../content/husbandHome';

describe('husband home content', () => {
  it('has a subtitle, a calendar hint and three small steps for every phase', () => {
    for (const p of PHASE_ORDER) {
      const c = HUSBAND_HOME[p];
      expect(c.subtitle.length).toBeGreaterThan(0);
      expect(c.dayHint.length).toBeGreaterThan(0);
      expect(c.otherActions).toHaveLength(3);
      expect(c.feeling.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('avoids technical or fertility wording', () => {
    const all = JSON.stringify(HUSBAND_HOME).toLowerCase();
    for (const w of ['lonjakan lh', 'persenyawaan', 'progesteron', 'estrogen']) {
      expect(all.includes(w)).toBe(false);
    }
  });
});
