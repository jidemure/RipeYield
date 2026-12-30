import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BUSINESS } from '@/lib/ripeyield-data';
import { SiteShell } from '@/components/SiteShell';

export const metadata: Metadata = {
  title: 'Terms of Service & USD Pricing',
  description:
    'Review Ripeyield project scope, fixed-price USD payment terms, client account ownership, and demo project terms before starting your build.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return (
    <SiteShell>
      <article className="px-[20px] pb-[72px] min-[810px]:px-[32px] min-[1200px]:px-[70px]">
        <div className="mx-auto max-w-[860px]">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-[14px] font-medium text-[var(--text-muted)] hover:text-[var(--color-primary)] no-underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <div className="ry-tray">
            <div className="ry-tile p-[28px] sm:p-[44px] space-y-6">
              <div>
                <p className="text-[13px] font-medium text-[var(--color-primary)]">Legal</p>
                <h1 className="mt-1 font-display text-[34px] sm:text-[44px] font-medium leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)]">
                  Terms of Service
                </h1>
                <p className="mt-2 text-[14px] text-[var(--text-muted)]">
                  Effective: 2026 · {BUSINESS.name} (operated by {BUSINESS.owner}, {BUSINESS.location})
                </p>
              </div>

              <section className="space-y-2 border-t border-[var(--border-hairline)] pt-5">
                <h2 className="font-display text-[21px] font-medium text-[var(--text-primary)]">
                  1. Estimates &amp; project scope
                </h2>
                <p className="text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  Prices shown in our pricing cards and custom pricing builder are listed in{' '}
                  <strong>{BUSINESS.currency}</strong> as clear estimates. Final scope, timeline,
                  and deliverables are confirmed in writing before any work starts.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-[21px] font-medium text-[var(--text-primary)]">
                  2. Payment terms
                </h2>
                <p className="text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  {BUSINESS.paymentTerms}
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-[21px] font-medium text-[var(--text-primary)]">
                  3. Account &amp; work ownership
                </h2>
                <p className="text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  Once paid in full, you own your finished website, pages, custom assets, and
                  business accounts set up under your logins. Ad budgets, phone/text usage fees, and
                  third-party software subscriptions remain directly in your name and billed to you.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-[21px] font-medium text-[var(--text-primary)]">
                  4. Demo projects
                </h2>
                <p className="text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  Items labeled &ldquo;Demo project&rdquo; on this website are illustrative concepts
                  built to show layout, flow, and functionality. They do not represent guaranteed
                  revenue, call volume, or specific client results.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-[21px] font-medium text-[var(--text-primary)]">
                  5. Questions
                </h2>
                <p className="text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  Email{' '}
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="text-[var(--color-primary)] underline underline-offset-4"
                  >
                    {BUSINESS.email}
                  </a>{' '}
                  with any questions about these terms.
                </p>
              </section>
            </div>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
