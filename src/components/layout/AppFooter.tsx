import React from 'react';
import { DisclaimerBox } from '../common/DisclaimerBox';

interface AppFooterProps {
  /** The prototype disclaimer lives on the last page (Tetapan), not on every screen. */
  showDisclaimer?: boolean;
}

/**
 * End-of-screen spacing. Also owns the bottom clearance for the phone nav bar
 * (screens no longer pad for it), and carries the disclaimer where it is shown.
 */
export const AppFooter: React.FC<AppFooterProps> = ({ showDisclaimer = false }) => (
  <footer className="px-4 pt-1 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-6">
    {showDisclaimer && <DisclaimerBox />}
  </footer>
);
