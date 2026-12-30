'use client';

import React from 'react';
import Image from 'next/image';
import { BUSINESS } from '@/lib/ripeyield-data';
import { KineticButton } from './KineticButton';
import { Reveal } from './Reveal';
import { SectionKicker } from './SectionHeader';
import { useRipeyield } from './ThemeAndLocaleProvider';

export function AboutSection() {
  const { openQuote } = useRipeyield();

  const promises = [
    'You work directly with Joel from kickoff to launch',
    'Clear, fixed USD pricing before any work begins',
    'Your accounts, site, and leads stay in your name',
  ];

  return (
    <section id="about" className="ry-section">
      <div className="mx-auto flex w-full max-w-[1300px] flex-col items-start">
        <div className="flex w-full flex-col items-start gap-[40px] min-[810px]:flex-row min-[810px]:items-center min-[1200px]:gap-[56px]">
          <Reveal className="w-full shrink-0 min-[810px]:w-[300px] min-[1200px]:w-[420px]">
            <div className="flex w-full flex-col items-start rounded-[22px] bg-[var(--bg-surface)] p-[6px] shadow-[var(--shadow-nav)] border border-[var(--border-hairline)]">
              <div className="relative h-[400px] w-full overflow-hidden rounded-[16px] bg-[var(--bg-surface-muted)] min-[810px]:h-[400px] min-[1200px]:h-[560px]">
                <Image
                  src="/assets/aistudio/Joel_Oriabure__RipeYield_Founder__fcdc6bfa.jpeg"
                  alt="Joel Oris, founder of Ripeyield"
                  fill
                  priority
                  sizes="(max-width: 809px) 100vw, (max-width: 1199px) 300px, 438px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#0D1310]/85 via-[#0D1310]/40 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 z-10 flex flex-col items-start gap-[6px] text-left">
                  <div className="flex flex-wrap items-center gap-[8px]">
                    <span className="font-display text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] leading-none text-white">
                      {BUSINESS.owner}
                    </span>
                    <span aria-hidden="true" className="text-[15px] leading-none text-white/75">
                      -
                    </span>
                    <span className="inline-flex items-center gap-[7px]">
                      <span aria-hidden="true" className="relative block h-[8px] w-[8px] shrink-0">
                        <span className="ld-ring absolute inset-0 rounded-full bg-[#5FBF8A]" />
                        <span className="absolute inset-0 rounded-full bg-[#5FBF8A] shadow-[0_0_8px_rgba(95,191,138,0.85)]" />
                      </span>
                      <span className="text-[14px] font-medium leading-none text-white/95 whitespace-nowrap">
                        I&apos;m available
                      </span>
                    </span>
                  </div>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="text-[14px] font-normal leading-[1.3] text-white/85 underline decoration-white/35 underline-offset-4 transition-colors hover:text-white hover:decoration-white/80"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex w-full flex-col items-start gap-[28px] min-[810px]:min-w-0 min-[810px]:flex-1">
            <Reveal className="w-full text-left">
              <div className="min-w-0 flex-1">
                <SectionKicker label={`About ${BUSINESS.name}`} className="mb-3" />
                <h2 className="max-w-[824px] font-display text-[36px] font-medium leading-[1.05] tracking-[-0.045em] text-[var(--text-primary)] text-balance sm:text-[42px] min-[810px]:text-[44px] min-[1200px]:text-[51px]">
                  Hi, I&apos;m {BUSINESS.owner}. I build tools that keep your phone ringing
                </h2>
              </div>
            </Reveal>

            <Reveal delayMs={40} className="w-full max-w-[600px]">
              <p className="text-[17px] font-normal leading-[1.62] tracking-[-0.01em] text-[var(--text-secondary)] text-pretty min-[810px]:text-[18px]">
                I build fixed-price contractor websites, Google Ads landing pages, sales funnels,
                and missed-call text-back automation for US home service businesses like HVAC,
                plumbing, and roofing crews. Instead of losing booked jobs to slow mobile sites,
                missed calls, or a locked 12-month agency retainer, you pay one clear flat rate and
                own every site, funnel, and automation in your own accounts from day one.
              </p>
            </Reveal>

            <Reveal delayMs={80} className="w-full max-w-[560px]">
              <div className="flex w-full flex-col border-b border-[var(--border-hairline)]">
                {promises.map((promise) => (
                  <div
                    key={promise}
                    className="flex w-full items-center gap-[14px] border-t border-[var(--border-hairline)] py-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--color-primary)]"
                    />
                    <p className="min-w-0 flex-1 text-[16px] font-normal leading-[1.55] text-[var(--text-primary)] text-pretty">
                      {promise}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={110} className="w-full">
              <div className="flex flex-wrap items-center gap-4">
                <KineticButton
                  label="Get custom pricing"
                  variant="primary"
                  onClick={() => openQuote('web-design-development')}
                  trailing={
                    <span className="flex h-[16px] w-[22px] items-center justify-start pl-[2px] pr-[4px]">
                      <span aria-hidden="true" className="ry-btn-arrow-mask" />
                    </span>
                  }
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
