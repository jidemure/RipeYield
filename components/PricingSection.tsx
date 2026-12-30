'use client';

import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { BUSINESS, SERVICES_DATA, type ServiceId } from '@/lib/ripeyield-data';
import { KineticButton } from './KineticButton';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { useRipeyield } from './ThemeAndLocaleProvider';

const PRICING_TABS: { id: ServiceId; label: string }[] = [
  { id: 'automation-workflows', label: 'Auto' },
  { id: 'web-app-development', label: 'App' },
  { id: 'landing-page-design', label: 'Page' },
  { id: 'sales-funnel-development', label: 'Sales' },
  { id: 'web-design-development', label: 'Web' },
];

export function PricingSection() {
  const { openQuote } = useRipeyield();
  const [selectedServiceId, setSelectedServiceId] =
    useState<ServiceId>('web-design-development');

  const selectedService =
    SERVICES_DATA.find((s) => s.id === selectedServiceId) ?? SERVICES_DATA[0];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (idx + delta + PRICING_TABS.length) % PRICING_TABS.length;
    setSelectedServiceId(PRICING_TABS[nextIdx].id);
  };

  return (
    <section id="pricing" className="ry-section">
      <div className="ry-section-inner">
        <SectionHeader
          title="Clear, fixed pricing"
          kicker="Pricing"
          kickerTone="primary"
          rightSlot={
            <div
              role="tablist"
              aria-label="Choose a service"
              className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-1 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-1.5"
            >
              {PRICING_TABS.map((tab, idx) => {
                const active = tab.id === selectedServiceId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`pricing-tab-${tab.id}`}
                    aria-selected={active}
                    aria-controls={`pricing-panel-${tab.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setSelectedServiceId(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`h-[40px] rounded-[10px] px-3.5 sm:px-5 text-[14.5px] sm:text-[15px] font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                      active
                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-fg)] shadow-xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="flex w-full flex-col items-center gap-[32px]">

          {/* 3-Column Tier Grid: Starter, Growth (highlighted, dark), Pro */}
          <Reveal delayMs={40} className="w-full">
            <div
              role="tabpanel"
              id={`pricing-panel-${selectedService.id}`}
              aria-labelledby={`pricing-tab-${selectedService.id}`}
              className="grid w-full grid-cols-1 items-stretch gap-[16px] lg:grid-cols-3"
            >
              {selectedService.tiers.map((tier) => {
                const isDark = Boolean(tier.highlighted);
                return (
                  <div
                    key={`${selectedService.id}-${tier.tier}`}
                    className={`flex min-h-[470px] w-full flex-col items-start rounded-[22px] p-[28px] min-[810px]:p-[34px] ${
                      isDark
                        ? 'bg-[var(--bg-dark-card)] text-[#F1F3EE] ring-1 ring-[var(--border-divider)] shadow-[var(--shadow-float)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-hairline)] shadow-[var(--shadow-nav)]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-3">
                      <h3 className="font-display text-[22px] font-medium leading-[1.25] tracking-[-0.02em]">
                        {tier.tier}
                      </h3>
                      {isDark ? (
                        <span className="font-script text-[19px] leading-[1.2] text-[var(--color-accent)]">
                          most picked
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-6 flex w-full flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <p className="font-display text-[44px] sm:text-[50px] font-medium leading-none tracking-[-0.045em] tabular-nums">
                        {tier.priceLabel}
                      </p>
                      <span
                        className={`text-[14px] font-medium ${
                          isDark ? 'text-[#A8B3AB]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        USD · {tier.delivery}
                      </span>
                    </div>

                    <p
                      className={`mt-4 min-h-[48px] w-full text-[15px] leading-[1.6] ${
                        isDark ? 'text-[#CDD4CE]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {tier.summary}
                    </p>

                    <div
                      aria-hidden="true"
                      className={`my-5 h-[1px] w-full ${
                        isDark ? 'bg-white/15' : 'bg-[var(--border-hairline)]'
                      }`}
                    />

                    <ul className="flex w-full flex-col gap-[11px] p-0 m-0 list-none">
                      {selectedService.comparisonFeatures.map((feat) => {
                        const key = tier.tier.toLowerCase() as 'starter' | 'growth' | 'pro';
                        const included = feat[key];
                        return (
                          <li
                            key={feat.label}
                            className={`flex items-start gap-2.5 text-[14.5px] leading-[1.45] ${
                              included
                                ? isDark
                                  ? 'text-[#F1F3EE]'
                                  : 'text-[var(--text-primary)]'
                                : isDark
                                ? 'text-[#8D9A91]'
                                : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {included ? (
                              <Check
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isDark ? 'text-[#5FBF8A]' : 'text-[var(--color-primary)]'
                                }`}
                                strokeWidth={2.4}
                                aria-hidden="true"
                              />
                            ) : (
                              <X
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  isDark ? 'text-[#8D9A91]' : 'text-[var(--text-muted)]'
                                }`}
                                strokeWidth={2.2}
                                aria-hidden="true"
                              />
                            )}
                            <span>
                              <span className="sr-only">
                                {included ? 'Included: ' : 'Not included: '}
                              </span>
                              {feat.label}
                            </span>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="min-h-[28px] flex-1" />

                    <KineticButton
                      label={isDark ? 'Get custom pricing' : 'Choose this service'}
                      variant={isDark ? 'accent' : 'secondary'}
                      fullWidth
                      onClick={() => openQuote(selectedService.id)}
                    />
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Custom pricing button + terms below cards */}
          <Reveal delayMs={80} className="w-full">
            <div className="ry-tile flex w-full flex-col items-start gap-5 p-[26px] sm:p-[32px] min-[810px]:flex-row min-[810px]:items-center min-[810px]:justify-between">
              <div className="max-w-[700px]">
                <h3 className="font-display text-[21px] sm:text-[23px] font-medium tracking-[-0.025em] text-[var(--text-primary)]">
                  Need only specific features?
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-[var(--text-secondary)] text-pretty">
                  {BUSINESS.paymentTerms}
                </p>
              </div>

              <div className="shrink-0">
                <KineticButton
                  label="Get custom pricing"
                  variant="primary"
                  onClick={() => openQuote(selectedService.id)}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
