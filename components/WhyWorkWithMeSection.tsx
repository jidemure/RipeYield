'use client';

import React from 'react';
import { CheckCircle2, FileText, KeyRound, PhoneCall } from 'lucide-react';
import { WHY_WORK_WITH_ME } from '@/lib/ripeyield-data';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const ICONS = [PhoneCall, CheckCircle2, FileText, KeyRound];

export function WhyWorkWithMeSection() {
  return (
    <section id="why-ripeyield" className="ry-section ry-section-first">
      <div className="ry-section-inner">
        <SectionHeader
          title="Why contractors work with me"
          kicker="Built for small crews"
          subtitle="Direct builds for US home service businesses that want more booked jobs without paying a monthly marketing retainer."
        />

        <Reveal delayMs={40} className="w-full">
          <div className="ry-tray grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[10px]">
            {WHY_WORK_WITH_ME.map((item, idx) => {
              const Icon = ICONS[idx] ?? CheckCircle2;
              return (
                <div
                  key={item.title}
                  className="ry-tile ry-tile-hover flex flex-col justify-start gap-3 p-[24px]"
                >
                  <div className="flex items-start gap-3">
                    <Icon
                      className="mt-[3px] h-5 w-5 shrink-0 text-[var(--color-primary)]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-[20px] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--text-primary)] text-balance">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[var(--text-secondary)] text-pretty">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
