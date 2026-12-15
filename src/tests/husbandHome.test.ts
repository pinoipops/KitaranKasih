import { describe, expect, it } from 'vitest';
import { HUSBAND_HOME, PHASE_ORDER } from '../content/husbandHome';

describe('husband home content', () => {
  it('has a subtitle, a calendar hint and at least five small steps for every phase', () => {
    for (const p of PHASE_ORDER) {
      const c = HUSBAND_HOME[p];
      expect(c.subtitle.length > 0).toBe(true);
      expect(c.dayHint.length > 0).toBe(true);
      expect(c.otherActions.length >= 5).toBe(true);
      for (const a of c.otherActions) expect(a.title.length > 0 && a.detail.length > 0).toBe(true);
      expect(c.feeling.length >= 1).toBe(true);
    }
  });

  it('avoids technical or fertility wording', () => {
    const all = JSON.stringify(HUSBAND_HOME).toLowerCase();
    for (const w of ['lonjakan lh', 'persenyawaan', 'progesteron', 'estrogen']) {
      expect(all.includes(w)).toBe(false);
    }
  });
});
