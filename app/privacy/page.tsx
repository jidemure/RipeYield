import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BUSINESS } from '@/lib/ripeyield-data';
import { SiteShell } from '@/components/SiteShell';

export const metadata: Metadata = {
  title: 'Privacy Policy & Data Handling',
  description:
    'Read how Ripeyield collects, stores, and protects quote requests, contact messages, and optional call or text consent choices for US businesses.',
  alternates: {
    canonical: '/privacy',
  },
};

export default function PrivacyPolicyPage() {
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
                  Privacy Policy
                </h1>
                <p className="mt-2 text-[14px] text-[var(--text-muted)]">
                  Effective: 2026 · {BUSINESS.name} (operated by {BUSINESS.owner}, {BUSINESS.location})
                </p>
              </div>

              <section className="space-y-2 border-t border-[var(--border-hairline)] pt-5">
                <h2 className="font-display text-[21px] font-medium text-[var(--text-primary)]">
                  1. Information you share with us
                </h2>
                <p className="text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  When you submit a custom quote request or contact form, we collect the details you
                  type, such as your name, business name, email address, phone number, project
                  notes, selected services, and your optional automated call/text consent choice
                  along with the time it was recorded.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-[21px] font-medium text-[var(--text-primary)]">
                  2. How we use that information
                </h2>
                <p className="text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  We use your information only to prepare and send your itemized estimate, answer
                  your questions, and follow up about your requested project. We never sell or rent
                  your personal details to third parties.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-[21px] font-medium text-[var(--text-primary)]">
                  3. Automated calls &amp; text messages
                </h2>
                <p className="text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  Automated or AI-voice calls and texts are strictly optional and happen only if you
                  explicitly check the unticked consent box on the quote form. Consent is not
                  required to buy. You can reply <strong>STOP</strong> to opt out of texts at any
                  time.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-[21px] font-medium text-[var(--text-primary)]">
                  4. Storage &amp; security
                </h2>
                <p className="text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  Quote requests and contact messages are stored in a protected Supabase database
                  with Row Level Security enabled. Only authorized Ripeyield owner accounts can view
                  or manage submissions inside the private owner dashboard.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-display text-[21px] font-medium text-[var(--text-primary)]">
                  5. Deleting your data &amp; contact
                </h2>
                <p className="text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                  To ask what we hold about you or request deletion of your quote or message record,
                  email{' '}
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="text-[var(--color-primary)] underline underline-offset-4"
                  >
                    {BUSINESS.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
