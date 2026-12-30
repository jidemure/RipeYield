'use client';

import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Pure IntersectionObserver + rAF scroll reveal component.
 * Content starts visible before JS mounts for zero-latency accessibility,
 * then choreographs cleanly when scrolled into view.
 */
export function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.dataset.reveal = 'visible';
      return;
    }

    // Only animate elements that start below the initial viewport fold
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.92) {
      el.dataset.reveal = 'visible';
      return;
    }

    el.dataset.reveal = 'hidden';
    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            rafId = requestAnimationFrame(() => {
              el.dataset.reveal = 'visible';
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal="visible"
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn('ry-reveal', className)}
    >
      {children}
    </div>
  );
}
