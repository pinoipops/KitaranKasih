import React from 'react';

/**
 * Bottom clearance for the phone nav bar (screens no longer pad for it).
 * The disclaimer lives in Settings, not on every screen.
 */
export const AppFooter: React.FC = () => (
  <footer className="px-4 pt-1 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-6" />
);
