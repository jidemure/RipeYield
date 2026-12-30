'use client';

import React from 'react';
import { CustomPricingModal } from './CustomPricingModal';
import { Navbar } from './Navbar';
import { SiteFooter } from './SiteFooter';
import { ThemeAndLocaleProvider } from './ThemeAndLocaleProvider';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeAndLocaleProvider>
      <div className="min-h-screen w-full overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <Navbar />
        <main className="pt-[104px] sm:pt-[120px]">{children}</main>
        <SiteFooter />
        <CustomPricingModal />
      </div>
    </ThemeAndLocaleProvider>
  );
}
