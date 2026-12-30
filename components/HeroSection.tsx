'use client';

import React from 'react';
import Image from 'next/image';
import { BUSINESS } from '@/lib/ripeyield-data';
import { GalleryShowcase } from './GalleryShowcase';
import { KineticButton } from './KineticButton';
import { useRipeyield } from './ThemeAndLocaleProvider';

const PILL_AVATARS = [
  {
    src: 'https://framerusercontent.com/images/G3pJyRElzAFZqBu094FLF9sB9tE.jpg?width=240&height=240',
    positionClass: 'left-0 z-[4]',
  },
  {
    src: 'https://framerusercontent.com/images/45sTKLGQYKSiPxtxt9Bo5S8iU.jpg?width=240&height=240',
    positionClass: 'left-[15px] sm:left-[21px] z-[3]',
  },
  {
    src: 'https://framerusercontent.com/images/oaYeyAhEr7zKvmFe7sgLk3iwnUE.jpg?width=240&height=240',
    positionClass: 'left-[30px] sm:left-[42px] z-[2]',
  },
  {
    src: 'https://framerusercontent.com/images/qJxhcuaiYEG0PmM3qOgpEvXqRk.jpg?width=240&height=240',
    positionClass: 'hidden sm:block left-[63px] z-[1]',
  },
] as const;

export function HeroSection() {
  const { openQuote } = useRipeyield();

  return (
    <section
      id="top"
      className="relative overflow-x-clip pt-[112px] sm:pt-[130px] lg:pt-[142px] pb-8 sm:pb-12"
    >
      <div className="ry-container flex flex-col items-center text-center">
        {/* Studio Pill */}
        <div className="inline-flex items-center justify-center gap-[8px] sm:gap-[12px] rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-[4px] pl-[4px] pr-[12px] sm:py-[5px] sm:pl-[5px] sm:pr-[16px] shadow-[0_1px_2px_rgba(18,18,20,0.05),0_12px_32px_-16px_rgba(18,18,20,0.14)] mb-7 sm:mb-8 max-w-full">
          <div
            aria-hidden="true"
            className="relative h-[22px] w-[52px] sm:h-[30px] sm:w-[93px] shrink-0"
          >
            {PILL_AVATARS.map((avatar) => (
              <span
                key={avatar.src}
                className={`absolute top-0 h-[22px] w-[22px] sm:h-[30px] sm:w-[30px] rounded-full overflow-hidden bg-[var(--bg-surface)] shadow-[0_0_0_2px_var(--bg-surface)] ${avatar.positionClass}`}
              >
                <Image
                  src={avatar.src}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 22px, 30px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </span>
            ))}
          </div>

          <span className="text-[12px] sm:text-[15px] font-normal leading-[1.4] sm:leading-[1.5] text-[var(--text-primary)] whitespace-nowrap">
            {BUSINESS.audienceLine}
          </span>
        </div>

        <h1 className="ry-hero-title font-display text-[clamp(2.45rem,5.4vw,76px)] font-medium leading-[1.03] tracking-[-0.045em] text-[var(--text-primary)] text-center text-balance max-w-[1020px]">
          <span>Websites and tools that</span>
          <br className="hidden sm:inline" />{' '}
          <span>bring you more </span>
          <span className="text-[var(--color-primary)]">booked jobs</span>
        </h1>

        <p className="mt-5 sm:mt-6 max-w-[58ch] text-[16px] sm:text-[18px] leading-[1.58] text-[var(--text-secondary)] text-pretty">
          Ripeyield builds contractor websites, landing pages, sales funnels, custom web apps, and
          missed-call text-back automation for US home service businesses so you win more calls
          and spend less time on office work.
        </p>

        <div className="relative mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <div className="hidden md:flex items-end gap-2 absolute right-full mr-4 top-1/2 -translate-y-1/2 pointer-events-none select-none">
            <p className="font-script text-[18px] leading-[1.2] text-[var(--color-primary)] text-right w-[170px]">
              fixed prices, no hourly bills
            </p>
            <div aria-hidden="true" className="ry-note-arrow-mask rotate-[5deg] mb-[-6px]" />
          </div>

          <KineticButton
            label="Get custom pricing"
            variant="primary"
            onClick={() => openQuote('web-design-development')}
          />

          <KineticButton
            label="See demo projects"
            variant="secondary"
            href="/#projects"
          />
        </div>

        <div className="mt-4 flex md:hidden items-center justify-center pointer-events-none select-none">
          <p className="font-script text-[16px] leading-[1.2] text-[var(--color-primary)] text-center">
            fixed prices, no hourly bills
          </p>
        </div>
      </div>

      {/* Dual-ticker infinite demo showcase (trust strip / ratings / client logos hidden) */}
      <div className="mt-10 sm:mt-14 w-full">
        <GalleryShowcase />
      </div>
    </section>
  );
}
