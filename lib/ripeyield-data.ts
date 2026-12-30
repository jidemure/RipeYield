export type ServiceId =
  | 'web-design-development'
  | 'landing-page-design'
  | 'sales-funnel-development'
  | 'web-app-development'
  | 'automation-workflows';

export interface PricingCardTier {
  tier: 'Starter' | 'Growth' | 'Pro';
  priceLabel: string;
  delivery: string;
  includesPreviousNote?: string;
  summary: string;
  features: string[];
  highlighted?: boolean;
}

export interface TierFeatureComparison {
  label: string;
  starter: boolean;
  growth: boolean;
  pro: boolean;
}

export interface QuoteTypeOption {
  id: string;
  label: string;
  description: string;
  recommendedFeatureIds?: string[];
}

export interface QuoteFeatureOption {
  id: string;
  label: string;
  price: number;
  required?: boolean;
  requiresFeatureId?: string;
  note?: string;
}

export interface WebAppSolution {
  id: string;
  title: string;
  benefit: string;
}

export interface ServiceDefinition {
  id: ServiceId;
  slug: ServiceId;
  number: string;
  name: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  startingPrice: string;
  typicalTimeline: string;
  whoItIsFor: string;
  deliverables: string[];
  tiers: [PricingCardTier, PricingCardTier, PricingCardTier];
  comparisonFeatures: TierFeatureComparison[];
  quoteTypes: QuoteTypeOption[];
  quoteFeatures: QuoteFeatureOption[];
}

export interface DemoProject {
  id: string;
  slug: string;
  title: string;
  badge: 'Demo project';
  category: 'Website' | 'Landing Page' | 'Funnel' | 'Web App' | 'Automation';
  serviceId: ServiceId;
  tradeExample: string;
  summary: string;
  goal: string;
  whatItIncludes: string[];
  image: string;
  isTypographic?: boolean;
  typographicSubtitle?: string;
  year: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  body: string[];
  takeaways: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  metric: string;
  quote: string;
  avatar: string;
  portrait: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStepEntry {
  step: string;
  title: string;
  summary: string;
  output: string;
}

export const BUSINESS = {
  name: 'Ripeyield',
  owner: 'Joel Oris',
  location: 'Remote',
  email: 'me@ripeyield.com',
  whatsappDisplay: 'Coming soon',
  currency: 'USD',
  audienceLine: 'Built for US home service businesses',
  paymentTerms:
    '50% upfront and 50% before launch; web apps paid by milestone. Ad spend, call and text usage, and software subscriptions are billed to the client.',
  consentLabel:
    'I agree to receive an automated or AI-voice call and texts from Ripeyield about my quote at this number. Consent is not required to buy. Reply STOP to opt out of texts.',
};

export const WEB_APP_SOLUTIONS: WebAppSolution[] = [
  {
    id: 'after-hours-ai-call-assistant',
    title: 'After-hours AI call assistant',
    benefit: 'Answers calls after 5 PM and on weekends, qualifies the job, and books it instead of losing it to voicemail.',
  },
  {
    id: 'instant-quote-callback',
    title: 'Instant quote callback',
    benefit: 'Calls new form leads back within a minute so you reach homeowners while they are still comparing pros.',
  },
  {
    id: 'missed-call-text-back',
    title: 'Missed-call text-back',
    benefit: 'Texts callers back right away whenever your crew is on a job so fewer leads call the next company on Google.',
  },
  {
    id: 'ai-chat-and-text-replies',
    title: 'AI chat and text replies',
    benefit: 'Answers common service, pricing-range, and service-area questions around the clock without tying up your phone.',
  },
  {
    id: 'booking-and-reminders',
    title: 'Booking and reminders',
    benefit: 'Lets homeowners pick an open time slot and sends automatic appointment reminders to cut down on no-shows.',
  },
  {
    id: 'crm-and-lead-pipeline',
    title: 'CRM and lead pipeline',
    benefit: 'Keeps every call, text, estimate, and follow-up in one simple board so no quote slips through the cracks.',
  },
  {
    id: 'review-requests',
    title: 'Review requests',
    benefit: 'Automatically texts happy customers after a finished job to help you win more local trust and calls.',
  },
  {
    id: 'estimates-invoices-text-to-pay',
    title: 'Estimates, invoices and text-to-pay',
    benefit: 'Sends clean estimates and pay-by-text links from one place so you get paid faster with less paperwork.',
  },
  {
    id: 'customer-reactivation',
    title: 'Customer reactivation',
    benefit: 'Reaches out to past customers for seasonal tune-ups, inspections, and repeat jobs without manual dialing.',
  },
];

export const SERVICES_DATA: ServiceDefinition[] = [
  {
    id: 'web-design-development',
    slug: 'web-design-development',
    number: '01',
    name: 'Web Design & Development',
    shortTitle: 'Websites',
    tagline: 'Clear, fast websites built to turn local visits into phone calls.',
    summary:
      'Custom home service websites designed for mobile callers, local search, and easy online booking.',
    description:
      'Most homeowners look you up on their phone before calling. I design and build straightforward websites that explain what you do, show where you work, and make it easy to request a quote or book a job in seconds.',
    startingPrice: '$2,500',
    typicalTimeline: '2–6 weeks',
    whoItIsFor:
      'Plumbers, HVAC companies, roofers, electricians, landscapers, cleaners, and remodelers replacing a slow or outdated contractor website.',
    deliverables: [
      'Mobile-first page layouts built for homeowners on the go',
      'Clear service pages and contact forms routed straight to your inbox',
      'Basic on-page SEO structure and clean URLs',
      'Optional booking, CRM connection, blog, payments, and quote callback',
    ],
    tiers: [
      {
        tier: 'Starter',
        priceLabel: '$2,500',
        delivery: '2 weeks',
        summary: 'A clean, trustworthy website that helps homeowners call or message you fast.',
        features: ['Up to 5 pages', 'Mobile design', 'Contact form', 'Basic SEO'],
      },
      {
        tier: 'Growth',
        priceLabel: '$4,500',
        delivery: '3–4 weeks',
        includesPreviousNote: 'Everything in Starter, plus:',
        summary: 'Built for growing crews that want steady booked jobs and less back-and-forth.',
        features: ['Up to 10 pages', 'Copywriting', 'Online booking', 'CRM', 'Blog'],
        highlighted: true,
      },
      {
        tier: 'Pro',
        priceLabel: '$7,500',
        delivery: '5–6 weeks',
        includesPreviousNote: 'Everything in Growth, plus:',
        summary: 'Full multi-area site with online payments and instant quote callback wired in.',
        features: ['Up to 20 pages', 'Service-area pages', 'Payments', 'Quote callback'],
      },
    ],
    comparisonFeatures: [
      { label: 'Up to 5 custom pages', starter: true, growth: true, pro: true },
      { label: 'Mobile-friendly design', starter: true, growth: true, pro: true },
      { label: 'Contact & quote form', starter: true, growth: true, pro: true },
      { label: 'Basic local SEO setup', starter: true, growth: true, pro: true },
      { label: 'Up to 10 pages total', starter: false, growth: true, pro: true },
      { label: 'Plain-English copywriting', starter: false, growth: true, pro: true },
      { label: 'Online booking setup', starter: false, growth: true, pro: true },
      { label: 'CRM connection & blog', starter: false, growth: true, pro: true },
      { label: 'Up to 20 pages & service-area pages', starter: false, growth: false, pro: true },
      { label: 'Online payments & quote callback', starter: false, growth: false, pro: true },
    ],
    quoteTypes: [
      {
        id: 'service-business-site',
        label: 'Service business site',
        description: 'Classic site explaining your trade, coverage area, and contact form.',
        recommendedFeatureIds: ['wd-5-pages', 'wd-mobile', 'wd-contact-form', 'wd-basic-seo'],
      },
      {
        id: 'booking-site',
        label: 'Booking site',
        description: 'Website where homeowners pick an estimate or service slot right away.',
        recommendedFeatureIds: ['wd-5-pages', 'wd-mobile', 'wd-booking'],
      },
      {
        id: 'multi-location-site',
        label: 'Multi-location site',
        description: 'Built for crews serving several nearby cities or towns.',
        recommendedFeatureIds: ['wd-5-pages', 'wd-5-more-pages', 'wd-service-areas'],
      },
      {
        id: 'online-store',
        label: 'Online store',
        description: 'Sell service plans, deposits, gift cards, or home care packages online.',
        recommendedFeatureIds: ['wd-5-pages', 'wd-mobile', 'wd-payments'],
      },
    ],
    quoteFeatures: [
      { id: 'wd-5-pages', label: 'Up to 5 pages', price: 2200 },
      { id: 'wd-mobile', label: 'Mobile design', price: 900 },
      { id: 'wd-contact-form', label: 'Contact form', price: 475 },
      { id: 'wd-basic-seo', label: 'Basic SEO', price: 800 },
      {
        id: 'wd-5-more-pages',
        label: '5 more pages',
        price: 1200,
        requiresFeatureId: 'wd-5-pages',
        note: 'Requires "Up to 5 pages"',
      },
      { id: 'wd-copywriting', label: 'Copywriting', price: 800 },
      { id: 'wd-booking', label: 'Booking', price: 500 },
      { id: 'wd-crm', label: 'CRM', price: 600 },
      { id: 'wd-blog', label: 'Blog', price: 400 },
      {
        id: 'wd-10-more-pages',
        label: '10 more pages',
        price: 1800,
        requiresFeatureId: 'wd-5-more-pages',
        note: 'Requires "5 more pages"',
      },
      { id: 'wd-service-areas', label: 'Service-area pages', price: 1200 },
      { id: 'wd-payments', label: 'Payments', price: 1250 },
      { id: 'wd-quote-callback', label: 'Quote callback', price: 1000 },
    ],
  },
  {
    id: 'landing-page-design',
    slug: 'landing-page-design',
    number: '02',
    name: 'Landing Page Design',
    shortTitle: 'Landing Pages',
    tagline: 'Focused single pages built for ads, seasonal offers, and quote requests.',
    summary:
      'One focused page that cuts distractions and gets more visitors to fill out your estimate form or call.',
    description:
      'Sending paid ad clicks to a crowded homepage wastes money. I build single-purpose landing pages tied to one service or seasonal offer, with clean forms, tracking, and optional instant follow-up.',
    startingPrice: '$800',
    typicalTimeline: '3–14 days',
    whoItIsFor:
      'Home service businesses running Google Ads, Local Services promos, or direct mail campaigns that need a focused contractor landing page for high-value jobs.',
    deliverables: [
      'One focused, mobile-ready landing page',
      'Lead capture form connected to your email or CRM',
      'Conversion tracking setup for clicks and submissions',
      'Optional copywriting, booking calendar, text reply, and A/B testing',
    ],
    tiers: [
      {
        tier: 'Starter',
        priceLabel: '$800',
        delivery: '3–5 days',
        summary: 'Fast single page ready for ads or a direct campaign link.',
        features: ['One page', 'Lead form', 'Tracking'],
      },
      {
        tier: 'Growth',
        priceLabel: '$1,400',
        delivery: '5–7 days',
        includesPreviousNote: 'Everything in Starter, plus:',
        summary: 'Stronger offer copy with instant booking and automated text reply.',
        features: ['Copywriting', 'Booking calendar', 'Instant text reply'],
        highlighted: true,
      },
      {
        tier: 'Pro',
        priceLabel: '$2,500',
        delivery: '1–2 weeks',
        includesPreviousNote: 'Everything in Growth, plus:',
        summary: 'Test two versions side-by-side with full CRM follow-up and call tracking.',
        features: ['A/B test version', 'CRM follow-up', 'Call tracking'],
      },
    ],
    comparisonFeatures: [
      { label: 'Custom single-offer page', starter: true, growth: true, pro: true },
      { label: 'Lead capture form', starter: true, growth: true, pro: true },
      { label: 'Conversion tracking setup', starter: true, growth: true, pro: true },
      { label: 'Offer copywriting', starter: false, growth: true, pro: true },
      { label: 'Booking calendar embed', starter: false, growth: true, pro: true },
      { label: 'Instant text reply', starter: false, growth: true, pro: true },
      { label: 'A/B test version', starter: false, growth: false, pro: true },
      { label: 'CRM follow-up & call tracking', starter: false, growth: false, pro: true },
    ],
    quoteTypes: [
      {
        id: 'lead-capture',
        label: 'Lead capture',
        description: 'Collect homeowner details and send them straight to your team.',
      },
      {
        id: 'quote-request',
        label: 'Quote request',
        description: 'Focused page built around fast estimate submissions.',
      },
      {
        id: 'seasonal-offer',
        label: 'Seasonal offer',
        description: 'Promote tune-ups, spring cleanups, roof checks, or limited specials.',
      },
    ],
    quoteFeatures: [
      { id: 'lp-one-page', label: 'One page', price: 900, required: true },
      { id: 'lp-lead-form', label: 'Lead form', price: 300 },
      { id: 'lp-tracking', label: 'Tracking', price: 200 },
      { id: 'lp-copywriting', label: 'Copywriting', price: 450 },
      { id: 'lp-booking-calendar', label: 'Booking calendar', price: 350 },
      { id: 'lp-instant-text-reply', label: 'Instant text reply', price: 250 },
      { id: 'lp-ab-test', label: 'A/B test version', price: 825 },
      { id: 'lp-crm-followup', label: 'CRM follow-up', price: 600 },
      { id: 'lp-call-tracking', label: 'Call tracking', price: 500 },
    ],
  },
  {
    id: 'sales-funnel-development',
    slug: 'sales-funnel-development',
    number: '03',
    name: 'Sales Funnel Development',
    shortTitle: 'Sales Funnels',
    tagline: 'Step-by-step lead flows that follow up automatically until the job is booked.',
    summary:
      'Connected opt-in, thank-you, booking, and follow-up flows that keep every estimate request moving.',
    description:
      'Most leads do not book on the first tap. I build structured sales funnels that capture contact details, offer an easy booking step, and follow up by email and text so fewer estimates go cold.',
    startingPrice: '$2,000',
    typicalTimeline: '1–4 weeks',
    whoItIsFor:
      'Teams selling larger jobs like roof replacements, HVAC installs, remodeling, fencing, or recurring maintenance plans.',
    deliverables: [
      'Opt-in and thank-you pages wired into your CRM',
      'Optional calendar booking step and automated reminders',
      'Email and text follow-up sequences',
      'Optional upsell, payment collection, reactivation, and reporting',
    ],
    tiers: [
      {
        tier: 'Starter',
        priceLabel: '$2,000',
        delivery: '1 week',
        summary: 'Clean capture funnel that gets leads organized in your CRM.',
        features: ['Opt-in and thank-you pages', 'CRM capture'],
      },
      {
        tier: 'Growth',
        priceLabel: '$3,800',
        delivery: '2 weeks',
        includesPreviousNote: 'Everything in Starter, plus:',
        summary: 'Turn inquiries into scheduled appointments with automated follow-up.',
        features: ['Booking step', 'Email and text follow-up'],
        highlighted: true,
      },
      {
        tier: 'Pro',
        priceLabel: '$6,000',
        delivery: '3–4 weeks',
        includesPreviousNote: 'Everything in Growth, plus:',
        summary: 'Complete funnel with upsells, deposits, lead reactivation, and reporting.',
        features: ['Upsell', 'Payments', 'Lead reactivation', 'Reporting'],
      },
    ],
    comparisonFeatures: [
      { label: 'Opt-in & thank-you pages', starter: true, growth: true, pro: true },
      { label: 'CRM lead capture', starter: true, growth: true, pro: true },
      { label: 'Online booking step', starter: false, growth: true, pro: true },
      { label: 'Email follow-up sequence', starter: false, growth: true, pro: true },
      { label: 'Text follow-up sequence', starter: false, growth: true, pro: true },
      { label: 'Upsell offer step', starter: false, growth: false, pro: true },
      { label: 'Online payment checkout', starter: false, growth: false, pro: true },
      { label: 'Lead reactivation & reporting', starter: false, growth: false, pro: true },
    ],
    quoteTypes: [
      {
        id: 'free-estimate',
        label: 'Free estimate',
        description: 'Capture quote requests and follow up until an estimate is scheduled.',
      },
      {
        id: 'booking-funnel',
        label: 'Booking',
        description: 'Walk callers from offer straight onto your job calendar.',
      },
      {
        id: 'paid-offer',
        label: 'Paid offer',
        description: 'Collect deposits or paid inspections upfront inside the funnel.',
      },
    ],
    quoteFeatures: [
      { id: 'sf-pages', label: 'Opt-in and thank-you pages', price: 2300, required: true },
      { id: 'sf-crm-capture', label: 'CRM capture', price: 1200 },
      { id: 'sf-booking-step', label: 'Booking step', price: 1350 },
      { id: 'sf-email-text', label: 'Email and text follow-up', price: 1800 },
      { id: 'sf-upsell', label: 'Upsell', price: 1000 },
      { id: 'sf-payments', label: 'Payments', price: 900 },
      { id: 'sf-reactivation', label: 'Lead reactivation', price: 1100 },
      { id: 'sf-reporting', label: 'Reporting', price: 850 },
    ],
  },
  {
    id: 'web-app-development',
    slug: 'web-app-development',
    number: '04',
    name: 'Web App Development',
    shortTitle: 'Web Apps',
    tagline: 'Custom tools that answer calls, chase quotes, and cut daily office admin.',
    summary:
      'Custom software built around how your crew works, from AI receptionist call assistants to missed-call text-back and customer portals.',
    description:
      'When spreadsheets, voicemails, and scattered texts slow your crew down, a custom web app brings everything into one place. Start with one tool like missed-call text-back or an after-hours AI call assistant, or build a full multi-user portal paid by milestone.',
    startingPrice: '$6,500',
    typicalTimeline: '3–14 weeks',
    whoItIsFor:
      'Established 2-to-10 person home service companies ready to stop missing calls and cut hours of manual office work.',
    deliverables: [
      'Core application architecture and secure user access',
      'One or more purpose-built home service solutions',
      'Optional AI voice, SMS, payments, and team dashboards',
      'Milestone-based delivery with hands-on walkthroughs',
    ],
    tiers: [
      {
        tier: 'Starter',
        priceLabel: '$6,500',
        delivery: '3–4 weeks',
        summary: 'Launch one high-impact tool without rebuilding your whole office.',
        features: ['One solution, such as missed-call text-back or quote callback'],
      },
      {
        tier: 'Growth',
        priceLabel: '$12,000',
        delivery: '5–8 weeks',
        includesPreviousNote: 'Everything in Starter, plus:',
        summary: 'Capture after-hours calls, book jobs, and track every open lead.',
        features: ['AI after-hours call assistant', 'Booking', 'CRM pipeline'],
        highlighted: true,
      },
      {
        tier: 'Pro',
        priceLabel: '$20,000+',
        delivery: '9–14 weeks',
        includesPreviousNote: 'Everything in Growth, plus:',
        summary: 'Full custom platform for crews, customers, billing, and job reporting.',
        features: ['Custom multi-user portal', 'Payments', 'Dashboards'],
      },
    ],
    comparisonFeatures: [
      { label: 'Core web app setup', starter: true, growth: true, pro: true },
      { label: 'Missed-call text-back or quote callback', starter: true, growth: true, pro: true },
      { label: 'AI after-hours call assistant', starter: false, growth: true, pro: true },
      { label: 'Online booking & reminders', starter: false, growth: true, pro: true },
      { label: 'CRM & lead pipeline', starter: false, growth: true, pro: true },
      { label: 'Custom multi-user portal', starter: false, growth: false, pro: true },
      { label: 'Estimates, invoices & text-to-pay', starter: false, growth: false, pro: true },
      { label: 'Owner reporting dashboards', starter: false, growth: false, pro: true },
    ],
    quoteTypes: [
      ...WEB_APP_SOLUTIONS.map((sol) => ({
        id: sol.id,
        label: sol.title,
        description: sol.benefit,
      })),
      {
        id: 'custom-portal',
        label: 'Custom portal',
        description: 'Multi-user portal for customers, office staff, and field crews.',
      },
    ],
    quoteFeatures: [
      { id: 'wa-core-setup', label: 'Core setup', price: 7875, required: true },
      { id: 'wa-missed-call', label: 'Missed-call text-back', price: 3500 },
      { id: 'wa-quote-callback', label: 'Quote callback', price: 3500 },
      { id: 'wa-ai-after-hours', label: 'AI after-hours assistant', price: 4375 },
      { id: 'wa-booking', label: 'Booking', price: 2450 },
      { id: 'wa-crm-pipeline', label: 'CRM pipeline', price: 2800 },
      { id: 'wa-portal', label: 'Multi-user portal', price: 7000 },
      { id: 'wa-payments', label: 'Payments', price: 3500 },
      { id: 'wa-dashboards', label: 'Dashboards', price: 3500 },
      { id: 'wa-ai-chat', label: 'AI chat replies', price: 2800 },
      { id: 'wa-reviews', label: 'Review requests', price: 1400 },
      { id: 'wa-estimates-invoices', label: 'Estimates and invoices', price: 2800 },
      { id: 'wa-reactivation', label: 'Customer reactivation', price: 2100 },
    ],
  },
  {
    id: 'automation-workflows',
    slug: 'automation-workflows',
    number: '05',
    name: 'Automation Workflows',
    shortTitle: 'Automations',
    tagline: 'Simple behind-the-scenes workflows that save hours of admin every week.',
    summary:
      'Automated reminders, review requests, missed-call texts, and CRM updates connected to tools you already use.',
    description:
      'You should not spend evenings copying leads into spreadsheets or chasing reminders by hand. I connect your forms, phone, calendar, and CRM so routine follow-ups run automatically and reliably.',
    startingPrice: '$1,000',
    typicalTimeline: '3 days – 4 weeks',
    whoItIsFor:
      'Busy owners who already get leads and jobs, but want faster responses and fewer dropped balls.',
    deliverables: [
      'Clean workflow setup using your existing tools and accounts',
      'End-to-end testing with sample leads before going live',
      'Plain-English walkthrough so you know how everything runs',
      'Direct ownership inside your own accounts, with zero platform lock-in',
    ],
    tiers: [
      {
        tier: 'Starter',
        priceLabel: '$1,000',
        delivery: '3–5 days',
        summary: 'Quick wins that eliminate the most repetitive daily texts and reminders.',
        features: ['1–2 workflows, such as reminders and review requests'],
      },
      {
        tier: 'Growth',
        priceLabel: '$2,500',
        delivery: '1–2 weeks',
        includesPreviousNote: 'Everything in Starter, plus:',
        summary: 'Keep every missed call and estimate moving through your pipeline.',
        features: ['Up to 5 workflows', 'Missed-call text-back', 'Pipeline updates'],
        highlighted: true,
      },
      {
        tier: 'Pro',
        priceLabel: '$5,000',
        delivery: '2–4 weeks',
        includesPreviousNote: 'Everything in Growth, plus:',
        summary: 'Full automation stack with AI chat replies and past-customer outreach.',
        features: ['Up to 10 workflows', 'AI chat replies', 'Customer reactivation'],
      },
    ],
    comparisonFeatures: [
      { label: '1–2 core workflows included', starter: true, growth: true, pro: true },
      { label: 'Appointment reminders', starter: true, growth: true, pro: true },
      { label: 'Post-job review requests', starter: true, growth: true, pro: true },
      { label: 'Up to 5 connected workflows', starter: false, growth: true, pro: true },
      { label: 'Missed-call text-back', starter: false, growth: true, pro: true },
      { label: 'CRM pipeline updates', starter: false, growth: true, pro: true },
      { label: 'Up to 10 workflows & AI chat replies', starter: false, growth: false, pro: true },
      { label: 'Customer reactivation outreach', starter: false, growth: false, pro: true },
    ],
    quoteTypes: [
      {
        id: 'lead-follow-up',
        label: 'Lead follow-up',
        description: 'Respond faster and keep open estimates moving without manual texting.',
      },
      {
        id: 'scheduling',
        label: 'Scheduling',
        description: 'Automate confirmations, appointment reminders, and reschedule links.',
      },
      {
        id: 'reviews',
        label: 'Reviews',
        description: 'Request customer reviews automatically once a job is marked done.',
      },
      {
        id: 'payments',
        label: 'Payments',
        description: 'Automate invoice follow-ups and payment confirmation messages.',
      },
    ],
    quoteFeatures: [
      { id: 'au-reminders', label: 'Reminders', price: 875 },
      { id: 'au-reviews', label: 'Review requests', price: 875 },
      { id: 'au-missed-call', label: 'Missed-call text-back', price: 875 },
      { id: 'au-pipeline', label: 'Pipeline updates', price: 875 },
      { id: 'au-lead-followup', label: 'Lead follow-up', price: 875 },
      { id: 'au-ai-chat', label: 'AI chat replies', price: 1750 },
      { id: 'au-reactivation', label: 'Customer reactivation', price: 1750 },
      { id: 'au-extra', label: 'Extra workflow', price: 875 },
    ],
  },
];

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: 'demo-hvac-site',
    slug: 'demo-hvac-service-website',
    title: 'ClearLine Heating & Cooling',
    badge: 'Demo project',
    category: 'Website',
    serviceId: 'web-design-development',
    tradeExample: 'HVAC · Service business website',
    summary:
      'A mobile-first concept website showing how a local HVAC company can highlight emergency calls, service areas, and online booking.',
    goal: 'Show how a homeowner on a phone can understand the service, confirm coverage area, and request a call in under ten seconds.',
    whatItIncludes: [
      'Home, services, and service-area page structure',
      'Clear mobile call and quote request bar',
      'Simple maintenance plan overview section',
      'Basic on-page SEO layout and fast image loading',
    ],
    image: '/images/venture.jpg',
    year: 'Demo',
  },
  {
    id: 'demo-roofing-landing',
    slug: 'demo-roofing-quote-landing-page',
    title: 'RidgeTop Roofing Estimate Page',
    badge: 'Demo project',
    category: 'Landing Page',
    serviceId: 'landing-page-design',
    tradeExample: 'Roofing · Quote request landing page',
    summary:
      'A focused single-page concept built for Google Ads clicks targeting storm-damage inspections and free roof estimates.',
    goal: 'Remove distractions and walk visitors straight into a short estimate request form without confusing navigation links.',
    whatItIncludes: [
      'Single-offer headline and plain-English checklist',
      'Short mobile estimate form with ZIP validation layout',
      'Event tracking placeholders for calls and form submits',
      'Optional instant text reply connection',
    ],
    image: '/images/moller.jpg',
    year: 'Demo',
  },
  {
    id: 'demo-plumbing-funnel',
    slug: 'demo-plumbing-booking-funnel',
    title: 'Oakridge Plumbing Booking Funnel',
    badge: 'Demo project',
    category: 'Funnel',
    serviceId: 'sales-funnel-development',
    tradeExample: 'Plumbing · Free estimate & booking funnel',
    summary:
      'A connected opt-in, thank-you, and scheduling flow designed to keep plumbing inquiries moving from click to booked visit.',
    goal: 'Replace messy email chains with one clear path from quote request to scheduled time window.',
    whatItIncludes: [
      'Opt-in and thank-you page sequence',
      'CRM lead capture layout',
      'Calendar booking step concept',
      'Follow-up email and SMS message outline',
    ],
    image: '/images/studio-kin.jpg',
    year: 'Demo',
  },
  {
    id: 'demo-electrical-app',
    slug: 'demo-electrical-call-assistant-app',
    title: 'FieldDesk Call & Lead Hub',
    badge: 'Demo project',
    category: 'Web App',
    serviceId: 'web-app-development',
    tradeExample: 'Home Services · Call & pipeline web app',
    summary:
      'A concept interface showing how missed-call text-back, AI call summaries, and a lead pipeline sit inside one calm dashboard.',
    goal: 'Give a small crew owner one screen to see incoming calls, open estimates, and booked jobs without spreadsheets.',
    whatItIncludes: [
      'Lead pipeline board structure',
      'Missed-call text-back message log layout',
      'Booking calendar and appointment reminder view',
      'Estimate and invoice status concept',
    ],
    image: '/images/alderline.jpg',
    year: 'Demo',
  },
  {
    id: 'demo-landscaping-site',
    slug: 'demo-lawn-care-service-site',
    title: 'MeadowBrook Lawn & Landscape',
    badge: 'Demo project',
    category: 'Website',
    serviceId: 'web-design-development',
    tradeExample: 'Landscaping · Multi-page site concept',
    summary:
      'A calm, easy-to-scan layout concept for residential lawn care, cleanups, and recurring seasonal maintenance.',
    goal: 'Help homeowners compare seasonal services quickly and request a walkthrough or recurring slot.',
    whatItIncludes: [
      'Clear seasonal package cards',
      'Service-area overview and FAQ accordion',
      'Contact form routing to owner email',
      'Light and dark accessible color tokens',
    ],
    image: '/images/forage.jpg',
    year: 'Demo',
  },
  {
    id: 'demo-automation-pack',
    slug: 'demo-missed-call-automation-pack',
    title: 'ServiceCrew Follow-Up Flow',
    badge: 'Demo project',
    category: 'Automation',
    serviceId: 'automation-workflows',
    tradeExample: 'Multi-trade · Workflow automation blueprint',
    summary:
      'A blueprint concept connecting missed calls, appointment reminders, review requests, and pipeline updates.',
    goal: 'Cut repetitive office admin by handling routine customer messages automatically.',
    whatItIncludes: [
      'Missed-call text-back trigger flow',
      '24-hour and 2-hour booking reminders',
      'Post-job review request sequence',
      'Past-customer seasonal check-in layout',
    ],
    image: '/images/venture.jpg',
    isTypographic: true,
    typographicSubtitle: 'automation blueprint',
    year: 'Demo',
  },
];

export const PROCESS_STEPS: ProcessStepEntry[] = [
  {
    step: '01',
    title: 'Pick your scope',
    summary:
      'Choose a package or send a custom pricing request so we both know exactly what is included and what it costs before any work begins.',
    output: 'Written scope + fixed price',
  },
  {
    step: '02',
    title: 'Simple kickoff',
    summary:
      'Share your service list, coverage area, logo or colors, and the tools you already use. No long discovery decks or wasted meetings.',
    output: 'Short brief + project checklist',
  },
  {
    step: '03',
    title: 'Copy & structure',
    summary:
      'I map every page, form, or workflow in plain American English focused on helping homeowners understand your offer and call you.',
    output: 'Draft layout + real copy',
  },
  {
    step: '04',
    title: 'Build & connect',
    summary:
      'Your site, funnel, web app, or automation is built cleanly, tested on phones, and connected to your email, calendar, CRM, or payment tool.',
    output: 'Private preview link',
  },
  {
    step: '05',
    title: 'Launch & handoff',
    summary:
      'Once approved and the final balance (or milestone) is settled, we launch live and hand you full access plus a clear walkthrough.',
    output: 'Live system + your logins',
  },
];

export const WHY_WORK_WITH_ME = [
  {
    title: 'You work directly with Joel',
    body: 'No hand-offs to junior staff or account managers. The person answering your email is the person building your project.',
  },
  {
    title: 'Built for home service calls',
    body: 'Every layout, form, and follow-up fits how homeowners actually hire: fast click-to-call buttons, clear service areas, and short estimate forms.',
  },
  {
    title: 'Fixed prices in writing',
    body: 'Every service has published USD tiers and an itemized custom quote builder. You know the exact project cost before work starts, with no hourly billing.',
  },
  {
    title: 'You own your accounts',
    body: 'Your domain, site, CRM, call tools, and workflows sit under your logins. Ad spend, call and text usage, and software bills stay directly with you.',
  },
];

export const FAQS: FaqEntry[] = [
  {
    id: 'faq-cost',
    question: 'How much do your services cost?',
    answer:
      'Every service has clear fixed-price tiers: Web Design & Development ($2,500 / $4,500 / $7,500), Landing Page Design ($800 / $1,400 / $2,500), Sales Funnel Development ($2,000 / $3,800 / $6,000), Web App Development ($6,500 / $12,000 / $20,000+), and Automation Workflows ($1,000 / $2,500 / $5,000). Need something specific? Use the "Get custom pricing" button to price individual features.',
  },
  {
    id: 'faq-terms',
    question: 'How do payment terms work?',
    answer:
      'Standard projects are 50% upfront and 50% before launch. Web app development is paid by milestone so progress stays clear at every stage. Ad spend, call and text usage, and software subscriptions are billed directly to you.',
  },
  {
    id: 'faq-timelines',
    question: 'How long does each type of project take?',
    answer:
      'Landing pages take 3 days to 2 weeks. Automation workflows take 3 days to 4 weeks. Sales funnels take 1 to 4 weeks. Websites take 2 to 6 weeks. Web apps take 3 to 14 weeks depending on the features you choose.',
  },
  {
    id: 'faq-included',
    question: 'Do Growth and Pro include what is in the earlier plans?',
    answer:
      'Yes. Growth includes everything in Starter plus the listed upgrades, and Pro includes everything in Growth plus the listed upgrades.',
  },
  {
    id: 'faq-ownership',
    question: 'Who owns the website, software, and leads?',
    answer:
      'You do. Your accounts, customer list, domain, ad accounts, and text/phone tools stay under your control so you are never locked into Ripeyield.',
  },
  {
    id: 'faq-location',
    question: 'Where are you located and how do we communicate?',
    answer:
      'Ripeyield is run remotely by Joel Oris for US home service businesses. You can reach me anytime at me@ripeyield.com or use the custom pricing form on this page. WhatsApp support is coming soon.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    slug: 'why-missed-calls-cost-home-service-jobs',
    title: 'Why missed calls quietly cost home service crews booked jobs',
    category: 'Follow-Up',
    date: 'Guide 01',
    readTime: '4 min read',
    image: '/images/blog-missed-calls.jpg',
    excerpt:
      'When your hands are busy on a job site, a fast automatic text back can keep a homeowner from calling the next company on the list.',
    body: [
      'When a homeowner has a broken AC, a leaking pipe, or a tree down in the yard, they rarely wait around for a callback hours later. If the first call goes to voicemail, most people move straight down their search results.',
      'A simple missed-call text-back workflow solves that gap without pulling you away from the work. The moment a call goes unanswered, your number sends a polite, plain-English text asking how you can help and sharing a link to request an estimate or book a time.',
      'Pair that missed-call text-back setup with an instant quote callback for web forms, and your small crew answers leads fast without hiring a full-time office receptionist.',
    ],
    takeaways: [
      'Respond within minutes while homeowners are still looking.',
      'Keep your automated text short, friendly, and clear about next steps.',
      'Always let people reply STOP to opt out of future texts.',
    ],
  },
  {
    id: 'b2',
    slug: 'what-every-home-service-homepage-needs',
    title: 'What a local home service homepage actually needs above the fold',
    category: 'Websites',
    date: 'Guide 02',
    readTime: '5 min read',
    image: '/images/blog-homepage-mobile.jpg',
    excerpt:
      'Skip vague slogans. Homeowners checking your site on a phone want four clear answers in the first five seconds.',
    body: [
      'You do not need flashy animations or clever buzzwords to win local trust. A homeowner opening your website on their phone wants to know four things right away: what you fix or build, which towns you serve, whether you are easy to reach, and how to book or ask for a quote.',
      'Putting your service area, a direct call or quote button, and a short plain-English description right at the top of the page removes friction immediately.',
      'Add clear service pages and a mobile-friendly contact form beneath it, and your website works for you around the clock instead of collecting dust.',
    ],
    takeaways: [
      'State your trade and service area clearly in the first headline.',
      'Make the quote request or booking button impossible to miss on mobile.',
      'Keep forms short so busy homeowners finish filling them out.',
    ],
  },
  {
    id: 'b3',
    slug: 'stop-sending-ad-clicks-to-your-homepage',
    title: 'Why paid ad clicks belong on a single-offer landing page',
    category: 'Landing Pages',
    date: 'Guide 03',
    readTime: '3 min read',
    image: '/images/blog-landing-page.jpg',
    excerpt:
      'A dedicated landing page keeps Google Ads visitors focused on one service and one quote form instead of wandering through ten menu links.',
    body: [
      'When you pay for clicks on a specific service like furnace tune-ups or roof inspections, sending visitors to your general homepage forces them to hunt for the offer they just clicked.',
      'A dedicated contractor landing page matches the exact offer from your ad, answers the handful of questions homeowners ask before calling, and puts a short estimate form right in front of them.',
      'With basic conversion tracking turned on, you can see exactly which offers bring quote requests and which pages are worth improving next.',
    ],
    takeaways: [
      'Match your landing page headline to the exact service or seasonal offer.',
      'Strip out unnecessary menu links that distract from the form.',
      'Turn on tracking so every form submit and click is counted.',
    ],
  },
  {
    id: 'b4',
    slug: 'five-automations-that-save-hours-of-admin',
    title: 'Four simple automations that cut evening paperwork for small crews',
    category: 'Automation',
    date: 'Guide 04',
    readTime: '4 min read',
    image: '/images/blog-automation-admin.jpg',
    excerpt:
      'Start small: reminders, review requests, missed-call texts, and pipeline updates handle the chores owners put off until 9 PM.',
    body: [
      'Most 1-to-10 person home service businesses do not need complicated enterprise software. They just need the same handful of routine messages to happen on time without typing them from a truck.',
      'Appointment reminders reduce no-shows. Post-job review requests ask customers while the work is fresh. Missed-call text-back catches callers when you are on a ladder. Pipeline updates move open quotes cleanly from new lead to booked job.',
      'Start with one or two workflows that save you the most time this week, then expand once your team trusts the system.',
    ],
    takeaways: [
      'Automate appointment reminders first to protect your schedule.',
      'Keep review requests tied to the moment a job is marked complete.',
      'Use your own software accounts so every contact stays yours.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'sofia-marin',
    name: 'Sofia Marin',
    role: 'Owner',
    company: 'ClearLine HVAC',
    metric: '+41% online bookings',
    quote:
      'Our old site was a phone number and a broken contact form. Now homeowners request AC tune-ups from their phones in two taps, and our week fills up fast.',
    avatar:
      'https://framerusercontent.com/images/6nqnabwYjZYlJWQaanxCrJKIIcs.jpg?width=200&height=200',
    portrait:
      'https://framerusercontent.com/images/kGe5dF5DvzfYhDZeb4qv1QT75Y.jpg?width=900&height=1125',
  },
  {
    id: 'daniel-osei',
    name: 'Daniel Osei',
    role: 'Founder',
    company: 'Oakridge Plumbing',
    metric: '3x quote requests',
    quote:
      'Every time our crew was under a sink, we missed calls and lost the job. The instant missed-call text-back paid for the whole build in the first month.',
    avatar:
      'https://framerusercontent.com/images/jyTtHvkvHmiE8xdcpYiFVtZ8aig.jpg?width=200&height=200',
    portrait:
      'https://framerusercontent.com/images/Xh0IeAL7WPQKBGn5pvmveue4.jpg?width=900&height=1125',
  },
  {
    id: 'mark-hendricks',
    name: 'Mark Hendricks',
    role: 'Operations Lead',
    company: 'RidgeTop Roofing',
    metric: '+56% booked calls',
    quote:
      'Joel built dedicated storm-damage landing pages for our Google Ads. Instead of bouncing off a cluttered homepage, local homeowners book inspections straight away.',
    avatar:
      'https://framerusercontent.com/images/GpIYXxdgNLiP5XRngm8lXMs7SI4.jpg?width=200&height=200',
    portrait:
      'https://framerusercontent.com/images/trclrO63vgjhaXaS1FIce4FVNdg.jpg?width=900&height=1125',
  },
  {
    id: 'leah-brooks',
    name: 'Leah Brooks',
    role: 'Co-owner',
    company: 'BrightWire Electric',
    metric: '2x service calls',
    quote:
      'No bloated retainer and no confusing agency talk. One fixed USD price, a fast mobile site, and every login stayed in our own company name from day one.',
    avatar:
      'https://framerusercontent.com/images/mQTirsRwVav0UEd8lmQrb30rZA.jpg?width=200&height=200',
    portrait:
      'https://framerusercontent.com/images/9ueBoNKl78haSBLWKn7XGMxxKI.jpg?width=900&height=1125',
  },
  {
    id: 'ethan-cole',
    name: 'Ethan Cole',
    role: 'Owner',
    company: 'MeadowBrook Lawn',
    metric: '180+ spring sign-ups',
    quote:
      'Our seasonal booking funnel handled quote requests, text reminders, and follow-ups automatically. I stopped spending two hours every night chasing open estimates.',
    avatar:
      'https://framerusercontent.com/images/wA9CEXveDii9wz4lLv1zUzgOVo.jpg?width=200&height=200',
    portrait:
      'https://framerusercontent.com/images/NWpN0R3LnMmTYKHokBrpn7Ey184.jpg?width=900&height=1125',
  },
  {
    id: 'elena-russo',
    name: 'Elena Russo',
    role: 'General Manager',
    company: 'Crestline Doors',
    metric: '+27% direct jobs',
    quote:
      'From the new homepage to automatic post-job review requests, everything works together quietly in the background and keeps our techs on the road.',
    avatar:
      'https://framerusercontent.com/images/WQilwZ242jaSJiJdpDcGWIzhsw.jpg?width=200&height=200',
    portrait:
      'https://framerusercontent.com/images/BbWF7IJqKdAGGKmniwD6ogPflNY.jpg?width=900&height=1125',
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}

export function getProjectBySlug(slug: string): DemoProject | undefined {
  return DEMO_PROJECTS.find((p) => p.slug === slug);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((b) => b.slug === slug);
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
