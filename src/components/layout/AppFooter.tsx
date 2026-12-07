import React from 'react';
import { DisclaimerBox } from '../common/DisclaimerBox';

/**
 * The app-wide disclaimer, shown once at the end of every screen.
 * Also owns the bottom clearance for the phone nav bar (screens no longer pad for it).
 */
export const AppFooter: React.FC = () => (
  <footer className="px-4 pt-1 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-6">
    <DisclaimerBox />
  </footer>
);
