'use client';

import React from 'react';
import Link from 'next/link';
import { BUSINESS, SERVICES_DATA } from '@/lib/ripeyield-data';
import { BackToTop } from './BackToTop';
import { KineticButton } from './KineticButton';
import { RipeyieldLogo } from './RipeyieldLogo';
import { useRipeyield } from './ThemeAndLocaleProvider';

function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="group relative inline-flex flex-col items-start py-[7px] text-[15px] font-medium leading-[1.2] tracking-[-0.005em] text-[var(--text-primary)] no-underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-[4px]"
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[3px] h-[1px] overflow-clip"
      >
        <span className="block h-full w-full -translate-x-full bg-[var(--color-primary)] transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0" />
      </span>
    </Link>
  );
}

export function SiteFooter() {
  const { openQuote } = useRipeyield();

  return (
    <>
      <footer className="relative w-full overflow-x-clip bg-[var(--bg-canvas)] px-[20px] pt-[24px] min-[810px]:px-[32px] min-[1200px]:px-[70px]">
        <div className="mx-auto flex w-full max-w-[1300px] flex-col items-start">
          <div className="flex w-full flex-col items-start justify-between gap-6 border-t border-[var(--border-hairline)] py-[56px] min-[810px]:flex-row min-[810px]:items-center">
            <div>
              <h2 className="font-display text-[30px] sm:text-[38px] font-medium leading-[1.08] tracking-[-0.04em] text-[var(--text-primary)]">
                Ready for more calls and booked jobs?
              </h2>
              <p className="mt-2.5 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--text-secondary)] text-pretty">
                Price out your website, landing page, or automation in minutes, or email Joel
                directly at{' '}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--color-primary)] rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  {BUSINESS.email}
                </a>
                .
              </p>
            </div>
            <KineticButton
              label="Get custom pricing"
              variant="primary"
              onClick={() => openQuote('web-design-development')}
            />
          </div>

          <div className="flex w-full flex-col items-start gap-[36px] border-t border-[var(--border-hairline)] pt-[48px] pb-[48px] min-[1200px]:flex-row min-[1200px]:gap-[80px]">
            <div className="flex w-full shrink-0 flex-col items-start gap-[16px] min-[1200px]:w-[360px]">
              <Link
                href="/"
                aria-label="Ripeyield home"
                className="no-underline rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                <RipeyieldLogo />
              </Link>
              <p className="m-0 max-w-[330px] text-[15px] leading-[1.6] text-[var(--text-secondary)] text-pretty">
                Fixed-price websites, funnels, and missed-call automation built remotely by{' '}
                {BUSINESS.owner} for US home service businesses.
              </p>
            </div>

            <div className="grid w-full grid-cols-2 gap-[32px] min-[810px]:grid-cols-3 min-[1200px]:min-w-0 min-[1200px]:flex-1">
              <div className="flex flex-col items-start gap-[2px]">
                <h3 className="m-0 mb-[8px] text-[14px] font-medium text-[var(--text-muted)]">
                  Services
                </h3>
                {SERVICES_DATA.map((service) => (
                  <FooterLink
                    key={service.id}
                    label={service.name}
                    href={`/services/${service.slug}`}
                  />
                ))}
              </div>

              <div className="flex flex-col items-start gap-[2px]">
                <h3 className="m-0 mb-[8px] text-[14px] font-medium text-[var(--text-muted)]">
                  Explore
                </h3>
                <FooterLink label="About" href="/#about" />
                <FooterLink label="Projects" href="/#projects" />
                <FooterLink label="Pricing" href="/#pricing" />
                <FooterLink label="FAQs" href="/#faq" />
                <FooterLink label="Blog" href="/blog" />
              </div>

              <div className="col-span-2 flex flex-col items-start gap-[6px] min-[810px]:col-span-1">
                <h3 className="m-0 mb-[8px] text-[14px] font-medium text-[var(--text-muted)]">
                  Contact
                </h3>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="py-[4px] text-[15px] font-medium text-[var(--text-primary)] hover:text-[var(--color-primary)] underline decoration-[var(--border-strong)] underline-offset-4 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                  {BUSINESS.email}
                </a>
                <p className="m-0 text-[15px] text-[var(--text-secondary)] whitespace-nowrap">
                  WhatsApp: {BUSINESS.whatsappDisplay}
                </p>
                <p className="m-0 text-[15px] text-[var(--text-muted)]">
                  Location: {BUSINESS.location}
                </p>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-[12px] border-t border-[var(--border-hairline)] pt-[22px] pb-[44px] min-[810px]:flex-row min-[810px]:items-center min-[810px]:justify-between">
            <p className="m-0 text-[14px] text-[var(--text-muted)]">
              © 2026 {BUSINESS.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[var(--text-muted)]">
              <Link
                href="/privacy"
                className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--color-primary)] rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--color-primary)] rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                Terms of Service
              </Link>
              <Link
                href="/admin"
                className="underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--color-primary)] rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                Owner inbox
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}
