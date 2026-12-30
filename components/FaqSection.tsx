'use client';

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '@/lib/ripeyield-data';
import { KineticButton } from './KineticButton';
import { Reveal } from './Reveal';
import { SectionKicker } from './SectionHeader';
import { useRipeyield } from './ThemeAndLocaleProvider';

export function FaqSection() {
  const { openQuote } = useRipeyield();
  const [openFaq, setOpenFaq] = useState<string>('');

  return (
    <section id="faq" className="ry-section">
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="flex flex-col items-start gap-[32px] min-[810px]:gap-[40px] min-[1200px]:flex-row min-[1200px]:gap-[80px]">
          <Reveal
            delayMs={0}
            className="flex w-full shrink-0 flex-col items-start min-[1200px]:w-[400px]"
          >
            <div className="min-w-0 w-full text-left">
              <SectionKicker label="FAQs" className="mb-3" />
              <h2 className="font-display text-[34px] font-medium leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)] [text-wrap:balance] min-[810px]:text-[42px] min-[1200px]:text-[52px]">
                Questions
              </h2>
            </div>

            <p className="mt-5 w-full text-[16px] leading-[1.62] text-[var(--text-muted)] [text-wrap:pretty]">
              Direct answers on fixed pricing, build timelines, client ownership, and working
              together remotely.
            </p>

            <div className="mt-7">
              <KineticButton
                label="Get custom pricing"
                variant="secondary"
                onClick={() => openQuote('web-design-development')}
              />
            </div>
          </Reveal>

          <div className="flex w-full min-w-0 flex-1 flex-col gap-[10px]">
            {FAQS.map((item, index) => {
              const isOpen = openFaq === item.id;
              return (
                <Reveal key={item.id} delayMs={index * 25} className="w-full">
                  <div className="w-full overflow-clip rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors duration-200 hover:border-[var(--border-strong)]">
                    <h3 className="m-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-[24px] p-[20px_22px_20px_24px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-primary)]"
                      >
                        <span className="min-w-0 flex-1 font-display text-[17px] font-medium leading-[1.4] tracking-[-0.012em] text-[var(--text-primary)] min-[810px]:text-[18px]">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                            isOpen
                              ? 'bg-[var(--color-primary)] text-[var(--color-primary-fg)]'
                              : 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                          }`}
                        >
                          <Plus
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-45' : 'rotate-0'
                            }`}
                            strokeWidth={2}
                          />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.2,0,0,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-[24px] pb-[22px] pr-[24px] min-[810px]:pr-[64px] text-[15px] min-[810px]:text-[16px] leading-[1.62] text-[var(--text-secondary)] [text-wrap:pretty]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
