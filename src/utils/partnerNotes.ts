import type { PartnerNote } from '../types/cycle';

/**
 * Notes safe to surface outside the Partner Notes screen (e.g. the desktop
 * right panel): only notes explicitly shared, and only while the user has
 * sharing consent switched on. Newest first.
 */
export function getVisiblePartnerNotes(
  notes: PartnerNote[],
  sharingConsent: boolean,
  limit: number
): PartnerNote[] {
  if (!sharingConsent) return [];
  return notes
    .filter((n) => n.isSharedWithPartner)
    .slice()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}
