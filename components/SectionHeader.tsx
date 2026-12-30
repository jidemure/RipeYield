'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface SectionKickerProps {
  label: string;
  as?: 'p' | 'h2' | 'span';
  className?: string;
}

export function SectionKicker({
  label,
  as = 'p',
  className = '',
}: SectionKickerProps) {
  const Tag = as;

  return (
    <Tag
      className={`inline-flex items-center gap-[6px] text-[var(--color-primary)] ${className}`}
    >
      <ChevronLeft className="h-[13px] w-[13px] shrink-0 stroke-[2.2]" aria-hidden="true" />
      <span className="text-[12px] font-semibold uppercase tracking-[0.15em] leading-none text-[var(--text-muted)]">
        {label}
      </span>
      <ChevronRight className="h-[13px] w-[13px] shrink-0 stroke-[2.2]" aria-hidden="true" />
    </Tag>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  kicker?: string;
  kickerAs?: 'h2' | 'p';
  kickerTone?: 'muted' | 'primary';
  headingAs?: 'h2' | 'h3';
  rightSlot?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  kicker,
  kickerAs = 'p',
  headingAs = 'h2',
  rightSlot,
  className = '',
}: SectionHeaderProps) {
  const HeadingTag = headingAs;

  return (
    <Reveal className={`w-full ${className}`}>
      <div className="relative z-10 flex w-full flex-col gap-[32px] min-[810px]:gap-[40px] min-[1200px]:flex-row min-[1200px]:items-end min-[1200px]:justify-between min-[1200px]:gap-8">
        <div className="min-w-0 flex-1 max-w-[720px] text-left">
          {kicker ? (
            <SectionKicker label={kicker} as={kickerAs} className="mb-3" />
          ) : null}
          <HeadingTag className="font-display text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)] text-balance min-[810px]:text-[42px] min-[1200px]:text-[52px]">
            {title}
          </HeadingTag>
        </div>

        {rightSlot ? (
          <div className="w-full min-[1200px]:max-w-[440px] min-[1200px]:flex-1 min-[1200px]:flex min-[1200px]:justify-end">
            {rightSlot}
          </div>
        ) : subtitle ? (
          <div className="w-full min-[1200px]:max-w-[440px] min-[1200px]:flex-1">
            <p className="text-[16px] font-normal leading-[1.62] tracking-[-0.004em] text-[var(--text-muted)] text-pretty break-words">
              {subtitle}
            </p>
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}
