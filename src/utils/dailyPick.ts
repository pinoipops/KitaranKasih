/** Same pick all day, a different one tomorrow, so the card stays worth opening. */
export function pickForDay<T>(items: readonly T[], today: string): T | undefined {
  if (items.length === 0) return undefined;
  return items[Number(today.replace(/-/g, '')) % items.length];
}
