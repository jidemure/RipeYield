'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { ServiceId } from '@/lib/ripeyield-data';

type Theme = 'light' | 'dark';

interface RipeyieldContextValue {
  theme: Theme;
  toggleTheme: () => void;
  quoteOpen: boolean;
  quoteInitialServiceId: ServiceId;
  openQuote: (serviceId?: ServiceId) => void;
  closeQuote: () => void;
}

const RipeyieldContext = createContext<RipeyieldContextValue | null>(null);

export function ThemeAndLocaleProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteInitialServiceId, setQuoteInitialServiceId] =
    useState<ServiceId>('web-design-development');

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      try {
        const savedTheme = localStorage.getItem('ripeyield-theme');
        if (savedTheme === 'dark') {
          setTheme('dark');
          document.documentElement.classList.add('dark');
        } else {
          setTheme('light');
          document.documentElement.classList.remove('dark');
        }
      } catch {
        // Ignore storage failures in restricted contexts
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === 'light' ? 'dark' : 'light';
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem('ripeyield-theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const openQuote = useCallback((serviceId: ServiceId = 'web-design-development') => {
    setQuoteInitialServiceId(serviceId);
    setQuoteOpen(true);
  }, []);

  const closeQuote = useCallback(() => {
    setQuoteOpen(false);
  }, []);

  return (
    <RipeyieldContext.Provider
      value={{
        theme,
        toggleTheme,
        quoteOpen,
        quoteInitialServiceId,
        openQuote,
        closeQuote,
      }}
    >
      {children}
    </RipeyieldContext.Provider>
  );
}

export function useRipeyield() {
  const ctx = useContext(RipeyieldContext);
  if (!ctx) {
    throw new Error('useRipeyield must be used within ThemeAndLocaleProvider');
  }
  return ctx;
}
