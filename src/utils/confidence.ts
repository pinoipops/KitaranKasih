export interface Confidence {
  label: string;
  detail: string;
  tone: 'good' | 'low';
}

/** How far to trust the next-period estimate, from how many complete cycles are recorded. */
export function describeConfidence(completedCycles: number): Confidence {
  if (completedCycles >= 3) {
    return { label: 'Baik', detail: `Dikira daripada ${completedCycles} kitaran lengkap.`, tone: 'good' };
  }
  if (completedCycles === 2) {
    return { label: 'Sederhana', detail: '2 daripada 3 kitaran lengkap.', tone: 'low' };
  }
  return {
    label: 'Rendah',
    detail:
      completedCycles === 1
        ? '1 daripada 3 kitaran lengkap. Guna tetapan asas.'
        : 'Belum ada kitaran lengkap. Guna tetapan asas.',
    tone: 'low',
  };
}
