'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { SERVICES_DATA } from '@/lib/ripeyield-data';
import { KineticButton } from './KineticButton';
import { RipeyieldLogo } from './RipeyieldLogo';
import { useRipeyield } from './ThemeAndLocaleProvider';

export function Navbar() {
  const { theme, toggleTheme, openQuote } = useRipeyield();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const primaryLinks = [
    { href: '/#about', label: 'About' },
    { href: '/#projects', label: 'Projects' },
    { href: '/#pricing', label: 'Pricing' },
    { href: '/#faq', label: 'FAQs' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-4 min-[810px]:px-8 min-[1200px]:px-[70px] pt-3 sm:pt-4 pointer-events-none flex justify-center">
        <div className="pointer-events-auto flex items-center justify-between w-full max-w-[1300px] h-[62px] rounded-[16px] backdrop-blur-[16px] bg-[var(--nav-glass)] border border-[var(--border-hairline)] pl-4 sm:pl-[20px] pr-[8px] shadow-[var(--shadow-nav)] transition-colors duration-200">
          <div className="flex items-center justify-start shrink-0 lg:w-[190px]">
            <Link
              href="/"
              aria-label="Ripeyield home"
              className="flex items-center cursor-pointer no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-[8px]"
            >
              <RipeyieldLogo />
            </Link>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-center gap-[24px] shrink-0"
          >
            <Link
              href="/#about"
              className="ry-nav-link text-[15px] font-medium tracking-[-0.005em] leading-[1.2] text-[var(--text-primary)]"
            >
              <span>About</span>
              <span className="ry-nav-underline-clip" aria-hidden="true">
                <span className="ry-nav-underline" />
              </span>
            </Link>

            <div ref={servicesRef} className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((open) => !open)}
                className="flex items-center gap-[4px] py-[8px] text-[15px] font-medium tracking-[-0.005em] leading-[1.2] text-[var(--text-primary)] cursor-pointer select-none whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-[6px]"
              >
                <span>Services</span>
                <span
                  aria-hidden="true"
                  className={`ry-chevron-mask transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {servicesOpen ? (
                <div
                  role="menu"
                  aria-label="Services menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-64 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1.5 shadow-[var(--shadow-float)]"
                >
                  {SERVICES_DATA.map((service) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.slug}`}
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                      className="flex items-center justify-between gap-2 rounded-[9px] px-3 py-2 text-[14px] font-medium text-[var(--text-secondary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                    >
                      <span>{service.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden="true" />
                    </Link>
                  ))}
                  <div className="my-1 border-t border-[var(--border-hairline)]" />
                  <Link
                    href="/#services"
                    role="menuitem"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center justify-between rounded-[9px] px-3 py-2 text-[13px] font-medium text-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <span>See all services</span>
                  </Link>
                </div>
              ) : null}
            </div>

            {primaryLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="ry-nav-link text-[15px] font-medium tracking-[-0.005em] leading-[1.2] text-[var(--text-primary)]"
              >
                <span>{link.label}</span>
                <span className="ry-nav-underline-clip" aria-hidden="true">
                  <span className="ry-nav-underline" />
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-[6px] shrink-0 lg:min-w-[190px]">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'dark'}
              className="flex h-[40px] w-[40px] items-center justify-center rounded-[10px] border border-[var(--border-hairline)] bg-transparent text-[var(--text-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)] transition-colors duration-200 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Moon className="h-[17px] w-[17px]" strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>

            <div className="hidden sm:inline-flex shrink-0">
              <KineticButton
                label="Get custom pricing"
                variant="primary"
                size="sm"
                onClick={() => openQuote('web-design-development')}
              />
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="inline-flex lg:hidden h-[40px] items-center gap-1.5 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-[14px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              <span>Menu</span>
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-canvas)] p-6 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="no-underline rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              <RipeyieldLogo />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-[14px] font-medium text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-2 my-8" aria-label="Mobile navigation">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-[28px] font-medium tracking-[-0.03em] text-[var(--text-primary)] hover:text-[var(--color-primary)] transition-colors py-1 rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-[var(--border-hairline)]">
              <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[var(--text-muted)] mb-2">
                Services
              </p>
              <div className="flex flex-col gap-1.5">
                {SERVICES_DATA.map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="text-[16px] text-[var(--text-secondary)] hover:text-[var(--color-primary)] py-1 rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className="border-t border-[var(--border-hairline)] pt-5">
            <KineticButton
              label="Get custom pricing"
              variant="primary"
              fullWidth
              onClick={() => {
                setMenuOpen(false);
                openQuote('web-design-development');
              }}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
