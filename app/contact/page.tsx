import type { Metadata } from 'next';
import { BUSINESS } from '@/lib/ripeyield-data';
import { ContactFormSection } from '@/components/ContactFormSection';
import { SiteShell } from '@/components/SiteShell';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, buildBreadcrumbSchema, getSiteUrl } from '@/lib/seo';

const CONTACT_TITLE = 'Contact Joel Oris for a Project Quote';
const CONTACT_DESCRIPTION =
  'Contact Joel Oris at Ripeyield for fixed-price websites, landing pages, funnels, web apps, or workflow automation. Request your custom quote today.';

export const metadata: Metadata = {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    type: 'website',
    url: '/contact',
    siteName: BUSINESS.name,
    title: `${CONTACT_TITLE} | ${BUSINESS.name}`,
    description: CONTACT_DESCRIPTION,
    images: [
      {
        url: '/images/founder.jpg',
        alt: `Contact ${BUSINESS.owner} at ${BUSINESS.name}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CONTACT_TITLE} | ${BUSINESS.name}`,
    description: CONTACT_DESCRIPTION,
    images: ['/images/founder.jpg'],
  },
};

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact ${BUSINESS.name}`,
    description: CONTACT_DESCRIPTION,
    url: absoluteUrl('/contact'),
    mainEntity: { '@id': `${getSiteUrl()}/#business` },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <SiteShell>
      <JsonLd data={contactSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="px-[20px] pb-[72px] min-[810px]:px-[32px] min-[1200px]:px-[70px]">
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-10 max-w-[680px]">
            <p className="mb-2 text-[13px] font-medium text-[var(--color-primary)]">Contact</p>
            <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-medium leading-[1.05] tracking-[-0.04em] text-[var(--text-primary)]">
              Get in touch
            </h1>
            <p className="mt-3 text-[17px] leading-[1.6] text-[var(--text-secondary)]">
              Have a quick question before requesting custom pricing? Send a note to Joel directly.
            </p>
          </div>

          <ContactFormSection />
        </div>
      </section>
    </SiteShell>
  );
}
