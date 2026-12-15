import { describe, expect, it } from 'vitest';
import { WIFE_HOME } from '../content/wifeHome';

describe('wife home content', () => {
  it('has a headline, an ask line and five explained self-care steps for every phase', () => {
    for (const p of ['haid', 'folikular', 'ovulasi_anggaran', 'luteal'] as const) {
      const c = WIFE_HOME[p];
      expect(c.headline.length > 0 && c.ask.length > 0).toBe(true);
      expect(c.selfCare.length >= 5).toBe(true);
      for (const s of c.selfCare) expect(s.title.length > 0 && s.detail.length > 0).toBe(true);
    }
  });

  it('avoids technical or fertility-planning wording', () => {
    const all = JSON.stringify(WIFE_HOME).toLowerCase();
    for (const w of ['lonjakan lh', 'persenyawaan', 'progesteron', 'estrogen']) expect(all.includes(w)).toBe(false);
  });
});
