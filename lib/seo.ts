import { BUSINESS, SERVICES_DATA, type ServiceId } from './ripeyield-data';

const DEFAULT_SITE_URL = 'https://ripeyield.com';

export function getSiteUrl(): string {
  const raw = process.env.APP_URL || process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL;
  return raw.trim().replace(/\/+$/, '');
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === '/') {
    return base;
  }
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function parseUsdAmount(priceLabel: string): number {
  const digits = priceLabel.replace(/[^0-9.]/g, '');
  const value = Number.parseFloat(digits);
  return Number.isFinite(value) ? value : 0;
}

export function clampMetaDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) {
    return clean;
  }
  const sliced = clean.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > 90 ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.replace(/[.,;:\-–—]+$/, '')}.`;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildGlobalGraphSchema() {
  const siteUrl = getSiteUrl();
  const businessId = `${siteUrl}/#business`;
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': businessId,
        name: BUSINESS.name,
        url: siteUrl,
        image: absoluteUrl('/images/venture.jpg'),
        email: BUSINESS.email,
        description:
          'Ripeyield builds fixed-price websites, landing pages, sales funnels, web apps, and workflow automations for US home service businesses.',
        priceRange: '$800–$20,000+',
        currenciesAccepted: BUSINESS.currency,
        areaServed: {
          '@type': 'Country',
          name: 'United States',
        },
        founder: { '@id': personId },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: BUSINESS.email,
            areaServed: 'US',
            availableLanguage: ['English'],
          },
        ],
        knowsAbout: [
          'Fixed-price contractor website design',
          'Home service web design',
          'HVAC, plumbing, and roofing websites',
          'Google Ads landing page design for contractors',
          'Sales funnels for home service businesses',
          'Missed-call text-back setup for contractors',
          'AI receptionist for home services',
          'Workflow automation for contractors',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${BUSINESS.name} Services`,
          itemListElement: SERVICES_DATA.map((service) => ({
            '@type': 'Offer',
            name: service.name,
            description: service.summary,
            url: absoluteUrl(`/services/${service.slug}`),
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: parseUsdAmount(service.startingPrice),
              priceCurrency: BUSINESS.currency,
            },
            itemOffered: {
              '@type': 'Service',
              name: service.name,
              description: service.summary,
              url: absoluteUrl(`/services/${service.slug}`),
              serviceType: service.name,
            },
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: BUSINESS.owner,
        jobTitle: 'Founder, Web Designer & Automation Developer',
        email: BUSINESS.email,
        image: absoluteUrl('/images/founder.jpg'),
        url: siteUrl,
        worksFor: { '@id': businessId },
        knowsAbout: [
          'Web Design & Development',
          'Landing Page Design',
          'Sales Funnel Development',
          'Web App Development',
          'Home Service Automation',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: BUSINESS.name,
        url: siteUrl,
        inLanguage: 'en-US',
        description:
          'Fixed-price websites, landing pages, sales funnels, web apps, and workflow automations for US home service businesses.',
        publisher: { '@id': businessId },
      },
    ],
  };
}

export const SERVICE_SEO_META: Record<ServiceId, { title: string; description: string }> = {
  'web-design-development': {
    title: 'Contractor Website Design (Fixed Price USD)',
    description:
      'Fixed-price contractor websites for HVAC, plumbing, and roofing crews from $2,500 USD. Built for calls, local SEO, and booking in 2-6 weeks. Get a quote.',
  },
  'landing-page-design': {
    title: 'Google Ads Landing Pages for Home Services',
    description:
      'Single-offer landing page design for contractors running Google Ads, from $800 USD. Mobile quote forms and tracking in 3-14 days. Request pricing.',
  },
  'sales-funnel-development': {
    title: 'Contractor Sales Funnels & Booking Flows',
    description:
      'Opt-in, booking, and email/text follow-up funnels for home service businesses from $2,000 USD. Turn estimates into booked jobs. Get custom pricing.',
  },
  'web-app-development': {
    title: 'AI Receptionist & Web Apps for Contractors',
    description:
      'Custom web apps for home service crews from $6,500 USD: AI receptionist call assistants, missed-call text-back, booking, CRM, and portals. Request a quote.',
  },
  'automation-workflows': {
    title: 'Missed-Call Text-Back & Contractor Automation',
    description:
      'One-time workflow automation setup from $1,000 USD: missed-call text-back, reminders, review requests, and CRM updates for contractors. Cut admin hours.',
  },
};

export const BLOG_SEO_TITLES: Record<string, string> = {
  'why-missed-calls-cost-home-service-jobs': 'Why Missed Calls Cost Home Service Jobs',
  'what-every-home-service-homepage-needs': 'What a Home Service Homepage Needs',
  'stop-sending-ad-clicks-to-your-homepage': 'Why Ads Need a Dedicated Landing Page',
  'five-automations-that-save-hours-of-admin': '4 Automations That Save Admin Time',
};
