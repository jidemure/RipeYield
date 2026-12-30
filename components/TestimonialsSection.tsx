'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS, type Testimonial } from '@/lib/ripeyield-data';

const AUTO_ADVANCE_MS = 6000;

function ResultsMarquee({
  items,
  direction,
  borderPosition,
}: {
  items: Testimonial[];
  direction: 'left' | 'right';
  borderPosition: 'top' | 'bottom';
}) {
  const borderClass =
    borderPosition === 'bottom'
      ? 'border-b border-[var(--border-hairline)]'
      : 'border-t border-[var(--border-hairline)]';

  const animClass = direction === 'left' ? 'ry-marquee-left' : 'ry-marquee-right';

  const renderGroup = (isPrimary: boolean, copyKey: string) => (
    <div
      role={isPrimary ? 'list' : undefined}
      aria-hidden={isPrimary ? undefined : true}
      className="flex items-center shrink-0"
    >
      {items.map((item) => (
        <div
          key={`${copyKey}-${item.id}`}
          role={isPrimary ? 'listitem' : undefined}
          className="flex items-center shrink-0"
        >
          <div className="flex items-center gap-[14px] whitespace-nowrap px-[22px] sm:px-[28px]">
            <Image
              src={item.avatar}
              alt=""
              width={35}
              height={35}
              referrerPolicy="no-referrer"
              className="h-[35px] w-[35px] rounded-full object-cover object-top shrink-0"
            />
            <span className="font-display text-[19px] sm:text-[22px] font-medium tracking-[-0.02em] leading-none text-[var(--text-primary)]">
              {item.metric}
            </span>
            <span className="text-[14px] sm:text-[15px] leading-none text-[var(--text-muted)]">
              {item.name}, {item.company}
            </span>
          </div>
          <span
            aria-hidden="true"
            className="h-[6px] w-[6px] rounded-[3px] bg-[var(--color-primary)] shrink-0"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label="Client results"
      className={`ry-marquee-track w-full overflow-hidden py-[20px] sm:py-[24px] ${borderClass}`}
      style={{
        maskImage:
          'linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(90deg, transparent 0%, #000 12%, #000 88%, transparent 100%)',
      }}
    >
      <div className={`flex w-max will-change-transform ${animClass}`}>
        {renderGroup(true, 'a')}
        {renderGroup(false, 'b')}
        {renderGroup(false, 'c')}
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = TESTIMONIALS.length;
  const active = TESTIMONIALS[activeIndex] ?? TESTIMONIALS[0];
  const reversedItems = [...TESTIMONIALS].reverse();

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [paused, count, activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    setActiveIndex((idx + delta + count) % count);
  };

  return (
    <section
      id="testimonials"
      aria-label="Client testimonials"
      className="w-full bg-[var(--bg-surface)] border-y border-[var(--border-hairline)] overflow-x-clip transition-colors duration-200"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ResultsMarquee items={TESTIMONIALS} direction="left" borderPosition="bottom" />

      <div className="w-full px-[20px] py-[52px] min-[810px]:px-[32px] min-[810px]:py-[72px] min-[1200px]:px-[70px] min-[1200px]:py-[96px]">
        <div className="mx-auto w-full max-w-[1300px]">
          <div className="grid w-full grid-cols-1 items-end gap-[40px] lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-[64px] xl:gap-[90px]">
            <figure
              key={active.id}
              aria-live="polite"
              className="m-0 transition-opacity duration-300"
            >
              <blockquote className="m-0 font-display text-[26px] sm:text-[34px] lg:text-[40px] xl:text-[46px] font-medium leading-[1.16] tracking-[-0.035em] text-[var(--text-primary)] text-balance">
                &ldquo;{active.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-[28px] sm:mt-[36px] flex flex-wrap items-center gap-[14px]">
                <Image
                  src={active.portrait}
                  alt={active.name}
                  width={52}
                  height={52}
                  referrerPolicy="no-referrer"
                  className="h-[52px] w-[52px] rounded-full object-cover object-[center_20%] shrink-0 bg-[var(--bg-surface-muted)]"
                />
                <span className="flex flex-col gap-[2px] text-left">
                  <span className="text-[16px] font-medium leading-[1.3] text-[var(--text-primary)]">
                    {active.name}
                  </span>
                  <span className="text-[15px] leading-[1.35] text-[var(--text-muted)]">
                    {active.role}, {active.company}
                  </span>
                </span>
                <span className="sm:ml-auto rounded-full bg-[var(--color-primary)] px-[14px] py-[8px] text-[14px] sm:text-[15px] font-medium leading-none text-[var(--color-primary-fg)] whitespace-nowrap">
                  {active.metric}
                </span>
              </figcaption>
            </figure>

            <div className="w-full">
              <div
                role="tablist"
                aria-label="Client reviews"
                className="grid grid-cols-3 gap-[12px] max-w-[360px] lg:max-w-none lg:grid-cols-[repeat(3,112px)] justify-start"
              >
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`${item.name}, ${item.company}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveIndex(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className="relative aspect-square w-full lg:h-[112px] lg:w-[112px] p-0 border-0 rounded-[14px] bg-[var(--border-hairline)] cursor-pointer overflow-visible focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-surface)]"
                    >
                      <span
                        className={`relative block h-full w-full overflow-hidden rounded-[14px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive
                            ? 'opacity-100 scale-100 grayscale-0'
                            : 'opacity-55 dark:opacity-65 scale-[0.94] grayscale hover:opacity-85 dark:hover:opacity-90 hover:grayscale-[0.3]'
                        }`}
                      >
                        <Image
                          src={item.portrait}
                          alt=""
                          fill
                          sizes="112px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-[center_25%]"
                        />
                      </span>

                      {isActive ? (
                        <svg
                          viewBox="0 0 36 36"
                          aria-hidden="true"
                          className="pointer-events-none absolute -left-[6px] -top-[6px] h-[calc(100%+12px)] w-[calc(100%+12px)]"
                        >
                          <rect
                            x="1"
                            y="1"
                            width="34"
                            height="34"
                            rx="6"
                            pathLength="100"
                            fill="none"
                            stroke="var(--border-hairline)"
                            strokeWidth="1"
                            vectorEffect="non-scaling-stroke"
                          />
                          <rect
                            key={`progress-${active.id}`}
                            x="1"
                            y="1"
                            width="34"
                            height="34"
                            rx="6"
                            pathLength="100"
                            fill="none"
                            stroke="var(--color-primary)"
                            strokeWidth="2.5"
                            vectorEffect="non-scaling-stroke"
                            className="ry-progress-rect"
                            style={{
                              animationPlayState: paused ? 'paused' : 'running',
                            }}
                          />
                        </svg>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <div className="mt-[22px] flex gap-[10px]">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous review"
                  className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[var(--border-hairline)] bg-transparent text-[var(--text-primary)] cursor-pointer transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next review"
                  className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[var(--border-hairline)] bg-transparent text-[var(--text-primary)] cursor-pointer transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ResultsMarquee items={reversedItems} direction="right" borderPosition="top" />
    </section>
  );
}
