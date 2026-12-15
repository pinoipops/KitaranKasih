import type { UserRole } from '../types/cycle';

export type ActiveTab =
  | 'hari-ini'
  | 'kalender'
  | 'ringkasan'
  | 'graf'
  | 'panduan'
  | 'catat'
  | 'situasi'
  | 'perbandingan'
  | 'tetapan';

export type PrimaryTab = ActiveTab | 'lagi';

export interface RoleNavigation {
  /** Tabs shown in the persistent bottom bar, in order. 'lagi' opens the "more" sheet. */
  primary: PrimaryTab[];
  /** Tabs reachable only from the "more" sheet. */
  more: ActiveTab[];
}

const NAVIGATION: Record<UserRole, RoleNavigation> = {
  suami: {
    primary: ['hari-ini', 'kalender', 'situasi', 'panduan', 'lagi'],
    more: ['tetapan'],
  },
  isteri: {
    primary: ['hari-ini', 'kalender', 'catat', 'graf', 'lagi'],
    more: ['perbandingan', 'ringkasan', 'tetapan'],
  },
};

/** Legacy data (saved before roles existed) has no role; it was always written from the wife's side. */
export function resolveRole(role: UserRole | undefined): UserRole {
  return role === 'suami' ? 'suami' : 'isteri';
}

export function getNavigation(role: UserRole | undefined): RoleNavigation {
  return NAVIGATION[resolveRole(role)];
}

export function allowedTabs(role: UserRole | undefined): ActiveTab[] {
  const nav = getNavigation(role);
  return [...nav.primary.filter((t): t is ActiveTab => t !== 'lagi'), ...nav.more];
}

export function isTabAllowed(role: UserRole | undefined, tab: ActiveTab): boolean {
  return allowedTabs(role).includes(tab);
}

/** Only the wife records daily symptoms and moods; the husband's own notes come in a later release. */
export function canLogDaily(role: UserRole | undefined): boolean {
  return resolveRole(role) === 'isteri';
}
