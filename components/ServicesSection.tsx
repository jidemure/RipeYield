'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES_DATA } from '@/lib/ripeyield-data';
import { KineticButton } from './KineticButton';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { useRipeyield } from './ThemeAndLocaleProvider';

export function ServicesSection() {
  const { openQuote } = useRipeyield();
  const [activeId, setActiveId] = useState(SERVICES_DATA[0].id);

  const activeService = SERVICES_DATA.find((s) => s.id === activeId) ?? SERVICES_DATA[0];

  return (
    <section id="services" className="ry-section ry-section-first">
      <div className="ry-section-inner">
        <SectionHeader
          title="Websites, funnels, and automation"
          kicker="Services"
          kickerTone="primary"
          subtitle="Websites, landing pages, funnels, and automation built to turn local searches into booked jobs."
        />

        <Reveal delayMs={40} className="w-full">
          <div className="ry-tray grid grid-cols-1 lg:grid-cols-12 gap-[10px] items-stretch">
            <div className="lg:col-span-7 flex flex-col gap-[10px]">
              {SERVICES_DATA.map((service) => {
                const isActive = service.id === activeId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveId(service.id)}
                    onFocus={() => setActiveId(service.id)}
                    onClick={() => setActiveId(service.id)}
                    className={`ry-tile ry-tile-hover group relative flex w-full items-center justify-between gap-4 p-[22px] sm:px-7 sm:py-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                      isActive ? '!shadow-[0_0_0_1px_var(--color-primary)]' : ''
                    }`}
                  >
                    <span className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                      <span
                        className={`text-[13px] font-medium tabular-nums transition-colors ${
                          isActive ? 'text-[var(--color-primary)]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <span className="block min-w-0">
                        <span
                          className={`block font-display text-[20px] sm:text-[23px] font-medium leading-[1.2] tracking-[-0.03em] transition-transform duration-200 ${
                            isActive
                              ? 'text-[var(--text-primary)] translate-x-0.5'
                              : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {service.name}
                        </span>
                        <span className="block mt-1 text-[14px] leading-[1.45] text-[var(--text-muted)]">
                          {service.tagline}
                        </span>
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border transition-all duration-200 ${
                        isActive
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-primary-fg)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 flex">
              <div className="ry-tile flex w-full flex-col justify-between p-[22px] sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[var(--text-muted)]">
                    <span className="tabular-nums">
                      {activeService.number} · {activeService.typicalTimeline}
                    </span>
                    <span className="font-medium text-[var(--color-primary)] tabular-nums">
                      From {activeService.startingPrice}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[26px] sm:text-[30px] font-medium leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)]">
                    {activeService.name}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.62] text-[var(--text-secondary)] text-pretty">
                    {activeService.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-5">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[14px] text-[var(--text-primary)]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-2.5 pt-2">
                  <KineticButton
                    label="Get custom pricing"
                    variant="primary"
                    fullWidth
                    onClick={() => openQuote(activeService.id)}
                  />
                  <Link
                    href={`/services/${activeService.slug}`}
                    className="inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-[10px] border border-[var(--border-hairline)] bg-transparent text-[14px] font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)]"
                  >
                    <span>View service details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
