'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 right-5 z-30 inline-flex h-[44px] items-center gap-2 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-3.5 text-[14px] font-medium text-[var(--text-primary)] shadow-[var(--shadow-float)] backdrop-blur-md transition-all duration-200 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
    >
      <ArrowUp className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
      <span className="hidden sm:inline">Back to top</span>
    </button>
  );
}
